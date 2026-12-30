(function () {
  var panel = document.getElementById('gPanel'), stage = document.getElementById('gStage');
  var cards = stage.querySelectorAll('.g-card'), dotsBox = document.getElementById('gDots');
  var total = cards.length, active = 0, timer = null, startX = null, swiped = false;
  var DELAY = 4000; // فاصلهٔ حرکت خودکار (میلی‌ثانیه)
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rtl() { return document.documentElement.dir === 'rtl' ? -1 : 1; }

  // عکس‌ها: image/i1.png تا image/i10.png ؛ اگر فایلی نباشد جای خالی دیده می‌شود
  cards.forEach(function (card) {
    var img = card.querySelector('img');
    function empty() { img.removeAttribute('src'); }
    img.onerror = empty;
    if (img.complete && !img.naturalWidth) empty();
  });

  var dots = Array.prototype.map.call(cards, function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', String(i + 1));
    b.onclick = function () { go(i); };
    dotsBox.appendChild(b);
    return b;
  });

  function render() {
    var spacing = innerWidth < 640 ? 90 : innerWidth < 900 ? 150 : 230;
    cards.forEach(function (card, i) {
      var o = (i - active + total) % total;
      if (o > total / 2) o -= total;
      var a = Math.abs(o), s = o * rtl();
      card.style.transform = 'translateX(' + s * spacing + 'px) translateZ(' + -a * 140 + 'px) scale(' +
        Math.max(0.7, 1 - a * 0.15) + ') rotateY(' + -s * 22 + 'deg)';
      card.style.zIndex = 30 - a * 10;
      card.style.opacity = a > 2 ? 0 : Math.max(0.35, 1 - a * 0.3);
      card.style.visibility = a > 2 ? 'hidden' : 'visible';
      card.classList.toggle('is-active', o === 0);
      card.setAttribute('aria-hidden', o !== 0);
      dots[i].setAttribute('aria-current', o === 0);
    });
  }
  function go(i) { active = (i + total) % total; render(); play(); }
  function stop() { clearInterval(timer); }
  function play() {
    stop();
    if (reduce || panel.matches(':hover') || panel.querySelector(':focus-visible')) return;
    timer = setInterval(function () { active = (active + 1) % total; render(); }, DELAY);
  }

  document.getElementById('gPrev').onclick = function () { go(active - 1); };
  document.getElementById('gNext').onclick = function () { go(active + 1); };
  cards.forEach(function (card, i) {
    card.addEventListener('click', function () { if (!swiped && i !== active) go(i); });
  });
  stage.addEventListener('pointerdown', function (e) { startX = e.clientX; swiped = false; });
  addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) { swiped = true; go(active - Math.sign(dx) * rtl()); }
  });
  addEventListener('pointercancel', function () { startX = null; });
  addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    go(active + (e.key === 'ArrowRight' ? 1 : -1) * rtl());
  });
  panel.addEventListener('mouseenter', stop);
  panel.addEventListener('mouseleave', play);
  panel.addEventListener('focusin', play);
  panel.addEventListener('focusout', function () { setTimeout(play); });
  addEventListener('resize', render);
  new MutationObserver(render).observe(document.documentElement, { attributeFilter: ['dir'] });
  render();
  play();
})();
