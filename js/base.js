/* Katte shared behaviour: menu, footer, text size, read aloud, word-split headings, reveal on scroll, progress bar */
(() => {
  const R = document.documentElement; R.classList.add('js');
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PHONE = '919742462125';
  const LIVE = !!(window.KATTE && KATTE.LIVE);
  if (!LIVE) R.classList.add('ev-off');
  const WA = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const MENU = [['index.html', 'Home', 'home'], ['kattes.html', 'Find your Katte', 'kattes'], ['events.html', 'Events', 'events'], ['family.html', 'For families', 'family'], ['shop.html', 'Shop', 'shop'], ['gallery.html', 'Gallery', 'gallery'], ['about.html', 'About us', 'about']];
  /* shared menu */
  const nav = $('nav.top');
  if (nav && !nav.children.length) {
    const pg = nav.dataset.page || '';
    nav.innerHTML = `<div class="in"><a class="brand" href="index.html" aria-label="Katte by Rasphera, home"><img src="img/logo-katte.png" width="326" height="180" fetchpriority="high" decoding="async" alt="Katte by Rasphera"></a>
<button class="burger" id="burger" aria-expanded="false" aria-controls="links">Menu</button>
<div class="links" id="links">${MENU.map(m => `<a href="${m[0]}"${m[2] === pg ? ' class="on" aria-current="page"' : ''}>${m[1]}</a>`).join('')}
<button type="button" class="tsz" id="tsz" aria-label="Make text bigger" title="Text size">A<span>A</span></button>
${LIVE ? '<a class="btn sun" href="events.html#passes">Buy a pass</a>' : '<a class="btn sun" href="index.html#join">Request a Katte</a>'}</div></div>`;
  }
  /* shared footer */
  const ft = $('footer.site');
  if (ft && !ft.children.length) {
    ft.innerHTML = `<div class="in">
<div><a class="flogo" href="index.html" aria-label="Katte by Rasphera, home"><img src="img/logo-katte-foot.png" width="460" height="279" loading="lazy" decoding="async" alt="Katte by Rasphera. The Neighbourhood Community for Senior Citizens"></a><p>The neighbourhood community for senior citizens. Coming to neighbourhoods across Bengaluru.</p><p style="margin-top:14px;font-family:Fraunces,serif;font-size:22px;color:#ffb65c">Banni, kootkoLLi.</p><p style="font-size:15px">Come, sit with us.</p></div>
<div><b>Katte</b><a href="kattes.html">Find your Katte</a><a href="events.html">${LIVE ? 'Events and passes' : 'Events (coming soon)'}</a><a href="first-visit.html">Your first visit</a><a href="family.html">For families</a><a href="shop.html">Shop and gifts</a><a href="gallery.html">Photo gallery</a></div>
<div><b>Rasphera</b><a href="about.html">About us</a><a href="partner.html">Care homes and partners</a><a href="volunteer.html">Learn and volunteer</a><a href="wall.html">The Katte wall</a><a href="contact.html">Contact</a></div>
<div><b>Talk to us</b><a href="https://wa.me/${PHONE}" target="_blank" rel="noopener">WhatsApp +91 97424 62125</a><a href="tel:+919742462125">Call +91 97424 62125</a><p style="margin-top:10px;font-size:15px">Rasphera, Bengaluru, Karnataka<br>Reg. No. BSD-F00154-2025-26</p></div></div>
<div class="bot">© 2026 Rasphera. Katte supports engagement, connection and joy. It is not a medical service.</div>`;
  }
  /* while events aren't live: swap booking links and labels for their "request" versions */
  if (!LIVE) $$('[data-off-href],[data-off-text],[data-off-html]').forEach(el => {
    if (el.dataset.offHref) el.setAttribute('href', el.dataset.offHref);
    if (el.dataset.offText) el.textContent = el.dataset.offText;
    if (el.dataset.offHtml) el.innerHTML = el.dataset.offHtml;
  });
  if (!$('.float') && !document.body.dataset.nofloat) {
    const a = document.createElement('a'); a.className = 'float'; a.target = '_blank'; a.rel = 'noopener';
    a.href = `https://wa.me/${PHONE}?text=` + encodeURIComponent('Namaskara, I\'d like to know more about Katte.');
    a.setAttribute('aria-label', 'Chat with us on WhatsApp'); a.innerHTML = WA + '<span>Talk to us</span>'; document.body.appendChild(a);
  }
  if (!document.body.dataset.notalk && !location.pathname.endsWith('talk.html')) {
    const t = document.createElement('a'); t.className = 'talkfab'; t.href = 'talk.html';
    t.setAttribute('aria-label', 'Talk to Katte by voice');
    t.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Talk to Katte</span>';
    document.body.appendChild(t);
  }
  /* menu toggle */
  const bg = $('#burger'), nv = $('nav.top');
  if (bg) {
    bg.onclick = () => { const o = nv.classList.toggle('open'); bg.setAttribute('aria-expanded', o); bg.textContent = o ? 'Close' : 'Menu' };
    $$('#links a').forEach(a => a.addEventListener('click', () => { nv.classList.remove('open'); bg.setAttribute('aria-expanded', false); bg.textContent = 'Menu' }));
  }
  /* text size: three steps, remembered on this device */
  const TS = ['', 'ts1', 'ts2']; let ts = 0;
  try { ts = +(localStorage.getItem('katteTS') || 0) % 3 } catch (e) { }
  const applyTS = () => { TS.forEach(c => c && R.classList.remove(c)); if (TS[ts]) R.classList.add(TS[ts]); const b = $('#tsz'); if (b) { b.setAttribute('aria-label', ts === 2 ? 'Make text normal size' : 'Make text bigger'); b.dataset.s = ts } };
  applyTS();
  document.addEventListener('click', e => { if (e.target.closest('#tsz')) { ts = (ts + 1) % 3; try { localStorage.setItem('katteTS', ts) } catch (_) { } applyTS() } });
  /* read aloud for any [data-read] button: reads the element named in data-read */
  let speaking = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-read]'); if (!b) return;
    const S = window.speechSynthesis; if (!S) { b.textContent = 'Reading aloud is not available here'; return }
    if (speaking === b) { S.cancel(); speaking = null; b.classList.remove('on'); b.lastChild.textContent = ' Read this aloud'; return }
    S.cancel(); $$('[data-read].on').forEach(x => { x.classList.remove('on'); x.lastChild.textContent = ' Read this aloud' });
    const el = document.getElementById(b.dataset.read); if (!el) return;
    const u = new SpeechSynthesisUtterance(el.innerText.replace(/\s+/g, ' ')); u.lang = 'en-IN'; u.rate = .9;
    u.onend = () => { b.classList.remove('on'); b.lastChild.textContent = ' Read this aloud'; speaking = null };
    speaking = b; b.classList.add('on'); b.lastChild.textContent = ' Stop reading'; S.speak(u);
  });
  /* headings word by word */
  function split(root) {
    (root || document).querySelectorAll('.split:not([data-sp])').forEach(h => {
      h.dataset.sp = 1; let i = 0;
      const walk = n => [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.appendChild(document.createTextNode(t)); else { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; f.appendChild(s) } });
          c.replaceWith(f);
        } else if (c.nodeType === 1) { c.classList.add('w'); c.style.setProperty('--i', i++) }
      });
      walk(h);
    });
  }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  function watch() { split(); $$('.rv:not(.shown),.split:not(.shown)').forEach(el => io.observe(el)) }
  const prog = $('#prog');
  addEventListener('scroll', () => { if (!prog) return; const h = R.scrollHeight - innerHeight; prog.style.transform = `scaleX(${h > 0 ? (scrollY / h).toFixed(4) : 0})` }, { passive: true });
  /* a shared WhatsApp link maker and a gentle db saver */
  const wa = msg => `https://wa.me/${PHONE}?text=` + encodeURIComponent(msg);
  let dbp = null;
  const db = () => dbp || (dbp = (async () => { try { if (window.claude && claude.use) { const d = await claude.use('db'); const u = await claude.use('user'); const id = u && u.id ? await u.id() : null; return d && id ? { d, id } : null } } catch (e) { } return null })());
  async function save(col, rec) { const c = await db(); if (!c) return false; try { const ref = c.d.collection(col).doc(c.id); let prev = []; try { const g = await ref.get(); const v = g && (typeof g.data === 'function' ? g.data() : g); if (v && Array.isArray(v.items)) prev = v.items } catch (_) { } await ref.set({ items: prev.concat([Object.assign({ at: new Date().toISOString() }, rec)]).slice(-25) }); return true } catch (e) { return false } }
  window.K = { $, $$, esc, reduce, watch, wa, save, PHONE, LIVE };
})();
