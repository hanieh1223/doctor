(function () {
  'use strict';

  var panel = document.getElementById('gPanel');
  var stage = document.getElementById('gStage');
  var dotsBox = document.getElementById('gDots');

  // The script may be loaded on a page without the complete gallery markup.
  if (!panel || !stage) return;

  var cards = Array.prototype.slice.call(stage.querySelectorAll('.g-card'));
  var total = cards.length;
  if (!total) return;

  var prev = document.getElementById('gPrev');
  var next = document.getElementById('gNext');
  var active = 0, timer = null, startX = null, swiped = false;
  var DELAY = 4000;
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = Boolean(motionQuery && motionQuery.matches);

  function rtl() { return document.documentElement.dir === 'rtl' ? -1 : 1; }

  cards.forEach(function (card) {
    var img = card.querySelector('img');
    if (!img) return;
    function empty() { img.removeAttribute('src'); }
    img.addEventListener('error', empty, { once: true });
    if (img.complete && !img.naturalWidth && img.getAttribute('src')) empty();
  });

  var dots = dotsBox ? cards.map(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', String(i + 1));
    b.setAttribute('aria-controls', 'gStage');
    b.addEventListener('click', function () { go(i); });
    dotsBox.appendChild(b);
    return b;
  }) : [];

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
      card.setAttribute('aria-hidden', String(o !== 0));
      if (dots[i]) {
        if (o === 0) dots[i].setAttribute('aria-current', 'true');
        else dots[i].removeAttribute('aria-current');
      }
    });
  }

  function go(i) {
    active = (i + total) % total;
    render();
    play();
  }
  function stop() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
  }
  function play() {
    stop();
    if (reduce || document.hidden || panel.matches(':hover') || panel.querySelector(':focus-visible')) return;
    timer = window.setInterval(function () {
      active = (active + 1) % total;
      render();
    }, DELAY);
  }

  if (prev) prev.addEventListener('click', function () { go(active - 1); });
  if (next) next.addEventListener('click', function () { go(active + 1); });

  cards.forEach(function (card, i) {
    card.addEventListener('click', function () {
      if (!swiped && i !== active) go(i);
    });
  });

  stage.addEventListener('pointerdown', function (e) {
    startX = e.clientX;
    swiped = false;
  });
  window.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) {
      swiped = true;
      go(active - Math.sign(dx) * rtl());
    }
  });
  window.addEventListener('pointercancel', function () { startX = null; });
  panel.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    go(active + (e.key === 'ArrowRight' ? 1 : -1) * rtl());
  });
  panel.addEventListener('mouseenter', stop);
  panel.addEventListener('mouseleave', play);
  panel.addEventListener('focusin', stop);
  panel.addEventListener('focusout', function () {
    window.setTimeout(play, 0);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else play();
  });

  if (motionQuery) {
    var handleMotionChange = function (event) {
      reduce = event.matches;
      if (reduce) stop();
      else play();
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionChange);
    }
  }
  window.addEventListener('resize', render);
  new MutationObserver(render).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['dir']
  });

  render();
  play();
})();
