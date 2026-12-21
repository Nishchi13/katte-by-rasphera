/* Katte motion layer: leaves, wipes, tilting cards, ripples, depth, a swaying footer tree and a back-to-top button. */
(() => {
  const D = document, $$ = s => [...D.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const LEAF = c => `<svg viewBox="0 0 40 40"><path d="M6 34C6 18 16 6 34 6c0 18-12 28-28 28z" fill="${c}"/><path d="M6 34 26 14" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/></svg>`;
  const COLS = ['#5c8a43', '#6f9e4f', '#8bb66a', '#c9a24a', '#4c7a3c'];


  /* 0. images: hold their space, then fade in when ready (skips photos with their own reveal) */
  const smooth = img => {
    if (img.closest('.bphoto') || img.dataset.fx) return; img.dataset.fx = 1;
    if (img.complete && img.naturalWidth) return;
    img.classList.add('fx-img');
    const ok = () => img.classList.add('fx-ok');
    img.addEventListener('load', ok, { once: true }); img.addEventListener('error', ok, { once: true });
  };
  $$('img').forEach(smooth);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType !== 1) return; if (n.tagName === 'IMG') smooth(n); else n.querySelectorAll && n.querySelectorAll('img').forEach(smooth) }))).observe(D.body, { childList: true, subtree: true });

  /* 1. falling leaves in the opening band */
  if (!reduce) {
    const host = D.querySelector('header.hero, header.pagehero, header.hero2, header.word, header.letter, .hero, .pagehero');
    if (host) {
      host.classList.add('fx-host');
      const box = D.createElement('div'); box.className = 'fx-leaves'; box.setAttribute('aria-hidden', 'true');
      let h = ''; for (let i = 0; i < 9; i++) {
        const s = 16 + Math.random() * 16, d = 14 + Math.random() * 12, w = -Math.random() * d;
        h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;--s:${s.toFixed(0)}px;--d:${d.toFixed(1)}s;--w:${w.toFixed(1)}s;--x:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 540 - 270).toFixed(0)}deg">${LEAF(COLS[i % COLS.length])}</i>`;
      }
      box.innerHTML = h; host.prepend(box);
    }
  }

  /* 2. things that animate as they come into view */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target) } }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
  $$('.kick').forEach(k => io.observe(k));
  /* a fully clipped element never counts as visible, so watch its parent and unveil the picture */
  const wio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { (e.target._fxw || []).forEach(w => w.classList.add('fx-in')); wio.unobserve(e.target) } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  if (!reduce) $$('.pagehero .art, .ptop .scene, .meaning .art, .door, .duo, .painting, #kits3, .tn').forEach(el => { if (!el.closest('.fx-wipe') && !el.classList.contains('nowipe')) { el.classList.add('fx-wipe'); const p = el.parentElement || el; (p._fxw = p._fxw || []).push(el); wio.observe(p) } });

  /* 3. cards lean towards the pointer (mouse only) */
  if (fine && !reduce) {
    const CARDS = '.card,.mv,.pr,.door,.kc,.kit,.ps,.kt,.path,.pp,.ev,.wa,.pol,.always>div,.how>div';
    const attach = el => {
      if (el.dataset.fxt) return; el.dataset.fxt = 1; el.classList.add('fx-tilt');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const g = D.createElement('span'); g.className = 'fx-glare'; el.appendChild(g);
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add('fx-tilting');
        el.style.transform = `perspective(900px) translateY(-6px) rotateX(${((.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - .5) * 7).toFixed(2)}deg)`;
        el.style.setProperty('--gx', (x * 100).toFixed(0) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('fx-tilting'); el.style.transform = '' });
    };
    const scan = () => $$(CARDS).forEach(attach);
    scan(); new MutationObserver(() => scan()).observe(D.body, { childList: true, subtree: true });
  }

  /* 4. ripple where you tap a button */
  D.addEventListener('pointerdown', e => {
    if (reduce) return;
    const b = e.target.closest('.btn'); if (!b) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2;
    const k = D.createElement('span'); k.className = 'fx-ripple';
    k.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.appendChild(k); setTimeout(() => k.remove(), 750);
  });

  /* 5. gentle depth: opening pictures drift slower than the page */
  if (!reduce) {
    const par = $$('.pagehero .art, .hero .map, header.word .kn, .hero2 .trio').filter(Boolean);
    par.forEach(p => p.classList.add('fx-par'));
    let tick = false;
    addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { tick = false; const y = scrollY; if (y > innerHeight * 1.2) return; par.forEach(p => p.style.transform = `translateY(${(y * .12).toFixed(1)}px)`) });
    }, { passive: true });
  }

  /* 6. a swaying banyan in the footer */
  const ft = D.querySelector('footer .in > div, footer.site .in > div');
  if (ft && !ft.querySelector('.fx-foot-tree') && !ft.querySelector('.flogo')) {
    ft.insertAdjacentHTML('afterbegin', '<svg class="fx-foot-tree" viewBox="0 0 120 84" aria-hidden="true"><g class="cn"><circle cx="60" cy="34" r="24" fill="#4c7a3c"/><circle cx="40" cy="44" r="16" fill="#3f6b33"/><circle cx="82" cy="43" r="17" fill="#3f6b33"/><circle cx="62" cy="20" r="13" fill="#5c8a43"/></g><path d="M60 48v24M60 58l-9-6M60 56l9-7" stroke="#d8c3a2" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="76" rx="34" ry="6" fill="#b99f7b"/><ellipse cx="60" cy="73" rx="34" ry="5" fill="#d8c3a2"/></svg>');
  }

  /* footer logo card rises in once the footer comes into view */
  const fl = D.querySelector('footer a.flogo');
  if (fl) { const fo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fl.classList.add('fx-in'); fo.disconnect() } }), { rootMargin: '0px 0px -40px 0px' }); fo.observe(fl.closest('footer') || fl) }

  /* 7. back to top */
  const top = D.createElement('button'); top.type = 'button'; top.className = 'fx-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  top.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  D.body.appendChild(top);
  addEventListener('scroll', () => top.classList.toggle('on', scrollY > innerHeight * 1.5), { passive: true });
})();
