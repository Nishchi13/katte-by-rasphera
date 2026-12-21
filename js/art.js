/* Katte shared illustrations: game kits, the katte scene, people, postcard */
window.KART = (() => {
  const SK = ['#a8714a', '#8a5a3c', '#b98060', '#7d5236'];
  const person = (x, y, c, s = 1, hair = '#e9e4da', sk = SK[0]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0q-2-40 22-44 24 4 22 44z" fill="${c}"/><circle cy="-58" r="15" fill="${sk}"/><path d="M-15-62q15-18 30 0" fill="${hair}"/></g>`;
  function memoryFlip() {
    let s = '<rect x="70" y="40" width="260" height="170" rx="22" fill="#c99a63"/><rect x="70" y="40" width="260" height="170" rx="22" fill="none" stroke="#a87a45" stroke-width="3"/>'; const n = [3, 7, 1, 9, 4, 6];
    for (let r = 0; r < 2; r++)for (let c = 0; c < 3; c++) { const x = 125 + c * 75, y = 90 + r * 72, i = r * 3 + c; s += `<g class="disc" style="transition-delay:${i * 90}ms"><circle cx="${x + 3}" cy="${y + 5}" r="28" fill="#0003"/><circle cx="${x}" cy="${y}" r="28" fill="#e8c48f" stroke="#a87a45" stroke-width="3"/><circle class="back" cx="${x}" cy="${y}" r="16" fill="none" stroke="#c99a63" stroke-width="3"/><text class="num" x="${x}" y="${y + 11}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="32" fill="#1f3a23" transform="scale(-1 1) translate(${-2 * x} 0)">${n[i]}</text></g>` }
    return `<svg viewBox="0 0 400 240" aria-hidden="true">${s}</svg>`
  }
  function tokenTales() {
    const T = [['#b4561e', 'M0 -14a9 9 0 1 1 0 .1zM-14 14q14-22 28 0z'], ['#5c8a43', 'M-12 14 0-16 12 14z'], ['#e8891c', 'M-11-11h22v22h-22z'], ['#7a4e8a', 'M0-15 14 0 0 15-14 0z'], ['#1f3a23', 'M-14 10q14-30 28 0q-14 8-28 0z']];
    let s = '<path d="M50 170Q120 120 200 150T350 120" fill="none" stroke="#c9b48f" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>';
    T.forEach((t, i) => { const x = 70 + i * 65, y = [165, 140, 150, 135, 120][i]; s += `<g class="tok" style="animation-delay:${-i * .6}s"><circle cx="${x + 3}" cy="${y + 5}" r="27" fill="#0003"/><circle cx="${x}" cy="${y}" r="27" fill="#f3e2c3" stroke="#a87a45" stroke-width="3"/><path d="${t[1]}" transform="translate(${x} ${y})" fill="${t[0]}"/></g>` });
    s += '<g transform="translate(250 30)"><rect width="110" height="58" rx="18" fill="#fffdf8"/><path d="M24 58l-6 16 20-16z" fill="#fffdf8"/><text x="55" y="37" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="20" font-weight="600" fill="#1f3a23">Once…</text></g>';
    return `<svg viewBox="0 0 400 240" aria-hidden="true">${s}</svg>`
  }
  function constructopia() {
    let s = '<ellipse cx="200" cy="214" rx="130" ry="12" fill="#0004"/>'; const B = [[130, 180, 70, 32, '#e8c48f'], [205, 180, 70, 32, '#c99a63'], [280, 180, 50, 32, '#e8c48f'], [150, 148, 60, 32, '#ffb65c'], [215, 148, 80, 32, '#e8c48f'], [175, 116, 40, 32, '#c99a63'], [220, 116, 40, 32, '#5c8a43'], [190, 74, 40, 42, '#e8c48f']];
    B.forEach((b, i) => { s += `<g class="blk" style="transition-delay:${i * 110}ms"><rect x="${b[0] - b[2] / 2}" y="${b[1] - b[3] + 18}" width="${b[2]}" height="${b[3]}" rx="5" fill="${b[4]}" stroke="#7a5a32" stroke-width="2"/></g>` });
    s += '<path d="M200 18l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffb65c"/>';
    return `<svg viewBox="0 0 400 240" aria-hidden="true">${s}</svg>`
  }
  function katte(w = 420, opts = {}) {
    const cols = ['#b4561e', '#7a4e8a', '#d99a2b', '#5c8a43', '#8a2b1d', '#e8891c'];
    const people = (opts.people ?? 6);
    return `<svg viewBox="0 0 420 320" aria-hidden="true"><circle cx="330" cy="70" r="40" fill="#ffd08a" opacity=".7"/>${[[210, 110, 96, '#5c8a43'], [140, 140, 64, '#4c7a3c'], [282, 136, 68, '#4c7a3c'], [230, 70, 52, '#6f9e4f'], [176, 82, 44, '#6f9e4f']].map(([x, y, r, c], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"><animate attributeName="r" values="${r};${r + 3};${r}" dur="${4 + i}s" repeatCount="indefinite"/></circle>`).join('')}<path d="M210 290C206 240 214 200 210 150M210 200C190 180 168 170 150 166M210 190C232 172 254 164 272 162" stroke="#2a3324" stroke-width="16" fill="none" stroke-linecap="round"/>${opts.lights ? [150, 175, 200, 225, 250, 270].map((x, i) => `<circle cx="${x}" cy="${172 + Math.sin(i) * 6}" r="5" fill="#ffd58a"><animate attributeName="opacity" values="1;.4;1" dur="${2 + i * .3}s" repeatCount="indefinite"/></circle>`).join('') : ''}<ellipse cx="210" cy="298" rx="150" ry="20" fill="#b99f7b"/><ellipse cx="210" cy="290" rx="150" ry="18" fill="#e3d2b2"/>${[-110, -66, -22, 22, 66, 110].slice(0, people).map((d, i) => `<g><circle cx="${210 + d}" cy="${246 - (i % 2) * 3}" r="13" fill="${SK[i % 4]}"/><path d="M${210 + d - 17} 284q17-38 34 0z" fill="${cols[i]}"/></g>`).join('')}</svg>`
  }
  const icon = {
    heart: '<path d="M12 21C6 17 3 13.5 3 10.2 3 7.4 5.2 5.5 7.7 5.5c1.8 0 3.3 1 4.3 2.4 1-1.4 2.5-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.7 0 3.3-3 6.8-9 10.8z" fill="#e8891c"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3" fill="#1f3a23"/><rect x="8" y="5" width="8" height="12" rx="1" fill="#cfe0c2"/>',
    letter: '<rect x="2" y="5" width="20" height="14" rx="2" fill="#e8891c"/><path d="M2 7l10 7 10-7" stroke="#fff" stroke-width="2" fill="none"/>',
    seat: '<path d="M6 4v9h12V4M4 13h16v3H4zM6 16v5M18 16v5" stroke="#1f3a23" stroke-width="2" fill="none" stroke-linecap="round"/>',
    cake: '<rect x="4" y="11" width="16" height="9" rx="2" fill="#e8891c"/><path d="M4 15q4 2 8 0t8 0" stroke="#fff" stroke-width="1.5" fill="none"/><path d="M12 5v6" stroke="#1f3a23" stroke-width="2"/><path d="M12 2q2 2 0 3q-2-1 0-3z" fill="#ffb65c"/>',
    people: '<circle cx="8" cy="7" r="3" fill="#5c8a43"/><circle cx="16.5" cy="9" r="2.4" fill="#e8891c"/><path d="M2 20c0-4 2.7-7 6-7s6 3 6 7zM12 20c0-3.4 2-6 4.5-6s4.5 2.6 4.5 6z" fill="#5c8a43"/>',
    leaf: '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z" fill="#5c8a43"/><path d="M4 20 14 10" stroke="#fff" stroke-width="1.5"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" fill="#e8891c"/><circle cx="12" cy="9" r="2.6" fill="#fff"/>',
    star: '<path d="M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z" fill="#ffb65c"/>',
    hands: '<path d="M3 14c3-1 5 0 7 2l3 3 8-6-2-2-4 2-3-3c-2-2-5-3-9-2z" fill="#d8c3a2"/><circle cx="16" cy="6" r="3" fill="#e8891c"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="2" fill="#e8891c"/><rect x="3" y="7" width="18" height="4" fill="#c96d0a"/><path d="M12 7v14" stroke="#fff" stroke-width="2"/><path d="M12 7c-2-4-7-4-5 0M12 7c2-4 7-4 5 0" stroke="#c96d0a" stroke-width="2" fill="none"/>',
    games: '<rect x="3" y="6" width="18" height="12" rx="3" fill="#d8c3a2"/><circle cx="8" cy="12" r="2" fill="#e8891c"/><circle cx="12" cy="12" r="2" fill="#1f3a23"/><circle cx="16" cy="12" r="2" fill="#5c8a43"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#5c8a43"/><path d="M8 12l3 3 5-6" stroke="#fff" stroke-width="2" fill="none"/>',
    speak: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="#1f3a23"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.5 0 13" stroke="#1f3a23" stroke-width="2" fill="none" stroke-linecap="round"/>'
  };
  const ic = (k, sz) => `<svg viewBox="0 0 24 24" aria-hidden="true"${sz ? ` width="${sz}" height="${sz}"` : ''}>${icon[k]}</svg>`;
  return { person, memoryFlip, tokenTales, constructopia, katte, ic, icon };
})();
