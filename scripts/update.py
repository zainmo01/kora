#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rebuild data.json for the Kora site from free public sources.
Sources:
  - ESPN public JSON (Premier League eng.1, LaLiga esp.1): fixtures, results,
    standings, team crests, match events (scorers / cards)
  - Egyptian Pro League official API (egypl-api.azurewebsites.net): fixtures, results, standings
  - egyptianproleague.com teams page: Egyptian club crests
  - Google News RSS (Arabic): headlines per league and per team
Stdlib only. All match times stored as UTC ISO; the frontend renders Africa/Cairo.
"""
import json, re, sys, time, unicodedata, urllib.request, urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) kora-site/2.0"}
NOW = datetime.now(timezone.utc)

def get(url, timeout=25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")

def get_json(url):
    return json.loads(get(url))

def norm(s):
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", "", s.lower())).strip()

def norm_ar(s):
    s = (s or "").replace("ـ", "").strip()
    return re.sub(r"\s+", " ", s)

AR_TEAM = {
    # Premier League 2026-27
    "arsenal": "أرسنال", "brighton hove albion": "برايتون", "manchester city": "مانشستر سيتي",
    "liverpool": "ليفربول", "afc bournemouth": "بورنموث", "bournemouth": "بورنموث",
    "brentford": "برينتفورد", "leeds united": "ليدز يونايتد", "chelsea": "تشيلسي",
    "everton": "إيفرتون", "tottenham hotspur": "توتنهام", "hull city": "هال سيتي",
    "aston villa": "أستون فيلا", "newcastle united": "نيوكاسل يونايتد",
    "nottingham forest": "نوتنجهام فورست", "coventry city": "كوفنتري سيتي",
    "fulham": "فولهام", "ipswich town": "إيبسويتش تاون", "sunderland": "سندرلاند",
    "manchester united": "مانشستر يونايتد", "crystal palace": "كريستال بالاس",
    # LaLiga 2026-27
    "fc barcelona": "برشلونة", "barcelona": "برشلونة", "real madrid": "ريال مدريد",
    "atletico madrid": "أتلتيكو مدريد", "atletico de madrid": "أتلتيكو مدريد",
    "real betis": "ريال بيتيس", "real sociedad": "ريال سوسيداد",
    "racing santander": "راسينج سانتاندير", "rcd espanyol": "إسبانيول", "espanyol": "إسبانيول",
    "sevilla": "إشبيلية", "sevilla fc": "إشبيلية", "athletic club": "أتلتيك بيلباو",
    "athletic bilbao": "أتلتيك بيلباو", "deportivo alaves": "ألافيس", "alaves": "ألافيس",
    "villarreal": "فياريال", "villarreal cf": "فياريال",
    "deportivo la coruna": "ديبورتيفو لا كورونيا", "deportivo": "ديبورتيفو لا كورونيا",
    "osasuna": "أوساسونا", "ca osasuna": "أوساسونا", "celta vigo": "سيلتا فيجو", "celta": "سيلتا فيجو",
    "levante": "ليفانتي", "levante ud": "ليفانتي", "rayo vallecano": "رايو فاليكانو",
    "valencia": "فالنسيا", "valencia cf": "فالنسيا", "getafe": "خيتافي", "getafe cf": "خيتافي",
    "elche": "إلتشي", "elche cf": "إلتشي", "malaga": "ملقا", "malaga cf": "ملقا",
}

def ar(name):
    return AR_TEAM.get(norm(name), name)

def state_of(ev_status):
    st = (ev_status or {}).get("type", {}).get("state", "")
    return {"pre": "pre", "in": "in", "post": "post"}.get(st, "pre")

def num(s, default=0):
    try:
        return int(float(s))
    except (TypeError, ValueError):
        return default

# ---------- ESPN (eng.1 / esp.1) ----------

def espn_events_from(comp):
    """Goal/card timeline from a scoreboard competition's details list."""
    out = []
    for det in comp.get("details", []) or []:
        t = (det.get("type") or {})
        tid = t.get("id")
        if tid in ("70", "137"):
            kind = "pen" if det.get("penaltyKick") else "goal"
        elif tid == "97":
            kind = "og"
        elif tid == "94":
            kind = "yellow"
        elif tid == "93":
            kind = "red"
        else:
            continue
        athletes = det.get("athletesInvolved") or []
        player = athletes[0].get("displayName") if athletes else None
        assist = athletes[1].get("displayName") if len(athletes) > 1 else None
        out.append({
            "min": (det.get("clock") or {}).get("displayValue") or "",
            "type": kind,
            "team": (det.get("team") or {}).get("id"),
            "player": player,
            "assist": assist,
        })
    return out

