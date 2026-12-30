// ترجمه‌های صفحه سوالات متداول. متن فارسی مستقیماً در faq.html است.
(function(){
  var T = window.CLINIC_FAQ_TRANSLATIONS;
  if (!T) return;;
  var els=document.querySelectorAll('[data-fq]');
  var fa=[].map.call(els,function(e){return e.innerHTML});

  function paintLanguage(lang){
    if(lang!=='en'&&lang!=='ar')lang='fa';
    els.forEach(function(element,index){
      element.innerHTML=lang==='fa'?fa[index]:T[lang][element.dataset.fq];
    });
  }

  document.addEventListener('clinic:languagechange',function(event){
    paintLanguage(event.detail&&event.detail.lang);
  });
  paintLanguage(document.documentElement.lang||'fa');

  // انیمیشن باز و بسته شدن آکاردیون (در هر لحظه فقط یکی باز است)
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  var items=[].map.call(document.querySelectorAll('.fq-item'),function(item){
    var summary=item.querySelector('summary'),answer=item.querySelector('.fq-answer'),anim=null;
    function isOpen(){return item.open&&!item.classList.contains('is-closing')}
    function toggle(opening){
      if(reduce.matches||!item.animate){item.open=opening;return}
      var from=item.offsetHeight; // پیش از cancel تا کلیک پشت‌سرهم پرش نداشته باشد
      if(anim)anim.cancel();
      answer.getAnimations().forEach(function(a){a.cancel()});
      item.classList.add('is-animating');
      item.classList.toggle('is-closing',!opening);
      if(opening)item.open=true;
      var to=opening?item.offsetHeight:summary.offsetHeight+item.offsetHeight-item.clientHeight;
      anim=item.animate({height:[from+'px',to+'px']},{duration:350,easing:'ease'});
      answer.animate({opacity:opening?[0,1]:[1,0]},{duration:350,easing:'ease',fill:opening?'none':'forwards'});
      anim.onfinish=function(){
        if(!opening)item.open=false;
        answer.getAnimations().forEach(function(a){a.cancel()});
        item.classList.remove('is-animating','is-closing');
        anim=null;
      };
    }
    return {summary:summary,isOpen:isOpen,toggle:toggle};
  });
  items.forEach(function(it){
    it.summary.addEventListener('click',function(ev){
      ev.preventDefault();
      var opening=!it.isOpen();
      if(opening)items.forEach(function(other){if(other!==it&&other.isOpen())other.toggle(false)});
      it.toggle(opening);
    });
  });
})();