/* language choice and first-visit redirect */
(function () {
  var CODES = ["en","de","es-419","fr","it","ja","ko","pl","pt-br","ru","tr","zh-hans","zh-hant"], KEY = 'coreward.lang';
  var el = document.documentElement, cur = el.getAttribute('data-lang') || 'en', page = el.getAttribute('data-page') || '';
  function urlFor(code) { return new URL((el.getAttribute('data-root') || '') + (code === 'en' ? '' : code + '/') + page, location.href).href + location.hash; }
  function pick(list) {
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i] || '').toLowerCase(), p = l.split('-')[0];
      if (p === 'zh') return /hant|-tw|-hk|-mo/.test(l) ? 'zh-hant' : 'zh-hans';
      if (p === 'es') return 'es-419';
      if (p === 'pt') return 'pt-br';
      if (CODES.indexOf(p) >= 0) return p;
    }
    return 'en';
  }
  var stored = null; try { stored = localStorage.getItem(KEY); } catch (e) {}
  var bot = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|embedly|pinterest|lighthouse|headless/i.test(navigator.userAgent);
  if (!bot) {
    var want = null;
    if (stored && CODES.indexOf(stored) >= 0) want = stored;                 // a choice was made: it wins everywhere
    else if (cur === 'en') want = pick(navigator.languages || [navigator.language]); // no choice yet: only English pages send people on
    if (want && want !== cur) { location.replace(urlFor(want)); return; }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-lang]');
    if (a) { try { localStorage.setItem(KEY, a.getAttribute('data-lang')); } catch (err) {} return; }
    var open = document.querySelector('details.lang[open]'); if (open && !open.contains(e.target)) open.removeAttribute('open');
  });
})();
