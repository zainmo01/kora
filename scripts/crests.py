"""Self-host team crests: download each remote logo once into crests/ and point data.json at the local copy,
so the site does not depend on third-party image hosts. Falls back to the remote URL if a download fails."""
import hashlib, json, os, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "crests")
UA = {"User-Agent": "Mozilla/5.0 (compatible; hatef-bot/1.0; +https://zainmo01.github.io/kora/)"}
MAXB = 6_000_000

def _fetch_url(u):
    # ESPN crests come as 500px PNGs (~35 KB); its image combiner gives a 128px copy (~6 KB).
    if u.startswith("https://a.espncdn.com/i/") and "/combiner/" not in u:
        path = urllib.parse.urlparse(u).path
        return "https://a.espncdn.com/combiner/i?img=%s&w=128&h=128" % path
    return u

def _ext(ct, u):
    ct = (ct or "").lower()
    if "png" in ct: return ".png"
    if "jpeg" in ct or "jpg" in ct: return ".jpg"
    if "webp" in ct: return ".webp"
    if "svg" in ct: return ".svg"
    return os.path.splitext(urllib.parse.urlparse(u).path)[1].lower() or ".png"

def _get(u):
    key = hashlib.sha1(u.encode()).hexdigest()[:12]
    for ex in (".png", ".jpg", ".webp", ".svg"):
        if os.path.exists(os.path.join(DIR, key + ex)):
            return u, "crests/" + key + ex
    for src in (_fetch_url(u), u):
        try:
            req = urllib.request.Request(src, headers=UA)
            with urllib.request.urlopen(req, timeout=20) as r:
                b = r.read(MAXB + 1)
                ct = r.headers.get("Content-Type", "")
            if not b or len(b) > MAXB or not ct.lower().startswith("image/"):
                continue
            name = key + _ext(ct, src)
            if not name.endswith(".svg"):
                try:  # shrink to 128px so the site stays light
                    import io
                    from PIL import Image
                    im = Image.open(io.BytesIO(b)); im.thumbnail((128, 128))
                    if im.mode not in ("RGBA", "RGB", "P"): im = im.convert("RGBA")
                    buf = io.BytesIO(); im.save(buf, "PNG", optimize=True); b = buf.getvalue()
                    name = key + ".png"
                except Exception:
                    pass
            with open(os.path.join(DIR, name), "wb") as f:
                f.write(b)
            return u, "crests/" + name
        except Exception:
            continue
    return u, None

def localize(data):
    os.makedirs(DIR, exist_ok=True)
    urls = set()
    for t in data.get("teams", {}).values():
        if (t.get("logo") or "").startswith("http"): urls.add(t["logo"])
    for lg in data.get("leagues", {}).values():
        for r in (lg.get("scorers") or []):
            if isinstance(r, dict) and (r.get("lg") or "").startswith("http"): urls.add(r["lg"])
        for r in (lg.get("standings") or []):
            if isinstance(r, dict) and (r.get("logo") or "").startswith("http"): urls.add(r["logo"])
    with ThreadPoolExecutor(max_workers=8) as ex:
        m = {u: p for u, p in ex.map(_get, sorted(urls)) if p}
    for t in data.get("teams", {}).values():
        if t.get("logo") in m: t["logo"] = m[t["logo"]]
    for lg in data.get("leagues", {}).values():
        for r in (lg.get("scorers") or []):
            if isinstance(r, dict) and r.get("lg") in m: r["lg"] = m[r["lg"]]
        for r in (lg.get("standings") or []):
            if isinstance(r, dict) and r.get("logo") in m: r["logo"] = m[r["logo"]]
    # drop crests no longer referenced
    used = set(os.path.basename(p) for p in m.values())
    keep = set(os.path.basename(v) for t in data.get("teams", {}).values() for v in [t.get("logo") or ""])
    return len(urls), len(m)

if __name__ == "__main__":
    p = os.path.join(ROOT, "data.json")
    d = json.load(open(p, encoding="utf-8"))
    print(localize(d))
    json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
