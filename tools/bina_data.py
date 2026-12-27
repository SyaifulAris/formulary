#!/usr/bin/env python3
"""Bina site/data/ubat.js daripada formulary.db (repo asal ihsanmyhealth-art/formulary).

Guna: python3 tools/bina_data.py formulary.db site/data/ubat.js

Apa yang dibuat:
 - ambil HDOK, HRPB dan HTAA sahaja; HPJB (entri bercampur) dan MSF (hak cipta) ditinggalkan
 - cantum baris jadual yang terputus antara muka surat
 - buang pendua, kemaskan jarak dan sengkang
 - asingkan jenama mengikut bentuk dos supaya jenama tablet tidak muncul pada suntikan
 - kumpulkan ubat yang sama antara hospital, dan tandakan entri yang dosnya janggal
"""
import sqlite3, json, re, sys, html, collections, datetime

HOSP = ('HDOK', 'HRPB', 'HTAA')
CAT = r'(?:A\*|A/KK|A|B|C\+|C)'

def rapi(t):
    t = html.unescape(t).replace('\u00a0', ' ').replace('\u2010', '-').replace('\u2011', '-').replace('\u00ad', '').replace('\ufeff', '')
    t = re.sub(r'-\s*\n\s*', '-', t)
    return re.sub(r'\s+', ' ', t).strip()

# Lajur sempit dalam PDF memecahkan perkataan: "Ophthalmo logy" -> "Ophthalmology"
PECAH = ['ophthalmology', 'dermatology', 'nephrology', 'psychiatric', 'psychiatry', 'gastroenterology', 'pediatric', 'paediatric',
         'reproductive', 'hematology', 'haematology', 'respiratory', 'gynecology', 'gynaecology', 'anaesthesiology', 'anesthesiology',
         'rehabilitation', 'urology', 'geriatric', 'neurology', 'oncology', 'cardiology', 'discipline', 'toxicologist', 'rheumatology',
         'endocrinology', 'obstetrics', 'infectious', 'orthopedic', 'orthopaedic', 'emergency', 'radiology', 'palliative', 'otorhinolaryngology',
         'hydrochlorothiazide', 'hydroxyprogesterone', 'mononitrate', 'injection', 'infusion', 'cartridge', 'release', 'potassium', 'valsartan', 'inhalation', 'suspension', 'solution', 'medicine']
PECAH_RX = [(re.compile(r'(?<![A-Za-z])' + r'\s?'.join(w) + r'(?![A-Za-z])', re.I), w) for w in PECAH]
KOSA = set()
def sambung(n):
    """Nama HTAA dipecah pada 15 aksara oleh lajur PDF: cantum jika gabungannya wujud dalam formulari lain."""
    w = n.split(' '); o = []
    for x in w:
        if o:
            g = re.sub(r'[^a-z]', '', (o[-1] + x).lower()); a = re.sub(r'[^a-z]', '', o[-1].lower()); b = re.sub(r'[^a-z]', '', x.lower())
            if re.fullmatch(r'[A-Za-z]+,?', x) and x[0].islower() and re.search(r'[a-z]$', o[-1]) and ((g in KOSA and (a not in KOSA or b not in KOSA) and b not in ('and', 'with', 'in', 'for')) or (len(o[-1]) >= 11 and x == 'e')):
                o[-1] += x; continue
        o.append(x)
    return ' '.join(o)
def cantum(t):
    for rx, w in PECAH_RX:
        t = rx.sub(lambda m: m.group(0) if ' ' not in m.group(0) else re.sub(r'\s', '', m.group(0)), t)
    return t