def espn_matches(code, days_past=40, days_future=14):
    out = []
    d0 = (NOW - timedelta(days=days_past)).date()
    d1 = (NOW + timedelta(days=days_future)).date()
    events = []
    d = d0
    while d <= d1:
        url = ("https://site.api.espn.com/apis/site/v2/sports/soccer/%s/scoreboard"
               "?dates=%s&limit=100" % (code, d.strftime("%Y%m%d")))
        try:
            events.extend(get_json(url).get("events", []))
        except Exception:
            pass
        time.sleep(0.08)
        d += timedelta(days=1)
    teams = {}
    for ev in events:
        comp = (ev.get("competitions") or [{}])[0]
        home = away = None
        for c in comp.get("competitors", []):
            if c.get("homeAway") == "home":
                home = c
            else:
                away = c
        if not home or not away:
            continue
        for c in (home, away):
            t = c.get("team", {})
            nm = t.get("displayName", "")
            if nm and nm not in teams:
                teams[nm] = {
                    "en": nm, "ar": ar(nm),
                    "logo": t.get("logo") or (t.get("logos") or [{}])[0].get("href"),
                    "espn_id": t.get("id"),
                }
        home_id = home.get("team", {}).get("id")
        away_id = away.get("team", {}).get("id")
        evs = espn_events_from(comp)
        for e in evs:
            e["side"] = "home" if e.pop("team") == home_id else "away"
        venue = ((comp.get("venue") or {}).get("fullName")) or ""
        out.append({
            "date": ev.get("date"),
            "home": home.get("team", {}).get("displayName", ""),
            "away": away.get("team", {}).get("displayName", ""),
            "home_ar": ar(home.get("team", {}).get("displayName", "")),
            "away_ar": ar(away.get("team", {}).get("displayName", "")),
            "status": state_of(ev.get("status")),
            "home_score": num(home.get("score"), None) if ev.get("status", {}).get("type", {}).get("state") != "pre" else None,
            "away_score": num(away.get("score"), None) if ev.get("status", {}).get("type", {}).get("state") != "pre" else None,
            "detail": ev.get("status", {}).get("type", {}).get("shortDetail", ""),
            "week": ev.get("week", {}).get("number") if isinstance(ev.get("week"), dict) else None,
            "venue": venue,
            "events": evs,
        })
    return out, teams

def espn_standings(code):
    url = "https://site.api.espn.com/apis/v2/sports/soccer/%s/standings" % code
    data = get_json(url)
    children = data.get("children") or []
    if not children:
        return []
    entries = (children[0].get("standings") or {}).get("entries") or []
    rows = []
    for e in entries:
        stats = {s.get("name"): s for s in e.get("stats", [])}
        def sv(name, default=0):
            v = stats.get(name, {})
            return num(v.get("value"), default) if v.get("value") is not None else default
        form = (stats.get("form") or {}).get("displayValue") or ""
        rows.append({
            "rank": sv("rank", len(rows) + 1),
            "team": e.get("team", {}).get("displayName", ""),
            "team_ar": ar(e.get("team", {}).get("displayName", "")),
            "played": sv("gamesPlayed"), "w": sv("wins"), "d": sv("ties"), "l": sv("losses"),
            "gd": sv("pointDifferential"), "pts": sv("points"),
            "form": form,
        })
    rows.sort(key=lambda r: r["rank"])
    return rows

# ---------- Egyptian Pro League official API ----------

EGY_LOGO_ALIAS = {
    "م.السويس بتروجت": "السويس بتروجيت",
}

def egy_crests():
    """Arabic team name -> crest URL, scraped from the league's teams page."""
    try:
        html = get("https://egyptianproleague.com/league/teams")
        pairs = re.findall(
            r'src="(https://library\.egyptianproleague\.com/Images/Teams/[^"]+)"[^>]*>\s*<figcaption[^>]*>([^<]+)<',
            html)
        out = {}
        for url, name in pairs:
            out[norm_ar(name)] = url
        return out
    except Exception as e:
        sys.stderr.write("egy crests failed: %s\n" % e)
        return {}

