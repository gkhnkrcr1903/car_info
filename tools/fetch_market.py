"""OtoKarar ilan endeksinden model/yıl bazında ikinci el medyan fiyatlarını çeker -> data/market.json
Kullanım: python tools/fetch_market.py  (sıralı istek, 1.2 sn arayla)"""
import json, re, html, time, sys, urllib.request, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
models = json.load(open(sys.argv[1], encoding='utf-8'))
OVR = {"fiat-punto":["punto","grande-punto"],"dacia-sandero":["sandero","sandero-stepway"],"hyundai-accent":["accent-blue","accent-era","accent"],
 "citroen-c4":["c4"],"citroen-celysee":["c-elysee"],"mazda-3":["3","mazda-3"],"fiat-fiorino":["fiorino","fiorino-combi"],"peugeot-rifter":["rifter","partner-tepee","partner"],
 "ford-courier":["tourneo-courier","courier"],"ford-connect":["tourneo-connect","connect"],"chery-tiggo7":["tiggo-7-pro","tiggo-7"],"chery-tiggo8":["tiggo-8-pro","tiggo-8"],
 "togg-t10x":["t10x"],"citroen-c5ac":["c5-aircross"],"opel-grandland":["grandland-x","grandland"],"opel-mokka":["mokka","mokka-x"],"seat-leon":["leon"],"seat-ibiza":["ibiza"],"seat-arona":["arona"],"seat-ateca":["ateca"],"togg-t10f":["t10f"],"mercedes-cla":["cla","cla-serisi"],"skoda-rapid":["rapid"],"chevrolet-aveo":["aveo"],"toyota-yaris-cross":["yaris-cross"],"mazda-cx5":["cx-5"],"bmw-x3":["x3"]}
BR = {"Škoda":"skoda","Citroën":"citroen","Mercedes-Benz":"mercedes-benz"}
TR = str.maketrans("çğıöşüÇĞİÖŞÜšë","cgiosuCGIOSUse")
def slug(x): return re.sub(r'[^a-z0-9]+','-',x.translate(TR).lower()).strip('-')
def get(u, tries=3):
    for i in range(tries):
        r = _get(u)
        if r: return r
        time.sleep(4 + i * 4)
    return None
def _get(u):
    req = urllib.request.Request(u, headers={"User-Agent":"Mozilla/5.0 (car-info price calibration)"})
    try:
        with urllib.request.urlopen(req, timeout=25) as r: return r.read().decode('utf-8','ignore')
    except Exception as e: return None
def text(s):
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S); t=html.unescape(re.sub(r'<[^>]+>',' ',t)); return re.sub(r'\s+',' ',t)
def clean(n):
    n=n.strip(); m=re.search(r'\d\.\d.*$',n)
    if m: return m.group(0)
    w=n.replace('—','').split()
    return w[-1] if w and re.search(r'\d',w[-1]) else ' '.join(w[-2:])
num=lambda s:int(s.replace('.',''))
mp = os.path.join(ROOT,'data','market.json')
old = json.load(open(mp,encoding='utf-8'))['models'] if os.path.exists(mp) and '--merge' in sys.argv else {}
out = dict(old)
for m in models:
    b = BR.get(m['brand'], slug(m['brand']))
    base = slug(m['model'].replace(' Sedan','').split(' / ')[0])
    cands = OVR.get(m['id'], []) + [base, base.split('-')[0]]
    seen=set(); got=None
    for c in cands:
        if c in seen: continue
        seen.add(c); u=f"https://otokarar.net/model/{b}/{c}"
        s=get(u); time.sleep(2)
        if not s: continue
        t=text(s)
        yrs=re.findall(r'(\d{4}) (\d+) versiyon · ortanca ([\d.]+) TL ([\d.]+) TL – ([\d.]+) TL',t)
        if yrs:
            km={y:int(k.replace('.','')) for y,_,k in re.findall(r'(\d{4}) ([\d.]+) (\d[\d.]*) bin km',t)}
            eng=[{"name":clean(nm),"fuel":fu,"trans":tr,"from":int(y1),"to":int(y2),"lo":num(lo),"hi":num(hi),"n":num(n)}
                 for nm,fu,tr,y1,y2,lo,hi,n in re.findall(r'((?:[\w\-\.\/]+ ){1,5}?)(Benzin\+LPG|Benzin|Dizel|Hibrit|Elektrik|Plug-in Hibrit) (Manuel|Otomatik|Yarı Otomatik) (\d{4})–(\d{4}) ([\d.]+) TL – ([\d.]+) TL \d+/100 ([\d.]+)',t.split('MODEL YILLARI')[0])]
            got={"url":u,"engines":eng,"years":{y:{"med":num(md),"lo":num(lo),"hi":num(hi),"n":int(n),**({"km":km[y]*1000} if y in km else {})} for y,n,md,lo,hi in yrs}}
            break
    out[m['id']]=got
    print(m['id'], 'OK '+got['url'] if got else 'YOK', flush=True)
json.dump({"source":"OtoKarar İlan Endeksi (otokarar.net) – hasarsız isteme fiyatı medyanları","asOf":time.strftime('%Y-%m-%d'),"models":{k:v for k,v in out.items() if v}},
          open(os.path.join(ROOT,'data','market.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
