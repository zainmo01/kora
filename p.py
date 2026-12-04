
import sys
ix=open('index.html').read()
a="if(m.venue)chips+='<span class=\"chip\">'+esc(m.venue)+'</span>';"
b="if(m.venue)chips+='<span class=\"chip\">'+esc(m.venue)+(m.vcountry?' · '+esc(window.VCAR?VCAR(m.vcountry):m.vcountry):'')+'</span>';"
assert ix.count(a)==1; ix=ix.replace(a,b)
a2="  let h='<div class=\"scorebox\">"
b2=("  let tvln='';if(!done){const tvs=(m.tv||[]).filter(Boolean);"
    "tvln='<div style=\"margin:0 0 8px;padding:9px 12px;background:var(--card);border:1px solid var(--line);font-size:13px;font-weight:700\">'+(tvs.length?'القناة: '+esc(tvs.join(' · ')):'القناة الناقلة: لسه مش معلنة')+'</div>'}\n"
    "  let h=tvln+'<div class=\"scorebox\">")
assert ix.count(a2)==1; ix=ix.replace(a2,b2)
assert ix.count('stage.js?v=1')==1; ix=ix.replace('stage.js?v=1','stage.js?v=2')
open('index.html','w').write(ix)

up=open('scripts/update.py').read()
u1='        vowner = venue_owner(venue, tkey(hn), tkey(an))'
assert up.count(u1)==1
up=up.replace(u1, u1+'\n        vaddr = (comp.get("venue") or {}).get("address") or {}')
u2='            "venue_owner": vowner,'
assert up.count(u2)==1
up=up.replace(u2, u2+'\n            "vcity": vaddr.get("city") or "",\n            "vcountry": vaddr.get("country") or "",',1)
open('scripts/update.py','w').write(up)
print('patched ok')

