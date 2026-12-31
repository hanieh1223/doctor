/* FAQ translations and accordion interactions. */
(function () {
  'use strict';

  var translations = window.CLINIC_FAQ_TRANSLATIONS;
  if (!translations) {
    console.error('FAQ translations were not loaded.');
    return;
  }

  var translatedElements = document.querySelectorAll('[data-fq]');
  var defaultContent = Array.prototype.map.call(translatedElements, function (element) {
    return element.innerHTML;
  });

  function paintLanguage(language) {
    if (language !== 'en' && language !== 'ar') language = 'fa';

    translatedElements.forEach(function (element, index) {
      var translated = language === 'fa'
        ? defaultContent[index]
        : translations[language][element.dataset.fq];

      element.innerHTML = translated == null ? defaultContent[index] : translated;
    });
  }

  document.addEventListener('clinic:languagechange', function (event) {
    paintLanguage(event.detail && event.detail.lang);
  });
  paintLanguage(document.documentElement.lang || 'fa');

  var motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  var reduceMotion = Boolean(motionQuery && motionQuery.matches);
  var accordionItems = Array.prototype.map.call(
    document.querySelectorAll('.fq-item'),
    function (item) {
      var summary = item.querySelector('summary');
      var answer = item.querySelector('.fq-answer');
      var animation = null;
      var targetOpen = item.open;

      function finishImmediately() {
        if (animation) {
          animation.cancel();
          animation = null;
        }

        if (answer && typeof answer.getAnimations === 'function') {
          answer.getAnimations().forEach(function (activeAnimation) {
            activeAnimation.cancel();
          });
        }

        item.classList.remove('is-animating', 'is-closing');
        item.open = targetOpen;
      }

      function isOpen() {
        return item.open && !item.classList.contains('is-closing');
      }

      function toggle(opening) {
        targetOpen = opening;
        if (!summary || !answer || reduceMotion || typeof item.animate !== 'function') {
          finishImmediately();
          return;
        }

        // Measure before cancelling so rapid repeated clicks do not jump.
        var fromHeight = item.offsetHeight;
        if (animation) {
          animation.cancel();
          animation = null;
        }
        answer.getAnimations().forEach(function (activeAnimation) {
          activeAnimation.cancel();
        });

        item.classList.add('is-animating');
        item.classList.toggle('is-closing', !opening);

        if (opening) item.open = true;

        var toHeight = opening
          ? item.offsetHeight
          : summary.offsetHeight + item.offsetHeight - item.clientHeight;

        animation = item.animate(
          { height: [fromHeight + 'px', toHeight + 'px'] },
          { duration: 350, easing: 'ease' }
        );

        answer.animate(
          { opacity: opening ? [0, 1] : [1, 0] },
          { duration: 350, easing: 'ease', fill: opening ? 'none' : 'forwards' }
        );

        animation.onfinish = function () {
          item.open = targetOpen;

          answer.getAnimations().forEach(function (activeAnimation) {
            activeAnimation.cancel();
          });

          item.classList.remove('is-animating', 'is-closing');
          animation = null;
          targetOpen = item.open;
        };
      }

      if (summary) {
        summary.addEventListener('click', function (event) {
          event.preventDefault();

          var opening = !isOpen();
          if (opening) {
            accordionItems.forEach(function (otherItem) {
              if (otherItem !== item && otherItem.isOpen()) {
                otherItem.toggle(false);
              }
            });
          }

          toggle(opening);
        });
      }

      return {
        isOpen: isOpen,
        toggle: toggle,
        finishImmediately: finishImmediately
      };
    }
  );

  if (motionQuery) {
    var handleMotionChange = function (event) {
      reduceMotion = event.matches;
      if (reduceMotion) {
        accordionItems.forEach(function (item) {
          item.finishImmediately();
        });
      }
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionChange);
    }
  }
})();
