// Runs in any browser, however old. If the main script can't load or start, the gift still opens to the message.
(function () {
  var done = false;
  function rescue() {
    var open = document.getElementById('open');
    if (done || !open || !open.disabled) return;
    done = true;
    open.firstChild.textContent = 'Open your gift';
    open.disabled = false;
    open.onclick = function () {
      var msg = document.getElementById('msg'), gift = document.getElementById('gift');
      document.getElementById('intro').style.display = 'none';
      document.getElementById('globe').style.display = 'none';
      document.getElementById('card').removeAttribute('inert');
      msg.className = 'on';
      msg.querySelector('h2').style.opacity = 1;
      msg.removeAttribute('aria-hidden');
      gift.style.display = 'none';
      document.getElementById('again').onclick = function () { location.reload(); };
      var p = document.getElementById('song').play();
      if (p && p['catch']) p['catch'](function () {});
    };
  }
  window.addEventListener('error', function (e) {
    var t = e.target;
    if ((t && t.tagName === 'SCRIPT') || /SyntaxError/.test(e.message || '')) setTimeout(rescue, 0);
  }, true);
  window.addEventListener('load', function () { setTimeout(rescue, 25000); });
})();
