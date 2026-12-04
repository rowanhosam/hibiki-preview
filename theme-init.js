// Light or dark before the page draws, so a visitor who chose dark never sees a white
// flash: their saved choice (src/theme.js), else light. A file of its own, not inline in
// index.html, so the Cloudflare page's script policy can allow only the site's own files.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('hibiki-theme'); } catch (e) {}
  var dark = saved === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.bsTheme = dark ? 'dark' : 'light';
})();