BENTUK = [  # turutan penting: bentuk khusus dahulu
    ('inhaler', r'inhal|nebuli[sz]|respules?|turbuhaler|accuhaler|evohaler|rotacap'),
    ('mata', r'\beye\b|ophthalm|intravitreal'), ('telinga', r'\bear\b|\botic\b'), ('hidung', r'nasal|\bnose\b'),
    ('supositori', r'suppositor|pessar|enema|vaginal|rectal|intrauterine'), ('tampalan', r'patch|transdermal|plaster'),
    ('suntikan', r'inject|\binj\b|infusion|\bvial\b|ampoule|\bamp\b|prefilled|pre-filled|syringe|intravenous|\biv\b|\bi\.v|\bvaccine\b|cartridge|penfill|flexpen|powder for concentrate|immunoglobulin'),
    ('luaran', r'cream|ointment|\bgel\b|lotion|shampoo|liniment|jelly|topical|paste\b|dusting|mouthwash|gargle|scrub|\boil\b|paint\b|spray|lozenge'),
    ('cecair', r'syrup|suspension|elixir|oral sol|\bdrops?\b|liquid|linctus|mixture|oral liquid|drink'),
    ('tablet', r'tablet|caplet|\btabs?\b'), ('kapsul', r'capsule|softgel|\bcaps?\b'),
    ('serbuk', r'powder|granules|sachet'), ('larutan', r'solution'), ('gas', r'\bgas\b'), ('gula-gula', r'\bgum\b'),
]
def bentuk(n, jenama=False):
    n = n.lower()
    if re.search(r'oral (suspension|solution|liquid|powder)|(suspension|solution) for oral|for oral suspension', n): return 'cecair'
    for k, rx in BENTUK:
        if re.search(rx, n): return k
    return '' if jenama else 'lain'

SETARA = [(r'hydrochloride', 'hcl'), (r'sulfate', 'sulphate'), (r'acyclovir', 'aciclovir'), (r'lidocaine', 'lignocaine'), (r'ferrous sulphate', 'ferrous sulphate'),
          (r'\band\b|&|\+|/(?=[a-z]{4})', ' '), (r'gram\b', 'g'), (r'\bmicrograms?\b', 'mcg'), (r'\bunits?\b', 'iu'), (r'\biu\b', 'iu'),
          (r'\btablets\b', 'tablet'), (r'\bcapsules\b', 'capsule'), (r'\binjections\b', 'injection'), (r'\bfilm.?coated\b', '')]
def kunci(n):
    n = n.lower().replace(',', '') if re.search(r'\d,\d{3}', n) else n.lower()
    for a, b in SETARA: n = re.sub(a, b, n)
    n = re.sub(r'(\d)\s+(mg|mcg|g|ml|iu|%|mmol)', r'\1\2', n)
    n = re.sub(r'(\d)(mg|mcg|g|ml|iu)(tablet|capsule|injection)', r'\1\2 \3', n)
    n = re.sub(r'[^a-z0-9.%/ ]', ' ', n)
    return ' '.join(n.split())
def generik(n):
    """Nama generik tanpa kekuatan dan bentuk."""
    n = re.split(r'\s(?=\d)|\s\(|,\s*(?=\d)', n)[0]
    n = re.sub(r'\b(tablets?|capsules?|injection|infusion|cream|ointment|gel|lotion|syrup|suspension|solution|liquid|powder|drops?|eye|ear|oral|spray|inhaler|for|concentrate)\b.*$', '', n, flags=re.I) or n
    return re.sub(r'\s+', ' ', n).strip(' ,-&') or n

def kekuatan(t):
    return {re.sub(r'\s', '', m).lower() for m in re.findall(r'\d+(?:\.\d+)?\s?(?:mg|mcg|g|iu|%)(?![a-z])', t.lower())}