def egy_base():
    try:
        page = get("https://egyptianproleague.com/league/matches")
        m = re.search(r"egypl-api\.azurewebsites\.net/Auth/(\d+)/matches/", page)
        if m:
            return "https://egypl-api.azurewebsites.net/Auth/%s" % m.group(1)
    except Exception:
        pass
    return "https://egypl-api.azurewebsites.net/Auth/1667"

def egy_matches(base, days_past=45, days_future=21):
    out = []
    d0 = (NOW - timedelta(days=days_past)).date()
    d1 = (NOW + timedelta(days=days_future)).date()
    d = d0
    while d <= d1:
        try:
            items = get_json("%s/matches/%s" % (base, d.isoformat()))
        except Exception:
            items = []
        for m in items or []:
            date = (m.get("date") or "").replace(" ", "T")
            if date and not date.endswith("Z") and "+" not in date:
                date += "Z"  # treat as UTC; adjusted below if needed
            hs, as_ = m.get("homeScore"), m.get("awayScore")
            status = "post" if hs is not None and m.get("isPlayed", True) else "pre"
            if m.get("status") in (None,):
                status = "post" if hs is not None else "pre"
            out.append({
                "date": date,
                "home": m.get("homeTeamName") or "",
                "away": m.get("awayTeamName") or "",
                "home_ar": m.get("homeTeamName") or "",
                "away_ar": m.get("awayTeamName") or "",
                "status": status,
                "home_score": hs if status != "pre" else None,
                "away_score": as_ if status != "pre" else None,
                "detail": "",
                "week": m.get("week"),
                "venue": m.get("stadiumName") or "",
                "events": [],
            })
        d += timedelta(days=1)
    # fixtures with null scores in the past are likely finished but unrecorded; mark old no-score games pre only if future
    for m in out:
        if m["home_score"] is None and m["date"] and m["date"] < NOW.isoformat():
            m["status"] = "pre"
    return out

def egy_standings(base):
    try:
        rows = get_json("%s/standing" % base) or []
    except Exception:
        return []
    out = []
    for r in rows:
        out.append({
            "rank": r.get("rank") or len(out) + 1,
            "team": r.get("teamName") or "",
            "team_ar": r.get("teamName") or "",
            "played": (r.get("playedHome") or 0) + (r.get("playedAway") or 0),
            "w": r.get("wins") or 0, "d": r.get("draws") or 0, "l": r.get("loses") or 0,
            "gd": (r.get("goalsScored") or 0) - (r.get("goalsConceded") or 0),
            "pts": r.get("points") or 0,
            "form": "",
        })
    out.sort(key=lambda r: r["rank"])
    return out

# ---------- form (last 5) from results ----------

def compute_form(matches):
    """Return {team: 'WDLWW' oldest-first} for finished matches."""
    results = [m for m in matches if m["status"] == "post"
               and m.get("home_score") is not None and m.get("date")]
    results.sort(key=lambda m: m["date"])
    form = {}
    for m in results:
        hs, as_ = m["home_score"], m["away_score"]
        hr = "W" if hs > as_ else ("L" if hs < as_ else "D")
        arr = "L" if hr == "W" else ("W" if hr == "L" else "D")
        form.setdefault(m["home"], []).append(hr)
        form.setdefault(m["away"], []).append(arr)
    return {t: "".join(v[-5:]) for t, v in form.items()}

def form_ar(f):
    return {"W": "ف", "D": "ت", "L": "خ"}.get(f, "")

# ---------- quick Arabic analysis ----------

def analyze(matches, standings, big):
    notes = []
    form = compute_form(matches)
    if standings:
        lead = standings[0]
        notes.append("%s في الصدارة برصيد %d نقطة" % (lead["team_ar"], lead["pts"]))
        if len(standings) > 1:
            gap = lead["pts"] - standings[1]["pts"]
            if gap > 0:
                notes.append("الفارق مع الوصيف %s: %d نقطة" % (standings[1]["team_ar"], gap))
    upcoming = [m for m in matches if m["status"] == "pre" and
                (m["home"] in big or m["away"] in big)]
    seen = set()
    for m in upcoming[:3]:
        key = (m["home"], m["away"])
        if key in seen:
            continue
        seen.add(key)
        hf, af_ = form.get(m["home"], ""), form.get(m["away"], "")
        bits = []
        if hf:
            seq = "".join(form_ar(c) for c in hf)
            bits.append("%s آخر %d: %s" % (m["home_ar"], len(hf), seq))
        if af_:
            seq = "".join(form_ar(c) for c in af_)
            bits.append("%s آخر %d: %s" % (m["away_ar"], len(af_), seq))
        if bits:
            notes.append("%s × %s — %s" % (m["home_ar"], m["away_ar"], "، ".join(bits)))
    return notes

