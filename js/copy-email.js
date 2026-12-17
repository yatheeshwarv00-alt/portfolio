document.getElementById('copy').addEventListener('click', function () {
  var btn = this;
  var email = 'yatheeshwarv00@gmail.com';

  function showCopied() {
    btn.textContent = 'Copied';
    setTimeout(function () {
      btn.textContent = 'Copy email';
    }, 1800);
  }

  function showFallback() {
    btn.textContent = 'Select the email above';
  }

  try {
    navigator.clipboard.writeText(email).then(showCopied, showFallback);
  } catch (e) {
    showFallback();
  }
});
