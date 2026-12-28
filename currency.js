/* Decora currency: UAE sees AED, India sees rupees, everyone else sees US dollars.
   Every price on the site is written in AED. This file shows it in the visitor's currency.
   - PLANS: Decora Pro prices are set by hand per country, not converted.
   - RATE: update now and then. Rupee prices are rounded, so small changes do not matter. */
(function () {
  var RATE = { INR: 25, USD: 1 / 3.6725 };
  var PLANS = { 499: { INR: 4999, USD: 139 }, 999: { INR: 9999, USD: 279 } };
  // Designer plans, used only inside an element marked data-dplan
  var DPLANS = { 250: { INR: 2499, USD: 69 }, 500: { INR: 4999, USD: 139 } };
  // Neat steps for ranges in filters and forms, so nobody sees "$13,615 – 40,844"
  var USD_STEP = { 1000: 300, 3000: 800, 6000: 1600, 10000: 3000, 25000: 7000, 30000: 8000, 50000: 14000, 60000: 16000, 75000: 20000, 120000: 33000, 150000: 40000, 200000: 55000, 500000: 135000 };
  var INR_FORM = { 10000: 2e5, 25000: 5e5, 50000: 1e6, 75000: 1.5e6, 150000: 3e6, 200000: 5e6, 500000: 1e7 };
  var LABEL = { AED: 'AED', INR: '₹ INR', USD: '$ USD' }, KEY = 'decoraCurPick', GEO = 'decoraGeo';
  var cur = 'AED', country = '', store = new WeakMap(), selects = [];
  // A currency picked by hand lasts for this visit only (3 hours), then the country decides again
  function picked() { try { var p = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return !fixed && p && LABEL[p.c] && Date.now() - p.t < 108e5 ? p.c : '' } catch (e) { return '' } }
  var fixed = false; // plans page: what you pay to join depends on where you are, so no picking there
  function get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }
  function set(k, v) { try { localStorage.setItem(k, v) } catch (e) { } }
  function forCountry(c) { return c === 'AE' ? 'AED' : c === 'IN' ? 'INR' : c ? 'USD' : 'AED' }

  function neat(v) { // about two and a half significant figures
    if (v < 100) return Math.round(v);
    var s = Math.pow(10, Math.floor(Math.log10(v)) - 1) / 2; return Math.round(v / s) * s;
  }
  function trim(n) { return String(+n.toFixed(2)) }
  function inr(v) { return v >= 1e7 ? '₹' + trim(v / 1e7) + ' crore' : v >= 1e5 ? '₹' + trim(v / 1e5) + ' lakh' : '₹' + Math.round(v).toLocaleString('en-IN') }
  function money(v, c) { return c === 'INR' ? inr(v) : c === 'USD' ? '$' + Math.round(v).toLocaleString('en-US') : 'AED ' + Math.round(v).toLocaleString('en-US') }
  function step(n, c, form) { // one end of a range
    if (c === 'USD') return USD_STEP[n] || neat(n * RATE.USD);
    return (form && INR_FORM[n]) || neat(n * RATE.INR);
  }
  function range(a, b, c) {
    if (c === 'INR') {
      if (a >= 1e5 && b < 1e7) return '₹' + trim(a / 1e5) + ' – ' + trim(b / 1e5) + ' lakh';
      return inr(a) + ' – ' + inr(b);
    }
    return money(a, c) + ' – ' + Math.round(b).toLocaleString('en-US');
  }
  function num(s, k) { return +s.replace(/,/g, '') * (k ? 1000 : 1) }

  function convert(t, c, form) {
    if (/₹/.test(t) && c !== 'INR') { // studios that quote in lakh
      t = t.replace(/₹(\d+(?:\.\d+)?) – (\d+(?:\.\d+)?) lakh/g, function (_, a, b) {
        var f = c === 'AED' ? 1 / RATE.INR : RATE.USD / RATE.INR; return range(neat(a * 1e5 * f), neat(b * 1e5 * f), c);
      });
    }
    if (c === 'AED' || t.indexOf('AED') < 0) return t;
    if (t.trim() === 'AED') return t.replace('AED', c === 'INR' ? '₹' : '$');
    return t.replace(/AED\s?([\d,]*\d)(k?)(?:\s?–\s?([\d,]*\d)(k?))?/g, function (_, a, ak, b, bk) {
      if (b) return range(step(num(a, ak || bk), c, form), step(num(b, bk), c, form), c);
      var n = num(a, ak);
      if (!ak && PLANS[n]) return money(PLANS[n][c], c);
      var bound = /^(Under|Over) AED/.test(t);
      return money(bound ? step(n, c, form) : neat(n * RATE[c]), c);
    });
  }

  function skip(p) { return !p || p.closest('script,style,textarea,noscript,.amd,[data-nocur]') }
  function node(n) {
    var p = n.parentElement, s = store.get(n), raw = s && s.shown === n.data ? s.raw : n.data;
    if (raw.indexOf('AED') < 0 && raw.indexOf('₹') < 0) return;
    if (skip(p)) return;
    var pin = p.closest('[data-plancur]'), c = cur, pc = pin ? pin.dataset.plancur : forCountry(country); // plan prices follow the country
    if (/AED\s?(499|999)(?![\d,])/.test(raw)) c = pc;
    var dp = p.closest('[data-dplan]');
    if (dp) {
      c = pc;
      var dout = c === 'AED' ? raw : raw.replace(/AED (250|500)(?!\d)/, function (_, n) { return money(DPLANS[n][c], c) });
      store.set(n, { raw: raw, shown: dout }); if (n.data !== dout) n.data = dout; return;
    }
    var opt = p.tagName === 'OPTION', form = opt && !!p.closest('form') && !p.hasAttribute('value') || opt && p.dataset.aed !== undefined;
    var out = convert(raw, c, form);
    if (opt && form) { // the lead keeps both amounts
      p.dataset.aed = raw; p.value = out === raw ? raw : out + ' (' + raw + ')';
    }
    store.set(n, { raw: raw, shown: out });
    if (n.data !== out) n.data = out;
  }
  function walk(root) {
    if (root.nodeType === 3) return node(root);
    if (root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, 4), n, L = []; while ((n = w.nextNode())) L.push(n); L.forEach(node);
  }

  function choose(c, save) {
    cur = c; if (save) try { sessionStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })) } catch (e) { }
    document.documentElement.dataset.cur = c;
    walk(document.body);
    selects.forEach(function (s) { s.value = c });
    document.querySelectorAll('[data-curnote]').forEach(function (e) { e.hidden = c === 'AED' });
    document.dispatchEvent(new CustomEvent('decora:cur', { detail: { currency: c, country: country } }));
  }
  function picker(cls) {
    var l = document.createElement('label'); l.className = 'dcur ' + cls; l.setAttribute('data-nocur', ''); l.innerHTML = '<span>Currency</span>';
    var s = document.createElement('select'); s.setAttribute('aria-label', 'Currency');
    ['AED', 'INR', 'USD'].forEach(function (c) { s.add(new Option(LABEL[c], c)) });
    s.value = cur; s.onchange = function () { choose(s.value, true) }; l.appendChild(s); selects.push(s); return l;
  }
  function ui() {
    if (fixed) return;
    var st = document.createElement('style');
    st.textContent = '.dcur{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;letter-spacing:.02em}.dcur select{font:inherit;font-weight:600;background:transparent;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:8px;padding:3px 8px;cursor:pointer}.dcur option{color:#2B1B20;background:#fff}.dcur.tb{position:absolute;left:28px;top:50%;transform:translateY(-50%)}.dcur.tb span{display:none}@media(max-width:980px){.dcur.tb{display:none}}.dcur.mn{display:flex;justify-content:space-between;padding:14px 0;font-size:14px;color:#2B1B20}.dcur.mn select{color:#5C1A2E;border-color:#5C1A2E;font-size:16px;padding:8px 10px}.dcur.ft{margin-right:18px}[data-curnote]{font-size:12.5px;color:#6B5558;margin-top:8px}';
    document.head.appendChild(st);
    var tb = document.querySelector('.topbar'), mn = document.querySelector('.mnav'), ft = document.querySelector('.ft2 .bt2');
    if (tb) { tb.style.position = 'relative'; tb.appendChild(picker('tb')) }
    if (mn) mn.insertBefore(picker('mn'), mn.firstChild);
    if (ft) ft.insertBefore(picker('ft'), ft.lastElementChild);
  }
  window.decoraCur = {
    get: function () { return cur }, country: function () { return country }, refresh: function () { walk(document.body) },
    forCountry: forCountry,
    // monthly plan price expressed in AED, so the calculator adds up in every currency
    planAed: function (n) { var p = PLANS[n]; return cur === 'AED' || !p ? n : p[cur] / RATE[cur] }
  };
  function start() {
    fixed = document.body.hasAttribute('data-curplace');
    ui();
    try { localStorage.removeItem('decoraCur') } catch (e) { } // old choice that never expired
    var P = window.DecoraPlace, test = P && P.force();
    country = P ? P.country() : '';
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(walk) });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    choose(!test && picked() || forCountry(country), false);
    // ask again on every page, so an old answer never sticks
    if (!test) fetch('/api/geo').then(function (r) { return r.json() }).then(function (d) {
      if (!d.country) return; set(GEO, JSON.stringify({ c: d.country, t: Date.now() }));
      var now = P ? P.settle(d.country) : d.country; if (now === country) return; country = now;
      choose(picked() || forCountry(country), false);
    }).catch(function () { });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
