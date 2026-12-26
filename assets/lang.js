/* RepUp site language switcher: he / en / ar / si. Remembers the choice locally only. */
(function () {
  var SUPPORTED = ["he", "en", "ar", "si"];
  var RTL = { he: true, ar: true };
  var KEY = "repup-site-lang";

  function fromQuery() {
    var m = /[?&]lang=([a-zA-Z-]+)/.exec(location.search);
    return m ? m[1].toLowerCase().split("-")[0] : null;
  }
  function fromStorage() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function fromBrowser() {
    var list = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().split("-")[0];
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return "en";
  }
  function pick() {
    var c = [fromQuery(), fromStorage()];
    for (var i = 0; i < c.length; i++) if (c[i] && SUPPORTED.indexOf(c[i]) !== -1) return c[i];
    return fromBrowser();
  }
  function apply(lang, remember) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", RTL[lang] ? "rtl" : "ltr");
    var buttons = document.querySelectorAll("nav.langs button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
    var links = document.querySelectorAll("a[data-keep-lang]");
    for (var j = 0; j < links.length; j++) {
      var base = links[j].getAttribute("data-keep-lang");
      links[j].setAttribute("href", base + "?lang=" + lang);
    }
    var t = document.querySelector("title[data-titles]");
    if (t) {
      try {
        var titles = JSON.parse(t.getAttribute("data-titles"));
        if (titles[lang]) document.title = titles[lang];
      } catch (e) {}
    }
    if (remember) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(pick(), false);
    var buttons = document.querySelectorAll("nav.langs button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () { apply(this.getAttribute("data-set-lang"), true); });
    }
  });
})();
