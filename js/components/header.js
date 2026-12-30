// متن‌های هدر در صفحه‌ای که script.js ندارد
(function(){
  var T={"fa": {"logoLine1": "کلینیک جراحی", "logoLine2": "دست و شانه", "menuHome": "خانه", "navAbout": "درباره ما", "menuServices": "خدمات", "menuBooking": "نوبت‌دهی", "doctorsTitle": "جراحان متخصص ما", "ftServices": "خدمات و نوبت‌دهی", "srv1Title": "جراحی دست و مچ", "srv2Title": "جراحی شانه و آرنج", "srv3Title": "آسیب‌های ورزشی", "navDoctors": "تیم پزشکی", "doc1Name": "دکتر محمد قریشیان", "doc2Name": "دکتر عباس عبدلی", "doc3Name": "دکتر کوثر کوثری پور", "doc4Name": "دکتر سید حسین سعید", "footerLinks": "دسترسی سریع", "navHome": "صفحه اصلی", "navServices": "خدمات ما", "footerAddr": "یزد، خیابان طالقانی", "copyright": "© ۱۴۰۴ مرکز جراحی دست و شانه. تمامی حقوق محفوظ است.", "bookUrgent": "نوبت‌دهی فوری", "bookIns": "نوبت‌دهی بیمه‌های طرف قرارداد", "aboutDoctor": "درباره دکتر", "navGallery": "تصاویر", "menuFaq": "سوالات متداول", "navContact": "تماس با ما"}, "en": {"logoLine1": "Hand & Shoulder", "logoLine2": "Surgery Clinic", "menuHome": "Home", "navAbout": "About Us", "menuServices": "Services", "menuBooking": "Booking", "doctorsTitle": "Our Specialist Surgeons", "ftServices": "Services & Booking", "srv1Title": "Hand & Wrist Surgery", "srv2Title": "Shoulder & Elbow Surgery", "srv3Title": "Sports Injuries", "navDoctors": "Our Team", "doc1Name": "Dr. Mohammad Ghoreishian", "doc2Name": "Dr. Abbas Abdoli", "doc3Name": "Dr. Kosar Kosaripour", "doc4Name": "Dr. Seyed Hossein Saeed", "footerLinks": "Quick Links", "navHome": "Home", "navServices": "Our Services", "footerAddr": "Taleghani Street, Yazd", "copyright": "© 2025 Hand & Shoulder Surgery Center. All rights reserved.", "bookUrgent": "Urgent booking", "bookIns": "Contracted insurance booking", "aboutDoctor": "About the doctor", "navGallery": "Gallery", "menuFaq": "FAQ", "navContact": "Contact"}, "ar": {"logoLine1": "عيادة جراحة", "logoLine2": "اليد والكتف", "menuHome": "الرئيسية", "navAbout": "من نحن", "menuServices": "الخدمات", "menuBooking": "حجز المواعيد", "doctorsTitle": "جراحونا المتخصصون", "ftServices": "الخدمات والمواعيد", "srv1Title": "جراحة اليد والمعصم", "srv2Title": "جراحة الكتف والكوع", "srv3Title": "الإصابات الرياضية", "navDoctors": "الفريق الطبي", "doc1Name": "د. محمد قريشيان", "doc2Name": "د. عباس عبدلي", "doc3Name": "د. كوثر كوثري بور", "doc4Name": "د. سيد حسين سعيد", "footerLinks": "روابط سريعة", "navHome": "الرئيسية", "navServices": "خدماتنا", "footerAddr": "يزد، شارع طالقاني", "copyright": "© ٢٠٢٥ مركز جراحة اليد والكتف. جميع الحقوق محفوظة.", "bookUrgent": "موعد عاجل", "bookIns": "مواعيد التأمين المتعاقد", "aboutDoctor": "عن الطبيب", "navGallery": "الصور", "menuFaq": "الأسئلة الشائعة", "navContact": "اتصل بنا"}},root=document.documentElement;
  function paint(){var t=T[root.lang]||T.fa;document.querySelectorAll('#siteBar.hd [data-i18n],.ft [data-i18n]').forEach(function(e){e.textContent=t[e.dataset.i18n]})}
  new MutationObserver(paint).observe(root,{attributeFilter:['lang']});paint();
})();

// زبان‌ها: اول فقط زبان انتخاب‌شده دیده می‌شود و با کلیک باز می‌شود
(function(){
  var box=document.querySelector('#siteBar.hd .hd-lang');
  if(!box)return;
  function set(open){
    box.classList.toggle('open',open);
    box.querySelectorAll('.lang-btn').forEach(function(b){
      if(b.classList.contains('active'))b.setAttribute('aria-expanded',open);else b.removeAttribute('aria-expanded');
    });
  }
  box.addEventListener('click',function(e){
    var b=e.target.closest('.lang-btn');
    if(!b)return;
    set(!box.classList.contains('open'));
  });
  document.addEventListener('click',function(e){if(!box.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  set(false);
})();

;
// ظاهر هدر: ثابت‌شدن هنگام اسکرول
(function(){
  var bar=document.querySelector('#siteBar.hd');
  if(!bar)return;
  var box=bar.querySelector('.hd-lang');
  if(box)box.addEventListener('click',function(e){if(!e.target.closest('.lang-btn')){e.stopPropagation();box.querySelector('.lang-btn.active')?.click()}});
  function stick(){bar.classList.toggle('stuck',innerWidth>1024&&scrollY>140)}
  addEventListener('scroll',stick,{passive:true});addEventListener('resize',stick);stick();
})();

;
// فلش کوچک و راهنمای دکمهٔ زبان
(function(){
  var box=document.querySelector('#siteBar.hd .hd-lang');
  if(!box)return;
  var T={fa:'تغییر زبان / Language',en:'Change language',ar:'تغيير اللغة / Language'},root=document.documentElement;
  var arrow=document.createElement('span');
  arrow.className='lang-arrow';arrow.setAttribute('aria-hidden','true');
  box.appendChild(arrow);box.setAttribute('role','group');
  function paint(){var t=T[root.lang]||T.fa;box.title=t;box.setAttribute('aria-label',t)}
  new MutationObserver(paint).observe(root,{attributeFilter:['lang']});paint();
})();

// Accessible responsive navigation on pages using this header bundle.
(function(){
  var toggle=document.getElementById('mobileToggle');
  var nav=document.getElementById('nav');
  if(!toggle||!nav)return;
  function close(){
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','باز کردن منو');
  }
  toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'بستن منو':'باز کردن منو');
  });
  nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',close)});
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape'){close();toggle.focus()}
  });
  document.addEventListener('click',function(event){
    if(!nav.contains(event.target)&&!toggle.contains(event.target))close();
  });
  window.addEventListener('resize',function(){if(window.innerWidth>1024)close()});
})();
