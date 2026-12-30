/* About and contact page interactions. */
(function () {
  'use strict';

  var translations = window.CLINIC_INFO_TRANSLATIONS;
  if (!translations) {
    console.error('Info-page translations were not loaded.');
    return;
  }

  var root = document.documentElement;
  var statusBadge = document.getElementById('ctState');
  var timeline = document.getElementById('tl');

  function getCopy() {
    return translations[root.lang] || translations.fa;
  }

  function updateOpeningStatus() {
    if (!statusBadge) return;

    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tehran',
      weekday: 'short',
      hour: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date());

    var current = {};
    parts.forEach(function (part) {
      current[part.type] = part.value;
    });

    var isOpen = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed'].indexOf(current.weekday) !== -1 &&
      Number(current.hour) >= 9 &&
      Number(current.hour) < 19;

    statusBadge.hidden = false;
    statusBadge.classList.toggle('open', isOpen);
    statusBadge.textContent = getCopy()[isOpen ? 'open' : 'closed'];
  }

  function paintTranslations() {
    var copy = getCopy();

    document.querySelectorAll('[data-t]').forEach(function (element) {
      var value = copy[element.dataset.t];
      if (value) element.textContent = value;
    });

    updateOpeningStatus();
  }

  document.addEventListener('clinic:languagechange', paintTranslations);
  paintTranslations();

  if (statusBadge) {
    window.setInterval(updateOpeningStatus, 60000);
  }

  document.querySelectorAll('img[data-fallback]').forEach(function (image) {
    function useFallback() {
      image.onerror = null;
      image.src = image.dataset.fallback;
    }

    image.addEventListener('error', useFallback, { once: true });
    if (image.complete && !image.naturalWidth && image.loading !== 'lazy') {
      useFallback();
    }
  });

  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', async function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) return;

      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        var label = button.querySelector('span');
        if (!label) return;

        label.textContent = getCopy().copied;
        window.setTimeout(function () {
          label.textContent = getCopy().copy;
        }, 1500);
      } catch (error) {
        // Clipboard access may be unavailable outside a secure browser context.
      }
    });
  });

  if (timeline) {
    var lineFill = timeline.querySelector('.tl-line i');
    var timelineItems = Array.prototype.slice.call(timeline.querySelectorAll('.tl-item'));
    var motionQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    var reduceMotion = Boolean(motionQuery && motionQuery.matches);

    if (lineFill) {
      function drawTimeline() {
        var rect = timeline.getBoundingClientRect();
        var viewportPoint = window.innerHeight * 0.6;
        var progress = reduceMotion
          ? 1
          : Math.max(0, Math.min(1, (viewportPoint - rect.top) / rect.height));

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          progress = 1;
        }

        lineFill.style.transform = 'scaleY(' + progress + ')';

        timelineItems.forEach(function (item) {
          var dot = item.querySelector('.tl-dot');
          if (!dot) return;

          var dotTop = dot.getBoundingClientRect().top;
          item.classList.toggle('on', dotTop + 9 <= rect.top + rect.height * progress);
        });
      }

      var framePending = false;
      function scheduleTimelineUpdate() {
        if (framePending) return;
        framePending = true;

        window.requestAnimationFrame(function () {
          framePending = false;
          drawTimeline();
        });
      }

      if (motionQuery) {
        var handleMotionChange = function (event) {
          reduceMotion = event.matches;
          scheduleTimelineUpdate();
        };

        if (typeof motionQuery.addEventListener === 'function') {
          motionQuery.addEventListener('change', handleMotionChange);
        } else if (typeof motionQuery.addListener === 'function') {
          motionQuery.addListener(handleMotionChange);
        }
      }

      window.addEventListener('scroll', scheduleTimelineUpdate, { passive: true });
      window.addEventListener('resize', scheduleTimelineUpdate);
      window.addEventListener('load', scheduleTimelineUpdate);
      drawTimeline();
    }
  }
})();
