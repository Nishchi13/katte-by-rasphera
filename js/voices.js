/* Katte video stories: short real videos from seniors, caregivers and their families.
   Videos are listed in js/data.js (VOICES). Each one loads only when someone taps play.
   Home page: the section stays hidden until there is at least one video.
   Katte wall: shows every video, plus an invitation to send one. */
(() => {
  const D = document, K = window.KATTE || {}, LIST = (K.VOICES || []).filter(v => v && v.video);
  const PHONE = K.PHONE || '919742462125';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GROUPS = { senior: 'Seniors', caregiver: 'Caregivers', family: 'Families' }, ONE = { senior: 'Senior', caregiver: 'Caregiver', family: 'Family' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';

  const css = `
.vband{background:#1f3a23;color:#e3eddb;padding:clamp(64px,9vw,120px) max(5vw,18px);position:relative;overflow:hidden}
.vband:before{content:"";position:absolute;inset:auto -10% -40% -10%;height:70%;background:radial-gradient(closest-side,rgba(255,182,92,.16),transparent);pointer-events:none}
.vband .vin{max-width:1180px;margin:0 auto;position:relative}
.vband .vhead{max-width:760px;margin:0 auto 34px;text-align:center}
.vband .vk{display:inline-block;font-weight:700;color:#ffb65c;font-size:16px;padding-bottom:4px;border-bottom:3px solid rgba(255,182,92,.6)}
.vband h2{font-family:Fraunces,Georgia,serif;font-weight:600;color:#fbf6ea;font-size:clamp(26px,3vw,38px);line-height:1.15;margin-top:10px}
.vband .vsub{color:#cfe0c2;font-size:17px;margin-top:12px;line-height:1.6}
.vtabs{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:0 auto 34px}
.vtabs button{min-height:46px;padding:0 20px;border-radius:999px;border:1.5px solid rgba(251,246,234,.3);background:transparent;color:#fbf6ea;font:700 15px "Atkinson Hyperlegible",system-ui,sans-serif;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.vtabs button[aria-pressed="true"]{background:#ffb65c;border-color:#ffb65c;color:#3a2400}
.vtabs button:hover{border-color:#ffb65c}
.vtabs .n{opacity:.7;font-weight:400;margin-left:4px}
.vgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,290px));justify-content:center;gap:22px;align-items:start}
.vcard{background:#fffdf8;color:#1d2a1f;border-radius:24px;overflow:hidden;box-shadow:0 26px 50px -28px rgba(0,0,0,.6);transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s,opacity .5s;opacity:0;transform:translateY(26px)}
.vcard.on{opacity:1;transform:none}
.vcard.on:hover{transform:translateY(-6px);box-shadow:0 34px 60px -28px rgba(0,0,0,.7)}
.vcard[hidden]{display:none}
@media(min-width:761px){.vcard.wide{grid-column:span 2}}
.vplay{position:relative;display:block;width:100%;border:0;padding:0;cursor:pointer;background:#2f5a34;aspect-ratio:4/5;overflow:hidden}
.vcard.wide .vplay{aspect-ratio:16/10}
.vplay img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.22,1,.36,1)}
.vcard:hover .vplay img{transform:scale(1.05)}
.vplay:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 50%,rgba(0,0,0,.45))}
.vplay .pb{position:absolute;left:50%;top:50%;width:68px;height:68px;margin:-34px 0 0 -34px;border-radius:50%;background:rgba(255,253,248,.95);color:#c2600c;display:grid;place-items:center;z-index:2;box-shadow:0 10px 24px rgba(0,0,0,.3);transition:transform .35s cubic-bezier(.22,1,.36,1)}
.vplay .pb:before{content:"";position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(255,253,248,.7);animation:vring 2.4s ease-out infinite}
.vplay .pb svg{width:30px;height:30px;margin-left:4px}
.vplay:hover .pb,.vplay:focus-visible .pb{transform:scale(1.1)}
.vplay .len{position:absolute;right:12px;bottom:12px;z-index:2;background:rgba(0,0,0,.55);color:#fff;font:700 13px "Atkinson Hyperlegible",sans-serif;border-radius:999px;padding:3px 10px}
.vplay .grp{position:absolute;left:12px;top:12px;z-index:2;background:#fffdf8;color:#1f3a23;font:700 13px "Atkinson Hyperlegible",sans-serif;border-radius:999px;padding:4px 11px}
.vbody{padding:18px 20px 20px}
.vbody q{display:block;font:italic 600 18px/1.4 Fraunces,Georgia,serif;color:#1f3a23;quotes:"\\201C" "\\201D"}
.vbody .who{margin-top:12px;font-weight:700;font-size:15px;color:#1d2a1f}
.vbody .who small{display:block;font-weight:400;color:#5a6358;font-size:14px;margin-top:2px}
@keyframes vring{0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.35);opacity:0}}
.vinvite{margin:38px auto 0;max-width:860px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:20px;align-items:center;background:rgba(251,246,234,.07);border:1.5px dashed rgba(251,246,234,.3);border-radius:26px;padding:22px 26px}
.vinvite .ic{width:56px;height:56px;border-radius:50%;background:#ffb65c;color:#3a2400;display:grid;place-items:center}
.vinvite .ic svg{width:26px;height:26px}
.vinvite b{display:block;font:600 20px Fraunces,Georgia,serif;color:#fbf6ea}
.vinvite p{color:#cfe0c2;font-size:15px;margin-top:4px;line-height:1.55}
.vinvite a{display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:0 22px;border-radius:999px;background:#25d366;color:#0b2e14;font:700 16px "Atkinson Hyperlegible",sans-serif;text-decoration:none;white-space:nowrap;transition:transform .3s}
.vinvite a:hover{transform:translateY(-2px)}
.vinvite a svg{width:20px;height:20px}
.vtips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:860px;margin:18px auto 0}
.vtips div{background:rgba(251,246,234,.06);border-radius:18px;padding:16px 18px;color:#cfe0c2;font-size:15px;line-height:1.5}
.vtips b{display:block;color:#ffb65c;font-size:15px;margin-bottom:2px}
.vbox{position:fixed;inset:0;z-index:300;background:rgba(12,22,14,.88);display:grid;place-items:center;padding:20px;opacity:0;transition:opacity .35s;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.vbox.on{opacity:1}
.vbox .vf{position:relative;width:min(100%,var(--vw,460px));max-height:calc(100vh - 40px);display:flex;flex-direction:column;background:#000;border-radius:22px;overflow:hidden;transform:scale(.94);transition:transform .45s cubic-bezier(.22,1,.36,1)}
.vbox.on .vf{transform:none}
.vbox video{width:100%;max-height:calc(100vh - 150px);background:#000;display:block}
.vbox .vcap{background:#fffdf8;padding:14px 18px;color:#1d2a1f;font-size:15px}
.vbox .vcap b{font-family:Fraunces,Georgia,serif;font-size:17px;color:#1f3a23}
.vbox .x{position:absolute;top:10px;right:10px;z-index:2;width:48px;height:48px;border-radius:50%;border:0;background:rgba(255,253,248,.95);color:#1f3a23;font:700 24px/1 sans-serif;cursor:pointer}
.vbox .spin{position:absolute;left:50%;top:40%;width:40px;height:40px;margin-left:-20px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#ffb65c;animation:vspin 1s linear infinite;pointer-events:none}
.vbox.ready .spin{display:none}
@keyframes vspin{to{transform:rotate(360deg)}}
@media(max-width:760px){.vinvite{grid-template-columns:1fr;text-align:center;justify-items:center}.vtips{grid-template-columns:1fr}.vgrid{grid-template-columns:repeat(auto-fit,minmax(150px,270px));gap:14px}.vbody{padding:14px}.vbody q{font-size:16px}}
@media(prefers-reduced-motion:reduce){.vcard{opacity:1;transform:none;transition:none}.vplay .pb:before{animation:none}.vbox,.vbox .vf{transition:none}}`;

  const invite = () => `<div class="vinvite">
 <span class="ic" aria-hidden="true">${PLAY}</span>
 <div><b>Were you at a Rasphera games session?</b><p>Seniors, caregivers, sons, daughters and grandchildren: send us a short video about your day with us. We'd love to share it here, with your permission.</p></div>
 <a href="https://wa.me/${PHONE}?text=${encodeURIComponent('Namaskara! I\'d like to share a video about Katte / Rasphera.')}" target="_blank" rel="noopener">${WA}Send your video</a>
</div>`;

  const card = (v, i) => `<article class="vcard${v.shape === 'wide' ? ' wide' : ''}" data-g="${esc(v.group)}" style="transition-delay:${(i % 4) * 90}ms">
 <button class="vplay" type="button" data-i="${i}" aria-label="Play video from ${esc(v.name)}">
  ${v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy" decoding="async">` : ''}
  <span class="grp">${esc(ONE[v.group] || '')}</span>
  <span class="pb">${PLAY}</span>${v.length ? `<span class="len">${esc(v.length)}</span>` : ''}
 </button>
 <div class="vbody">${v.quote ? `<q>${esc(v.quote)}</q>` : ''}<p class="who">${esc(v.name)}<small>${esc([v.role, v.where].filter(Boolean).join(' · '))}</small></p></div>
</article>`;

  function open(v) {
    const box = D.createElement('div'); box.className = 'vbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Video from ' + v.name);
    box.style.setProperty('--vw', v.shape === 'wide' ? '960px' : '460px');
    box.innerHTML = `<div class="vf"><button class="x" type="button" aria-label="Close video">×</button><span class="spin" aria-hidden="true"></span>
<video controls playsinline preload="auto" ${v.poster ? `poster="${esc(v.poster)}"` : ''}><source src="${esc(v.video)}" type="video/mp4">${v.captions ? `<track kind="captions" src="${esc(v.captions)}" srclang="${esc(v.lang || 'en')}" label="Captions" default>` : ''}</video>
<div class="vcap"><b>${esc(v.name)}</b>${v.role ? ' · ' + esc(v.role) : ''}${v.where ? '<br>' + esc(v.where) : ''}</div></div>`;
    D.body.appendChild(box); const prevFocus = D.activeElement;
    const vid = box.querySelector('video'), x = box.querySelector('.x');
    const ready = () => box.classList.add('ready');
    vid.addEventListener('canplay', ready, { once: true }); vid.addEventListener('error', ready, { once: true });
    requestAnimationFrame(() => box.classList.add('on'));
    vid.play().catch(() => {}); x.focus();
    const close = () => { vid.pause(); box.classList.remove('on'); D.removeEventListener('keydown', key); setTimeout(() => box.remove(), reduce ? 0 : 350); prevFocus && prevFocus.focus && prevFocus.focus() };
    const key = e => { if (e.key === 'Escape') close() };
    x.onclick = close; box.addEventListener('click', e => { if (e.target === box) close() }); D.addEventListener('keydown', key);
  }

  D.querySelectorAll('[data-voices]').forEach(host => {
    const full = host.dataset.voices === 'full';
    if (!LIST.length && !full) { host.remove(); return }
    if (!D.getElementById('vcss')) { const s = D.createElement('style'); s.id = 'vcss'; s.textContent = css; D.head.appendChild(s) }
    const groups = Object.keys(GROUPS).filter(g => LIST.some(v => v.group === g));
    const shown = full ? LIST : LIST.slice(0, 8);
    host.classList.add('vband'); host.hidden = false;
    host.innerHTML = `<div class="vin">
 <div class="vhead"><span class="vk">In their own words</span><h2>${LIST.length ? 'Seniors, caregivers and families on what Rasphera means to them.' : 'Your story could be the first one here.'}</h2>
 <p class="vsub">${LIST.length ? 'Real people from our games sessions and events, in their own voices. Tap a story to watch.' : 'We are gathering short videos from the seniors, caregivers and families who joined our games sessions and events.'}</p></div>
 ${groups.length > 1 ? `<div class="vtabs" role="group" aria-label="Show stories from"><button type="button" data-g="" aria-pressed="true">Everyone <span class="n">${LIST.length}</span></button>${groups.map(g => `<button type="button" data-g="${g}" aria-pressed="false">${GROUPS[g]} <span class="n">${LIST.filter(v => v.group === g).length}</span></button>`).join('')}</div>` : ''}
 ${shown.length ? `<div class="vgrid">${shown.map(card).join('')}</div>` : ''}
 ${!full && LIST.length > shown.length ? `<p style="text-align:center;margin-top:26px"><a href="wall.html#voices" style="color:#ffb65c;font-weight:700">See all ${LIST.length} stories</a></p>` : ''}
 ${invite()}
</div>`;
    const cards = [...host.querySelectorAll('.vcard')];
    host.querySelectorAll('.vplay').forEach(b => b.onclick = () => open(LIST[+b.dataset.i]));
    host.querySelectorAll('.vtabs button').forEach(b => b.onclick = () => {
      host.querySelectorAll('.vtabs button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      cards.forEach(c => { const hit = !b.dataset.g || c.dataset.g === b.dataset.g; c.hidden = !hit; if (hit) { c.classList.remove('on'); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('on'))) } });
    });
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), { threshold: .12 });
      cards.forEach(c => io.observe(c));
    } else cards.forEach(c => c.classList.add('on'));
  });
})();
