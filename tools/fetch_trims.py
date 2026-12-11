"""OtoKarar model-yıl sayfalarındaki versiyon (paket) fiyatlarından paket fiyat farklarını hesaplar -> data/market.json içine models[id].trims
Fark = versiyon fiyatı / aynı motor+yakıt+şanzıman grubundaki fiyatların medyanı (motor etkisi ayıklanır).
Kullanım: python tools/fetch_trims.py [yıl sayısı/model, vars. 4]"""
import json, html, re, time, sys, os, urllib.request, statistics as st
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MP = os.path.join(ROOT, 'data', 'market.json')
NY = int(sys.argv[1]) if len(sys.argv) > 1 else 4
def get(u):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (car-info trim calibration)"}), timeout=25) as r:
                return r.read().decode('utf-8', 'ignore')
        except Exception: time.sleep(4 + 4 * i)
    return None
ROW = re.compile(r'<a class="mh-tr" role="row" href="/model/[^/]+/[^/]+/([^/]+)/[^"]+">(.*?)</a>', re.S)
def rows(s):
    out = []
    for eng, body in ROW.findall(s):
        b = re.sub(r'<!-- -->', '', body)
        nm = re.search(r'class="mh-td-name">([^<]+)', b); meta = re.search(r'class="mh-td-meta">([^<]+)', b); pr = re.search(r'class="mh-td-price">([\d.]+) TL', b)
        if not (nm and meta and pr): continue
        m = [x.strip() for x in meta.group(1).split('·')]
        out.append((eng, nm.group(1).strip(), m[0], m[1] if len(m) > 1 else '', int(pr.group(1).replace('.', ''))))
    return out
J = json.load(open(MP, encoding='utf-8'))
for k, m in J['models'].items():
    yrs = sorted(m['years'].items(), key=lambda x: -x[1]['n'])[:NY]
    ratios = {}
    for y, _ in yrs:
        s = get(m['url'] + '/' + y); time.sleep(2)
        if not s: continue
        rs = rows(s); groups = {}
        for e, t, tr, fu, p in rs: groups.setdefault((e, tr, fu), []).append(p)
        for e, t, tr, fu, p in rs:
            g = groups[(e, tr, fu)]
            if len(set(g)) < 2: continue          # tek fiyatlı grup bilgi vermez
            name = re.sub(r'\s+', ' ', html.unescape(t))
            ratios.setdefault(name, {"r": [], "y": set()})
            ratios[name]["r"].append(p / st.median(g)); ratios[name]["y"].add(int(y))
    m['trims'] = {n: {"r": round(st.median(v["r"]), 3), "n": len(v["r"]), "from": min(v["y"]), "to": max(v["y"])} for n, v in ratios.items() if len(v["r"]) >= 1}
    print(k, len(m['trims']), flush=True)
J['trimsAsOf'] = time.strftime('%Y-%m-%d')
json.dump(J, open(MP, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
