/* Shared header behavior for every page. Page scripts own translations; this module owns interaction state. */
(function () {
  'use strict';

  var header = document.querySelector('#siteBar.hd');
  if (!header) return;

  var nav = header.querySelector('#nav');
  var menuToggle = header.querySelector('#mobileToggle');
  var languageBox = header.querySelector('.hd-lang');
  var languageButtons = languageBox ? Array.prototype.slice.call(languageBox.querySelectorAll('.lang-btn')) : [];

  function setMenuLabel(open) {
    if (!menuToggle) return;
    var dictionaries = window.CLINIC_TRANSLATIONS;
    var language = document.documentElement.lang || 'fa';
    var copy = dictionaries && (dictionaries[language] || dictionaries.fa);
    var key = open ? 'menuCloseLabel' : 'menuOpenLabel';
    if (copy && copy[key]) menuToggle.setAttribute('aria-label', copy[key]);
  }

  function setLanguageLabel() {
    if (!languageBox) return;
    var dictionaries = window.CLINIC_TRANSLATIONS;
    var language = document.documentElement.lang || 'fa';
    var copy = dictionaries && (dictionaries[language] || dictionaries.fa);
    if (copy && copy.languageLabel) languageBox.setAttribute('aria-label', copy.languageLabel);
  }

  function closeMenu(restoreFocus) {
    if (!nav || !menuToggle) return;
    nav.classList.remove('open');
    nav.querySelectorAll('.hd-drop.open').forEach(function (dropdown) {
      dropdown.classList.remove('open');
      var trigger = dropdown.querySelector(':scope > .hd-drop-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
    menuToggle.setAttribute('aria-expanded', 'false');
    setMenuLabel(false);
    if (restoreFocus) menuToggle.focus();
  }

  if (nav && menuToggle) {
    menuToggle.addEventListener('click', function () {
      var isOpen = !nav.classList.contains('open');
      nav.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      setMenuLabel(isOpen);
    });

    nav.querySelectorAll('.hd-drop > .hd-drop-trigger').forEach(function (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
    });

    nav.addEventListener('click', function (event) {
      var trigger = event.target.closest('.hd-drop > .hd-drop-trigger');
      if (trigger) {
        var dropdown = trigger.closest('.hd-drop');
        var expanded = dropdown.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(expanded));
        return;
      }
      if (event.target.closest('a')) closeMenu(false);
    });

    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) closeMenu(false);
      scheduleStickyUpdate();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;

      var openDropdown = nav.querySelector('.hd-drop.open');
      if (openDropdown) {
        openDropdown.classList.remove('open');
        var trigger = openDropdown.querySelector(':scope > .hd-drop-trigger');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
        return;
      }

      if (nav.classList.contains('open')) closeMenu(true);
    });
  }

  setMenuLabel(false);
  setLanguageLabel();
  document.addEventListener('clinic:languagechange', function () {
    setMenuLabel(Boolean(nav && nav.classList.contains('open')));
    setLanguageLabel();
  });

  function setLanguageMenu(open) {
    if (!languageBox) return;
    languageBox.classList.toggle('open', open);
    languageButtons.forEach(function (button) {
      if (button.classList.contains('active')) {
        button.setAttribute('aria-expanded', String(open));
      } else {
        button.removeAttribute('aria-expanded');
      }
    });
  }

  if (languageBox) {
    languageBox.setAttribute('role', 'group');
    setLanguageLabel();

    if (!languageBox.querySelector('.lang-arrow')) {
      var arrow = document.createElement('span');
      arrow.className = 'lang-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      languageBox.appendChild(arrow);
    }

    languageBox.addEventListener('click', function (event) {
      if (event.target.closest('.lang-btn')) {
        setLanguageMenu(!languageBox.classList.contains('open'));
      } else {
        var active = languageBox.querySelector('.lang-btn.active');
        if (active) active.click();
      }
    });

    document.addEventListener('click', function (event) {
      if (!languageBox.contains(event.target)) setLanguageMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setLanguageMenu(false);
    });
  }

  function updateStickyState() {
    header.classList.toggle('stuck', window.innerWidth > 1024 && window.scrollY > 140);
  }

  var stickyFrame = 0;

  function scheduleStickyUpdate() {
    if (stickyFrame) return;

    stickyFrame = window.requestAnimationFrame(function () {
      stickyFrame = 0;
      updateStickyState();
    });
  }

  window.addEventListener('scroll', scheduleStickyUpdate, { passive: true });
  updateStickyState();
  setLanguageMenu(false);
})();
