/* Python i webbläsaren: Pyodide i en Web Worker.
   Tar emot {id, src, test, stdin} och svarar {t:'done', id, r:{out, err, tests}}. */
const PYV = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const HARNESS = String.raw`
import io, contextlib, json, traceback, builtins, os, random, math
from datetime import date, timedelta

KURS = '/home/pyodide/kurs'
os.makedirs(KURS, exist_ok=True)

def _skapa_data():
    r = random.Random(457)
    stader = ["Gävle", "Sundsvall", "Umeå", "Uppsala", "Göteborg", "Malmö"]
    vikter = [3, 2, 2, 3, 4, 4]
    produkter = {"Skruv M6": 0.85, "Mutter M6": 0.45, "Bricka": 0.20, "Plugg": 1.10,
                 "Vinkeljärn": 12.50, "Gångjärn": 24.90, "Hyllplan": 189.00, "Konsol": 34.00}
    poster = []
    for i in range(5000):
        dag = date(2025, 1, 1) + timedelta(days=r.randrange(365))
        region = r.choices(stader, vikter)[0]
        p = r.choice(list(produkter))
        antal = r.randint(1, 20) * (50 if produkter[p] < 2 else 1)
        poster.append((dag, region, p, antal, produkter[p]))
    poster.sort(key=lambda x: x[0])
    ordrar = ["order_id,datum,region,produkt,antal,styckpris"]
    for i, (dag, region, p, antal, pris) in enumerate(poster):
        ordrar.append(f"{10001 + i},{dag.isoformat()},{region},{p},{antal},{pris:.2f}")
    temp = ["datum,temperatur"]
    for d in range(365):
        t = 5 - 11 * math.cos(2 * math.pi * (d - 15) / 365) + r.gauss(0, 3)
        temp.append(f"{(date(2025, 1, 1) + timedelta(days=d)).isoformat()},{t:.1f}")
    subj = ["leveransen", "kundtjänsten", "appen", "fakturan", "priset", "förpackningen", "sortimentet", "webbshoppen"]
    plus = ["snabb", "tydlig", "bra", "prisvärd", "smidig", "trevlig"]
    minus = ["långsam", "krånglig", "dålig", "för dyr", "otydlig", "sen"]
    synp = []
    for i in range(2000):
        a = r.choice(subj); b = r.choice(plus + minus)
        rad = f"{a.capitalize()} var {b}"
        if r.random() < 0.4:
            rad += f" men {r.choice(subj)} var {r.choice(plus + minus)}"
        synp.append(rad + ".")
    return {"ordrar.csv": "\n".join(ordrar) + "\n",
            "temperaturer.csv": "\n".join(temp) + "\n",
            "synpunkter.txt": "\n".join(synp) + "\n"}

DATA = _skapa_data()

def _aterstall():
    os.chdir(KURS)
    for namn, text in DATA.items():
        with open(namn, "w", encoding="utf-8") as f:
            f.write(text)

def _fel(e):
    rader = traceback.format_exception(type(e), e, e.__traceback__)
    keep = [r for r in rader if (not r.startswith('  File')) or ('<din kod>' in r)]
    return ''.join(keep).replace('Traceback (most recent call last):\n', '')

class _Slut(Exception):
    pass

def _gor_input(rader, buf):
    def _input(prompt=''):
        buf.write(str(prompt))
        if not rader:
            raise EOFError("Indata tog slut: programmet anropade input() fler gånger än det finns rader i rutan Indata.")
        v = rader.pop(0)
        buf.write(v + "\n")
        return v
    return _input

def _kor(src, indata=None, rensa=True):
    buf = io.StringIO()
    gammal = builtins.input
    builtins.input = _gor_input(list(indata or []), buf)
    if rensa:
        _aterstall()
    ns = {'__name__': '__main__'}
    err = None
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(src, '<din kod>', 'exec'), ns)
    except SystemExit:
        pass
    except BaseException as e:
        err = _fel(e)
    finally:
        builtins.input = gammal
    return ns, buf.getvalue(), err

def _kor_allt(src, test, stdin):
    ns, out, err = _kor(src, stdin.split("\n") if stdin else [])
    tests = []
    if test and err is None:
        def check(ok, msg):
            tests.append([bool(ok), msg])
        def kor(s, indata=None):
            n, o, e = _kor(s, indata)
            if e:
                raise RuntimeError('koden gav fel: ' + e.strip().splitlines()[-1])
            return n, o
        def anropa(f, *args, indata=None):
            buf = io.StringIO()
            gammal = builtins.input
            builtins.input = _gor_input(list(indata or []), buf)
            try:
                with contextlib.redirect_stdout(buf):
                    v = f(*args)
            except BaseException as e:
                raise RuntimeError(type(e).__name__ + ': ' + str(e))
            finally:
                builtins.input = gammal
            return v, buf.getvalue()
        def har(namn):
            return namn in ns
        tg = {'check': check, 'kor': kor, 'anropa': anropa, 'har': har,
              'utskrift': out, 'src': src, 'ns': ns, 'math': math}
        try:
            _aterstall()
            with contextlib.redirect_stdout(io.StringIO()):
                exec(test, tg)
        except Exception as e:
            tests.append([False, 'Testet kunde inte slutföras: ' + str(e)])
    return json.dumps({'out': out[-30000:], 'err': err, 'tests': tests})
`;

let py;
const ready = (async () => {
  importScripts(PYV + 'pyodide.js');
  postMessage({ t: 'st', m: 'Startar Python' });
  py = await loadPyodide({ indexURL: PYV });
  await py.runPythonAsync(HARNESS);
  postMessage({ t: 'ready' });
})().catch(e => { postMessage({ t: 'fail', m: String(e) }); throw e; });

onmessage = async e => {
  const d = e.data;
  try {
    await ready;
    py.globals.set('_SRC', d.src);
    py.globals.set('_TEST', d.test || '');
    py.globals.set('_STDIN', d.stdin || '');
    const r = await py.runPythonAsync('_kor_allt(_SRC, _TEST, _STDIN)');
    postMessage({ t: 'done', id: d.id, r: JSON.parse(r) });
  } catch (x) {
    postMessage({ t: 'done', id: d.id, r: { out: '', err: String((x && x.message) || x), tests: [] } });
  }
};
