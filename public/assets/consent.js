// Grupo Dulas — aviso de cookies y Google Analytics (solo con consentimiento)
(function () {
  var GA_ID = 'G-Y8X5FYQ0CT';
  var KEY = 'gd_cookies';

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  function loadAnalytics() {
    if (window.__gdGaLoaded) return;
    window.__gdGaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  function removeBanner() {
    var b = document.getElementById('gd-cookie-banner');
    if (b) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById('gd-cookie-banner')) return;
    var b = document.createElement('div');
    b.id = 'gd-cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Aviso de cookies');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;background:#FFFFFF;color:#1F2430;border:1px solid #E8E2D6;border-radius:10px;box-shadow:0 8px 30px rgba(27,42,68,.18);padding:18px 20px;z-index:50;font-family:inherit;font-size:15px;line-height:1.5;';
    b.innerHTML =
      '<p style="margin:0 0 12px;">Usamos cookies de análisis (Google Analytics) para saber cuántas personas visitan la web y mejorarla. Solo se activan si las aceptas. <a href="/politica-privacidad/#cookies" style="color:#8C6430;">Más información</a></p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
      '<button type="button" data-gd="accept" style="flex:1 1 140px;min-height:44px;border-radius:6px;border:1px solid #1B2A44;background:#1B2A44;color:#FFFFFF;font-weight:700;font-size:15px;cursor:pointer;">Aceptar</button>' +
      '<button type="button" data-gd="reject" style="flex:1 1 140px;min-height:44px;border-radius:6px;border:1px solid #1B2A44;background:#FFFFFF;color:#1B2A44;font-weight:700;font-size:15px;cursor:pointer;">Rechazar</button>' +
      '</div>';
    b.addEventListener('click', function (e) {
      var t = e.target.getAttribute && e.target.getAttribute('data-gd');
      if (t === 'accept') { setChoice('accepted'); removeBanner(); loadAnalytics(); }
      if (t === 'reject') { setChoice('rejected'); removeBanner(); }
    });
    document.body.appendChild(b);
  }

  // Permite reabrir el aviso desde cualquier enlace o botón con data-gd-cookies
  window.gdCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    showBanner();
  };

  function init() {
    document.querySelectorAll('[data-gd-cookies]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); window.gdCookieSettings(); });
    });
    var c = getChoice();
    if (c === 'accepted') loadAnalytics();
    else if (c !== 'rejected') showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
