/* חלון התמלול של עמודי הפודקאסט (listen.html, extra.html).
   הטקסט והזמן המדויק של כל משפט, בכל אחד משני הקולות, נמצאים בתיקייה transcript.
   העמוד חושף את הנגן ב-window.podcastPlayer. */
(function () {
  const P = window.podcastPlayer, page = document.querySelector('main.page'), me = document.currentScript;
  if (!P || !page) return;
  const film = me.dataset.kind === 'chapter', file = n => new URL('transcript/' + (film ? 'chapter' + n : 'ex' + String(n).padStart(2, '0')) + '.json', me.src).href;

  const css = document.createElement('style');
  css.textContent = `
  .page[data-w] { grid-template-columns: minmax(0, 1fr); }
  .page[data-w="2"], .page[data-w="3"] { align-items: start; padding-top: 32px; }
  .page[data-w="2"] { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); grid-template-rows: auto 1fr; }
  .page[data-w="2"] > .player { grid-row: 1 / span 2; }
  .page[data-w="2"] > .player ~ section { grid-column: 2; }
  .page[data-w="3"] { max-width: 1560px; padding-inline: 24px; gap: 24px; grid-template-columns: minmax(320px, 4fr) minmax(0, 6fr) minmax(300px, 4fr); }
  .page[data-w="2"] > .player, .page[data-w="3"] > .player { top: var(--tr-top, 92px); }
  .page[data-w="1"] > .player { position: static; }
  .tr { --k: var(--c); background: var(--surface); border: 1px solid var(--hairline); border-radius: 24px; box-shadow: var(--shadow-card); display: flex; flex-direction: column; overflow: hidden; position: relative; }
  .page[data-w="3"] > .tr { position: sticky; top: var(--tr-top, 92px); height: calc(100vh - var(--tr-top, 92px) - 24px); min-height: 420px; }
  .page[data-w="2"] > .tr { height: min(56vh, 560px); min-height: 340px; }
  .tr-head { flex: none; display: flex; align-items: center; gap: 12px; padding: 14px 20px 12px; border-bottom: 1px solid var(--hairline); }
  .tr-head > div { flex: 1; } .tr-head h2 { margin: 0; font-size: 18px; } .tr-head small { display: block; font-size: 14px; color: var(--ink-muted); }
  .tr-x { flex: none; display: none; width: 44px; height: 44px; border: 0; border-radius: 14px; background: var(--bg); place-items: center; }
  .tr-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 6px 20px 45%; outline-offset: -3px; }
  .tr-body h3 { margin: 22px 0 6px; font-size: 16px; line-height: 1.4; font-weight: 800; color: var(--k); }
  .tr-body p { margin: 0 0 12px; font-size: 17px; line-height: 1.8; }
  .tr-s { cursor: pointer; border-radius: 6px; padding: 2px 3px; margin: 0 -3px; -webkit-box-decoration-break: clone; box-decoration-break: clone; transition: background .2s; }
  .tr-s.on { background: color-mix(in srgb, var(--k) 16%, #fff); box-shadow: 0 0 0 1px color-mix(in srgb, var(--k) 16%, #fff); }
  @media (hover: hover) { .tr-s:not(.on):hover { background: color-mix(in srgb, var(--k) 7%, #fff); } }
  .tr-back { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); min-height: 44px; padding: 0 20px; border: 0; border-radius: 22px; background: var(--k); color: #fff; font-weight: 700; font-size: 15px; white-space: nowrap; box-shadow: 0 10px 26px -8px rgba(20,27,45,.5); }
  .tr-msg { padding: 24px 0; color: var(--ink-soft); }
  .tr-bar, .tr-open { display: none; }

  .page[data-w="1"] > .tr-open { display: flex; align-items: center; gap: 14px; width: 100%; margin: -8px 0 0; padding: 14px 16px; min-height: 76px; text-align: right; background: var(--surface); border: 1px solid var(--hairline); border-radius: 22px; box-shadow: var(--shadow-card); }
  .tr-open > span { flex: 1; } .tr-open b { display: block; font-size: 16px; } .tr-open small { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-size: 15px; line-height: 1.45; color: var(--ink-soft); }
  .tr-open svg { flex: none; color: var(--c); }
  .page[data-w="1"] > .tr { display: none; }
  .page[data-w="1"] > .tr.open { display: flex; position: fixed; inset: 0; z-index: 90; border: 0; border-radius: 0; padding-top: env(safe-area-inset-top); }
  .open .tr-x { display: grid; }
  .open .tr-body p { font-size: 18px; }
  .open .tr-bar { flex: none; display: flex; direction: ltr; align-items: center; justify-content: center; gap: 30px; padding: 10px 16px calc(10px + env(safe-area-inset-bottom)); border-top: 1px solid var(--hairline); }
  .tr-bar button { border: 0; border-radius: 50%; width: 52px; height: 52px; display: grid; place-items: center; background: none; color: var(--k); font-size: 15px; font-weight: 800; }
  .tr-bar .tr-go { width: 60px; height: 60px; background: var(--k); color: #fff; }
  .open .tr-back { bottom: calc(98px + env(safe-area-inset-bottom)); }
  html.tr-lock { overflow: hidden; }
  html.tr-lock .sm-btn { visibility: hidden; }
  .tr [hidden], .tr-open[hidden] { display: none; }
  @media print { .tr, .tr-open { display: none !important; } }`;
  document.head.append(css);

  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const btn = (cls, label, inner) => { const b = el('button', cls); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.innerHTML = inner; return b; };
  const box = el('section', 'tr'), head = el('div', 'tr-head'), ht = el('div'), title = el('h2', '', 'תמלול'), sub = el('small'), body = el('div', 'tr-body');
  const x = btn('tr-x', 'סגירת התמלול', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>');
  const back = btn('tr-back', '', 'חזרה למשפט הנוכחי'), bar = el('div', 'tr-bar');
  const m15 = btn('', '15 שניות אחורה', '<span aria-hidden="true">-15</span>'), go = btn('tr-go', 'נגן', '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path/></svg>'), p30 = btn('', '30 שניות קדימה', '<span aria-hidden="true">+30</span>');
  title.id = 'trTitle'; box.setAttribute('aria-labelledby', 'trTitle'); body.tabIndex = 0; body.setAttribute('role', 'group'); body.setAttribute('aria-labelledby', 'trTitle'); back.hidden = true;
  ht.append(title, sub); head.append(ht, x); bar.append(m15, go, p30); box.append(head, body, back, bar);
  const opener = btn('tr-open', '', '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M20 6H4M20 11H4M20 16H10"/></svg><span><b>תמלול</b><small></small></span>'), live = opener.querySelector('small');
  page.querySelector('.player').after(opener, box);

  let ch = null, list = [], cur = -1, follow = true, token = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const isOpen = () => box.classList.contains('open'), shown = () => page.dataset.w !== '1' || isOpen();

  /* הרוחב הפנוי תלוי גם בתפריט הצד, ולכן נמדד בעמוד עצמו */
  const top = document.querySelector('.topbar');
  const fit = () => {
    if (top) page.style.setProperty('--tr-top', top.offsetHeight + 32 + 'px');
    const s = getComputedStyle(document.body), w = document.body.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), k = w >= 1080 ? '3' : w >= 800 ? '2' : '1';
    if (page.dataset.w === k) return;
    page.dataset.w = k; if (k !== '1') close(); toCurrent(true);
  };
  function toCurrent(jump) {
    const e = list[cur] && list[cur].e; if (!e || !follow || !shown()) return;
    const a = body.getBoundingClientRect(), r = e.getBoundingClientRect();
    body.scrollTo({ top: body.scrollTop + r.top - a.top - a.height * .3, behavior: jump || still.matches ? 'auto' : 'smooth' });
  }
  function setFollow(v) { follow = v; back.hidden = v; if (v) toCurrent(); }

  function sentence(e, s) {
    e.classList.add('tr-s'); e.dataset.i = list.length; list.push({ e, t: [s[1], s[2]] }); return e;
  }
  async function draw(c) {
    const my = ++token; ch = c.n; cur = -1; list = []; follow = true; back.hidden = true;
    box.style.setProperty('--k', c.color); opener.style.setProperty('--c', c.color); sub.textContent = 'פרק ' + c.n + ': ' + c.title; live.textContent = 'לקרוא יחד עם ההקלטה';
    body.replaceChildren(el('p', 'tr-msg', 'הטקסט נטען')); body.scrollTop = 0;
    let d;
    try { const r = await fetch(file(c.n)); if (!r.ok) throw 0; d = await r.json(); } catch (e) {
      if (my !== token) return;
      const b = btn('', '', 'לנסות שוב'); b.addEventListener('click', () => draw(c)); body.replaceChildren(el('p', 'tr-msg', 'הטקסט לא נטען. כדאי לבדוק את החיבור.'), b); return;
    }
    if (my !== token) return;
    const f = document.createDocumentFragment();
    d.forEach(s => {
      if (s.h) { const h = el('h3'); h.append(sentence(el('span', '', s.h), [0, ...s.t])); f.append(h); }
      s.p.forEach(q => { const p = el('p'); q.forEach((y, i) => { if (i) p.append(' '); p.append(sentence(el('span', '', y[0]), y)); }); f.append(p); });
    });
    body.replaceChildren(f); update(true);
  }
  function update(jump) {
    const c = P.cur; if (!c) return;
    if (c.n !== ch) { draw(c); return; }
    const v = P.voice === 'ron' ? 1 : 0, t = P.now() + .05; let i = list.length - 1;
    while (i > 0 && list[i].t[v] > t) i--;
    if (i === cur || i < 0) return;
    if (list[cur]) { list[cur].e.classList.remove('on'); list[cur].e.removeAttribute('aria-current'); }
    cur = i; const e = list[i].e; e.classList.add('on'); e.setAttribute('aria-current', 'true'); live.textContent = e.textContent;
    toCurrent(jump === true);
  }

  /* לחיצה על משפט קופצת אליו. סימון טקסט להעתקה לא נחשב לחיצה */
  body.addEventListener('click', e => {
    const s = e.target.closest('.tr-s'); if (!s || !getSelection().isCollapsed) return;
    P.seek(list[s.dataset.i].t[P.voice === 'ron' ? 1 : 0]); P.start(); follow = true; back.hidden = true; update();
  });
  const away = () => { if (follow && list.length) setFollow(false); };
  body.addEventListener('wheel', away, { passive: true }); body.addEventListener('touchmove', away, { passive: true });
  body.addEventListener('pointerdown', e => { if (e.target === body && e.offsetX < 0 || e.target === body && e.offsetX > body.clientWidth) away(); });
  body.addEventListener('keydown', e => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (d && !e.shiftKey && list[cur + d]) { e.preventDefault(); P.seek(list[cur + d].t[P.voice === 'ron' ? 1 : 0]); setFollow(true); update(); }
    else if (['PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) away();
  });
  back.addEventListener('click', () => setFollow(true));

  /* בטלפון: מסך מלא עם כפתורי הנגן */
  function open() { box.classList.add('open'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); document.documentElement.classList.add('tr-lock'); setFollow(true); toCurrent(true); x.focus({ preventScroll: true }); }
  function close() { if (!isOpen()) return; box.classList.remove('open'); box.removeAttribute('role'); box.removeAttribute('aria-modal'); document.documentElement.classList.remove('tr-lock'); if (page.dataset.w === '1') opener.focus({ preventScroll: true }); }
  opener.addEventListener('click', open); x.addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const icon = () => { const p = P.audio.paused; go.querySelector('path').setAttribute('d', p ? P.icons[0] : P.icons[1]); go.setAttribute('aria-label', p ? 'נגן' : 'השהה'); };
  go.addEventListener('click', () => P.audio.paused ? P.start() : P.audio.pause());
  m15.addEventListener('click', () => { P.seek(P.now() - 15); setFollow(true); update(); }); p30.addEventListener('click', () => { P.seek(P.now() + 30); setFollow(true); update(); });
  ['play', 'pause'].forEach(e => P.audio.addEventListener(e, icon)); icon();

  fit(); addEventListener('resize', fit); new MutationObserver(fit).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
  ['timeupdate', 'seeked', 'loadstart'].forEach(e => P.audio.addEventListener(e, () => update()));
  setInterval(() => { if (!document.hidden) update(); }, 200); update(true);
})();
