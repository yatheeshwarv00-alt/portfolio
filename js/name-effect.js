(function () {
  var heading = document.getElementById('name');
  var text = heading.textContent;
  heading.textContent = '';

  var letters = text.split('').map(function (ch) {
    var span = document.createElement('span');
    span.className = 'l' + (ch === ' ' ? ' sp' : '');
    span.setAttribute('aria-hidden', 'true');
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    heading.appendChild(span);
    return span;
  });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function updateLetters(x, y) {
    letters.forEach(function (letter) {
      var r = letter.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;
      var d = Math.hypot(x - cx, y - cy);
      var t = Math.max(0, 1 - d / 260);
      var wght = Math.round(300 + 500 * t);
      var wdth = Math.round(80 + 20 * t);
      letter.style.fontVariationSettings = '"wght" ' + wght + ',"wdth" ' + wdth;
    });
  }

  window.addEventListener('pointermove', function (e) {
    updateLetters(e.clientX, e.clientY);
  });

  window.addEventListener('pointerleave', function () {
    letters.forEach(function (letter) {
      letter.style.fontVariationSettings = '';
    });
  });
})();
