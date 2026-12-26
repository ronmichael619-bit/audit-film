/* תפריט הצד של סרט הביקורת
   שימוש: שורה אחת לפני </body> בכל עמוד:  <script src="site-menu.js" defer></script>
   לשנות פריטים: המערך MENU. לשנות עיצוב: משתני --sm-* בראש ה-CSS.
   פריט עם ready:false מוצג כ"בקרוב" ולא נלחץ. */
(function () {
  if (document.querySelector('.sm-panel')) return;

  var ICON = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    film: '<path d="M4 12v2M8 8v8M12 5v14M16 8v8M20 11v3"/>',
    book: '<path d="M5 4h10a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>',
    scale: '<path d="M12 4v16M8 20h8M5 7h14"/><path d="M5 7l-2.5 6h5zM19 7l-2.5 6h5z"/>',
    ask: '<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3.3 2.1c-.8.4-1.1.9-1.1 1.7M12 16.4v.1"/>',
    ear: '<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><path d="M4 14.5h2.5v5H5a1 1 0 0 1-1-1zM20 14.5h-2.5v5H19a1 1 0 0 0 1-1z"/>',
    folder: '<path d="M4 18V6.5a1 1 0 0 1 1-1h4.5l2 2.5H19a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>',
    chat: '<path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7l-4.5 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M8.5 9h7M8.5 12.2h4.5"/>',
    axis: '<path d="M18 3v18M12.5 6.5H4M12.5 12H6.5M12.5 17.5H4"/><path d="M18 6.5v.01M18 12v.01M18 17.5v.01" stroke-width="5"/>',
    parts: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    steps: '<path d="M11 6h9M11 12h9M11 18h9"/><path d="M4 6l1.3 1.3L8 4.7M4 12l1.3 1.3L8 10.7M4 18l1.3 1.3L8 16.7"/>',
    exam: '<path d="M8 4h8M7 5H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1"/><path d="M8.5 13l2.4 2.4 4.6-5"/>'
  };

  var AUDIO = {"1": 22, "2": 22, "3": 18, "4": 24, "5": 22, "6": 24, "7": 30, "8": 26}; /* דקות לכל פרק מוקלט. נכתב על ידי build_page.py */

  var MENU = [
    { href: 'index.html', icon: 'home', color: '#141B2D', label: 'דף הבית' },
    { title: 'מבט על' },
    { href: 'timeline.html', icon: 'axis', color: '#141B2D', label: 'ציר הזמן של הביקורת', note: '44 תקנים, לפי סדר הביקורת' },
    { href: 'procedures.html', icon: 'steps', color: '#141B2D', label: 'נהלים מבססים לכל סעיף', note: '28 סעיפים, מה עושים בפועל' },
    { href: 'council.html', icon: 'parts', color: '#141B2D', label: 'ביקורת למועצה: הכול במקום אחד', note: 'מדריך, רצף, מה שלא בספר ותרגול' },
    { title: 'לומדים' },
    { href: 'listen.html', icon: 'ear', color: '#9D174D', label: 'פודקאסט - כל התקנים', note: 'הפרקים להאזנה, גם במסך כבוי' },
    { href: 'extra.html', icon: 'ear', color: '#0369A1', label: 'פודקאסט - תקנים שלא איתנו במבחן', note: '1 עד 11: לא בספר המבחן. 12 עד 17: לא בסרטים' },
    { icon: 'film', color: '#2546D4', label: 'סרטים', note: '8 פרקים עם קריינות', id: 'films', children: [
      { href: 'chapter1.html', n: 1, label: 'התקשרות, תכנון והערכת סיכונים', note: '210 · 300 · 315' },
      { href: 'chapter2.html', n: 2, label: 'סיכונים ומענה', note: '240 · 320 · 330 · 500' },
      { href: 'chapter3.html', n: 3, label: 'מהראיה אל המסקנה', note: '501 · 505 · 520 · 450' },
      { href: 'chapter4.html', n: 4, label: 'הראיות האחרונות', note: '530 · 540 · 550 · 560 · 570' },
      { href: 'chapter5.html', n: 5, label: 'האחריות של החתימה', note: '580 · 600 · 610 · 620 · 700 · 705' },
      { href: 'chapter6.html', n: 6, label: 'מעבר לחוות הדעת', note: '706 · 701 · 710 · 720 · 260 · 265 · 230' },
      { href: 'chapter7.html', n: 7, label: 'סקירה, בקרה פנימית, אתיקה ואיכות', note: '2410 · 910 · 911 · 200 · 220' },
      { href: 'chapter8.html', n: 8, label: 'חוק ורגולציה, לשכת שירות וסיכום', note: '250 · 402' }
    ] },
    { href: 'not-in-exam.html', icon: 'book', color: '#1D4ED8', label: 'מה לא נכנס למבחן', note: 'דגשים מהחוקים והעמדות' },
    { href: 'independence.html', icon: 'scale', color: '#5B3FD1', label: 'אי תלות', note: 'ציבורית מול פרטית' },
    { href: 'https://drive.google.com/drive/folders/1qMd_7BSy0tmJreKt2d4_obG8oP8XZPaV', icon: 'folder', color: '#15803D', label: 'מאגר מידע', note: 'חומרי הביקורת בגוגל דרייב', ext: true },
    { title: 'מתרגלים' },
    { href: 'questions.html', icon: 'ask', color: '#B45309', label: 'שאלות לפי תקן', note: 'קצרות, עם תשובה מוסתרת', ready: true },
    { href: 'extra-questions.html', icon: 'ask', color: '#0369A1', label: 'שאלות על הפרקים הקצרים', note: '77 שאלות, עם תשובה מוסתרת' },
    { href: 'predict.html', icon: 'exam', color: '#0F766E', label: 'מבחני חיזוי', note: 'מקוריים, בנוסח המועצה', match: /^predict/, ready: true },
    { title: 'כותבים לנו' },
    { href: 'feedback.html', icon: 'chat', color: '#BE185D', label: 'הערות ורעיונות', note: 'הערות, פניות, שיפורים ורעיונות' }
  ];

  var CSS = '' +
  '.sm-panel,.sm-btn,.sm-back{--sm-bg:#FFFFFF;--sm-ink:#141B2D;--sm-soft:#455066;--sm-muted:#6A7488;--sm-line:rgba(20,27,45,.09);--sm-hover:#F6F5F1;--sm-width:292px;box-sizing:border-box;font-family:Heebo,-apple-system,Arial,sans-serif}' +
  '.sm-panel *{box-sizing:border-box}' +
  '.sm-btn{flex:none;width:44px;height:44px;margin:0;padding:0;border-radius:13px;border:1px solid rgba(20,27,45,.14);background:#fff;color:var(--sm-ink);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
  '.sm-btn:hover{background:var(--sm-hover)}' +
  '.sm-btn:focus-visible,.sm-panel a:focus-visible,.sm-panel button:focus-visible,.sm-panel summary:focus-visible{outline:3px solid rgba(37,70,212,.38);outline-offset:2px}' +
  '.sm-btn.sm-small{width:36px;height:36px;border-radius:11px}' +
  '.sm-btn.sm-float{position:fixed;top:calc(12px + env(safe-area-inset-top));right:12px;z-index:990;box-shadow:0 8px 22px -10px rgba(20,27,45,.4)}' +
  '.sm-back{position:fixed;inset:0;z-index:998;background:rgba(20,27,45,.44);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s}' +
  '.sm-panel{position:fixed;top:0;bottom:0;right:0;z-index:999;width:min(var(--sm-width),86vw);background:var(--sm-bg);color:var(--sm-ink);border-left:1px solid var(--sm-line);display:flex;flex-direction:column;direction:rtl;text-align:right;transform:translateX(104%);visibility:hidden;transition:transform .26s cubic-bezier(.2,.8,.2,1),visibility .26s;box-shadow:-24px 0 60px -30px rgba(20,27,45,.5);line-height:1.35}' +
  '.sm-open .sm-panel{transform:none;visibility:visible}.sm-open .sm-back{opacity:1;visibility:visible}' +
  '.sm-head{display:flex;align-items:center;gap:11px;padding:calc(16px + env(safe-area-inset-top)) 16px 12px}' +
  '.sm-mark{flex:none;width:38px;height:38px;border-radius:12px;background:#141B2D;display:grid;place-items:center}' +
  '.sm-name{flex:1;min-width:0;font-size:17px;font-weight:800;letter-spacing:-.01em;color:var(--sm-ink);text-decoration:none}' +
  '.sm-list{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:2px 10px calc(20px + env(safe-area-inset-bottom));scrollbar-width:thin}' +
  '.sm-title{margin:18px 10px 6px;font-size:13px;font-weight:700;color:var(--sm-muted)}' +
  '.sm-item{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:7px 10px;border-radius:15px;color:var(--sm-ink);text-decoration:none;cursor:pointer;list-style:none;-webkit-tap-highlight-color:transparent}' +
  '.sm-item::-webkit-details-marker{display:none}' +
  '.sm-item:hover{background:var(--sm-hover)}' +
  '.sm-ic{flex:none;width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--s);color:var(--c)}' +
  '.sm-tx{flex:1;min-width:0}.sm-tx b{display:block;font-size:15.5px;font-weight:700}.sm-tx small{display:block;font-size:13px;font-weight:400;color:var(--sm-muted);margin-top:1px}' +
  '.sm-item[aria-current]{background:var(--s)}.sm-item[aria-current] .sm-tx b{color:var(--c)}.sm-item[aria-current] .sm-ic{background:var(--c);color:#fff}' +
  '.sm-item.sm-off{cursor:default;opacity:.62}.sm-item.sm-off:hover{background:none}' +
  '.sm-soon{flex:none;font-size:12px;font-weight:700;color:var(--sm-soft);background:var(--sm-hover);border-radius:999px;padding:3px 9px}' +
  '.sm-arrow{flex:none;color:var(--sm-muted);transition:transform .2s}.sm-group[open]>summary .sm-arrow{transform:rotate(180deg)}' +
  '.sm-sub{margin:2px 27px 6px 0;padding-right:12px;border-right:2px solid var(--sm-line)}' +
  '.sm-sub .sm-item{min-height:46px;padding:6px 9px;gap:10px;border-radius:13px}' +
  '.sm-sub .sm-tx b{font-size:14.5px;font-weight:600}.sm-sub .sm-tx small{font-size:12.5px;font-variant-numeric:tabular-nums}' +
  '.sm-num{flex:none;width:25px;height:25px;border-radius:8px;display:grid;place-items:center;font-size:13px;font-weight:800;color:var(--c);background:var(--s)}' +
  '.sm-item[aria-current] .sm-num{background:var(--c);color:#fff}' +
  '.sm-listen{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 12px;border-radius:14px;border:1px solid var(--active-border,rgba(20,27,45,.14));background:#fff;color:var(--active-accent,#141B2D);font:700 14px/1.2 Heebo,-apple-system,Arial,sans-serif;text-decoration:none}.sm-listen span{flex:1}.sm-listen small{font-size:13px;font-weight:500;color:#455066}' +
  '.sm-ready .topbar .nav-right{margin-inline-start:auto}' +
  /* מסך צר: בפרקים כפתור התפריט מחליף את כפתור הבית, כי דף הבית הוא השורה הראשונה בתפריט */
  '@media(max-width:1179px){html.sm-lock{overflow:hidden}.sm-ready .chapter-brand .home-link{display:none}}' +
  /* מסך רחב: התפריט קבוע בצד */
  '@media(min-width:1180px){body.sm-ready{padding-right:var(--sm-w,292px)}.sm-ready .sm-panel{transform:none;visibility:visible;box-shadow:none;transition:none}.sm-back,.sm-btn,.sm-x{display:none!important}.sm-ready .topbar .brand{display:none}}' +
  '@media(prefers-reduced-motion:reduce){.sm-panel,.sm-back,.sm-arrow{transition:none}}' +
  '@media print{.sm-panel,.sm-btn,.sm-back{display:none!important}body.sm-ready{padding-right:0}}';

  function svg(d, s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var here = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  function isHere(i) { return i.match ? i.match.test(here) : !!i.href && i.href.replace(/\.html$/, '') === here; }
  function text(i) { return '<span class="sm-tx"><b>' + i.label + '</b>' + (i.note ? '<small>' + i.note + '</small>' : '') + '</span>'; }
  function item(i, color) {
    var c = i.color || color, lead = i.n ? '<span class="sm-num">' + i.n + '</span>' : '<span class="sm-ic">' + svg(ICON[i.icon], 19) + '</span>';
    if (i.ready === false) return '<div class="sm-item sm-off" style="--c:' + c + ';--s:' + c + '1A">' + lead + text(i) + '<span class="sm-soon">בקרוב</span></div>';
    return '<a class="sm-item" style="--c:' + c + ';--s:' + c + '1A" href="' + i.href + '"' + (isHere(i) ? ' aria-current="page"' : '') + (i.ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + lead + text(i) + '</a>';
  }
  function row(i) {
    if (i.title) return '<div class="sm-title">' + i.title + '</div>';
    if (!i.children) return item(i);
    var open = i.children.some(isHere);
    return '<details class="sm-group"' + (open ? ' open' : '') + '><summary class="sm-item" style="--c:' + i.color + ';--s:' + i.color + '1A"><span class="sm-ic">' + svg(ICON[i.icon], 19) + '</span>' + text(i) +
      '<span class="sm-arrow">' + svg('<path d="M6 9l6 6 6-6"/>', 18) + '</span></summary><div class="sm-sub">' + i.children.map(function (c) { return item(c, i.color); }).join('') + '</div></details>';
  }

  function start() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var root = document.documentElement, body = document.body, wide = matchMedia('(min-width:1180px)');

    var back = document.createElement('div'); back.className = 'sm-back';
    var panel = document.createElement('nav'); panel.className = 'sm-panel'; panel.id = 'siteMenu'; panel.setAttribute('aria-label', 'תפריט האתר');
    panel.innerHTML = '<div class="sm-head"><span class="sm-mark"><svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="#fff"/></svg></span><a class="sm-name" href="index.html">סרט הביקורת</a>' +
      '<button type="button" class="sm-btn sm-x" aria-label="סגור תפריט">' + svg('<path d="M6 6l12 12M18 6L6 18"/>', 18) + '</button></div><div class="sm-list">' + MENU.map(row).join('') + '</div>';

    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sm-btn sm-open-btn';
    btn.setAttribute('aria-label', 'פתח תפריט'); btn.setAttribute('aria-controls', 'siteMenu'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = svg('<path d="M4 7h16M4 12h16M4 17h10"/>', 20);
    var film = document.querySelector('.chapter-brand'), top = document.querySelector('.topbar-inner');
    if (film) { btn.classList.add('sm-small'); film.insertBefore(btn, film.firstChild); }
    else if (top) { top.style.justifyContent = 'flex-start'; top.insertBefore(btn, top.firstChild); }
    else { btn.classList.add('sm-float'); body.appendChild(btn); }

    /* בכל פרק מוקלט: שורה שפותחת את הפודקאסט באותה סצנה */
    var ch = /^chapter(\d)$/.exec(here), chrome = document.querySelector('.top-chrome');
    if (ch && AUDIO[ch[1]] && chrome) {
      var a = document.createElement('a'); a.className = 'sm-listen'; a.href = 'listen.html#ch' + ch[1];
      a.innerHTML = svg(ICON.ear, 19) + '<span>האזנה כפודקאסט</span><small>' + AUDIO[ch[1]] + ' דק׳</small>';
      a.addEventListener('click', function () { var c = document.getElementById('sceneCounter'), s = c && parseInt(c.textContent, 10); if (s > 1) a.href = 'listen.html#ch' + ch[1] + '-' + s; });
      chrome.insertBefore(a, chrome.children[1] || null);
    }

    body.appendChild(back); body.appendChild(panel); body.classList.add('sm-ready');

    function set(open) {
      if (wide.matches) open = false;
      body.classList.toggle('sm-open', open); root.classList.toggle('sm-lock', open);
      btn.setAttribute('aria-expanded', open); panel.inert = !open && !wide.matches;
      if (open) panel.querySelector('.sm-x').focus({ preventScroll: true });
    }
    btn.addEventListener('click', function () { set(true); });
    btn.addEventListener('keydown', function (e) { e.stopPropagation(); });
    panel.querySelector('.sm-x').addEventListener('click', function () { set(false); btn.focus(); });
    back.addEventListener('click', function () { set(false); btn.focus(); });
    /* המקשים לא עוברים לנגן של הפרק כשהתפריט בשימוש */
    panel.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Escape' && !wide.matches) { set(false); btn.focus(); }
      if (e.key === 'Tab' && !wide.matches) {
        var f = [].filter.call(panel.querySelectorAll('a,button,summary'), function (x) { return x.offsetParent !== null; });
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    wide.addEventListener('change', function () { set(false); });
    addEventListener('pageshow', function (e) { if (e.persisted) set(false); });
    set(false);
    var cur = panel.querySelector('[aria-current]'), list = panel.querySelector('.sm-list');
    if (cur) list.scrollTop = Math.max(0, cur.offsetTop - list.clientHeight / 2);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
