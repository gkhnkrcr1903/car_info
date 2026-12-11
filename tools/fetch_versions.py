"""OtoKarar model-yıl sayfalarından tüm versiyonları (motor, paket, beygir, şanzıman, yakıt, kasa, ilan fiyatı) çeker
-> data/versions.json : { models: { id: { yıl: [[motorSlug, paket, hp, şanzıman, yakıt, kasa, fiyat], ...] } } }
Kullanım: python tools/fetch_versions.py   (tüm modeller ve yıllar, sıralı, ~1 sn arayla; kaldığı yerden devam eder)"""
import json, re, time, os, html, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MP = os.path.join(ROOT, 'data', 'market.json'); VP = os.path.join(ROOT, 'data', 'versions.json')
def get(u):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (car-info version calibration)"}), timeout=25) as r:
                return r.read().decode('utf-8', 'ignore')
        except Exception: time.sleep(4 + 4 * i)
    return None
ROW = re.compile(r'<a class="mh-tr" role="row" href="/model/[^/]+/[^/]+/([^/]+)/[^"]+">(.*?)</a>', re.S)
def rows(s):
    out = []
    for eng, body in ROW.findall(s):
        b = re.sub(r'<!-- -->', '', body)
        nm = re.search(r'class="mh-td-name">([^<]+)(?:<em>([^<]*)</em>)?', b); meta = re.search(r'class="mh-td-meta">([^<]+)', b); pr = re.search(r'class="mh-td-price">([\d.]+) TL', b)
        if not (nm and meta and pr): continue
        hp = None if re.search(r'\d+\s*-\s*\d+', nm.group(2) or '') else re.search(r'(\d+)', nm.group(2) or '');  # aralık (76 - 100 HP) ise beygir bilinmiyor m = [x.strip() for x in html.unescape(meta.group(1)).split('·')]
        out.append([eng, re.sub(r'\s+', ' ', html.unescape(nm.group(1))).strip(), int(hp.group(1)) if hp else 0, m[0], m[1] if len(m) > 1 else '', m[2] if len(m) > 2 else '', int(pr.group(1).replace('.', ''))])
    return out
M = json.load(open(MP, encoding='utf-8'))['models']
V = json.load(open(VP, encoding='utf-8')) if os.path.exists(VP) else {"models": {}}
for k, m in M.items():
    d = V['models'].setdefault(k, {})
    for y in sorted(m['years']):
        if y in d: continue
        s = get(m['url'] + '/' + y); time.sleep(1)
        if s: d[y] = rows(s)
    print(k, sum(len(x) for x in d.values()), flush=True)
    V['asOf'] = time.strftime('%Y-%m-%d')
    json.dump(V, open(VP, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
