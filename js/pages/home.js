/* Homepage-only interactions. Loaded only by index.html. */
(function () {
  'use strict';

  var cards = document.querySelectorAll('.mc');

  cards.forEach(function (card) {
    var images = Array.prototype.slice.call(card.querySelectorAll('img'));
    if (!images.length) return;

    var activeIndex = images.findIndex(function (image) {
      return image.classList.contains('on');
    });
    if (activeIndex < 0) activeIndex = 0;

    images[activeIndex].classList.add('on');

    images.forEach(function (image) {
      image.addEventListener('error', function () {
        image.onerror = null;
        image.src = 'image/protect1.png';
        image.style.objectPosition = 'center';
      }, { once: true });

      if (image.complete && !image.naturalWidth && image.loading !== 'lazy') {
        image.dispatchEvent(new Event('error'));
      }
    });

    card.querySelectorAll('[data-d]').forEach(function (button) {
      button.addEventListener('click', function () {
        var direction = Number.parseInt(button.dataset.d, 10);
        if (!Number.isInteger(direction) || direction === 0) return;

        images[activeIndex].classList.remove('on');
        activeIndex = (activeIndex + direction + images.length) % images.length;
        images[activeIndex].classList.add('on');
      });
    });

    card.addEventListener('pointerup', function (event) {
      if (event.pointerType !== 'mouse' && !event.target.closest('button,a')) {
        if (card.classList.toggle('open')) card.focus();
        else card.blur();
      }
    });
  });
})();

(function () {
  'use strict';

  if (!('IntersectionObserver' in window) ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    return;
  }

  var elements = document.querySelectorAll(
    '.section .section-header, #about .about-image, #about .about-content>*, ' +
    '.services-grid>.mc, .hang-row>.hang'
  );

  if (!elements.length) return;

  var observer = new window.IntersectionObserver(function (entries) {
    entries.filter(function (entry) {
      return entry.isIntersecting;
    }).forEach(function (entry, index) {

      var element = entry.target;
      observer.unobserve(element);

      window.setTimeout(function () {
        element.classList.add('rv-on');
        element.classList.remove('rv');

        window.setTimeout(function () {
          element.classList.remove('rv-on');
        }, 1000);
      }, index * 150);
    });
  }, { threshold: 0.15 });

  function setInitialDirection(selector, desktopDirections, compactDirections) {
    var directions = window.matchMedia('(max-width: 900px)').matches
      ? compactDirections
      : desktopDirections;

    document.querySelectorAll(selector).forEach(function (element, index) {
      element.style.setProperty('--from', directions[index % directions.length]);
    });
  }

  function updateRevealDirections() {
    setInitialDirection('.section .section-header', ['90px 0'], ['0 60px']);
    setInitialDirection('#about .about-content>*', ['90px 0'], ['0 60px']);
    setInitialDirection('#about .about-image', ['-90px 0'], ['0 60px']);
    setInitialDirection('.services-grid>.mc', ['90px 0', '0 60px', '-90px 0'], ['0 60px']);
    setInitialDirection('.hang-row>.hang', ['90px 0', '0 60px', '0 60px', '-90px 0'], ['0 60px']);
  }

  updateRevealDirections();
  window.addEventListener('resize', updateRevealDirections, { passive: true });

  elements.forEach(function (element) {
    element.classList.add('rv');
    observer.observe(element);
  });
})();

(function () {
  'use strict';

  var root = document.documentElement;
  var locales = { fa: 'fa-IR', en: 'en-US', ar: 'ar-EG' };

  function paintStatistics() {
    var locale = locales[root.lang] || 'fa-IR';

    document.querySelectorAll('.hx-stats b[data-n]').forEach(function (value) {
      value.textContent = (value.dataset.p || '') +
        Number(value.dataset.n).toLocaleString(locale);
    });
  }

  document.addEventListener('clinic:languagechange', paintStatistics);
  paintStatistics();
})();
