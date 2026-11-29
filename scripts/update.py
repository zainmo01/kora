#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rebuild data.json for the Kora site from free public sources.
Sources:
  - ESPN public JSON: Premier League (eng.1), LaLiga (esp.1), UEFA Champions
    League (uefa.champions), UEFA Europa League (uefa.europa),
    CAF Champions League (caf.champions), CAF Confederation Cup (caf.confed):
    fixtures, results, standings (incl. CAF groups), crests, match events
  - Egyptian Pro League official API (egypl-api.azurewebsites.net): fixtures, results, standings
  - egyptianproleague.com teams page: Egyptian club crests
  - Google News RSS (Arabic): headlines per competition and per team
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
    # Premier League
    "arsenal": "أرسنال", "brighton hove albion": "برايتون", "manchester city": "مانشستر سيتي",
    "liverpool": "ليفربول", "afc bournemouth": "بورنموث", "bournemouth": "بورنموث",
    "brentford": "برينتفورد", "leeds united": "ليدز يونايتد", "chelsea": "تشيلسي",
    "everton": "إيفرتون", "tottenham hotspur": "توتنهام", "hull city": "هال سيتي",
    "aston villa": "أستون فيلا", "newcastle united": "نيوكاسل يونايتد",
    "nottingham forest": "نوتنجهام فورست", "coventry city": "كوفنتري سيتي",
    "fulham": "فولهام", "ipswich town": "إيبسويتش تاون", "sunderland": "سندرلاند",
    "manchester united": "مانشستر يونايتد", "crystal palace": "كريستال بالاس",
    # LaLiga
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
    # Champions League / Europa League
    "bayern munich": "بايرن ميونخ", "paris saint germain": "باريس سان جيرمان",
    "internazionale": "إنتر ميلان", "inter milan": "إنتر ميلان", "inter": "إنتر ميلان",
    "borussia dortmund": "بوروسيا دورتموند", "napoli": "نابولي", "fc porto": "بورتو",
    "sporting cp": "سبورتنج لشبونة", "sporting": "سبورتنج لشبونة",
    "psv eindhoven": "أيندهوفن", "psv": "أيندهوفن", "rb leipzig": "لايبزيج",
    "bayer leverkusen": "باير ليفركوزن", "benfica": "بنفيكا", "ac milan": "ميلان",
    "juventus": "يوفنتوس", "as roma": "روما", "roma": "روما",
    "aek athens": "آيك أثينا", "club brugge": "كلوب بروج", "galatasaray": "جالطة سراي",
    "fenerbahce": "فنربخشة", "feyenoord rotterdam": "فينورد", "feyenoord": "فينورد",
    "shakhtar donetsk": "شاختار دونيتسك", "slavia prague": "سلافيا براج",
    "slovan bratislava": "سلوفان براتيسلافا", "vfb stuttgart": "شتوتجارت",
    "bodo glimt": "بودو جليمت", "lask linz": "لاسك لينز", "sabah fk": "ساباه",
    "viking fk": "فايكينج", "como": "كومو", "lens": "لانس", "lille": "ليل",
    "az alkmaar": "ألكمار", "anderlecht": "أندرلخت", "ararat armenia": "أرارات أرمينيا",
    "besiktas": "بشكتاش", "celtic": "سيلتيك", "dinamo zagreb": "دينامو زغرب",
    "ferencvaros": "فيرينتسفاروش", "hapoel be er": "هبوعيل بئر السبع",
    "jagiellonia bialystok": "ياجيلونيا", "lech poznan": "ليخ بوزنان",
    "levski sofia": "ليفسكي صوفيا", "lillestrom": "ليلستروم", "lyon": "ليون",
    "marseille": "مارسيليا", "nec nijmegen": "نيميخن", "nk celje": "تسيلي",
    "ofi crete": "أوفي كريت", "olympiacos": "أولمبياكوس",
    "omonia nicosia": "أومونيا نيقوسيا", "rb salzburg": "ريد بول سالزبورج",
    "sk sturm graz": "شتورم جراتس", "sturm graz": "شتورم جراتس",
    "sparta prague": "سبارتا براج", "stade rennais": "ستاد رين",
    "tsg hoffenheim": "هوفنهايم", "torreense": "تورينسي",
    "union st gilloise": "يونيون سانت جيلواز", "viktoria plzen": "فيكتوريا بلزن",
    # Egyptian clubs in CAF (merge with Egyptian league teams by Arabic name)
    "al ahly": "الأهلي", "zamalek": "الزمالك", "pyramids fc": "بيراميدز",
    "zed fc": "زد", "al ahli tripoli": "الأهلي طرابلس",
    # CAF Champions League
    "al hilal omdurman": "الهلال السوداني", "al merrikh": "المريخ السوداني",
    "el merriekh bentiu": "المريخ بنتيو",
    "esperance sportive de tunis": "الترجي التونسي", "club africain": "النادي الأفريقي",
    "mc alger": "مولودية الجزائر", "mamelodi sundowns": "ماميلودي صن داونز",
    "orlando pirates": "أورلاندو بايرتس", "petro de luanda": "بترو لواندا",
    "rsb berkane": "نهضة بركان", "tp mazembe": "تي بي مازيمبي",
    "simba sc": "سيمبا", "young africans": "يانج أفريكانز",
    "asec mimosas": "أسيك ميموزا", "horoya": "هورويا",
    "fc nouadhibou": "نواذيبو", "maghreb as de fes": "المغرب الفاسي",
    "rangers international": "رينجرز إنترناشونال", "15 de agosto": "15 أغسطس",
    "african stars": "أفريكان ستارز", "apr fc": "آي بي آر",
    "asswehly sc": "السويحلي", "cffc": "سي إف إف سي", "cffa": "سي إف إف إيه",
    "colombe sportiv du dja et lobo": "كولومب سبورتيف",
    "sidama coffee": "سيداما كوفي", "teungueth": "تونجيث",
    "wiliete sc": "ويليتي", "scottland mabvuku": "سكوتلاند",
    "san pedro": "سان بيدرو", "star sport academy": "ستار سبورت",
    # CAF Confederation Cup
    "as far": "الجيش الملكي", "raja casablanca": "الرجاء",
    "usm alger": "اتحاد العاصمة", "cr belouizdad": "شباب بلوزداد",
    "club sportif sfaxien": "الصفاقسي", "esperence sportive de zarzis": "الترجي الزرزيسي",
    "kaizer chiefs": "كايزر تشيفز", "as maniema union": "مانيما يونيون",
    "asko kara": "أسكو كارا", "azam fc": "عزام", "kabuscorp": "كابوسكورب",
    "rayon sport": "رايون سبورت", "red arrows": "ريد أروز",
    "real bamako": "ريال باماكو", "tusker fc": "توسكر",
    "durban city": "ديربان سيتي", "douanes": "الجمارك",
    "diarra": "ديارا", "co korhogo": "كورهوجو", "dc virunga": "دي سي فيرونجا",
    "kitara fc": "كيتارا", "singida black stars": "سينجيدا بلاك ستارز",
    "the panthers fc": "ذا بانثرز", "welwalo adigrat": "ولوالو أديجرات",
    "afad plateau": "آفاد بلاتو", "associacao black bulls": "بلاك بولز",
    "cd primeiro de agosto": "بريميرو دي أجوستو",
    "el kanemi warriors": "الكانيمي ووريورز",
}

