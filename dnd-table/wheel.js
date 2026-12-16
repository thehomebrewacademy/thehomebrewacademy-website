// Number boxes on a phone: tapping one brings up a wheel to roll to the number, instead of the small arrows and the keyboard.
// It works for every number box on the page. The box says what it allows: min, max, step, and data-sign to show + in front (a modifier).
(function () {
  function phone() { try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } }
  var ROW = 44, open = null;
  var css = '.nw-back{position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.45)}' +
    '.nw{position:fixed;left:0;right:0;bottom:0;z-index:99991;background:#18202B;color:#E9EEF5;border-top:1px solid #C6A15B;border-radius:16px 16px 0 0;font:500 16px Inter,system-ui,sans-serif;padding-bottom:env(safe-area-inset-bottom);animation:nw-up .18s ease-out}' +
    '@keyframes nw-up{from{transform:translateY(60%)}}@media (prefers-reduced-motion:reduce){.nw{animation:none}}' +
    '.nw-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-bottom:1px solid #34465c}.nw-top b{flex:1;text-align:center;font-weight:600;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.nw button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #3d5166;background:none;color:inherit;font:600 15px Inter,system-ui,sans-serif}.nw .nw-ok{background:#C6A15B;border-color:#C6A15B;color:#10161f}' +
    '.nw-box{position:relative;height:' + ROW * 5 + 'px}.nw-list{height:100%;overflow-y:scroll;scroll-snap-type:y mandatory;scrollbar-width:none;padding:' + ROW * 2 + 'px 0;box-sizing:border-box;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.nw-list::-webkit-scrollbar{display:none}' +
    '.nw-n{height:' + ROW + 'px;line-height:' + ROW + 'px;text-align:center;font-size:20px;scroll-snap-align:center;color:#8fa0b3}.nw-n.on{color:#fff;font-size:26px;font-weight:700}' +
    '.nw-mid{position:absolute;left:18%;right:18%;top:' + ROW * 2 + 'px;height:' + ROW + 'px;border:1px solid #C6A15B;border-radius:10px;background:rgba(198,161,91,.10);pointer-events:none}.nw-foot{padding:6px 12px 14px;text-align:center}.nw-foot button{border:none;color:#9fb3c8;font-weight:500}';
  function labelOf(el) { var t = el.getAttribute('aria-label') || (el.labels && el.labels[0] && el.labels[0].textContent) || el.getAttribute('placeholder') || ''; t = t.replace(/\s+/g, ' ').trim(); return !t || /^[-+\d.]+$/.test(t) ? 'Number' : t.length === 1 ? ({ L: 'Length', D: 'Depth', W: 'Width', H: 'Height' }[t] || t) : t === 'amt' ? 'Amount' : t.slice(0, 48); }
  function rangeOf(el) { // the numbers on the wheel: the box's own limits, or a sensible stretch around what is in it
    var n = function (k) { var v = parseFloat(el.getAttribute(k)); return isFinite(v) ? v : null; }, step = n('step') || 1, min = n('min'), max = n('max'), val = parseFloat(el.value);
    if (!isFinite(val)) val = 0; if (min == null) min = val < 0 || /modif|bonus|adjust|penalt/i.test(labelOf(el)) ? Math.min(-20, val) : 0; if (max == null) max = min < 0 ? Math.max(20, val) : Math.max(100, Math.ceil(val * 2));
    if ((max - min) / step > 400) { if (val - min > 200 * step) min += Math.floor((val - min) / step - 200) * step; max = Math.min(max, min + 400 * step); }
    var out = []; for (var i = 0; i <= Math.round((max - min) / step) && i <= 400; i++) out.push(Math.round((min + i * step) * 1000) / 1000); return { list: out, val: val }; }
  function put(el, v) { var set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); }
  function close() { if (!open) return; open.back.remove(); open.box.remove(); document.removeEventListener('keydown', key, true); open = null; }
  function key(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (e.key === 'Enter') { e.preventDefault(); done(); } }
  function done() { if (!open) return; var o = open, v = o.list[o.at()]; close(); if (o.el.isConnected && String(v) !== o.el.value) put(o.el, v); }
  function show(el) {
    close(); if (!document.getElementById('nw-css')) { var st = document.createElement('style'); st.id = 'nw-css'; st.textContent = css; document.head.appendChild(st); }
    var r = rangeOf(el), sign = el.hasAttribute('data-sign'), back = document.createElement('div'), box = document.createElement('div'); back.className = 'nw-back'; back.addEventListener('click', close);
    box.className = 'nw'; box.setAttribute('role', 'dialog'); box.setAttribute('data-testid', 'num-wheel'); box.innerHTML = '<div class="nw-top"><button type="button" class="nw-x">Cancel</button><b></b><button type="button" class="nw-ok" data-testid="num-ok">Done</button></div><div class="nw-box"><div class="nw-list" tabindex="0" data-testid="num-list"></div><div class="nw-mid"></div></div><div class="nw-foot"><button type="button" class="nw-type" data-testid="num-type">Type it instead</button></div>';
    box.querySelector('b').textContent = labelOf(el); box.setAttribute('aria-label', labelOf(el)); var list = box.querySelector('.nw-list');
    r.list.forEach(function (n, i) { var d = document.createElement('div'); d.className = 'nw-n'; d.textContent = (sign && n > 0 ? '+' : '') + String(n).replace('-', '−'); d.addEventListener('click', function () { list.scrollTo({ top: i * ROW, behavior: 'smooth' }); }); list.appendChild(d); });
    var at = function () { return Math.max(0, Math.min(r.list.length - 1, Math.round(list.scrollTop / ROW))); }, last = -1, mark = function () { var i = at(); if (i === last) return; if (list.children[last]) list.children[last].classList.remove('on'); list.children[i].classList.add('on'); last = i; };
    list.addEventListener('scroll', mark, { passive: true }); document.body.appendChild(back); document.body.appendChild(box); open = { el: el, back: back, box: box, list: r.list, at: at };
    var i0 = 0; r.list.forEach(function (n, i) { if (Math.abs(n - r.val) < Math.abs(r.list[i0] - r.val)) i0 = i; }); list.scrollTop = i0 * ROW; mark();
    box.querySelector('.nw-x').addEventListener('click', close); box.querySelector('.nw-ok').addEventListener('click', done); box.querySelector('.nw-type').addEventListener('click', function () { close(); el.setAttribute('data-typing', '1'); el.focus(); el.addEventListener('blur', function f() { el.removeAttribute('data-typing'); el.removeEventListener('blur', f); }); });
    document.addEventListener('keydown', key, true); }
  function box(e) { var t = e.target; return t && t.tagName === 'INPUT' && t.type === 'number' && !t.disabled && !t.readOnly && !t.hasAttribute('data-typing') && phone() ? t : null; }
  document.addEventListener('mousedown', function (e) { if (box(e)) e.preventDefault(); }, true); // no keyboard
  document.addEventListener('click', function (e) { var el = box(e); if (!el) return; e.preventDefault(); el.blur(); show(el); }, true);
})();
