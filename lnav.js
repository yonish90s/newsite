/* תפריט צד שמאלי במחשב: קיצורים לפעולות שכבר קיימות באתר (לא משנה את הלוגיקה שלהן).
   נטען כסקריפט רגיל, מופיע רק בתצוגת מחשב (מעל 900px). אפשר לפתוח ולסגור; המצב נשמר בדפדפן. */
(function () {
  if (window.__bwLnav) return;
  window.__bwLnav = true;

  var isEn = function () { return document.documentElement.lang === 'en'; };
  var call = function (name, arg) { if (typeof window[name] === 'function') window[name](arg); };
  var KEY = 'bwl_closed';

  /* אייקוני קו בסגנון אחיד */
  var PATHS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    saved: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M2 9h20"/>',
    deals: '<path d="M7 16V4M7 4L3 8M7 4l4 4M17 8v12M17 20l4-4M17 20l-4-4"/>',
    people: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 11a3 3 0 1 0 0-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    store: '<path d="M3 9l2-5h14l2 5"/><path d="M3 9v11h18V9"/><path d="M9 20v-6h6v6"/>',
    box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    truck: '<path d="M3 6h11v10H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    bubbles: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
    photo: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
    plane: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    bubble: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    access: '<circle cx="12" cy="5" r="2"/><path d="M4 8h16M12 8v6l-3 6M12 14l3 6"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    doc: '<rect x="4" y="4" width="16" height="16" rx="3"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PATHS[name] || PATHS.doc) + '</svg>';
  }
  /* בוחר אייקון לפי שם העמוד */
  function iconFor(label) {
    var s = String(label || '').toLowerCase();
    if (/deal|עסקא/.test(s)) return 'deals';
    if (/follow|במעקב/.test(s)) return 'people';
    if (/personal|אישי|דמות|profile/.test(s)) return 'user';
    if (/market|שוק|store|shop|חנות|inventory|מלאי/.test(s)) return /inventory|מלאי/.test(s) ? 'box' : 'store';
    if (/factor|3d|מפעל|חדר/.test(s)) return 'gear';
    if (/distrib|courier|משלוח|שליח/.test(s)) return 'truck';
    if (/stat|insight|מדד|analytic/.test(s)) return 'chart';
    if (/community|forum|פורום|קהילה/.test(s)) return 'bubbles';
    if (/photo|תמונ|gallery|גלריה/.test(s)) return 'photo';
    return 'doc';
  }

  function saved() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function save(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function setClosed(v) {
    document.documentElement.classList.toggle('bwl-closed', !!v);
    save(!!v);
    var t = document.querySelector('#bw-lnav .bwl-toggle');
    if (t) { t.textContent = v ? '›' : '‹'; t.setAttribute('aria-label', v ? 'פתיחת התפריט' : 'סגירת התפריט'); t.title = t.getAttribute('aria-label'); }
  }

  var ITEMS = [
    { id: 'home', ic: 'home', he: 'בית', en: 'Home', go: function () { call('navigateToPage', 'page-home-feed'); } },
    { id: 'msg', ic: 'msg', he: 'הודעות', en: 'Messages', go: function () { call('openMessages'); } },
    { id: 'saved', ic: 'saved', he: 'שמורים', en: 'Saved', go: function () { call('openFavoritesPage'); } },
    { id: 'sub', ic: 'gem', he: 'מנוי', en: 'Subscription', go: function () { call('subPageOpen'); } },
    { id: 'cart', ic: 'cart', he: 'עגלה', en: 'Cart', go: function () { call('cartOpen'); } }
  ];

  /* שמות העמודים בעברית (בתפריט הכל בעברית) */
  var PAGE_HE = {
    'Following': 'במעקב', 'Deals': 'עסקאות', 'Personal': 'אישי', 'Inventory & Store': 'מלאי וחנות',
    'Factories & 3D': 'מפעלים ותלת-מימד', 'Distributors & Couriers': 'מפיצים ושליחים', 'Community': 'קהילה',
    'Insights': 'נתונים', 'Publish': 'פרסום', 'Create': 'יצירה', 'Market': 'שוק', 'Saved': 'שמורים',
    'Forum': 'פורום', 'News': 'חדשות', 'Comics': 'קומיקס', 'Photos': 'תמונות', 'Products': 'מוצרים'
  };

  /* ממלא את התפריט בכל עמודי האתר, לפי כפתורי הניווט הקיימים (נלחצים דרך הכפתור המקורי) */
  function fillPages(nav) {
    var box = nav.querySelector('.bwl-pages');
    if (!box) return;
    var src = Array.prototype.slice.call(document.querySelectorAll('.hdr-desk-nav button, .lib-desk-nav button'));
    var seen = {};
    var list = [];
    var NOT_PAGES = ['Accept', 'More ▾', 'More', 'Back', 'View', 'תצוגה', 'Lang'];
    src.forEach(function (b) {
      var t = (b.textContent || '').trim();
      if (!t) return;
      /* מדלגים על עמודים שכבר מופיעים בתפריט, ועל כפתורים שמובילים לאותו מקום */
      var key = (b.dataset.t || '') + '|' + (b.getAttribute('onclick') || '');
      if (!b.dataset.t && !b.getAttribute('onclick')) key = 'label:' + t;
      if (seen[key]) return;
      seen[key] = 1;
      var known = NOT_PAGES.indexOf(t) !== -1 || ITEMS.some(function (i) { return i.he === t || i.en === t; });
      if (known) return;
      list.push({ label: t, el: b });
    });
    box._pages = list;
    box.innerHTML = '';
    list.forEach(function (p, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bwl-row bwl-page';
      btn.setAttribute('data-pg', String(i));
      var ic = document.createElement('span'); ic.className = 'bwl-ic'; ic.innerHTML = svg(iconFor(p.label));
      var tx = document.createElement('span'); tx.textContent = PAGE_HE[p.label] || p.label;
      btn.appendChild(ic); btn.appendChild(tx);
      box.appendChild(btn);
    });
  }

  function build() {
    if (document.getElementById('bw-lnav') || !document.body) return;
    var en = false; /* התפריט תמיד בעברית */
    var nav = document.createElement('nav');
    nav.id = 'bw-lnav';
    nav.setAttribute('aria-label', en ? 'Main menu' : 'תפריט ראשי');
    var html = '<div class="bwl-brand"><img class="bwl-logo" src="./logo.png?v=3" alt="" width="28" height="28"><span>' + (en ? 'Ideas for Products' : 'רעיונות למוצרים') + '</span></div>' +
      '<button type="button" class="bwl-new" data-act="upload">+ ' + (en ? 'New listing' : 'פרסום מודעה') + '</button>';
    ITEMS.forEach(function (i) {
      html += '<button type="button" class="bwl-row" data-id="' + i.id + '"><span class="bwl-ic">' + svg(i.ic) + '</span><span>' + (en ? i.en : i.he) + '</span></button>';
    });
    var silhouette = '<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#b8c2ff"/><circle cx="20" cy="15" r="6.5" fill="#1e2a6b"/><path d="M8 36c1.5-7 6.5-10 12-10s10.5 3 12 10z" fill="#1e2a6b"/></svg>';
    html += '<div class="bwl-pages"></div>';
    var TOOLS = [
      { sel: '#dm-pill', ic: 'plane', en: 'Direct messages', he: 'הודעות ישירות' },
      { sel: '#global-chat-fab', ic: 'bubble', en: 'Public chat', he: 'צ׳אט ציבורי' },
      { sel: '.a11y-launcher', ic: 'access', en: 'Accessibility', he: 'נגישות' },
      { sel: '#site-ai-fab', ic: 'spark', en: 'Free AI assistant', he: 'עוזר AI חינמי' }
    ];
    TOOLS.forEach(function (t) {
      html += '<button type="button" class="bwl-row" data-proxy="' + t.sel + '"><span class="bwl-ic">' + svg(t.ic) + '</span><span>' + (en ? t.en : t.he) + '</span></button>';
    });
    html += '<div class="bwl-acct-row">' +
      '<button type="button" class="bwl-row bwl-acct" data-act="acct"><span class="bwl-av">' + silhouette + '</span><span class="bwl-who"><b>' + (en ? 'My Organization' : 'הארגון שלי') + '</b><small>' + (en ? 'Free Plan' : 'תוכנית חינמית') + '</small></span></button>' +
      '<button type="button" class="bwl-toggle" data-act="close" aria-label="' + (en ? 'Close menu' : 'סגירת התפריט') + '" title="' + (en ? 'Close menu' : 'סגירת התפריט') + '">‹</button></div>';
    nav.innerHTML = html;
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'close') { setClosed(!document.documentElement.classList.contains('bwl-closed')); return; }
      if (b.dataset.pg !== undefined) {
        var box = nav.querySelector('.bwl-pages');
        var page = box && box._pages ? box._pages[+b.dataset.pg] : null;
        if (page && page.el) page.el.click();
        return;
      }
      if (b.dataset.proxy) { var real = document.querySelector(b.dataset.proxy); if (real) real.click(); return; }
      if (b.dataset.act === 'upload') { call('mkPubOpen'); return; }
      if (b.dataset.act === 'acct') { e.stopPropagation(); call('bufAcctPopToggle'); return; }
      for (var k = 0; k < ITEMS.length; k++) { if (ITEMS[k].id === b.dataset.id) { ITEMS[k].go(); return; } }
    });
    document.body.appendChild(nav);
    fillPages(nav);
    setTimeout(function () { fillPages(nav); }, 1500);
    setTimeout(function () { fillPages(nav); }, 4000);

    var open = document.createElement('button');
    open.id = 'bwl-open';
    open.type = 'button';
    open.setAttribute('aria-label', en ? 'Open menu' : 'פתיחת התפריט');
    open.title = en ? 'Open menu' : 'פתיחת התפריט';
    open.textContent = '›';
    open.addEventListener('click', function () { setClosed(false); });
    document.body.appendChild(open);

    setClosed(saved());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

