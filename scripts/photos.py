#!/usr/bin/env python3
"""Build photos.json: ESPN athlete id -> Premier League (FPL) photo code, Premier League clubs only.
Matching is by NAME and TEAM (never name alone). Unmatched players get no entry (site shows its placeholder).
If any network step fails the existing photos.json is left untouched."""
import json, os, re, sys, unicodedata, urllib.error, urllib.request
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "Mozilla/5.0 (hatef-photos)"}

def get_json(url):
    for _ in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25) as r:
                return json.load(r)
        except Exception:
            pass
    raise RuntimeError("fetch failed: " + url)

def norm(s):
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = s.lower().replace("ø", "o").replace("æ", "ae").replace("ß", "ss").replace("đ", "d").replace("ł", "l")
    return re.sub(r"[^a-z0-9 ]+", " ", s.replace("-", " ").replace("'", "")).split()

def key(s): return " ".join(norm(s))

def dob(s):
    try: return date.fromisoformat((s or "")[:10])
    except Exception: return None

# FPL team name -> site (ESPN) English team name
TEAM_FIX = {"Man City": "Manchester City", "Man Utd": "Manchester United", "Spurs": "Tottenham Hotspur",
            "Nott'm Forest": "Nottingham Forest", "Newcastle": "Newcastle United", "Leeds": "Leeds United",
            "Bournemouth": "AFC Bournemouth", "Brighton": "Brighton & Hove Albion"}

def build():
    data = json.load(open(os.path.join(ROOT, "data.json"), encoding="utf-8"))
    fpl = get_json("https://fantasy.premierleague.com/api/bootstrap-static/")
    site = {}
    for ar, t in data["teams"].items():
        if "eng" in (t.get("lgs") or []) and t.get("espn_id"):
            site[key(t["en"])] = t
    by_team = {}
    for p in fpl["elements"]:
        by_team.setdefault(p["team"], []).append(p)
    out, stats = {}, {}
    for ft in fpl["teams"]:
        tk = key(TEAM_FIX.get(ft["name"], ft["name"]))
        t = site.get(tk)
        if not t:
            print("no site team for", ft["name"]); continue
        ros = get_json("https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/teams/%s/roster" % t["espn_id"]).get("athletes", [])
        players = by_team.get(ft["id"], [])
        idx = {}
        for p in players:
            for nm in {key(p["first_name"] + " " + p["second_name"]), key(p.get("known_name") or ""), key(p["web_name"])}:
                if nm: idx.setdefault(nm, []).append(p)
        used, n = set(), 0
        for a in ros:
            names = {key(a.get("fullName", "")), key(a.get("displayName", ""))}
            cand = []
            for nm in names:
                cand += idx.get(nm, [])
            cand = {p["code"]: p for p in cand}
            pick = None
            if len(cand) == 1:
                pick = list(cand.values())[0]
            if not pick:
                # fallback: same birth date (+-1 day) AND shares a name token, unique within this club only
                d = dob(a.get("dateOfBirth"))
                toks = set(norm(a.get("fullName", "")) + norm(a.get("displayName", "")))
                if d:
                    c2 = [p for p in players if dob(p.get("birth_date")) and abs((dob(p["birth_date"]) - d).days) <= 1
                          and toks & set(norm(p["first_name"] + " " + p["second_name"] + " " + p["web_name"]))]
                    if len(c2) == 1: pick = c2[0]
            if pick and pick["code"] not in used and pick.get("photo"):
                used.add(pick["code"]); out[str(a["id"])] = pick["code"]; n += 1
        stats[t["en"]] = (n, len(ros))
    return out, stats

IMG = "https://resources.premierleague.com/premierleague25/photos/players/110x140/%s.png"

def image_ok(code):
    """True if the CDN serves the image; None on transient trouble (retry next run)."""
    try:
        with urllib.request.urlopen(urllib.request.Request(IMG % code, headers=UA), timeout=20) as r:
            return r.status == 200 and r.read(8)[:4] == b"\x89PNG"
    except urllib.error.HTTPError as e:
        return False if e.code in (403, 404) else None
    except Exception:
        return None

if __name__ == "__main__":
    try:
        m, stats = build()
        if len(m) < 300:
            raise RuntimeError("suspiciously small mapping (%d), keeping old file" % len(m))
    except Exception as e:
        print("photos: kept existing photos.json:", e); sys.exit(0)
    path = os.path.join(ROOT, "photos.json")
    # only players whose image the CDN really serves; codes already listed before are trusted, new ones are checked
    try: old = set(json.load(open(path))["p"].values())
    except Exception: old = set()
    keep = {}
    for aid, code in m.items():
        if code in old or image_ok(code): keep[aid] = code
    m = keep
    byteam = {}
    for k, (n, t) in sorted(stats.items()): print("%-26s matched %d/%d" % (k, n, t))
    print("matched", sum(n for n, _ in stats.values()), "/", sum(t for _, t in stats.values()), "| with working image", len(m))
    new = json.dumps({"p": m}, separators=(",", ":"), sort_keys=True)
    if not os.path.exists(path) or open(path).read() != new:
        open(path, "w").write(new)
