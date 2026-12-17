(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme');

  function isDark() {
    return root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function updateLabel() {
    btn.textContent = isDark() ? 'Light' : 'Dark';
  }

  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.dataset.theme = saved;
  } catch (e) {}

  updateLabel();

  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    updateLabel();
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
  });
})();