/* מחשב: במקום שורת הסינונים בדף הבית מוצג חלון חיפוש יפה (עותק של חיפוש השורה העליונה) */
(function () {
  if (window.__bwHSearch) return;
  window.__bwHSearch = true;
  function place() {
    /* תיבת הפרסום המהיר (lv-hero) מוצגת רק בדף הבית, שבו מופיעה שורת הסינונים */
    var hero = document.querySelector('.lv-hero');
    var homeBar = document.querySelector('.home-ctrl-bar');
    document.documentElement.classList.toggle('bwl-nohero', !!hero && !homeBar);
    if (window.innerWidth < 901) return;
    var bar = document.querySelector('.home-ctrl-bar');
    if (!bar || bar.previousElementSibling && bar.previousElementSibling.classList.contains('bwl-hsearch')) return;
    var src = document.querySelector('header.apple-nav .hdr-search');
    if (!src) return;
    var f = src.cloneNode(true);
    f.classList.add('bwl-hsearch');
    f.removeAttribute('id');
    f.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    var inp = f.querySelector('input');
    if (inp) inp.value = '';
    f.setAttribute('onsubmit', '');
    /* מקלידים כאן - מיד נפתחת תוצאות החיפוש (החיפוש המקורי מופעל עם אותו טקסט) */
    if (inp) inp.addEventListener('input', function () {
      var v = inp.value;
      var o = document.getElementById('hdr-search-q');
      if (o) o.value = v;
      var bar = document.getElementById('site-search');
      if ((!bar || getComputedStyle(bar).display === 'none') && typeof window.openSiteSearch === 'function') window.openSiteSearch();
      if (typeof window.siteSearchInput === 'function') window.siteSearchInput(v);
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = document.getElementById('hdr-search-q');
      if (o && inp) o.value = inp.value;
      if (typeof window.hdrSearchGo === 'function') window.hdrSearchGo();
    });
    bar.parentNode.insertBefore(f, bar);
  }
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