# ---------- Google News RSS (Arabic) ----------

def gnews(query, days="2d", limit=8, attempts=3):
    q = urllib.parse.quote("%s when:%s" % (query, days))
    url = "https://news.google.com/rss/search?q=%s&hl=ar&gl=EG&ceid=EG:ar" % q
    out = []
    try:
        raw = None
        for attempt in range(attempts):
            try:
                raw = get(url)
                break
            except Exception:
                time.sleep(3)
        if raw is None:
            raise RuntimeError("news unavailable")
        root = ET.fromstring(raw)
        for item in root.findall(".//item")[:limit]:
            title = item.findtext("title") or ""
            src_el = item.find("source")
            source = src_el.text if src_el is not None else ""
            suffix = " - " + source
            if source and title.endswith(suffix):
                title = title[: -len(suffix)]
            pub = item.findtext("pubDate")
            try:
                published = parsedate_to_datetime(pub).astimezone(timezone.utc).isoformat()
            except Exception:
                published = None
            out.append({"title": title.strip(), "source": source,
                        "url": item.findtext("link") or "", "published": published})
    except Exception as e:
        sys.stderr.write("news fetch failed for %s: %s\n" % (query, e))
    return out

BIG = {
    "eng": {"Arsenal", "Manchester City", "Liverpool", "Chelsea", "Manchester United", "Tottenham Hotspur", "Newcastle United"},
    "esp": {"FC Barcelona", "Real Madrid", "Atlético de Madrid", "Atletico Madrid", "Sevilla", "Real Betis", "Villarreal"},
    "egy": {"الأهلي", "الزمالك", "بيراميدز", "المصري", "الاتحاد السكندري", "الإسماعيلي"},
}

def main():
    data = {"generated_at": NOW.isoformat(), "leagues": {}, "news": {},
            "teams": {}, "team_news": {}}
    errors = []

    for key, code in (("eng", "eng.1"), ("esp", "esp.1")):
        try:
            matches, teams = espn_matches(code)
            standings = espn_standings(code)
            form = compute_form(matches)
            for row in standings:
                if row["team"] in form:
                    row["form"] = form[row["team"]]
            data["leagues"][key] = {
                "matches": matches, "standings": standings,
                "analysis": analyze(matches, standings, BIG[key]),
            }
            for nm, t in teams.items():
                t["lg"] = key
                data["teams"][nm] = t
        except Exception as e:
            errors.append("%s: %s" % (key, e))

    try:
        base = egy_base()
        crests = egy_crests()
        matches = egy_matches(base)
        standings = egy_standings(base)
        form = compute_form(matches)
        for row in standings:
            row["form"] = form.get(row["team"], row["form"])
        data["leagues"]["egy"] = {
            "matches": matches, "standings": standings,
            "analysis": analyze(matches, standings, BIG["egy"]),
        }
        names = set()
        for m in matches:
            names.add(m["home"]); names.add(m["away"])
        for nm in sorted(names):
            nk = norm_ar(nm)
            nk = EGY_LOGO_ALIAS.get(nk, nk)
            data["teams"][nm] = {
                "en": "", "ar": nm, "lg": "egy",
                "logo": crests.get(nk), "espn_id": None,
            }
    except Exception as e:
        errors.append("egy: %s" % e)

    data["news"]["eng"] = gnews("الدوري الإنجليزي")
    data["news"]["esp"] = gnews("الدوري الإسباني")
    data["news"]["egy"] = gnews("الدوري المصري", days="3d")

    # per-team news (one attempt each so throttling cannot stall the run)
    for nm, t in data["teams"].items():
        q = t["ar"] or t["en"]
        if not q:
            continue
        data["team_news"][nm] = gnews('"%s" كورة' % q, days="7d", limit=5, attempts=1)
        time.sleep(0.3)

    with open("data.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    for e in errors:
        sys.stderr.write("ERROR " + e + "\n")
    print("ok. leagues: %s | teams: %d | team_news: %d | news: %s | errors: %s" % (
        {k: len(v["matches"]) for k, v in data["leagues"].items()},
        len(data["teams"]), len(data["team_news"]),
        {k: len(v) for k, v in data["news"].items()}, errors))

if __name__ == "__main__":
    main()