# Kumpulan ATC aras pertama bagi ubat yang tiada kod MDC dalam HDOK
ATC1 = {k: L for L, ks in {
 'A': 'sodium@alginate sodium@picosulfate, acarbose aprepitant dexlansoprazole lansoprazole empagliflozin meclozine salicylazosulphapyridine riboflavine vitamin pre/post',
 'B': 'apixaban edoxaban prasugrel ticagrelor ticlopidine tirofiban idarucizumab ringers cardioplegia continuous methoxy',
 'C': 'clonidine sodium@nitroprusside bosentan fenofibrate flecainide hydrochlorothiazide minoxidil pravastatin sacubitril sacubitril/valsartan sotalol telmisartan isosorbide-5-mononitrate',
 'D': 'acitretin adapalene amorolfine azelaic benzoyl coal dupilumab imiquimod isotretinoin methoxsalen pimecrolimus sunscreen terbinafine thymol benzoin',
 'G': 'atosiban carbetocin? cetrorelix cimicifuga cyproterone follitropin gemeprost menotrophin progesterone propiverine sildenafil trospium urofollitropin medroxyprogesterone hydroxyprogesterone',
 'H': 'calcitonin carbetocin cinacalcet lanreotide methylprednisolone somatropin terlipressin tetracosactrin synthetic',
 'J': 'abacavir atazanavir bcg caspofungin ceftolozane daclatasvir diphtheria diphtheria, ertapenem fosfomycin ganciclovir influenza linezolid measles, minocycline nevirapine palivizumab posaconazole ravidasvir ribavirin ritonavir sofosbuvir sulphamethoxazole telbivudine tetracycline valganciclovir varicella voriconazole clofazimine immunoglobulin haemato neuro anti',
 'L': 'abiraterone actinomycin adalimumab afatinib all-trans antilymphocyte/ antithymocyte arsenic azacitidine baricitinib bendamustine bortezomib busulfan capecitabine carboplatin ceritinib cisplatin cyclophosphamide cytarabine dacarbazine daunorubicin decitabine degarelix docetaxel etanercept etoposide everolimus exemestane fingolimod fludarabine fluorouracil gefitinib gemcitabine golimumab guselkumab idarubicin imatinib infliximab interferon irinotecan ixekizumab l-asparaginase lenalidomide lenvatinib leuprolide lorlatinib melphalan mitoxantrone nilotinib nintedanib osimertinib oxaliplatin paclitaxel palbociclib pazopanib pegfilgrastim peginterferon pegylated pemetrexed pertuzumab ponatinib procarbazine ribociclib risankizumab rituximab ruxolitinib secukinumab sunitinib tegafur temozolomide teriflunomide thioguanine tofacitinib trastuzumab triptoreline upadacitinib ustekinumab vedolizumab venetoclax vinblastine vinorelbine',
 'M': 'cisatracurium d-penicillamine dantrolene febuxostat ketorolac meloxicam probenecid',
 'N': 'alfentanil asenapine bromazepam buprenorphine dexmedetomidine dothiepin levobupivacaine mepivacaine methylphenidate nalbuphine naltrexone nicotine nitrazepam pramipexole venlafaxine zonisamide hydroxyzine',
 'P': 'hydroxychloroquine pentamidine quinine',
 'R': 'azelastine benralizumab calfactant chlorpheniramine ciclesonide diphenhydramine glycopyrronium levocetirizine omalizumab terbutaline umeclidinium',
 'S': 'aflibercept brinzolamide brolucizumab fluorometholone ranibizumab travoprost',
 'V': 'sevelamer mesna sodium@thiosulphate sodium@nitrite sodium@polystyrene gadobutrol gadoterate iohexol iopamidol diatrizoate cholestyramine?',
}.items() for k in ks.split() if not k.endswith('?')}

