#!/usr/bin/env python3
"""Goal alerts for Hatef. Runs on GitHub Actions (free for public repos).

Every 30 s: read live games from 365Scores, find new goals, and publish one
message per goal to the scoring team's topic on ntfy.sh (free, no account).
ntfy delivers it as a web push to every phone that picked that team.
Nothing is stored: a goal that is already on the topic is never sent twice.
"""
import hashlib, json, os, sys, time, urllib.request

SS = "https://webws.365scores.com/web/"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) kora-site/2.0", "Accept": "application/json"}
SITE = "https://zainmo01.github.io/kora/"
NTFY = "https://ntfy.sh"
POLL = 30                      # seconds between checks
RUN_SECONDS = int(os.environ.get("RUN_SECONDS", str(340 * 60)))
MAX_AGE_MIN = 8                # only goals scored in the last 8 match minutes
MAX_VAR_AGE_MIN = 20           # VAR cancellations stay newsworthy longer
COMPS = {7, 11, 17, 25, 35, 649, 572, 573, 7685, 624, 627, 552, 7808}


DONE = set()   # (topic,key) already handled in this run


def topic(team):
    return "hfg-" + hashlib.sha1(team.encode("utf-8")).hexdigest()[:16]


def get(url, timeout=25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", "replace"))


def load_map():
    """365Scores game id -> team keys, from the site's own data.json."""
    try:
        d = get(SITE + "data.json?t=%d" % time.time(), 40)
    except Exception as e:
        print("data.json failed:", e)
        return None
    out = {}
    for lg in (d.get("leagues") or {}).values():
        for m in lg.get("matches") or []:
            if m.get("ss"):
                out[m["ss"]] = (m.get("home"), m.get("away"), m.get("home_ar"), m.get("away_ar"))
    return out


def sent_keys(tp):
    """Goal keys already published to this topic (ntfy keeps 12 hours)."""
    keys = set()
    try:
        req = urllib.request.Request("%s/%s/json?poll=1&since=12h" % (NTFY, tp), headers=UA)
        with urllib.request.urlopen(req, timeout=20) as r:
            for line in r.read().decode("utf-8", "replace").splitlines():
                try:
                    m = json.loads(line)
                except Exception:
                    continue
                for t in m.get("tags") or []:
                    keys.add(t)
    except Exception as e:
        print("history failed:", e)
        return None
    return keys


def publish(tp, title, body, key):
    payload = {"topic": tp, "title": title, "message": body, "tags": [key],
               "priority": 4, "click": SITE}
    req = urllib.request.Request(NTFY + "/", data=json.dumps(payload).encode("utf-8"),
                                 headers={"Content-Type": "application/json", "User-Agent": UA["User-Agent"]})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.status


def check_game(gid, names):
    js = get(SS + "game/?gameId=%s&langId=1&timezoneName=Africa/Cairo&userCountryId=131" % gid)
    g = js.get("game") or {}
    if g.get("statusGroup") != 3:
        return
    h, a = g.get("homeCompetitor") or {}, g.get("awayCompetitor") or {}
    members = {}
    for m in g.get("members") or []:
        if m.get("id") is not None:
            members[m["id"]] = m.get("name") or ""
    now_min = g.get("gameTime") or 0
    hk, ak, har, aar = names
    hs, as_ = int(h.get("score") or 0), int(a.get("score") or 0)
    if now_min <= 4:
        send_pair("g%s_start" % gid,
                  ((hk, "🔔 بدأ الماتش"), (ak, "🔔 بدأ الماتش")),
                  "%s × %s" % (har, aar))
    for ev in g.get("events") or []:
        et = ev.get("eventType") or {}
        kind = None
        if et.get("id") == 1:
            sub = et.get("subTypeId")
            kind = "pen" if sub == 3 else ("og" if sub == 2 else "goal")
        elif et.get("id") == 6:
            kind = "penmiss"
        elif et.get("id") == 11:
            kind = "var"
        elif et.get("id") == 3:
            kind = "red"
        if not kind or ev.get("notInPlay"):
            continue
        max_age = MAX_VAR_AGE_MIN if kind == "var" else MAX_AGE_MIN
        if now_min - (ev.get("gameTime") or 0) > max_age:
            continue
        # competitorId is the team the event is credited to (own goals too)
        home = ev.get("competitorId") == h.get("id")
        me_key, me_ar = (hk, har) if home else (ak, aar)
        op_key, op_ar = (ak, aar) if home else (hk, har)
        # A VAR cancellation reuses the original goal's order, so it needs its
        # own key: with the shared key the dedup would swallow the cancellation.
        key = "g%s_%s%s" % (gid, ev.get("order"), "_var" if kind == "var" else "")
        who = members.get(ev.get("playerId"), "")
        minute = (ev.get("gameTimeDisplay") or "").strip()
        score = "%s %d - %d %s" % (har, hs, as_, aar)
        tail = (" · " + minute if minute else "") + (" · " + who if who else "")
        # (title for the team it is credited to, title for the other team)
        T = {
            "goal": ("⚽ جول! %s" % me_ar, "🥅 جول على %s" % op_ar, score + tail),
            "pen": ("⚽ جول من ضربة جزاء! %s" % me_ar, "🥅 جول من ضربة جزاء على %s" % op_ar, score + tail),
            "og": ("⚽ جول عكسي لصالح %s" % me_ar, "🥅 جول عكسي على %s" % op_ar, score + tail),
            "penmiss": ("❌ ضربة جزاء ضاعت: %s" % me_ar, "🧤 ضربة جزاء ضاعت على %s" % op_ar, score + tail),
            "var": ("🖥️ الفار ألغى جول %s" % me_ar, "🖥️ الفار ألغى جول ضد %s" % op_ar, score + tail),
            "red": ("🟥 طرد في %s" % me_ar, "🟥 طرد في %s" % me_ar, score + tail),
        }[kind]
        send_pair(key, ((me_key, T[0]), (op_key, T[1])), T[2])


def send_pair(key, pairs, body):
    for tk, title in pairs:
        if not tk or (tk, key) in DONE:
            continue
        tp = topic(tk)
        done = sent_keys(tp)
        if done is None:
            continue
        DONE.add((tk, key))
        if key in done:
            continue
        print("publish", tp, key, title)
        try:
            publish(tp, title, body, key)
        except Exception as e:
            print("publish failed:", e)
            DONE.discard((tk, key))
            time.sleep(5)


def main():
    end = time.time() + RUN_SECONDS
    names, loaded = {}, 0
    while time.time() < end:
        try:
            if not names or time.time() - loaded > 900:
                m = load_map()
                if m:
                    names, loaded = m, time.time()
            cur = get(SS + "games/current/?appTypeId=5&langId=1&timezoneName=Africa/Cairo&userCountryId=131&sports=1")
            for g in cur.get("games") or []:
                if g.get("statusGroup") == 3 and g.get("competitionId") in COMPS and g.get("id") in names:
                    try:
                        check_game(g["id"], names[g["id"]])
                    except Exception as e:
                        print("game", g.get("id"), "failed:", e)
        except Exception as e:
            print("loop failed:", e)
        sys.stdout.flush()
        time.sleep(POLL)


if __name__ == "__main__":
    main()

