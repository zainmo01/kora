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
import json, os, re, sys, time, unicodedata, urllib.request, urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
try:
    from zoneinfo import ZoneInfo
except ImportError:
    ZoneInfo = None
from email.utils import parsedate_to_datetime

UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) kora-site/2.0"}
NOW = datetime.now(timezone.utc)
CAIRO = ZoneInfo("Africa/Cairo") if ZoneInfo else timezone(timedelta(hours=2))
# KORA_FAST keeps local test runs short; the workflow always does a full build.
FAST = bool(os.environ.get("KORA_FAST"))
PAST = 6 if FAST else 28
FUT = 6 if FAST else 12

def get(url, timeout=25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")

def get_json(url):
    return json.loads(get(url))

def norm(s):
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = (s.lower().replace("\u00f8", "o").replace("\u00e6", "ae").replace("\u00f0", "d")
         .replace("\u00fe", "th").replace("\u0142", "l").replace("\u0111", "d"))
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()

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

# extra Arabic names (kept separate so the table above stays readable)
AR_TEAM.update({
    # Serie A
    "lazio": "لاتسيو", "as roma": "روما", "bologna": "بولونيا", "cagliari": "كالياري",
    "genoa": "جنوى", "atalanta": "أتالانتا", "torino": "تورينو", "monza": "مونزا",
    "lecce": "ليتشي", "fiorentina": "فيورنتينا", "sassuolo": "ساسولو", "parma": "بارما",
    "venezia": "فينيسيا", "udinese": "أودينيزي", "frosinone": "فروزينوني",
    # Bundesliga
    "sc freiburg": "فرايبورج", "werder bremen": "فيردر بريمن",
    "eintracht frankfurt": "آينتراخت فرانكفورت", "fc cologne": "كولن",
    "sc paderborn 07": "بادربورن", "mainz": "ماينز", "mainz 05": "ماينز",
    "sv elversberg": "إلفرسبرج", "hamburg sv": "هامبورج", "fc augsburg": "أوجسبورج",
    "schalke 04": "شالكه", "1 fc union berlin": "يونيون برلين",
    "borussia monchengladbach": "مونشنغلادباخ",
    # Ligue 1
    "paris fc": "باريس إف سي", "brest": "بريست", "nice": "نيس", "as monaco": "موناكو",
    "monaco": "موناكو", "lorient": "لوريان", "toulouse": "تولوز", "le mans": "لومان",
    "strasbourg": "ستراسبورج", "aj auxerre": "أوكسير", "troyes": "تروا",
    "angers": "أنجيه", "le havre ac": "لوهافر", "le havre": "لوهافر",
    # Conference League
    "sint truidense": "سينت ترودن", "ajax amsterdam": "أياكس", "ajax": "أياكس",
    "panathinaikos": "باناثينايكوس", "fc lugano": "لوجانو", "fc twente": "تفينتي",
    "trabzonspor": "طرابزون سبور", "braga": "براجا", "mjallby aif": "ميالبي",
    "f c kobenhavn": "كوبنهاجن", "fc kobenhavn": "كوبنهاجن", "sk brann": "بران",
    "universitatea craiova": "كرايوفا", "hajduk split": "هايدوك سبليت", "agf": "آرهوس",
    "jablonec": "يابلونيك", "red star belgrade": "النجم الأحمر",
    "fc nordsjaelland": "نورشيلاند", "egnatia": "إغناتيا", "kaa gent": "جينت",
    "kairat almaty": "كايرات ألماتي", "iberia 1999": "إيبيريا",
    "fc midtjylland": "ميتييلاند", "borac banja luka": "بوراتس بانيا لوكا",
    "riga fc": "ريجا", "inter d escaldes": "إنتر إسكالديس",
    "lincoln red imps": "لينكولن", "fc thun": "ثون", "kauno zalgiris": "كاونو",
    "cska sofia": "سسكا صوفيا", "heart of midlothian": "هارتس", "pafos": "بافوس",
    "kups kuopio": "كوبس",
    # Saudi Pro League
    "al hilal": "الهلال السعودي", "al qadsiah": "القادسية", "al nassr": "النصر",
    "al ahli": "الأهلي السعودي", "al ittihad": "الاتحاد", "neom sc": "نيوم",
    "al ettifaq": "الاتفاق", "al shabab": "الشباب", "al diriyah": "الدرعية",
    "al khaleej": "الخليج", "al kholood": "الخلود", "al riyadh": "الرياض",
    "al fayha": "الفيحاء", "al faisaly": "الفيصلي", "al hazem": "الحزم",
    "al fateh": "الفتح", "al taawoun": "التعاون", "abha": "أبها",
    # misc African clubs
    "aspl 2000": "بورت لويس 2000", "cffa": "سي إف إف إيه",
    "scottland mabvuku": "سكوتلاند",
})

# Crests for clubs ESPN ships without a logo (mostly African sides).
CREST_OVERRIDE = {
    "15 أغسطس": "https://upload.wikimedia.org/wikipedia/en/d/d3/CD_Primeiro_de_Agosto_%28logo%29.png",
    "ASPL 2000": "https://upload.wikimedia.org/wikipedia/en/3/3f/AS_Port_Louis_Logo.png",
    "Al-Merrikh": "https://upload.wikimedia.org/wikipedia/en/f/f1/Al_Merrikh_SC_logo.png",
    "آفاد بلاتو": "https://upload.wikimedia.org/wikipedia/en/7/7b/Academie_de_Foot_Amadou_Diallo_logo.png",
    "آي بي آر": "https://upload.wikimedia.org/wikipedia/en/8/8f/Arm%C3%A9e_Patriotique_Rwandaise_FC_%28logo%29.jpg",
    "أسكو كارا": "https://upload.wikimedia.org/wikipedia/en/2/2b/ASKO_Kara.png",
    "أسيك ميموزا": "https://upload.wikimedia.org/wikipedia/en/5/50/ASEC_Mimosas.png",
    "أفريكان ستارز": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/7d/AfricanStars.png/330px-AfricanStars.png",
    "اتحاد العاصمة": "https://upload.wikimedia.org/wikipedia/commons/7/71/USMAlger4Stars.png",
    "الأهلي طرابلس": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8e/Al_Ahli_SC_%28Tripoli%29_Logo.svg/330px-Al_Ahli_SC_%28Tripoli%29_Logo.svg.png",
    "الترجي الزرزيسي": "https://upload.wikimedia.org/wikipedia/en/3/31/Esperance_Sportive_de_Zarzis.png",
    "الجيش الملكي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/AS_FAR_logo.png/330px-AS_FAR_logo.png",
    "الرجاء": "https://upload.wikimedia.org/wikipedia/en/b/bd/Raja_CA_logo.png",
    "السويحلي": "https://upload.wikimedia.org/wikipedia/en/b/b7/Al-Swihli_Misratah.png",
    "الصفاقسي": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/17/CS_Sfaxien_logo.svg/330px-CS_Sfaxien_logo.svg.png",
    "المغرب الفاسي": "https://upload.wikimedia.org/wikipedia/en/a/aa/Maghreb_Fez_logo.png",
    "النادي الأفريقي": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fe/Club_Africain_logo.svg/330px-Club_Africain_logo.svg.png",
    "الهلال السوداني": "https://upload.wikimedia.org/wikipedia/en/8/83/Al-Hilal_Club_%28Omdurman%29_logo.png",
    "بترو لواندا": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1d/Atletico_Petroleos_Luanda.svg/330px-Atletico_Petroleos_Luanda.svg.png",
    "بريميرو دي أجوستو": "https://upload.wikimedia.org/wikipedia/en/d/d3/CD_Primeiro_de_Agosto_%28logo%29.png",
    "بلاك بولز": "https://upload.wikimedia.org/wikipedia/en/5/5e/Associa%C3%A7%C3%A3o_Black_Bulls.png",
    "توسكر": "https://upload.wikimedia.org/wikipedia/en/3/37/Tusker_FC_logo.png",
    "تونجيث": "https://upload.wikimedia.org/wikipedia/en/0/01/Logo_of_Teungueth_FC.png",
    "تي بي مازيمبي": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/7a/TP_Mazembe_Logo.svg/330px-TP_Mazembe_Logo.svg.png",
    "ذا بانثرز": "https://upload.wikimedia.org/wikipedia/en/9/9a/The_Panthers_FC_%28logo%29.png",
    "رايون سبورت": "https://upload.wikimedia.org/wikipedia/en/4/4d/Rayon_Sports_F.C._logo.png",
    "ريال باماكو": "https://upload.wikimedia.org/wikipedia/en/2/24/AS_Real_Bamako_%28logo%29.png",
    "ريد أروز": "https://upload.wikimedia.org/wikipedia/en/5/53/RAF_Red_Arrows_badge.png",
    "سان بيدرو": "https://upload.wikimedia.org/wikipedia/en/d/d5/S%C3%A9w%C3%A9_FC.png",
    "سيداما كوفي": "https://upload.wikimedia.org/wikipedia/en/1/17/Sidama_Coffee_SC_logo.png",
    "سيمبا": "https://upload.wikimedia.org/wikipedia/en/b/bf/Simba_Sports_Club.png",
    "شباب بلوزداد": "https://upload.wikimedia.org/wikipedia/commons/4/4f/CRB1.png",
    "عزام": "https://upload.wikimedia.org/wikipedia/en/4/4a/Azam_F.C._logo.png",
    "كابوسكورب": "https://upload.wikimedia.org/wikipedia/en/2/23/Kabuscorp_S.C.P._logo.png",
    "كورهوجو": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f8/CO_Korhogo_logo.svg/330px-CO_Korhogo_logo.svg.png",
    "كولومب سبورتيف": "https://upload.wikimedia.org/wikipedia/en/f/f6/Colombe_Sportive_logo.png",
    "كيتارا": "https://upload.wikimedia.org/wikipedia/en/6/63/Kitara-FC-logo.png",
    "مانيما يونيون": "https://upload.wikimedia.org/wikipedia/en/1/1c/AS_Maniema_Union_logo.png",
    "مولودية الجزائر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Mouloudia_logo_2024.png/330px-Mouloudia_logo_2024.png",
    "نهضة بركان": "https://upload.wikimedia.org/wikipedia/en/d/de/RS_Berkane_%28logo%29.png",
    "نواذيبو": "https://upload.wikimedia.org/wikipedia/en/f/f2/FC_Nouadhibou.png",
    "هورويا": "https://upload.wikimedia.org/wikipedia/en/2/2e/HoroyaLogo.png",
    "يانج أفريكانز": "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d1/Young_Africans_SC_%28logo%29.png/330px-Young_Africans_SC_%28logo%29.png",
}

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

def espn_matches(code, days_past=None, days_future=None):
    days_past = PAST if days_past is None else days_past
    days_future = FUT if days_future is None else days_future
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
        vaddr = (comp.get("venue") or {}).get("address") or {}
        out.append({
            "date": ev.get("date"),
            "eid": ev.get("id"),
            "home": tkey(hn), "away": tkey(an),
            "home_ar": ar(hn), "away_ar": ar(an),
            "status": state_of(ev.get("status")),
            "home_score": num(home.get("score"), None) if ev.get("status", {}).get("type", {}).get("state") != "pre" else None,
            "away_score": num(away.get("score"), None) if ev.get("status", {}).get("type", {}).get("state") != "pre" else None,
            "detail": ev.get("status", {}).get("type", {}).get("shortDetail", ""),
            "week": ev.get("week", {}).get("number") if isinstance(ev.get("week"), dict) else None,
            "stage": (ev.get("season") or {}).get("slug") if isinstance(ev.get("season"), dict) else None,
            "venue": venue,
            "venue_owner": vowner,
            "vcity": vaddr.get("city") or "",
            "vcountry": vaddr.get("country") or "",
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
                "gf": sv("pointsFor"), "ga": sv("pointsAgainst"),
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
    "بتروجت": "السويس بتروجيت",
}

# The official feed sends some names with a trailing space or a kashida.
EGY_RENAME = {"م.السويس بتروجت": "بتروجت"}

def clean_egy_name(s):
    s = (s or "").replace("\u0640", "")
    s = re.sub(r"\s+", " ", s).strip()
    return EGY_RENAME.get(s, s)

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

EGY_LABEL = {"الشوط الاول": "الشوط الأول", "الشوط الثاني": "الشوط الثاني", "استراحة": "بين الشوطين"}

def egy_state(m):
    """Egyptian league status from the league's own status feed.

    A match that is being played already carries its score, so "has a score" can
    never mean "finished": that marked every live Egyptian match as ended, and the
    site showed it finished in the results list while the match card was still live.
    matchStatusHistory / currentMatchStatus is the only thing that says a match ended.
    """
    hist = m.get("matchStatusHistory") or []
    cur = m.get("currentMatchStatus") or None
    if not cur and hist:
        try:
            cur = max(hist, key=lambda h: str(h.get("startAt") or ""))
        except (TypeError, ValueError):
            cur = hist[-1]
    name = ((cur or {}).get("matchStatusName") or "").strip()
    sid = (cur or {}).get("matchStatusId")
    if not name:
        return ("post" if m.get("isPlayed") else "pre"), ""
    if "انتهت" in name or "ملغ" in name or "ألغ" in name:
        return "post", ""
    if sid in (1, 2) or "لم تبدأ" in name or "بعد قليل" in name or "مؤجل" in name:
        return "pre", ""
    return "in", EGY_LABEL.get(name, name)


def egy_matches(base, days_past=None, days_future=None):
    days_past = PAST if days_past is None else days_past
    days_future = FUT if days_future is None else days_future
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
            status, detail = egy_state(m)
            hs = m.get("homeScore") if status != "pre" else None
            as_ = m.get("awayScore") if status != "pre" else None
            out.append({
                "date": date,
                "home": clean_egy_name(m.get("homeTeamName")),
                "away": clean_egy_name(m.get("awayTeamName")),
                "home_ar": clean_egy_name(m.get("homeTeamName")),
                "away_ar": clean_egy_name(m.get("awayTeamName")),
                "status": status,
                "home_score": hs if status != "pre" else None,
                "away_score": as_ if status != "pre" else None,
                "detail": detail,
                "week": m.get("week"),
                "venue": m.get("stadiumName") or "",
                "venue_owner": venue_owner(m.get("stadiumName") or "", m.get("homeTeamName") or "", m.get("awayTeamName") or ""),
                "events": [],
            })
        d += timedelta(days=1)
    for m in out:
        if m["status"] != "in" and m["home_score"] is None and m["date"] and m["date"] < NOW.isoformat():
            m["status"] = "pre"
    return out

def egy_standings(base):
    try:
        rows = get_json("%s/standing" % base) or []
    except Exception:
        return []
    out = []
    for r in rows:
        nm = clean_egy_name(r.get("teamName") or "")
        out.append({
            "rank": r.get("rank") or len(out) + 1,
            "team": nm,
            "team_ar": nm,
            "played": (r.get("playedHome") or 0) + (r.get("playedAway") or 0),
            "w": r.get("wins") or 0, "d": r.get("draws") or 0, "l": r.get("loses") or 0,
            "gf": r.get("goalsScored") or 0, "ga": r.get("goalsConceded") or 0,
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
            title = re.sub(r"\s+", " ", title).strip()
            if source:
                title = re.sub(r"\s*[|\-\u2013\u2014]\s*" + re.escape(source.strip()) + r"\s*$", "", title)
            title = re.sub(r"\s*(\.{2,}|\u2026)\s*$", "", title).strip()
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
        if len(t.strip()) < 20:
            continue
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


# ---------------- top scorers / assists ----------------
SEASON_YEAR = NOW.year if NOW.month >= 7 else NOW.year - 1

def _sstat(txt):
    """'M: 11, G: 9: A: 0' -> (matches, goals, assists)"""
    m = re.search(r"M:\s*(\d+).*?G:\s*(\d+).*?A:\s*(\d+)", txt or "")
    if not m:
        return None
    return int(m.group(1)), int(m.group(2)), int(m.group(3))

def _id_from_ref(ref):
    if not ref:
        return None
    return ref.rstrip("/").split("/")[-1].split("?")[0]

def espn_leaders(code, name_cache):
    """Goals + assists leaders. Athlete/team names are cached across runs to keep
    the cron run cheap; only new ids are fetched."""
    base = "https://sports.core.api.espn.com/v2/sports/soccer/leagues/%s/seasons/%d/types/1/leaders"
    doc = None
    for yr in (SEASON_YEAR, SEASON_YEAR - 1):
        try:
            doc = get_json(base % (code, yr))
            if doc.get("categories"):
                break
        except Exception:
            doc = None
    if not doc:
        return []
    cats = {c.get("name"): c for c in doc.get("categories") or []}

    picks = []
    for cat, lim in (("goalsLeaders", 12), ("assistsLeaders", 10)):
        for it in (cats.get(cat, {}).get("leaders") or [])[:lim]:
            aid = _id_from_ref((it.get("athlete") or {}).get("$ref"))
            if aid:
                picks.append((aid, it))

    # which athlete ids still need a name lookup
    todo = sorted({aid for aid, _ in picks if aid not in name_cache})
    if todo:
        from concurrent.futures import ThreadPoolExecutor
        urls = ("https://sports.core.api.espn.com/v2/sports/soccer/leagues/%s/seasons/%d/athletes/%s"
                % (code, SEASON_YEAR, aid) for aid in todo)
        def fetch(u):
            try:
                return get_json(u)
            except Exception:
                return None
        with ThreadPoolExecutor(max_workers=8) as ex:
            for aid, j in zip(todo, ex.map(fetch, urls)):
                if not j:
                    continue
                tid = _id_from_ref(((j.get("team") or {}).get("$ref")) or "")
                tname, tlogo = "", ""
                if tid:
                    try:
                        tj = get_json("https://sports.core.api.espn.com/v2/sports/soccer/leagues/%s/seasons/%d/teams/%s"
                                      % (code, SEASON_YEAR, tid))
                        tname = tj.get("displayName") or ""
                        tlogo = ((tj.get("logos") or [{}])[0] or {}).get("href") or ""
                    except Exception:
                        pass
                name_cache[aid] = {"n": j.get("displayName") or j.get("fullName") or "",
                                   "sn": j.get("shortName") or "",
                                   "t": tname, "lg": tlogo}

    rows = {}
    for aid, it in picks:
        info = name_cache.get(aid) or {}
        st = _sstat(it.get("shortDisplayValue") or it.get("displayValue") or "")
        if not info.get("n") or not st:
            continue
        cur = rows.get(aid) or {"aid": aid, "n": info["n"], "sn": info.get("sn") or "",
                                "t": info.get("t") or "", "ta": ar(info.get("t") or ""),
                                "lg": info.get("lg") or "", "g": 0, "a": 0, "m": st[0]}
        cur["g"] = max(cur["g"], st[1])
        cur["a"] = max(cur["a"], st[2])
        cur["m"] = max(cur["m"], st[0])
        rows[aid] = cur
    return sorted(rows.values(), key=lambda r: (-r["g"], -r["a"], r["n"]))

# ---------- 365Scores: channels per match + live game ids ----------
# ESPN's own broadcast data is US-only ("USA Net", "Peacock"), so it is useless
# for a viewer in Egypt. 365Scores publishes a public per-match channel list for
# the MENA market (userCountryId=131 = Egypt), so we read that instead. A match
# gets a channel only when 365Scores actually lists one for it; otherwise it gets
# nothing. The same feed gives us a live game id we can poll for score/events.
SS_COMPS = {"eng": (7,), "esp": (11,), "ita": (17,), "ger": (25,), "fra": (35,),
            "ksa": (649,), "ucl": (572,), "uel": (573,), "uecl": (7685,),
            "caf": (624,), "ccaf": (627,), "egy": (552, 7808)}
SS_BASE = "https://webws.365scores.com/web/"
SS_UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) kora-site/2.0",
         "Accept": "application/json"}
# 365Scores writes Egyptian clubs in English; the Egyptian league source is Arabic.
SS_EGY = {
    "بيراميدز": "Pyramids", "الزمالك": "Zamalek SC", "الأهلي": "Al Ahly SC",
    "سيراميكا كليوباترا": "Ceramica Cleopatra", "الاتحاد السكندري": "Al Ittehad",
    "المقاولون العرب": "Al Mokawloon Al Arab", "مودرن سبورت": "Modern Sport FC",
    "البنك الأهلي": "National Bank Of Egypt", "المصري": "Al Masry", "سموحة": "Smouha",
    "زد": "Zed FC", "الشرقية إنبي": "ENPPI", "غزل المحلة": "Ghazl El-Mehalla",
    "طلائع الجيش": "El Geish", "بتروجت": "Petrojet", "وادي دجلة": "Wadi Degla",
    "القناة": "El Qanah FC", "بترول أسيوط": "Petrol Asyut", "أبو قير للأسمدة": "Abo Qir Semad",
    "الجونة": "El Gounah",
}
SS_STOP = {"fc", "sc", "cf", "afc", "ac", "club", "cd", "ca", "ss", "as", "us",
           "ud", "sd", "bk", "if", "ff", "cs", "sv", "vfl", "vfb", "tsg", "fsv",
           "spvgg", "ii", "1", "1899", "05", "04"}

def ss_get(path):
    req = urllib.request.Request(SS_BASE + path, headers=SS_UA)
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.loads(r.read().decode("utf-8", "replace"))

def ss_name(s):
    """Comparable team name: ASCII-folded, no club suffixes."""
    toks = [t for t in norm(s).split() if t not in SS_STOP]
    return " ".join(toks)

def ss_sim(a, b):
    if not a or not b:
        return 0.0
    if a == b:
        return 1.0
    ta, tb = set(a.split()), set(b.split())
    if ta and tb and (ta <= tb or tb <= ta):
        return 0.9
    inter = len(ta & tb)
    if not inter:
        return 0.0
    return 0.6 if inter / float(len(ta | tb)) >= 0.4 else 0.0

def cairo_day(iso):
    try:
        d = datetime.fromisoformat(str(iso).replace("Z", "+00:00"))
        if d.tzinfo is None:
            d = d.replace(tzinfo=timezone.utc)
        return d.astimezone(CAIRO).date().isoformat()
    except Exception:
        return ""

def ss_games(days_past=None, days_future=None):
    """Games of our competitions in the window, keyed by 365Scores game id."""
    days_past = PAST if days_past is None else days_past
    days_future = FUT if days_future is None else days_future
    wanted = set(c for v in SS_COMPS.values() for c in v)
    out = {}
    d0 = (NOW - timedelta(days=days_past)).date()
    d1 = (NOW + timedelta(days=days_future)).date()
    d = d0
    while d <= d1:
        e = d  # one day per request: the schedule endpoint caps out around 850 games
        url = ("games/allscores/?appTypeId=5&langId=1&timezoneName=Africa/Cairo"
               "&userCountryId=131&sports=1&startDate=%s&endDate=%s&withTVNetworks=true"
               % (d.strftime("%d/%m/%Y"), e.strftime("%d/%m/%Y")))
        try:
            js = ss_get(url)
        except Exception:
            js = {}
        for g in js.get("games") or []:
            cid = g.get("competitionId")
            if cid not in wanted or not g.get("id"):
                continue
            out[g["id"]] = {
                "id": g["id"], "comp": cid,
                "day": cairo_day(g.get("startTime")),
                "home": ss_name((g.get("homeCompetitor") or {}).get("name")),
                "away": ss_name((g.get("awayCompetitor") or {}).get("name")),
                "has_tv": bool(g.get("hasTVNetworks")),
                "tv": [],
            }
        d = e + timedelta(days=1)
    return out

def ss_tv(games, back=5, ahead=18, cap=260):
    """Channel names for games in the near window (365Scores only returns the
    list on the game endpoint, not on the schedule)."""
    lo = (NOW - timedelta(days=back)).date().isoformat()
    hi = (NOW + timedelta(days=ahead)).date().isoformat()
    todo = [g for g in games.values() if g["has_tv"] and lo <= g["day"] <= hi]
    todo.sort(key=lambda g: g["day"])
    todo = todo[:cap]

    def one(g):
        try:
            js = ss_get("game/?gameId=%s&langId=1&timezoneName=Africa/Cairo&userCountryId=131" % g["id"])
            names = [(t or {}).get("name") for t in ((js.get("game") or {}).get("tvNetworks") or [])]
            g["tv"] = [n for n in names if n]
        except Exception:
            g["tv"] = []

    try:
        from concurrent.futures import ThreadPoolExecutor
        with ThreadPoolExecutor(max_workers=6) as ex:
            list(ex.map(one, todo))
    except Exception:
        for g in todo:
            one(g)
            time.sleep(0.15)
    return sum(1 for g in todo if g["tv"])

def ss_attach(data, games):
    """Attach the 365Scores id (and channel list when it has one) to each match."""
    by_comp = {}
    for g in games.values():
        by_comp.setdefault(g["comp"], []).append(g)
    linked = with_tv = 0
    for lg, league in (data.get("leagues") or {}).items():
        cids = SS_COMPS.get(lg)
        if not cids:
            continue
        cand = [g for c in cids for g in (by_comp.get(c) or [])]
        # score every (match, game) pair on the same day, then assign greedily:
        # inside one competition a team plays once, so a single exact team name
        # plus the right day is enough to identify the fixture.
        pairs = []
        for mi, m in enumerate(league.get("matches") or []):
            day = cairo_day(m.get("date"))
            if not day:
                continue
            ht = data["teams"].get(m.get("home") or "") or {}
            at = data["teams"].get(m.get("away") or "") or {}
            hn = ss_name(ht.get("en") or SS_EGY.get(m.get("home_ar") or "", "") or m.get("home_ar") or "")
            an = ss_name(at.get("en") or SS_EGY.get(m.get("away_ar") or "", "") or m.get("away_ar") or "")
            if not hn or not an:
                continue
            dnum = datetime.strptime(day, "%Y-%m-%d").toordinal()
            for g in cand:
                if abs(dnum - datetime.strptime(g["day"], "%Y-%m-%d").toordinal()) > 1:
                    continue
                sc = ss_sim(hn, g["home"]) + ss_sim(an, g["away"])
                if sc >= 1.0:
                    pairs.append((sc, mi, g))
        pairs.sort(key=lambda p: -p[0])
        used_m, used_g = set(), set()
        for sc, mi, g in pairs:
            if mi in used_m or g["id"] in used_g:
                continue
            used_m.add(mi)
            used_g.add(g["id"])
            m = league["matches"][mi]
            m["ss"] = g["id"]
            linked += 1
            if g.get("tv"):
                m["tv"] = g["tv"]
                with_tv += 1
    return linked, with_tv

def load_prev_data():
    try:
        with open("data.json", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}

ESPN_LEAGUES = (
    ("eng", "eng.1"),
    ("esp", "esp.1"),
    ("ita", "ita.1"),
    ("ger", "ger.1"),
    ("fra", "fra.1"),
    ("ksa", "ksa.1"),
    ("ucl", "uefa.champions"),
    ("uel", "uefa.europa"),
    ("uecl", "uefa.europa.conf"),
    ("caf", "caf.champions"),
    ("ccaf", "caf.confed"),
)

# per-team news only for these leagues (keeps the cron run fast)
NEWS_TEAM_LEAGUES = {"eng", "esp", "ita", "ger", "fra", "ksa", "egy", "ucl", "uel"}

NAME_CACHE = {}
for _lg in (load_prev_data().get("leagues") or {}).values():
    for _r in (_lg.get("scorers") or []):
        if _r.get("aid") and _r.get("n"):
            NAME_CACHE[_r["aid"]] = {"n": _r["n"], "sn": _r.get("sn") or "",
                                     "t": _r.get("t") or "", "lg": _r.get("lg") or ""}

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
                "lgs": [lgkey], "logo": info.get("logo") or CREST_OVERRIDE.get(key),
                "espn_id": info.get("espn_id"),
            }

    for key, code in ESPN_LEAGUES:
        try:
            matches, teams = espn_matches(code)
            standings = espn_standings(code)
            form = compute_form(matches)
            for row in standings:
                f2 = form.get(row["team"], "")
                if len(f2) > len(row.get("form") or ""):
                    row["form"] = f2
            data["leagues"][key] = {
                "matches": matches, "standings": standings,
                "analysis": analyze(matches, standings, BIG.get(key, set())),
            }
            try:
                data["leagues"][key]["scorers"] = espn_leaders(code, NAME_CACHE)
            except Exception as e:
                errors.append("scorers %s: %s" % (key, e))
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
            f2 = form.get(row["team"], "")
            if len(f2) > len(row.get("form") or ""):
                row["form"] = f2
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

    # channels per match + live game ids (365Scores, MENA listings)
    try:
        games = ss_games()
        n_tv = ss_tv(games)
        linked, with_tv = ss_attach(data, games)
        print("365scores: %d games, %d channel lists, %d matches linked (%d with channels)"
              % (len(games), n_tv, linked, with_tv))
    except Exception as e:
        errors.append("365scores: %s" % e)

    def league_names(k):
        return {t["ar"] for t in data["teams"].values() if k in t.get("lgs", []) and t.get("ar")}
    for k, q, d in (("eng", "الدوري الإنجليزي", "3d"), ("esp", "الدوري الإسباني", "3d"),
                    ("ita", "الدوري الإيطالي", "3d"), ("ger", "الدوري الألماني", "3d"),
                    ("fra", "الدوري الفرنسي", "3d"), ("ksa", "الدوري السعودي", "3d"),
                    ("egy", "الدوري المصري", "3d"), ("ucl", "دوري أبطال أوروبا", "4d"),
                    ("uel", "الدوري الأوروبي", "4d"), ("uecl", "دوري المؤتمر الأوروبي", "4d"),
                    ("caf", "دوري أبطال أفريقيا", "5d"),
                    ("ccaf", "كأس الكونفدرالية الأفريقية", "5d")):
        data["news"][k] = clean_news(gnews(q, days=d, limit=25), league_names(k), 10)

    # per-team news (one attempt each so throttling cannot stall the run)
    for nm, t in data["teams"].items():
        if FAST and len(data["team_news"]) >= 8:
            break
        if not set(t.get("lgs", [])) & NEWS_TEAM_LEAGUES:
            continue
        q = t["ar"] or t["en"]
        if not q:
            continue
        data["team_news"][nm] = clean_news(gnews('"%s"' % q, days="4d", limit=15, attempts=1), {q}, 5)
        time.sleep(0.3)

    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import crests as _crests
        _crests.localize(data)
    except Exception as e:
        errors.append("crests: %s" % e)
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