def ar(name):
    return AR_TEAM.get(norm(name), name)

def tkey(name):
    """Canonical team key: Arabic name when mapped (merges e.g. ESPN 'Al Ahly'
    with the Egyptian league's 'الأهلي'), else the English display name."""
    return AR_TEAM.get(norm(name), name)

def state_of(ev_status):
    st = (ev_status or {}).get("type", {}).get("state", "")
    return {"pre": "pre", "in": "in", "post": "post"}.get(st, "pre")

def num(s, default=0):
    try:
        return int(float(s))
    except (TypeError, ValueError):
        return default

# ---------- ESPN ----------

def espn_events_from(comp):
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
    teams = {}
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
        hn = home.get("team", {}).get("displayName", "")
        an = away.get("team", {}).get("displayName", "")
        if not hn or not an or hn.startswith("TBD") or an.startswith("TBD"):
            continue
        for c in (home, away):
            t = c.get("team", {})
            nm = t.get("displayName", "")
            if nm and tkey(nm) not in teams:
                teams[tkey(nm)] = {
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
        vowner = venue_owner(venue, tkey(hn), tkey(an))
        out.append({
            "date": ev.get("date"),
            "home": tkey(hn), "away": tkey(an),
            "home_ar": ar(hn), "away_ar": ar(an),
            "status": state_of(ev.get("status")),
            "home_score": num(home.get("score"), None) if ev.get("status", {}).get("type", {}).get("state") != "pre" else None,
            "away_score": num(away.get("score"), None) if ev.get("status", {}).get("type", {}).get("state") != "pre" else None,
            "detail": ev.get("status", {}).get("type", {}).get("shortDetail", ""),
            "week": ev.get("week", {}).get("number") if isinstance(ev.get("week"), dict) else None,
            "venue": venue,
            "venue_owner": vowner,
            "events": evs,
        })
    return out, teams

def espn_standings(code):
    url = "https://site.api.espn.com/apis/v2/sports/soccer/%s/standings" % code
    data = get_json(url)
    children = data.get("children") or []
    if not children:
        return []
    cur = (data.get("season") or {}).get("year")
    # ESPN keeps serving last season's table until the new group stage starts.
    # Never show it: it made teams look like they play in a cup they are not in.
    children = [c for c in children
                if cur is None or (c.get("standings") or {}).get("season") in (None, cur)]
    if not children:
        return []
    multi = len(children) > 1
    rows = []
    for ch in children:
        gid = None
        if multi:
            m = re.search(r"Group\s+([A-Z])", ch.get("name") or "")
            gid = m.group(1) if m else (ch.get("abbreviation") or ch.get("name") or "")
        entries = (ch.get("standings") or {}).get("entries") or []
        for e in entries:
            stats = {s.get("name"): s for s in e.get("stats", [])}
            def sv(name, default=0):
                v = stats.get(name, {})
                return num(v.get("value"), default) if v.get("value") is not None else default
            form = (stats.get("form") or {}).get("displayValue") or ""
            nm = e.get("team", {}).get("displayName", "")
            rows.append({
                "rank": sv("rank", len(rows) + 1),
                "team": tkey(nm), "team_ar": ar(nm),
                "played": sv("gamesPlayed"), "w": sv("wins"), "d": sv("ties"), "l": sv("losses"),
                "gd": sv("pointDifferential"), "pts": sv("points"),
                "form": form,
                "group": gid,
            })
    rows.sort(key=lambda r: ((r["group"] or ""), r["rank"]))
    return rows


# ---------- stadium ownership (match screen) ----------
# venue -> owning team (canonical key). A stadium whose owner is not one of the
# two teams, or an unknown stadium, is reported as neutral ground.
STADIUM_ALIASES = [
    ("anfield", ["ليفربول"]),
    ("etihad stadium", ["مانشستر سيتي"]),
    ("emirates stadium", ["أرسنال"]),
    ("old trafford", ["مانشستر يونايتد"]),
    ("stamford bridge", ["تشيلسي"]),
    ("tottenham hotspur stadium", ["توتنهام"]),
    ("st james", ["نيوكاسل يونايتد"]),
    ("villa park", ["أستون فيلا"]),
    ("goodison", ["إيفرتون"]),
    ("amex", ["برايتون"]),
    ("selhurst", ["كريستال بالاس"]),
    ("craven cottage", ["فولهام"]),
    ("london stadium", ["وست هام"]),
    ("stadium of light", ["سندرلاند"]),
    ("elland road", ["ليدز يونايتد"]),
    ("bernabeu", ["ريال مدريد"]),
    ("camp nou", ["برشلونة"]), ("lluis companys", ["برشلونة"]),
    ("metropolitano", ["أتلتيكو مدريد"]),
    ("sanchez pizjuan", ["إشبيلية"]),
    ("benito villamarin", ["ريال بيتيس"]),
    ("la ceramica", ["فياريال"]),
    ("san mames", ["أتلتيك بيلباو"]),
    ("mestalla", ["فالنسيا"]),
    ("reale arena", ["ريال سوسيداد"]), ("anoeta", ["ريال سوسيداد"]),
    ("balaidos", ["سيلتا فيجو"]),
    ("mendizorroza", ["ألافيس"]),
    ("el sadar", ["أوساسونا"]),
    ("allianz arena", ["بايرن ميونخ"]),
    ("signal iduna", ["بوروسيا دورتموند"]), ("westfalenstadion", ["بوروسيا دورتموند"]),
    ("parc des princes", ["باريس سان جيرمان"]),
    ("san siro", ["إنتر ميلان", "ميلان"]), ("giuseppe meazza", ["إنتر ميلان", "ميلان"]),
    ("allianz stadium", ["يوفنتوس"]),
    ("stadio olimpico", ["روما"]), ("olimpico", ["روما"]),
    ("diego armando maradona", ["نابولي"]),
    ("estadio da luz", ["بنفيكا"]),
    ("estadio do dragao", ["بورتو"]),
    ("jose alvalade", ["سبورتنج لشبونة"]),
    ("philips stadion", ["أيندهوفن"]),
    ("celtic park", ["سيلتيك"]),
    ("groupama stadium", ["ليون"]),
    ("velodrome", ["مارسيليا"]),
    ("jan breydel", ["كلوب بروج"]),
    ("de kuip", ["فينورد"]),
    ("johan cruyff", ["أياكس"]),
    ("ptuj", ["تسيلي"]),
]

def venue_owner(venue, home, away):
    """Team key that owns the stadium, or None for neutral/unknown ground."""
    if not venue:
        return None
    vl = norm(venue)
    va = norm_ar(venue)
    for side in (home, away):
        if not side:
            continue
        sl = norm(side)
        sa = norm_ar(side)
        if sl and sl in vl:
            return side
        if sa and len(sa) > 2 and sa in va:
            return side
    for sub, owners in STADIUM_ALIASES:
        if sub in vl:
            for o in owners:
                if o == home:
                    return o
            for o in owners:
                if o == away:
                    return o
    return None

# ---------- Egyptian Pro League official API ----------

EGY_LOGO_ALIAS = {
    "م.السويس بتروجت": "السويس بتروجيت",
}

def egy_crests():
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
                date += "Z"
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
                "venue_owner": venue_owner(m.get("stadiumName") or "", m.get("homeTeamName") or "", m.get("awayTeamName") or ""),
                "events": [],
            })
        d += timedelta(days=1)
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
            "group": None,
        })
    out.sort(key=lambda r: r["rank"])
    return out

