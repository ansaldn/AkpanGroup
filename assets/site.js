(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themebtn');
  function cur() { return root.getAttribute('data-theme') || 'light'; }
  function sync() {
    if (!btn) return;
    var dark = cur() === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.querySelector('[aria-hidden]').textContent = dark ? '\u2600' : '\u263E';
  }
  if (btn) btn.addEventListener('click', function () {
    var n = cur() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', n);
    try { localStorage.setItem('theme', n); } catch (e) {}
    sync();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    try { if (!localStorage.getItem('theme')) { root.setAttribute('data-theme', e.matches ? 'dark' : 'light'); sync(); } } catch (_) {}
  });
  sync();
})();
