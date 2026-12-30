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

;(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=document.querySelectorAll('.section .section-header,#about .about-image,#about .about-content>*,.services-grid>.mc,.hang-row>.hang');
  var io=new IntersectionObserver(function(list){
    list.filter(function(x){return x.isIntersecting}).forEach(function(x,i){
      var el=x.target;io.unobserve(el);
      setTimeout(function(){
        el.classList.add('rv-on');el.classList.remove('rv');
        setTimeout(function(){el.classList.remove('rv-on')},1000);
      },i*150);
    });
  },{threshold:.15});
  var R='90px 0',L='-90px 0',U='0 60px';
  function set(q,dirs){document.querySelectorAll(q).forEach(function(el,i){el.style.setProperty('--from',dirs[i%dirs.length])})}
  set('.section .section-header',[R]);
  set('#about .about-content>*',[R]);
  set('#about .about-image',[L]);
  set('.services-grid>.mc',[R,U,L]);
  set('.hang-row>.hang',[R,U,U,L]);
  els.forEach(function(el){el.classList.add('rv');io.observe(el)});
})();
;

// آمار هیرو: نمایش عدد متناسب با زبان
(function(){
  var root=document.documentElement,L={fa:'fa-IR',en:'en-US',ar:'ar-EG'};
  function paint() {
    var locale = L[root.lang] || 'fa-IR';
    document.querySelectorAll('.hx-stats b[data-n]').forEach(function (value) {
      value.textContent = (value.dataset.p || '') +
        Number(value.dataset.n).toLocaleString(locale);
    });
  }

  document.addEventListener('clinic:languagechange', paint);
  paint();
})();
