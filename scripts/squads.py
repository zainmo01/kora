import json,urllib.request,urllib.parse,sys,time
from concurrent.futures import ThreadPoolExecutor
H={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) kora-site/2.0','Accept':'application/json'}
B='https://webws.365scores.com/web/'
def get(p,tries=3):
    for i in range(tries):
        try:
            return json.loads(urllib.request.urlopen(urllib.request.Request(B+p,headers=H),timeout=25).read())
        except Exception as e:
            time.sleep(1+i)
    return None
D=json.load(open('data.json',encoding='utf-8'))
teams=set(D.get('teams',{}).keys())
try: prev=json.load(open('teamids.json',encoding='utf-8'))
except Exception: prev={}
ids={k:v for k,v in prev.items() if k in teams}
need=teams-set(ids)
games={}
for lk,l in D['leagues'].items():
    for m in l.get('matches',[]):
        if m.get('ss'):games.setdefault(m['ss'],m)
def norm(s):return ''.join(c for c in (s or '').lower() if c.isalnum())
def one(item):
    gid,m=item
    if not ({m['home'],m['away']}&need):return
    j=get('game/?appTypeId=5&langId=1&timezoneName=Africa/Cairo&userCountryId=21&gameId=%s'%gid)
    g=(j or {}).get('game')
    if not g:return
    h,a=g['homeCompetitor'],g['awayCompetitor']
    hn,an=m['home'],m['away']
    eh=norm((D['teams'].get(hn) or {}).get('en'));ea=norm((D['teams'].get(an) or {}).get('en'))
    swap=False
    if eh and ea and norm(a['name']) and (eh in norm(a['name']) or norm(a['name']) in eh) and not (eh in norm(h['name']) or norm(h['name']) in eh):swap=True
    if swap:h,a=a,h
    if hn in need:ids[hn]=h['id']
    if an in need:ids[an]=a['id']
items=list(games.items())
with ThreadPoolExecutor(max_workers=6) as ex:
    list(ex.map(one,items))
json.dump(ids,open('teamids.json','w',encoding='utf-8'),ensure_ascii=False,sort_keys=True)
byid={}
for n,i in ids.items():byid.setdefault(i,[]).append(n)
cids=sorted(byid)
POS={'Goalkeeper':'G','Defender':'D','Midfielder':'M','Attacker':'F','Forward':'F'}
out={}
def chunk(c):
    j=get('squads/?appTypeId=5&langId=1&timezoneName=Africa/Cairo&userCountryId=21&competitors='+','.join(str(x) for x in c))
    for s in (j or {}).get('squads',[]):
        rows=[]
        for a in s.get('athletes',[]):
            rows.append([a['id'],a.get('name',''),a.get('jerseyNum') or '',POS.get((a.get('position') or {}).get('name'),''),a.get('age') or '',a.get('imageVersion') or 0])
        if rows:
            for n in byid.get(s['competitorId'],[]):out[n]=rows
cs=[cids[i:i+10] for i in range(0,len(cids),10)]
with ThreadPoolExecutor(max_workers=4) as ex:
    list(ex.map(chunk,cs))
if len(out)>=20:
    json.dump(out,open('squads.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('teams',len(teams),'mapped',len(ids),'squads',len(out),file=sys.stderr)
missing=[t for t in teams if t not in out][:15];print('missing',missing,file=sys.stderr)
