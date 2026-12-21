(function () {
    var r = document.documentElement, bs = document.querySelectorAll('.fs button');
    function set(f) { r.setAttribute('data-font', f); bs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === f ? 'true' : 'false'); }); try { localStorage.setItem('font', f); } catch (e) { } }
    bs.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.f); }); });
    var s = 'a'; try { s = localStorage.getItem('font') || 'a'; } catch (e) { }
    set(s);
})();

(function () {
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hd = document.querySelector('header'), pg = document.querySelector('.prog'), t = false;
    var nt = document.querySelector('.nav-toggle'), nb = document.querySelector('.nav-backdrop');
    function setMenu(open) { if (!hd || !nt) return; hd.classList.toggle('menu-open', open); document.body.classList.toggle('menu-open', open); nt.setAttribute('aria-expanded', open ? 'true' : 'false'); nt.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi'); }
    if (nt) { nt.addEventListener('click', function () { setMenu(!hd.classList.contains('menu-open')); }); }
    if (nb) { nb.addEventListener('click', function () { setMenu(false); }); }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('menu-open')) { setMenu(false); if (nt) nt.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 900 && hd.classList.contains('menu-open')) setMenu(false); });
    document.querySelectorAll('.links a, .nav-cta, .logo').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    function up() { t = false; var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight; hd.classList.toggle('sc', y > 8); pg.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')'; }
    window.addEventListener('scroll', function () { if (!t) { t = true; requestAnimationFrame(up); } }, { passive: true }); up();
    if (!rm && 'IntersectionObserver' in window) {
        var els = document.querySelectorAll('.hero>div,.strip .wrap,.sechead,.card,.about>div,.tl,.cta');
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var el = e.target; io.unobserve(el); el.classList.add('in'); setTimeout(function () { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1000); }); }, { threshold: .12 });
        els.forEach(function (el) { var i = Array.prototype.indexOf.call(el.parentNode.children, el); el.style.transitionDelay = (i % 3) * 90 + 'ms'; el.classList.add('rv'); io.observe(el); });
    }
    var m = document.querySelector('.mock');
    if (m && !rm && window.matchMedia('(hover: hover)').matches) {
        m.addEventListener('mousemove', function (e) { var r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; m.style.transform = 'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)'; });
        m.addEventListener('mouseleave', function () { m.style.transform = ''; });
    }
    var raf = 0;
    function go(y) {
        if (rm) { window.scrollTo(0, y); return; } var s = window.scrollY, d = y - s, t0 = null, dur = Math.min(1100, Math.max(600, Math.abs(d) * .6));
        function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
        function step(ts) { if (t0 === null) t0 = ts; var p = Math.min((ts - t0) / dur, 1); window.scrollTo(0, s + d * ease(p)); if (p < 1) raf = requestAnimationFrame(step); }
        cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
    }
    ['wheel', 'touchstart', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { cancelAnimationFrame(raf); }, { passive: true }); });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var id = a.getAttribute('href').slice(1); if (!id) return; var tg = document.getElementById(id); if (!tg) return; e.preventDefault();
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var y = id === 'top' ? 0 : tg.getBoundingClientRect().top + window.scrollY - hd.offsetHeight + 1;
            go(Math.max(0, Math.min(y, max))); try { history.replaceState(null, '', '#' + id); } catch (x) { }
        });
    });
    var secs = ['tentang', 'proyek', 'pengalaman', 'testimoni', 'kontak'].map(function (i) { return document.getElementById(i); }), cur = null;
    var nv = document.querySelector('.links'), navLinks = Array.prototype.slice.call(document.querySelectorAll('.links a')), ind = null, hoverLink = null;
    if (nv) { ind = document.createElement('span'); ind.className = 'nav-ind'; ind.setAttribute('aria-hidden', 'true'); nv.appendChild(ind); }
    function moveInd(el) { if (!ind) return; if (window.innerWidth <= 900 || !el) { ind.classList.remove('show'); return; } ind.style.width = el.offsetWidth + 'px'; ind.style.transform = 'translateX(' + el.offsetLeft + 'px)'; ind.classList.add('show'); }
    function syncInd() { var target = hoverLink || document.querySelector('.links a.on'); moveInd(target); }
    navLinks.forEach(function (l) {
        l.addEventListener('mouseenter', function () { hoverLink = l; moveInd(l); });
        l.addEventListener('focus', function () { hoverLink = l; moveInd(l); });
    });
    if (nv) { nv.addEventListener('mouseleave', function () { hoverLink = null; syncInd(); }); nv.addEventListener('focusout', function () { setTimeout(function () { if (!nv.contains(document.activeElement)) { hoverLink = null; syncInd(); } }, 0); }); }
    window.addEventListener('resize', syncInd);
    document.querySelectorAll('.fs button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(syncInd, 60); }); });
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(syncInd); }
    function spy() {
        var line = hd.offsetHeight + 120, a = null; secs.forEach(function (s) { if (s && s.getBoundingClientRect().top <= line) a = s.id; });
        if (a === cur) return; cur = a; navLinks.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + a); }); syncInd();
    }
    window.addEventListener('scroll', spy, { passive: true }); spy();
})();

