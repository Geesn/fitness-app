// Gemeinsamer Code für beide Apps: Service Worker registrieren und Zurück-Knopf zur Startseite.
(function () {
  if ('serviceWorker' in navigator) {
    var base = document.currentScript && document.currentScript.dataset.base || './';
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {});
    });
  }
  var back = document.currentScript && document.currentScript.dataset.back;
  if (back) {
    var a = document.createElement('a');
    a.href = back;
    a.textContent = '‹ Start';
    a.setAttribute('aria-label', 'Zur Startseite');
    a.style.cssText = 'position:fixed;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));z-index:50;' +
      'background:#141619;color:#f2efe8;border:1px solid #4a5058;border-radius:999px;padding:10px 16px;font:600 15px Barlow,system-ui,sans-serif;' +
      'text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.35);opacity:.92';
    document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(a); });
  }
})();
