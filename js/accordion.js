document.querySelectorAll('.proj button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var proj = btn.closest('.proj');
    var nextOpen = proj.dataset.open !== 'true';
    proj.dataset.open = String(nextOpen);
    btn.setAttribute('aria-expanded', String(nextOpen));
  });
});