/* ===== Animasi penuh ===== */
(function () {
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, fine = window.matchMedia('(hover: hover)').matches, io2 = 'IntersectionObserver' in window;
    var bd = document.body, pre = document.querySelector('.pre');
    function ready() { if (bd.classList.contains('ready')) return; bd.classList.add('ready'); setTimeout(function () { bd.classList.add('nav-in'); }, 850); if (pre) { pre.classList.add('out'); setTimeout(function () { pre.remove(); }, 1000); } }
    if (rm) { ready(); } else {
        var t0 = Date.now(); var fin = function () { setTimeout(ready, Math.max(0, 1100 - (Date.now() - t0))); };
        if (document.readyState === 'complete') fin(); else window.addEventListener('load', fin); setTimeout(ready, 3200);
    }
    var h = document.querySelector('.hero h1');
    if (h && !rm) {
        var ws0 = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', ws0.join(' '));
        h.innerHTML = ws0.map(function (w, i) { return '<span class="w" aria-hidden="true"><span class="wi" style="--i:' + i + '">' + w + '</span></span>'; }).join(' ');
    }
    var tw = document.getElementById('tw');
    if (tw && !rm) {
        var ws = ['designer', 'IT enthusiast', 'vibe coder', 'fotografer', 'pembelajar AI'], wi = 0, ci = 0, del = false;
        var tick = function () {
            var w = ws[wi]; ci += del ? -1 : 1; tw.textContent = w.slice(0, ci); var d = del ? 45 : 85;
            if (!del && ci === w.length) { del = true; d = 1400; } else if (del && ci === 0) { del = false; wi = (wi + 1) % ws.length; d = 350; } setTimeout(tick, d);
        };
        tw.textContent = ''; setTimeout(tick, 1600);
    }
    var st = document.querySelector('.strip .wrap');
    if (st && !rm) { Array.prototype.slice.call(st.children).forEach(function (c) { var k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); st.appendChild(k); }); st.classList.add('mq'); }
    var mf = document.querySelector('.mfill'), ml = document.getElementById('mlabel');
    if (mf) {
        var s = new Date(2026, 6, 1), e = new Date(2027, 6, 1), p = Math.max(0, Math.min(1, (new Date() - s) / (e - s)));
        mf.style.width = (p * 100).toFixed(1) + '%'; if (ml) ml.textContent = 'Sekitar ' + Math.round(p * 12) + ' dari 12 bulan sudah berjalan';
        var mw = mf.parentNode;
        if (!rm && io2) { var mo = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { mw.classList.add('in'); mo.disconnect(); } }); }, { threshold: .5 }); mo.observe(mw); } else { mw.classList.add('in'); }
    }
    var shs = document.querySelectorAll('.sechead');
    if (rm || !io2) { shs.forEach(function (x) { x.classList.add('seen'); }); }
    else { var so = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('seen'); so.unobserve(x.target); } }); }, { threshold: .4 }); shs.forEach(function (x) { so.observe(x); }); }
    if (fine && !rm) {
        document.querySelectorAll('.card').forEach(function (c) { c.addEventListener('pointermove', function (ev) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); c.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }); });
        document.querySelectorAll('.hero .btn,.cta .btn,header .btn').forEach(function (btn) {
            btn.addEventListener('pointermove', function (ev) { var r = btn.getBoundingClientRect(); btn.style.translate = ((ev.clientX - r.left - r.width / 2) * .25) + 'px ' + ((ev.clientY - r.top - r.height / 2) * .35) + 'px'; });
            btn.addEventListener('pointerleave', function () { btn.style.translate = ''; });
        });
    }
    var hb = document.querySelector('.herobg');
    if (hb && !rm) {
        if (fine) {
            var g = document.createElement('div'); g.className = 'glow'; hb.appendChild(g);
            hb.addEventListener('pointermove', function (ev) {
                var r = hb.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
                g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; hb.style.setProperty('--px', (x / r.width - .5).toFixed(3)); hb.style.setProperty('--py', (y / r.height - .5).toFixed(3));
            });
        }
        window.addEventListener('scroll', function () { if (window.scrollY < 1200) hb.style.setProperty('--sy', window.scrollY); }, { passive: true });
    }
})();

/* ===== Sembunyikan tombol font saat footer terlihat ===== */
(function () {
    var f = document.querySelector('footer'), fs = document.querySelector('.fs');
    if (!f || !fs || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) { es.forEach(function (e) { fs.classList.toggle('hide', e.isIntersecting); }); }, { threshold: .05 }).observe(f);
})();

/* ===== Fitur: filter + detail proyek ===== */
(function () {
    var cards = Array.prototype.slice.call(document.querySelectorAll('#proyek .card'));
    document.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
            document.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === chip); });
            var f = chip.dataset.c;
            cards.forEach(function (card) {
                if (f === 'all' || card.dataset.cat === f) { card.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.remove('out'); }); }); }
                else { card.classList.add('out'); setTimeout(function () { if (card.classList.contains('out')) card.hidden = true; }, 260); }
            });
        });
    });
    var pd = document.getElementById('pd');
    if (!pd) return;
    function open(card) {
        pd.querySelector('#pdt').textContent = card.querySelector('h3').textContent;
        pd.querySelector('#pdd').textContent = card.dataset.detail || card.querySelector('p').textContent;
        var box = pd.querySelector('#pdp'); box.innerHTML = '';
        card.querySelectorAll('.pill').forEach(function (p) { var s = document.createElement('span'); s.className = 'pill'; s.textContent = p.textContent; box.appendChild(s); });
        pd.querySelector('.pdshot').className = 'pdshot ' + card.querySelector('.shot').className.replace('shot', '').trim();
        pd.showModal();
    }
    cards.forEach(function (card) {
        card.addEventListener('click', function () { open(card); });
        card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); } });
    });
    pd.addEventListener('click', function (e) { if (e.target === pd || e.target.classList.contains('x')) pd.close(); });
})();
