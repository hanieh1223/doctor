(function(){
  var T = window.CLINIC_INFO_TRANSLATIONS;
  if (!T) return;;
  var html=document.documentElement;
  function L(){return T[html.lang]||T.fa}
  var badge=document.getElementById('ctState');
  function hours(){
    if(!badge)return;
    var p={};new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tehran',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
    var open=['Sat','Sun','Mon','Tue','Wed'].indexOf(p.weekday)>-1&&+p.hour>=9&&+p.hour<19;
    badge.hidden=false;badge.classList.toggle('open',open);badge.textContent=L()[open?'open':'closed'];
  }
  function paint(){
    document.querySelectorAll('[data-t]').forEach(function(e){var v=L()[e.dataset.t];if(v)e.textContent=v});
    hours();
  }
  document.addEventListener('clinic:languagechange',paint);
  paint();
  if(badge)window.setInterval(hours,60000);
  
  document.querySelectorAll('img[data-fallback]').forEach(function(m){
    function swap(){m.onerror=null;m.src=m.dataset.fallback}
    m.onerror=swap;if(m.complete&&!m.naturalWidth&&m.loading!=='lazy')swap();
  });
  
  document.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=function(){
    if(!navigator.clipboard)return;
    navigator.clipboard.writeText(b.dataset.copy).then(function(){var s=b.querySelector('span');s.textContent=L().copied;setTimeout(function(){s.textContent=L().copy},1500)});
  }});
  
  var tl=document.getElementById('tl');
  if(tl){
    var fill=tl.querySelector('.tl-line i'),items=tl.querySelectorAll('.tl-item'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var draw=function(){
      var r=tl.getBoundingClientRect(),y=innerHeight*.6,p=still?1:Math.max(0,Math.min(1,(y-r.top)/r.height));
      if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)p=1;
      fill.style.transform='scaleY('+p+')';
      items.forEach(function(el){var d=el.querySelector('.tl-dot').getBoundingClientRect();el.classList.toggle('on',d.top+9<=r.top+r.height*p)});
    };
    addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);addEventListener('load',draw);draw();
  }
  

  })();