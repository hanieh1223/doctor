/* Shared translation runtime. Page-specific copy stays in each page module. */
(function () {
  'use strict';

  var translations = window.CLINIC_TRANSLATIONS;
  if (!translations) {
    console.error('Clinic translation data was not loaded.');
    return;
  }

  function setLanguage(lang) {
    if (!Object.prototype.hasOwnProperty.call(translations, lang)) lang = 'fa';

    try {
      localStorage.setItem('lang', lang);
    } catch (error) {
      // Language switching still works when storage is unavailable.
    }

    var translation = translations[lang];
    var direction = lang === 'en' ? 'ltr' : 'rtl';

    document.documentElement.lang = lang;
    document.documentElement.dir = direction;
    document.body.lang = lang;
    document.body.dir = direction;

    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var key = element.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(translation, key)) {
        element.textContent = translation[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
      var key = element.getAttribute('data-i18n-aria-label');
      if (Object.prototype.hasOwnProperty.call(translation, key)) {
        element.setAttribute('aria-label', translation[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (button) {
      button.classList.toggle('active', button.dataset.lang === lang);
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });

    document.dispatchEvent(new CustomEvent('clinic:languagechange', {
      detail: { lang: lang }
    }));
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.lang-btn');
    if (button) setLanguage(button.dataset.lang);
  });

  var savedLanguage;
  try {
    savedLanguage = localStorage.getItem('lang');
  } catch (error) {
    savedLanguage = null;
  }
  setLanguage(savedLanguage);
})();