# ---------- form (last 5) from results ----------

def compute_form(matches):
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
        if len(standings) > 1 and not standings[0].get("group"):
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

NEWS_JUNK = re.compile(r"^(تابع |مواعيد مباريات اليوم|جدول مباريات اليوم|موعد مباريات اليوم|ترتيب هدافي|حصاد|نتائج مباريات اليوم)")
def clean_news(items, names, limit):
    """Keep only headlines that really mention one of `names`, newest first,
    no near-duplicates, at most 2 per source."""
    def nz(x):
        x = re.sub(r"[\u064B-\u0652\u0640]", "", x or "")
        return re.sub(r"\s+", " ", x.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه")).strip()
    nn = [nz(n) for n in names if n]
    out, seen, per = [], set(), {}
    for it in sorted(items, key=lambda x: x.get("published") or "", reverse=True):
        t = it["title"]
        if NEWS_JUNK.search(t.strip()) or re.search(r"[\u3000-\u9fff]", t + it["source"]):
            continue
        if re.search(r"للشباب|تحت 1[0-9]|تحت 2[0-9]|سجن |إحصائي", t):
            continue
        if not any(n and n in nz(t) for n in nn):
            continue
        k = nz(t)[:28]
        if k in seen or per.get(it["source"], 0) >= 2:
            continue
        seen.add(k); per[it["source"]] = per.get(it["source"], 0) + 1
        out.append({"title": t, "source": it["source"], "published": it["published"]})
        if len(out) >= limit:
            break
    return out

BIG = {
    "eng": {"أرسنال", "مانشستر سيتي", "ليفربول", "تشيلسي", "مانشستر يونايتد", "توتنهام", "نيوكاسل يونايتد"},
    "esp": {"برشلونة", "ريال مدريد", "أتلتيكو مدريد", "إشبيلية", "ريال بيتيس", "فياريال"},
    "egy": {"الأهلي", "الزمالك", "بيراميدز", "المصري", "الاتحاد السكندري", "الإسماعيلي"},
    "ucl": {"ريال مدريد", "برشلونة", "أرسنال", "مانشستر سيتي", "ليفربول", "بايرن ميونخ", "باريس سان جيرمان", "إنتر ميلان"},
    "uel": {"ميلان", "يوفنتوس", "أستون فيلا", "روما", "ليون", "بنفيكا"},
    "caf": {"الأهلي", "الزمالك", "بيراميدز", "الترجي التونسي", "ماميلودي صن داونز"},
    "ccaf": {"الأهلي", "الزمالك", "بيراميدز", "الجيش الملكي", "الرجاء"},
}

ESPN_LEAGUES = (
    ("eng", "eng.1"),
    ("esp", "esp.1"),
    ("ucl", "uefa.champions"),
    ("uel", "uefa.europa"),
    ("caf", "caf.champions"),
    ("ccaf", "caf.confed"),
)

# per-team news only for these leagues (keeps the cron run fast)
NEWS_TEAM_LEAGUES = {"eng", "esp", "egy", "ucl", "uel"}

def main():
    data = {"generated_at": NOW.isoformat(), "leagues": {}, "news": {},
            "teams": {}, "team_news": {}}
    errors = []

    def add_team(nm, info, lgkey):
        """Merge a team into data['teams'] under its canonical key."""
        key = nm  # already canonical from espn_matches
        if key in data["teams"]:
            t = data["teams"][key]
            if lgkey not in t["lgs"]:
                t["lgs"].append(lgkey)
            if not t.get("logo") and info.get("logo"):
                t["logo"] = info["logo"]
            if not t.get("en") and info.get("en"):
                t["en"] = info["en"]
            if not t.get("espn_id") and info.get("espn_id"):
                t["espn_id"] = info["espn_id"]
        else:
            data["teams"][key] = {
                "en": info.get("en", ""), "ar": info.get("ar") or nm,
                "lgs": [lgkey], "logo": info.get("logo"),
                "espn_id": info.get("espn_id"),
            }

    for key, code in ESPN_LEAGUES:
        try:
            matches, teams = espn_matches(code)
            standings = espn_standings(code)
            form = compute_form(matches)
            for row in standings:
                if row["team"] in form:
                    row["form"] = form[row["team"]]
            data["leagues"][key] = {
                "matches": matches, "standings": standings,
                "analysis": analyze(matches, standings, BIG.get(key, set())),
            }
            for nm, t in teams.items():
                add_team(nm, t, key)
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
            add_team(nm, {"en": "", "ar": nm,
                          "logo": crests.get(nk), "espn_id": None}, "egy")
    except Exception as e:
        errors.append("egy: %s" % e)

    def league_names(k):
        return {t["ar"] for t in data["teams"].values() if k in t.get("lgs", []) and t.get("ar")}
    for k, q, d in (("eng", "الدوري الإنجليزي", "3d"), ("esp", "الدوري الإسباني", "3d"),
                    ("egy", "الدوري المصري", "3d"), ("ucl", "دوري أبطال أوروبا", "4d"),
                    ("uel", "الدوري الأوروبي", "4d"), ("caf", "دوري أبطال أفريقيا", "5d"),
                    ("ccaf", "كأس الكونفدرالية الأفريقية", "5d")):
        data["news"][k] = clean_news(gnews(q, days=d, limit=25), league_names(k), 10)

    # per-team news (one attempt each so throttling cannot stall the run)
    for nm, t in data["teams"].items():
        if not set(t.get("lgs", [])) & NEWS_TEAM_LEAGUES:
            continue
        q = t["ar"] or t["en"]
        if not q:
            continue
        data["team_news"][nm] = clean_news(gnews('"%s"' % q, days="4d", limit=15, attempts=1), {q}, 5)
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
