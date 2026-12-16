"""Draws every map item in every size, turn, view and state, so it can be looked at before it is called done.

    python3 dnd-table/src/check-items.py            every item
    python3 dnd-table/src/check-items.py chest,pine only these

Build first (the pictures come from the built resolver.html), and serve the site from its top folder:
    python3 -m http.server 8765
Needs Python with Playwright. The pictures go to a folder called item-check in the temp folder. The dashed line is the item's
footprint: nothing but height may leave it. It stops with an error if the page reported one (a negative size, for example).
"""
import os, sys, tempfile
from playwright.sync_api import sync_playwright

ONLY = sys.argv[1].split(',') if len(sys.argv) > 1 else None
URL = os.environ.get('SITE', 'http://127.0.0.1:8765') + '/dnd-table/resolver.html'
OUT = os.path.join(tempfile.gettempdir(), 'item-check'); os.makedirs(OUT, exist_ok=True)
SIZES = ['std', 'long', 'deep', 'turn90', 'turn180', 'turn270', 'states']
DRAW = '''([view, kind, only]) => { const e = React.createElement;
document.body.innerHTML = '<div id=zz style="background:#8fa27a;position:absolute;left:0;top:0;width:1500px;display:flex;flex-wrap:wrap;gap:6px;padding:6px"></div>';
for (const x of [document.body, document.documentElement]) x.style.cssText = 'overflow:visible;height:auto;background:#8fa27a';
const keys = OBJ_KINDS.map(o => o[0]).filter(k => !only || only.some(x => x === k || (x === 'new' && OBJ_NEW.some(n => n[0] === k)))), cells = [];
keys.forEach(k => { let [L, W, H] = OBJ_DIMS[k] || [5, 5, 5], t = 0; if (kind === 'long') L = Math.max(20, L * 3); if (kind === 'deep') W = Math.max(15, W * 3); if (/^turn/.test(kind)) t = +kind.slice(4);
  const looks = kind !== 'states' ? [['', null]] : [...(OBJ_STATES[k] || []).map((s, i) => [s, {st: i}]).slice(1), ['Broken', {hp: 0}], ...objMatsOk(k).slice(1, 2).map(m => [m, {m}])];
  looks.forEach(([name, opt]) => { const o = [0, 0, k, t, L, W, H, 4242 + k.length * 977, 0, opt || 0], [fw, fd] = objFoot(o).map(x => x * 20), ov = Math.max(0, objOver(o, view)), vw = fw + 30, vh = fd + ov + 30, s = Math.min(225 / vw, 150 / vh);
    cells.push(e('div', {key: k + name, style: {width: 236, height: 180, background: '#a9b892', display: 'flex', flexDirection: 'column', alignItems: 'center'}}, e('svg', {width: vw * s, height: vh * s, viewBox: `-15 ${-ov - 15} ${vw} ${vh}`, style: {overflow: 'hidden'}}, e(ObjDefs), e('rect', {x: 0, y: 0, width: fw, height: fd, fill: 'none', stroke: '#fff', strokeDasharray: '6 6', strokeWidth: 1 / s}), e(ObjDraw, {o, view, detail: kind === 'states'})), e('span', {style: {font: '12px sans-serif', color: '#000'}}, `${k} ${name || [L, W, H].join('x')}`))); }); });
ReactDOM.createRoot(document.getElementById('zz')).render(cells); }'''

with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1512, 'height': 900}); errs = []
    if os.environ.get('LIBS'): # no internet: take React from a local node_modules folder
        def local(r):
            u = r.request.url
            if u.startswith('http://127.0.0.1'): return r.continue_()
            for n in ('react-dom', 'react'):
                if f'/{n}@' in u: return r.fulfill(path=os.path.join(os.environ['LIBS'], n, 'umd', n + '.production.min.js'), content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'})
            return r.abort()
        g.route('**/*', local)
    g.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'attribute' in m.text else None); g.on('pageerror', lambda x: errs.append(str(x)))
    for view in ['3q', 'top', 'obl']:
        for kind in SIZES:
            g.goto(URL, wait_until='load'); g.wait_for_timeout(1200); g.evaluate(DRAW, [view, kind, ONLY]); g.wait_for_timeout(600)
            f = os.path.join(OUT, f'{view}-{kind}.png'); g.locator('#zz').screenshot(path=f); print(f)
    b.close()
if errs: sys.exit('Errors while drawing:\n' + '\n'.join(sorted(set(errs))))
print('No errors. Now look at every picture.')
