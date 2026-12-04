// Theme: Auto (follow the device), Light, or Dark. Loaded first in every page's <head> so the colors
// are right before the page draws. The choice is a per-browser display preference kept with the
// layout option (ncaaCompare.view.v1 {multi, theme, coach}): not in shared links, not cleared by Reset.
// Every page's CSS already reads <html data-theme="light|dark">; with no attribute it follows
// prefers-color-scheme. Source: tools/site/theme.js (copied to site2026/ by tools/build_site.py).
(function () {
  var KEY = "ncaaCompare.view.v1";
  function get() {
    try {
      var t = (JSON.parse(localStorage.getItem(KEY)) || {}).theme;
      return t === "light" || t === "dark" ? t : "auto";
    } catch (e) { return "auto"; }
  }
  function apply(t) {
    var r = document.documentElement;
    if (t === "light" || t === "dark") r.setAttribute("data-theme", t);
    else r.removeAttribute("data-theme");
    // coaching changes highlight (COACHING_CHANGES.md): on unless turned off in the index's settings
    if (coachOn()) r.removeAttribute("data-coach");
    else r.setAttribute("data-coach", "off");
  }
  function coachOn() {
    try { return (JSON.parse(localStorage.getItem(KEY)) || {}).coach !== false; } catch (e) { return true; }
  }
  function isDark() {
    var t = get();
    return t === "dark" || (t === "auto" && !!window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  var api = { KEY: KEY, get: get, apply: apply, isDark: isDark, coachOn: coachOn, onchange: null };
  apply(get());
  // the orange mark on a school with a coaching change (compare.js markCoach; the Python-built pages use the
  // class too), styled here once for every page; data-coach="off" hides it
  var st = document.createElement("style");
  st.textContent = ".coach-chg{background:rgba(232,115,12,.30);box-shadow:0 0 0 2px rgba(232,115,12,.30);" +
    "border-radius:3px;}:root[data-coach=off] .coach-chg{background:none;box-shadow:none;}" +
    ".coach-tag{color:#c2410c;font-weight:700;font-size:12px;text-decoration:none;}" +
    "@media (prefers-color-scheme: dark){:root:not([data-theme=light]) .coach-tag{color:#fb923c;}}" +
    ":root[data-theme=dark] .coach-tag{color:#fb923c;}";
  (document.head || document.documentElement).appendChild(st);
  // picked in another tab (the index's settings): follow it here too
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY && e.key !== null) return;
    apply(get());
    if (api.onchange) api.onchange();
  });
  window.ncaaTheme = api;
})();
