/* תפריט צד שמאלי במחשב: קיצורים לפעולות שכבר קיימות באתר (לא משנה את הלוגיקה שלהן).
   נטען כסקריפט רגיל, מופיע רק בתצוגת מחשב (מעל 900px). */
(function () {
  if (window.__bwLnav) return;
  window.__bwLnav = true;

  var isEn = function () { return document.documentElement.lang === 'en'; };
  var call = function (name, arg) { if (typeof window[name] === 'function') window[name](arg); };

  var ITEMS = [
    { id: 'home', ic: '⌂', he: 'בית', en: 'Home', go: function () { call('navigateToPage', 'page-home-feed'); } },
    { id: 'msg', ic: '✉', he: 'הודעות', en: 'Messages', go: function () { call('openMessages'); } },
    { id: 'saved', ic: '★', he: 'שמורים', en: 'Saved', go: function () { call('openFavoritesPage'); } },
    { id: 'sub', ic: '◆', he: 'מנוי', en: 'Subscription', go: function () { call('subPageOpen'); } }
  ];

  function build() {
    if (document.getElementById('bw-lnav') || !document.body) return;
    var en = isEn();
    var nav = document.createElement('nav');
    nav.id = 'bw-lnav';
    nav.setAttribute('aria-label', en ? 'Main menu' : 'תפריט ראשי');
    var html = '<div class="bwl-brand">' + (en ? 'Ideas for Products' : 'רעיונות למוצרים') + '</div>' +
      '<button type="button" class="bwl-new" data-act="upload">+ ' + (en ? 'New listing' : 'פרסום מודעה') + '</button>';
    ITEMS.forEach(function (i) {
      html += '<button type="button" class="bwl-row" data-id="' + i.id + '"><span class="bwl-ic">' + i.ic + '</span><span>' + (en ? i.en : i.he) + '</span></button>';
    });
    html += '<button type="button" class="bwl-row bwl-acct" data-act="acct"><span class="bwl-ic">⋯</span><span>' + (en ? 'Account' : 'חשבון') + '</span></button>';
    nav.innerHTML = html;
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'upload') { call('mkPubOpen'); return; }
      if (b.dataset.act === 'acct') { e.stopPropagation(); call('bufAcctPopToggle'); return; }
      for (var k = 0; k < ITEMS.length; k++) { if (ITEMS[k].id === b.dataset.id) { ITEMS[k].go(); return; } }
    });
    document.body.appendChild(nav);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
