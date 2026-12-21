/* Katte shared touches on every page: the Talk to Katte button with its banyan icon,
   a short greeting bubble, and a note that confirms the text size. */
(() => {
  const D = document, R = D.documentElement;
  const css = `
.talkfab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(max(16px,env(safe-area-inset-bottom)) + 70px);z-index:55;display:flex;align-items:center;gap:10px;min-height:58px;padding:0 20px 0 6px;border-radius:999px;background:#fffdf8;border:2px solid #e8891c;color:#1f3a23;font:700 16px "Atkinson Hyperlegible",system-ui,sans-serif;text-decoration:none;box-shadow:0 12px 28px rgba(60,40,10,.25);transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.talkfab:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(60,40,10,.3)}
.talkfab:before{display:none}
.talkfab .tree{width:46px;height:46px;border-radius:50%;background:#1f3a23;display:grid;place-items:center;flex:none;position:relative}
.talkfab .tree svg{width:40px;height:40px;overflow:visible}
.talkfab .tree .cn{transform-origin:20px 30px;animation:ksway 4s ease-in-out infinite}
@keyframes ksway{50%{transform:rotate(-4deg)}}
.talkfab .tree .bb{transform-origin:31px 9px;animation:kbub 2.6s ease-in-out infinite}
@keyframes kbub{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
.talkfab .tree:after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid #e8891c;opacity:0;animation:kring 2.6s infinite}
@keyframes kring{0%{transform:scale(.9);opacity:.8}100%{transform:scale(1.5);opacity:0}}
.khi{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(max(16px,env(safe-area-inset-bottom)) + 140px);z-index:56;max-width:min(300px,calc(100vw - 32px));background:#1f3a23;color:#fbf6ea;border-radius:20px 20px 6px 20px;padding:14px 40px 14px 16px;font:400 15px/1.45 "Atkinson Hyperlegible",system-ui,sans-serif;box-shadow:0 18px 40px rgba(0,0,0,.25);transform-origin:100% 100%;animation:khin .5s cubic-bezier(.3,1.4,.5,1) both}
.khi b{display:block;font:600 18px Fraunces,Georgia,serif;color:#ffb65c;margin-bottom:2px}
.khi button{position:absolute;right:8px;top:8px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(251,246,234,.12);color:#fbf6ea;font-size:18px;line-height:1;cursor:pointer}
.khi.out{animation:khout .45s ease forwards}
@keyframes khin{from{opacity:0;transform:translateY(12px) scale(.85)}}
@keyframes khout{to{opacity:0;transform:translateY(8px) scale(.9)}}
.ktoast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:90;background:#1f3a23;color:#fff;font:700 15px "Atkinson Hyperlegible",system-ui,sans-serif;padding:10px 18px;border-radius:999px;box-shadow:0 10px 24px rgba(0,0,0,.25);animation:khin .35s ease both}
@media(max-width:640px){.talkfab{padding:0 6px;min-height:58px}.talkfab span.t{display:none}.khi{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 140px)}}
@media(prefers-reduced-motion:reduce){.talkfab .tree .cn,.talkfab .tree .bb,.talkfab .tree:after,.khi{animation:none}}`;
  const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  const TREE = '<svg viewBox="0 0 40 40" aria-hidden="true"><g class="cn"><circle cx="20" cy="17" r="10" fill="#6f9e4f"/><circle cx="12" cy="21" r="7" fill="#5c8a43"/><circle cx="28" cy="21" r="7" fill="#5c8a43"/><circle cx="20" cy="11" r="6" fill="#8bb66a"/></g><path d="M20 23v9M20 27l-4-3M20 26l4-3" stroke="#fbf6ea" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="20" cy="33.5" rx="10" ry="2.6" fill="#d8c3a2"/><g class="bb"><path d="M25 3h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-7l-4 3v-3h-1a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="#ffb65c"/><circle cx="27.5" cy="9" r="1.2" fill="#1f3a23"/><circle cx="31" cy="9" r="1.2" fill="#1f3a23"/><circle cx="34.5" cy="9" r="1.2" fill="#1f3a23"/></g></svg>';
  const onTalk = /talk\.html$/.test(location.pathname);
  if (!onTalk && !D.body.dataset.notalk) {
    let fab = D.querySelector('.talkfab');
    if (!fab) { fab = D.createElement('a'); fab.className = 'talkfab'; fab.href = 'talk.html'; D.body.appendChild(fab) }
    fab.setAttribute('aria-label', 'Talk to Katte, by voice');
    fab.innerHTML = `<span class="tree">${TREE}</span><span class="t">Talk to Katte</span>`;
    /* greeting bubble: once per visit, after the intro film, gone in a few seconds */
    let seen = false; try { seen = !!sessionStorage.getItem('katteHi') } catch (e) { }
    if (!seen) {
      const show = () => {
        try { sessionStorage.setItem('katteHi', '1') } catch (e) { }
        const b = D.createElement('div'); b.className = 'khi'; b.setAttribute('role', 'status');
        b.innerHTML = '<b>Namaskara!</b>I\'m Katte. Tap the tree to talk to me in ಕನ್ನಡ, हिन्दी or English.<button type="button" aria-label="Close">×</button>';
        D.body.appendChild(b);
        const bye = () => { if (!b.isConnected) return; b.classList.add('out'); setTimeout(() => b.remove(), 450) };
        b.querySelector('button').onclick = bye; b.onclick = e => { if (e.target.tagName !== 'BUTTON') location.href = 'talk.html' };
        setTimeout(bye, 4200);
      };
      const wait = () => R.classList.contains('intro-on') ? setTimeout(wait, 400) : setTimeout(show, 1400);
      wait();
    }
  }
  /* text size: say which size is on after each tap */
  D.addEventListener('click', e => {
    if (!e.target.closest('#tsz')) return;
    setTimeout(() => {
      const name = R.classList.contains('ts2') ? 'Extra large' : R.classList.contains('ts1') ? 'Large' : 'Normal';
      D.querySelectorAll('.ktoast').forEach(t => t.remove());
      const t = D.createElement('div'); t.className = 'ktoast'; t.setAttribute('role', 'status'); t.textContent = 'Text size: ' + name;
      D.body.appendChild(t); setTimeout(() => t.remove(), 1600);
    }, 30);
  });
})();
