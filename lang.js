/* Remembers a language picked in the switcher, and sends a first-time visitor
   on the English home page to their browser's language when the site has it. */
(function () {
  // language (as in the switcher's lang attribute) -> its folder
  var folders = { en: '', es: 'es', de: 'de', fr: 'fr', ru: 'ru', pt: 'pt',
                  it: 'it', tr: 'tr', pl: 'pl', 'zh-Hant': 'zh-hant' };
  var key = 'whatchalarm.lang';

  var links = document.querySelectorAll('.langs a[lang]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      try { localStorage.setItem(key, this.getAttribute('lang')); } catch (e) {}
    });
  }

  // Only the English home page redirects; the legal pages stay where they
  // were linked from (App Store Connect points at the English ones).
  var root = document.documentElement;
  if (root.lang !== 'en' || !root.hasAttribute('data-home')) return;

  // Chinese: only Traditional (Hong Kong, Macao, Taiwan); Simplified stays in English.
  function fromBrowser(tag) {
    var t = String(tag).toLowerCase();
    if (t.slice(0, 2) === 'zh') {
      return /^zh-(hant|hk|mo|tw)\b/.test(t) ? 'zh-Hant' : null;
    }
    var code = t.slice(0, 2);
    return folders.hasOwnProperty(code) ? code : null;
  }

  var wanted = null;
  try { wanted = localStorage.getItem(key); } catch (e) {}
  if (!wanted) {
    var prefs = navigator.languages || [navigator.language || 'en'];
    for (var j = 0; j < prefs.length && !wanted; j++) wanted = fromBrowser(prefs[j]);
  }
  if (wanted && wanted !== 'en' && folders.hasOwnProperty(wanted)) {
    location.replace(folders[wanted] + '/' + location.hash);
  }
})();
