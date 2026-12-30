(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch (e) {}
  btn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });
})();
