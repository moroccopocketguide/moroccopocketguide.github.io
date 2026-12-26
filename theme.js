// Light or dark: the visitor's choice (button at the top), else the setting of the device. Runs before the page is drawn, so the wrong colours never flash.
(function () {
  var root = document.documentElement, device = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: false }, own = null;
  try { own = localStorage.getItem('theme'); } catch (e) { }
  function show() {
    var dark = own ? own === 'dark' : device.matches, bar = document.querySelector('meta[name="theme-color"]'), button = document.querySelector('.mode');
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (bar) bar.content = dark ? '#0B1020' : '#F6F8FD';
    if (button) button.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  show();
  document.addEventListener('DOMContentLoaded', show);
  if (device.addEventListener) device.addEventListener('change', show);
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.mode')) return;
    own = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', own); } catch (x) { }
    show();
  });
})();
