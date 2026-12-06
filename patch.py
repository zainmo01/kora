import sys
def rw(p,a,b,n=1):
    s=open(p,encoding='utf-8').read()
    if s.count(a)!=n: sys.exit(p+' needle')
    open(p,'w',encoding='utf-8').write(s.replace(a,b))
rw('index.html','skin.css?v=26','skin.css?v=27',2)
rw('sw.js','hatef-v110','hatef-v111')
c=open('skin.css',encoding='utf-8').read()
c=c+"\n/* header stays visible on every screen */\n"
c=c+":root{--hdr-h:62px}\n"
c=c+"@media(min-width:900px){:root{--hdr-h:82px}}\n"
c=c+"body:has(.screen.on) header{z-index:100}\n"
c=c+"body:has(.screen.on) .screen{top:var(--hdr-h)}\n"
open('skin.css','w',encoding='utf-8').write(c)
print('patched ok')
