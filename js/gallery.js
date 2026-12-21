/* Katte gallery: photo river, album index, scroll-built collages, every-photo wall and a full-screen viewer. */
(() => {
  const D = document, $ = s => D.querySelector(s), $$ = s => [...D.querySelectorAll(s)];
  const ALB = (window.KATTE_GALLERY || []).filter(a => a && a.photos && a.photos.length);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, lerp = (a, b, t) => a + (b - a) * t, ease = t => 1 - Math.pow(1 - t, 3);

  /* every photo, in album order, with a back-reference to its album */
  const ALL = []; ALB.forEach((a, ai) => a.photos.forEach((p, pi) => ALL.push(Object.assign({ ai, pi, album: a }, p))));
  const src = (p, s) => `${p.f}-${s}.jpg`;
  const set = p => `${src(p, 'sm')} 480w, ${src(p, 'md')} 1000w, ${src(p, 'lg')} 1800w`;
  const img = (p, sizes, s = 'md', lazy = true) => `<img src="${src(p, s)}" srcset="${set(p)}" sizes="${sizes}" width="${p.w}" height="${p.h}" ${lazy ? 'loading="lazy"' : ''} decoding="async" alt="${esc(p.alt || p.cap || p.album.title)}">`;

  if (!ALB.length) {                       /* no albums yet: keep the invitation, hide the rest */
    $('#river').remove(); $('#gsub').textContent = 'Our first albums from Rasphera events are being added now. Come back soon, or share yours.';
    window.K && K.watch && K.watch();
    return;
  }

  /* ---------- hero: stats + a drifting river of photos ---------- */
  const st = $('#gstats'); st.hidden = false;
  st.innerHTML = `<div><b data-n="${ALL.length}">0</b><span>photos</span></div><div><b data-n="${ALB.length}">0</b><span>${ALB.length === 1 ? 'collection' : 'collections'}</span></div>`;
  const count = () => $$('#gstats b').forEach(b => { const n = +b.dataset.n; if (reduce) { b.textContent = n; return } const t0 = performance.now(); const tick = t => { const k = ease(cl((t - t0) / 1400)); b.textContent = Math.round(n * k); if (k < 1) requestAnimationFrame(tick) }; requestAnimationFrame(tick) });
  setTimeout(count, 400);
  const pool = ALL.slice().sort((a, b) => ((a.ai * 7 + a.pi * 13) % 11) - ((b.ai * 7 + b.pi * 13) % 11));
  const rows = innerWidth < 640 ? 2 : 3, river = $('#river');
  let rh = '';
  for (let r = 0; r < rows; r++) {
    let pics = pool.filter((_, i) => i % rows === r); if (!pics.length) pics = pool;
    while (pics.length < 8) pics = pics.concat(pics);
    const cell = pics.map(p => `<button type="button" data-g="${ALL.indexOf(p)}" style="--ar:${(p.w / p.h).toFixed(3)};--c:${p.c || '#e6dac2'}" aria-label="Open photo">${`<img src="${src(p, 'sm')}" width="${p.w}" height="${p.h}" alt="" ${r ? 'loading="lazy"' : ''} decoding="async">`}</button>`).join('');
    rh += `<div class="row${r % 2 ? ' rev' : ''}" style="--d:${55 + r * 12 + pics.length * 2}s">${cell}${cell.replace(/data-g=/g, 'aria-hidden="true" tabindex="-1" data-g=')}</div>`;
  }
  river.innerHTML = rh;

  /* ---------- album index ---------- */
  if (ALB.length > 1) {
    $('#albums').hidden = false;
    $('#rail').innerHTML = ALB.map((a, i) => { const c = a.photos[a.cover || 0]; return `<a class="acard rv" data-d="${i % 4}" href="#al-${esc(a.id)}"><div class="cv" style="--c:${c.c || '#e6dac2'}">${img(Object.assign({ album: a }, c), '260px', 'sm')}</div><div class="tx"><b>${esc(a.title)}</b><small>${esc([a.date, a.place, a.photos.length + ' photos'].filter(Boolean).join(' · '))}</small></div></a>` }).join('');
  }

  /* ---------- collage scenes: photos fly in and settle as you scroll ---------- */
  const TD = { 1: [[3, 1, 8, 4]], 2: [[1, 1, 7, 4], [8, 1, 5, 4]], 3: [[1, 1, 6, 4], [7, 1, 6, 2], [7, 3, 6, 2]], 4: [[1, 1, 5, 4], [6, 1, 4, 2], [10, 1, 3, 2], [6, 3, 7, 2]], 5: [[1, 1, 5, 4], [6, 1, 3, 2], [9, 1, 4, 2], [6, 3, 4, 2], [10, 3, 3, 2]] };
  const TM = { 1: [[1, 1, 6, 8]], 2: [[1, 1, 6, 4], [1, 5, 6, 4]], 3: [[1, 1, 6, 4], [1, 5, 3, 4], [4, 5, 3, 4]], 4: [[1, 1, 6, 4], [1, 5, 3, 4], [4, 5, 3, 2], [4, 7, 3, 2]] };
  const MAXB = 3;                          /* collage groups per event; the rest are in "Every photo" */
  let mob = null, scenes = [];
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) };

  function build() {
    const m = innerWidth <= 760; if (m === mob) return; mob = m;
    const per = m ? 4 : 5, T = m ? TM : TD;
    let h = '', n = 0;
    ALB.forEach((a, ai) => {
      const groups = []; for (let i = 0; i < a.photos.length && groups.length < MAXB; i += per) groups.push(a.photos.slice(i, i + per));
      groups.forEach((g, gi) => {
        const lay = T[g.length];
        h += `<section class="scene${reduce ? ' static' : ''}" ${gi === 0 ? `id="al-${esc(a.id)}"` : ''} style="height:${reduce ? 'auto' : (m ? 175 : 190) + 'vh'}"><div class="stick">
<div class="sh"><div><p class="k">${esc([a.date, a.place].filter(Boolean).join(' · ') || ('Collection ' + (ai + 1) + ' of ' + ALB.length))}</p><h2>${esc(a.title)}</h2>${gi === 0 && a.blurb ? `<p>${esc(a.blurb)}</p>` : ''}</div>${groups.length > 1 ? `<div class="ct">Part ${gi + 1} of ${groups.length}</div>` : ''}</div>
<div class="collage">${g.map((p, i) => { const L = lay[i], idx = ALL.findIndex(q => q.ai === ai && q.f === p.f), s = n++; const fin = ((rnd(s, 1) - .5) * 4).toFixed(2);
          return `<figure class="tile" data-g="${idx}" data-s="${s}" data-fr="${fin}" style="grid-column:${L[0]}/span ${L[2]};grid-row:${L[1]}/span ${L[3]};--c:${p.c || '#e6dac2'}${reduce ? `;transform:rotate(${fin}deg)` : ''}" tabindex="0" role="button" aria-label="Open photo${p.cap ? ': ' + esc(p.cap) : ''}"><div class="im">${img(Object.assign({ album: a }, p), m ? '90vw' : (L[2] > 5 ? '50vw' : '30vw'))}</div>${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>` }).join('')}</div>
</div></section>`;
      });
    });
    $('#scenes').innerHTML = h;
    scenes = $$('.scene').map(el => ({ el, tiles: [...el.querySelectorAll('.tile')].map(t => { const s = +t.dataset.s; const side = rnd(s, 2) < .5 ? -1 : 1; return { t, dx: side * (.35 + rnd(s, 3) * .35), dy: (rnd(s, 4) - .3) * .9, r0: (rnd(s, 5) - .5) * 50, fr: +t.dataset.fr } }) }));
    bindOpen($('#scenes'));
    frame();
  }

  let ticking = false;
  function frame() {
    ticking = false; if (reduce) return;
    const vh = innerHeight, vw = innerWidth;
    scenes.forEach(sc => {
      const r = sc.el.getBoundingClientRect();
      if (r.bottom < -vh * .2 || r.top > vh * 1.2) return;
      const p = cl((vh * .55 - r.top) / (r.height - vh * .45));
      sc.el.classList.toggle('lit', p > .02);
      const n = sc.tiles.length;
      sc.tiles.forEach((o, i) => {
        const a = (i / Math.max(n, 1)) * .55, k = ease(cl((p - a) / .32));
        o.t.style.opacity = cl(k * 1.8).toFixed(3);
        o.t.style.transform = `translate3d(${(o.dx * vw * (1 - k)).toFixed(1)}px,${(o.dy * vh * (1 - k)).toFixed(1)}px,0) rotate(${lerp(o.r0, o.fr, k).toFixed(2)}deg) scale(${lerp(.55, 1, k).toFixed(3)})`;
      });
    });
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame) } };
  addEventListener('scroll', onScroll, { passive: true });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { build(); frame(); navh() }, 150) });
  const navh = () => { const n = $('nav.top'); D.documentElement.style.setProperty('--navh', (n ? n.offsetHeight : 74) + 'px') };
  navh(); build();

  /* ---------- every photo: masonry wall with event filters ---------- */
  $('#every').hidden = false;
  const chips = $('#gchips');
  if (ALB.length > 1) chips.innerHTML = `<button type="button" data-a="" aria-pressed="true">Everything</button>` + ALB.map((a, i) => `<button type="button" data-a="${i}" aria-pressed="false">${esc(a.title)}</button>`).join('');
  else chips.remove();
  $('#masonry').innerHTML = ALL.map((p, i) => `<button type="button" class="mi" data-g="${i}" data-a="${p.ai}" style="--ar:${(p.w / p.h).toFixed(4)};--c:${p.c || '#e6dac2'};transition-delay:${(i % 4) * 70}ms" aria-label="Open photo${p.cap ? ': ' + esc(p.cap) : ''}">${img(p, '(max-width:760px) 46vw, 290px', 'sm')}</button>`).join('');
  const mis = $$('.mi');
  const mio = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); mio.unobserve(e.target) } }), { rootMargin: '0px 0px -5% 0px' }) : null;
  mis.forEach(m => mio ? mio.observe(m) : m.classList.add('on'));
  if (chips.isConnected) chips.querySelectorAll('button').forEach(b => b.onclick = () => {
    chips.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    mis.forEach(m => { const hit = !b.dataset.a || m.dataset.a === b.dataset.a; m.hidden = !hit; if (hit) { m.classList.remove('on'); requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('on'))) } });
  });

  /* ---------- full-screen viewer: swipe, arrows, keys, thumbnails ---------- */
  function openAt(gi) {
    const p0 = ALL[gi]; const seq = ALL.filter(p => p.ai === p0.ai); let i = seq.indexOf(p0);
    const lb = D.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = `<div class="top"><div><b>${esc(p0.album.title)}</b><span class="n"></span></div><button class="x" type="button" aria-label="Close">×</button></div>
<div class="stage"><button class="nv pv" type="button" aria-label="Previous photo">‹</button><button class="nv nx" type="button" aria-label="Next photo">›</button></div>
<div class="bot"><p class="cap"></p><div class="thumbs">${seq.map((p, k) => `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}"><img src="${src(p, 'sm')}" alt="" loading="lazy"></button>`).join('')}</div></div>`;
    D.body.appendChild(lb); D.documentElement.style.overflow = 'hidden';
    const stage = lb.querySelector('.stage'), cap = lb.querySelector('.cap'), num = lb.querySelector('.n'), th = [...lb.querySelectorAll('.thumbs button')];
    const preload = k => { const p = seq[(k + seq.length) % seq.length]; if (p) { const im = new Image(); im.srcset = set(p); im.sizes = '100vw' } };
    function show(k) {
      i = (k + seq.length) % seq.length; const p = seq[i];
      const el = D.createElement('img'); el.srcset = set(p); el.sizes = '100vw'; el.src = src(p, 'lg'); el.alt = p.alt || p.cap || p.album.title;
      stage.appendChild(el);
      const go = () => { stage.querySelectorAll('img.cur').forEach(o => { o.classList.remove('cur'); setTimeout(() => o.remove(), 500) }); requestAnimationFrame(() => el.classList.add('cur')) };
      el.decode ? el.decode().then(go, go) : (el.onload = go);
      cap.textContent = p.cap || ''; num.textContent = `${i + 1} of ${seq.length}`;
      th.forEach((b, k2) => b.classList.toggle('on', k2 === i)); th[i] && th[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
      preload(i + 1); preload(i - 1);
    }
    const close = () => { lb.classList.remove('on'); D.removeEventListener('keydown', key); D.documentElement.style.overflow = ''; setTimeout(() => lb.remove(), 350); last && last.focus && last.focus() };
    const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1) };
    const last = D.activeElement;
    lb.querySelector('.x').onclick = close; lb.querySelector('.pv').onclick = () => show(i - 1); lb.querySelector('.nx').onclick = () => show(i + 1);
    th.forEach(b => b.onclick = () => show(+b.dataset.k));
    stage.addEventListener('click', e => { if (e.target === stage) close() });
    let sx = null; stage.addEventListener('pointerdown', e => { sx = e.clientX }); stage.addEventListener('pointerup', e => { if (sx == null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) show(i + (d < 0 ? 1 : -1)) });
    D.addEventListener('keydown', key);
    if (seq.length < 2) lb.querySelectorAll('.nv,.thumbs').forEach(e => e.remove());
    show(i); requestAnimationFrame(() => lb.classList.add('on')); lb.querySelector('.x').focus();
  }
  function bindOpen(root) {
    root.querySelectorAll('[data-g]').forEach(el => {
      if (el.dataset.b) return; el.dataset.b = 1;
      el.addEventListener('click', () => openAt(+el.dataset.g));
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(+el.dataset.g) } });
    });
  }
  bindOpen(river); bindOpen($('#masonry'));
  /* fill the share stack with three real photos */
  const stk = $('#gstack');
  if (stk) [...stk.children].forEach((el, k) => { const p = pool[k * 3 % pool.length]; if (p) { el.classList.add('ph'); el.innerHTML = `<img src="${src(p, 'sm')}" alt="" loading="lazy" decoding="async">` } });
  window.K && K.watch && K.watch();
})();