def main(src, out):
    c = sqlite3.connect(f'file:{src}?mode=ro', uri=True); c.row_factory = sqlite3.Row
    semua = [dict(r) for r in c.execute('SELECT * FROM drugs ORDER BY rowid')]
    lap = collections.Counter(asal=len(semua))
    R, medan = [], ('indications', 'dosage', 'restrictions_or_warnings', 'remarks')
    for r in semua:
        if r['source'] not in HOSP: lap['tinggal_' + r['source']] += 1; continue
        n = r['drug_name_clean'].strip()
        if re.match(r'(concentrate for|powder for concentrate|100IU/ml in|20mg/ml solution for inj|mcg/0\.3|Citrate and Tartaric|and balsam)', n) and R and R[-1]['source'] == r['source']:
            p = R[-1]; p['drug_name_clean'] += ' ' + n
            for k in medan: p[k] = (p[k] + ' ' + r[k]).strip()
            p['cantum'] = True; lap['baris_dicantum'] += 1; continue
        R.append(r)

    for r in R:
        if r['source'] != 'HTAA': KOSA.update(w for w in re.findall(r'[a-z]{4,}', rapi(r['drug_name_clean']).lower()))
    atc, siap, nampak = {}, [], set()
    for r in R:
        nama = sambung(cantum(rapi(r['drug_name_clean']))).replace('lnjection', 'Injection').replace('cont+442:1042rolled', 'controlled').replace('B CG', 'BCG')
        nama = re.sub(r'(\d\s?(?:mg|mcg|g|ml))(tablet|capsule|injection)', r'\1 \2', nama, flags=re.I)
        nama = nama[0].upper() + nama[1:]
        d = dict(h=r['source'], n=nama, i=rapi(r['indications']), d=rapi(r['dosage']), s=rapi(r['restrictions_or_warnings']), r=cantum(rapi(r['remarks'])), f=[])
        kat = rapi(r['prescriber_category'])
        if 'Tidak berdaftar' in kat: d['s'] = 'Tidak berdaftar dan tersenarai dalam APPL.'; kat = ''
        m = re.match(rf'^({CAT}(?:\s*,?\s*{CAT})*)(?=$|[\s(])(.*)$', kat)
        d['k'] = [x for x in ('A*', 'A', 'A/KK', 'B', 'C', 'C+') if m and x in re.findall(CAT, m.group(1))]
        if m and m.group(2).strip(' ()'): d['r'] = '; '.join(x for x in (d['r'], m.group(2).replace('(', ' ').replace(')', ' ').strip()) if x); d['r'] = re.sub(r'\s+', ' ', d['r'])
        if re.fullmatch(r'(?i)(none|-|nil)?\.?', d['s']): d['s'] = ''
        m = re.match(r'(?i)none[\s.]+(.+)$', d['s'])
        if m: d['s'], d['t'] = '', m.group(1)
        if d['r'].lower() == 'standard item': d['r'] = ''
        if re.fullmatch(r'-*', d['i']): d['i'] = ''
        if re.fullmatch(r'-*', d['d']): d['d'] = ''
        ok = r'(i{1,3}|iv|v|[a-e]|\d)\s*[).&,:-]|mg|i &|or\b|i-|one\b|indikasi'
        for k in 'id':
            if d[k] and ((re.match('[a-z]', d[k]) and not re.match(ok, d[k])) or re.search(r'\b(and|or|of|the|to|for|is|by|every|patients with)\s*$', d[k])): d['f'].append('potong')
        if not d['k'] and 'Tidak berdaftar' not in d['s']: d['f'].append('kategori')
        d['mdc'] = rapi(r['mdc_code']); d['b'] = bentuk(nama); d['g'] = generik(nama)
        if re.match(r'[A-Z]\d\d[A-Z]', d['mdc']): atc[d['g'].lower()] = d['mdc'][:5]
        jen = []
        for b in json.loads(r['brand_names_json']):
            b = re.sub(r'\s+', ' ', html.unescape(html.unescape(b))).strip(); fb = bentuk(b, True)
            serasi = fb == d['b'] or {fb, d['b']} <= {'cecair', 'larutan', 'serbuk'} or {fb, d['b']} <= {'suntikan', 'larutan'}
            if fb and not serasi: lap['jenama_dibuang'] += 1; continue
            if kekuatan(nama) and kekuatan(b) and kekuatan(nama).isdisjoint(kekuatan(b)): jen.append((2, b))
            elif not fb: jen.append((1, b))
            else: jen.append((0, b))
        d['j'] = sorted(set(jen), key=lambda x: (x[0], x[1].lower())); lap['jenama_kekal'] += len(d['j'])
        # dua ralat pelabelan yang disahkan dengan formulari hospital lain dan baris bersebelahan
        if d['h'] == 'HTAA' and nama.startswith('Atenolol 100') and 'hyperactivity' in d['i']: lap['salah_label_dibuang'] += 1; continue
        if d['h'] == 'HRPB' and nama.startswith('Rifampicin 300') and d['i'].startswith('Risperidone'): d['i'] = ''; d['f'].append('indikasi')
        sama = (d['h'], kunci(nama), d['d'].rstrip('.').lower())
        if sama in nampak: lap['pendua'] += 1; continue
        nampak.add(sama); siap.append(d)

    kump = collections.OrderedDict()
    for d in siap: kump.setdefault(kunci(d['n']), []).append(d)
    # semakan silang: indikasi atau dos entri tidak berkongsi perkataan dengan entri lain bagi ubat yang sama
    def tok(t): return set(re.findall(r'[a-z]{3,}|\d+(?:\.\d+)?', t.lower()))
    def mirip(a, b): a, b = tok(a), tok(b); return len(a & b) / max(1, min(len(a), len(b)))
    janggal = []
    for k, v in kump.items():
        if len(v) < 2: continue
        for x in v:
            lain = [y for y in v if y is not x]
            si = max(mirip(x['i'], y['i']) for y in lain); sd = max(mirip(x['d'], y['d']) for y in lain)
            if x['i'] and x['d'] and all(y['i'] for y in lain) and (si < .3 or sd < .34):
                janggal.append((round(si, 2), round(sd, 2), x['h'], x['n'], x['i'][:90], x['d'][:110], lain[0]['i'][:90], lain[0]['d'][:110])); x['_j'] = (si, sd)
            if [y for y in v if y is not x and y['h'] == x['h']]: x['f'].append('pendua')

    if '--janggal' in sys.argv:
        for j in sorted(janggal): print(j)
    for x in siap:
        if '_j' in x:
            si, sd = x.pop('_j'); x['f'].append('beza')
    # bidang ATC: kod MDC HDOK, disebarkan kepada nama generik yang sama
    pend = {}
    for g, a in atc.items(): pend.setdefault(g.split()[0], set()).add(a[:1])
    U = []
    for k, v in kump.items():
        nama = min((x['n'] for x in v), key=lambda n: (n[:1].islower(), len(n)))
        g = v[0]['g'].lower(); a = next((x['mdc'][:5] for x in v if re.match(r'[A-Z]\d\d[A-Z]', x['mdc'])), '') or atc.get(g, '')
        L = a[:1]
        if not L and len(g.split()[0]) > 5 and len(pend.get(g.split()[0], ())) == 1: L = next(iter(pend[g.split()[0]]))
        if not L: w = (g + ' ').split(' '); L = ATC1.get(w[0]) or ATC1.get(w[0] + '@' + w[1]) or ''
        E = []
        for x in sorted(v, key=lambda x: HOSP.index(x['h'])):
            E.append({kk: vv for kk, vv in dict(h=x['h'], n=x['n'] if x['n'] != nama else '', k=x['k'], i=x['i'], d=x['d'], s=x['s'], t=x.get('t', ''), r=x['r'], m=x['mdc'], f=sorted(set(x['f']))).items() if vv})
        J = sorted({tuple(j) for x in v for j in x['j']}, key=lambda j: (j[0], j[1].lower()))
        U.append(dict(n=nama, g=v[0]['g'], b=v[0]['b'], a=L, e=E, **({'j': J} if J else {})))
    U.sort(key=lambda u: u['n'].lower())
    for n, u in enumerate(U): u['id'] = re.sub(r'[^a-z0-9]+', '-', u['n'].lower()).strip('-')[:80]
    ada = collections.Counter()
    for u in U:
        ada[u['id']] += 1
        if ada[u['id']] > 1: u['id'] += f'-{ada[u["id"]]}'
    lap.update(rekod=sum(len(u['e']) for u in U), ubat=len(U), tiada_kelas=sum(not u['a'] for u in U))
    for f in ('potong', 'kategori', 'indikasi', 'beza', 'pendua'): lap['bendera_' + f] = sum(f in e.get('f', ()) for u in U for e in u['e'])
    meta = dict(sumber='https://github.com/ihsanmyhealth-art/formulary', tahun=dict(HDOK='2023', HRPB='2024', HTAA='2025'), lap=dict(lap))
    with open(out, 'w', encoding='utf-8') as f:
        f.write('window.DATA={"meta":' + json.dumps(meta, ensure_ascii=False, sort_keys=True) + ',"ubat":[\n' + ',\n'.join(json.dumps(u, ensure_ascii=False, separators=(',', ':')) for u in U) + '\n]};\n')
    print(json.dumps(dict(lap), indent=1))

main(sys.argv[1], sys.argv[2])
