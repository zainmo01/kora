ix=open('index.html').read()
a0='const isFav=n=>FAV.includes(n);'
b0='const isFav=n=>FAV.includes(n)||(window.FANX&&FANX.teams().indexOf(n)>=0);'
assert ix.count(a0)==1,(0,ix.count(a0))
ix=ix.replace(a0,b0)
a1="  it.sort((a,b)=>new Date(b.published||0)-new Date(a.published||0));\n  document.getElementById('news').innerHTML="
b1="  it.sort((a,b)=>new Date(b.published||0)-new Date(a.published||0));\n  it.sort((a,b)=>{const fa=isFav(a.team||newsTeam(a.title)||'~')?0:1,fb=isFav(b.team||newsTeam(b.title)||'~')?0:1;return fa-fb});\n  document.getElementById('news').innerHTML="
assert ix.count(a1)==1,(1,ix.count(a1))
ix=ix.replace(a1,b1)
a2='<script src="profiles.js"></script>'
b2='<script src="fan.js?v=1"></script>'
assert ix.count(a2)==1,(2,ix.count(a2))
ix=ix.replace(a2,b2)
open('index.html','w').write(ix)
print('fan patches ok')
