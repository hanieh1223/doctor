(function(){var T=[["Sadra Hand &<br />Shoulder Clinic", "عيادة صدرا<br />لليد والكتف"], ["Home", "الرئيسية"], ["About us", "من نحن"], ["Gallery", "الصور"], ["Contact", "اتصل بنا"], ["Advanced equipment<br />and microsurgery", "أحدث التجهيزات<br />والجراحة المجهرية"], ["Modern treatment for tendon and peripheral nerve injuries, arthritis and shoulder replacement", "أحدث طرق علاج إصابات الأوتار والأعصاب الطرفية والتهاب المفاصل واستبدال مفصل الكتف"], ["Trusted by", "موضع ثقة"], ["over 5,000 patients", "أكثر من ٥٠٠٠ مريض"], ["Sadra Clinic, Tehran", "عيادة صدرا، طهران"], ["Specialist clinic", "عيادة تخصصية"], ["Sadra hand and shoulder surgery", "صدرا لجراحة اليد والكتف"], ["Recovery and a return to movement through precise upper-limb microsurgery and arthroscopy", "التعافي والعودة إلى الحركة عبر الجراحة المجهرية والمنظارية الدقيقة للطرف العلوي"], ["Book online", "احجز عبر الإنترنت"], ["Results we are proud of", "نتائج نفخر بها"], ["Successful surgeries", "عملية ناجحة"], ["Patient satisfaction", "رضا المرضى"], ["Years of experience", "سنوات خبرة"], ["FAQ", "الأسئلة الشائعة"]];
var sel=['.sh-logo span','nav a:nth-child(1)','nav a:nth-child(2)','nav a:nth-child(3)','nav a:nth-child(5)','.sh-pitch h2','.sh-pitch p','.sh-trust','.sh-trust strong','.sh-place span','h1 span','h1 strong','.sh-sub','.sh-cta','.sh-stats p','.sh-stats li:nth-child(1)','.sh-stats li:nth-child(2)','.sh-stats li:nth-child(3)','nav a:nth-child(4)'];
var root=document.getElementById('home'),nodes=sel.map(function(q){var e=document.querySelector(/^(nav|\.sh-logo|\.sh-place)/.test(q)?'#siteBar '+q:'#home '+q);return !e?[]:[].filter.call(e.childNodes,function(c){return c.nodeType===3&&c.textContent.trim()||c.nodeName==='BR'})}),fa=nodes.map(function(g){return g.map(function(c){return c.textContent})});
function paint(){var l=document.documentElement.lang;nodes.forEach(function(g,i){var t=g.filter(function(c){return c.nodeType===3}),f=g.map(function(c,k){return c.nodeType===3?fa[i][k]:null}).filter(function(x){return x!==null}),p=l==='fa'?f:T[i][l==='en'?0:1].split('<br />');t.forEach(function(c,k){c.textContent=p[k]||''})})}
new MutationObserver(paint).observe(document.documentElement,{attributeFilter:['lang']});paint();})();

;

    (function(){
      var T={fa:"رزرو نوبت",en:"Book a visit",ar:"احجز موعداً"},root=document.documentElement,cards=document.querySelectorAll('.mc');
      cards.forEach(function(card){
        var imgs=card.querySelectorAll('img'),i=0;
        imgs.forEach(function(m){m.onerror=function(){m.onerror=null;m.src='hero.png';m.style.objectPosition='center'};if(m.complete&&!m.naturalWidth&&m.loading!=='lazy')m.onerror()});
        card.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){imgs[i].classList.remove('on');i=(i+ +b.dataset.d+imgs.length)%imgs.length;imgs[i].classList.add('on')}});
        card.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse'&&!e.target.closest('button,a')){if(card.classList.toggle('open'))card.focus();else card.blur()}});
      });
    })();
    
;

    (function(){
      var ENDPOINT=''; // آدرس سرویس دریافت فرم را اینجا بگذارید
      var T={
        fa:{send:'ارسال پیام',wait:'در حال ارسال…',ok:'پیام شما ارسال شد. به‌زودی با شما تماس می‌گیریم.',err:'ارسال نشد. دوباره تلاش کنید یا تماس بگیرید.',mail:'برنامهٔ ایمیل شما باز می‌شود؛ پیام فقط پس از زدن دکمهٔ ارسال در آن فرستاده می‌شود.'},
        en:{send:'Send message',wait:'Sending…',ok:'Thanks for your message. We will contact you soon.',err:'Not sent. Please try again or call us.',mail:'Your email app will open; the message is only sent once you press send there.'},
        ar:{send:'إرسال الرسالة',wait:'جارٍ الإرسال…',ok:'تم إرسال رسالتك. سنتواصل معك قريباً.',err:'لم تُرسل. حاول مرة أخرى أو اتصل بنا.',mail:'سيفتح تطبيق البريد، ولا تُرسل الرسالة إلا بعد الضغط على إرسال فيه.'}
      };
      var form=document.getElementById('cfForm'),btn=document.getElementById('cfBtn'),out=document.getElementById('cfStatus'),root=document.documentElement,state='';
      if(!form)return;
      function paint(){var t=T[root.lang]||T.fa;btn.textContent=btn.disabled?t.wait:t.send;out.textContent=state?t[state]:''}
      new MutationObserver(paint).observe(root,{attributeFilter:['lang']});
      form.addEventListener('submit',async function(e){
        e.preventDefault();
        var d=new FormData(form);
        if(!ENDPOINT){
          location.href='mailto:info@handclinic.ir?subject='+encodeURIComponent(d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'));
          state='mail';paint();return;
        }
        btn.disabled=true;state='';paint();
        try{var r=await fetch(ENDPOINT,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;form.reset();state='ok'}catch(x){state='err'}
        btn.disabled=false;paint();
      });
      paint();
    })();
    
;

    // ========== TRANSLATIONS ==========
    const translations = {
      fa: {
        navGallery: "تصاویر",
        galleryLabel: "تصاویر",
        galleryTitle: "نگاهی به فضای کلینیک",
        galleryDesc: "محیط، تجهیزات و تیم درمان کلینیک دست و شانه صدرا",
        gal1: "فضای پذیرش",
        gal2: "اتاق معاینه",
        gal3: "اتاق عمل",
        gal4: "تجهیزات پزشکی",
        gal5: "فیزیوتراپی",
        gal6: "تیم درمان",
        gal7: "اتاق انتظار",
        gal8: "تصویربرداری",
        gal9: "اتاق ریکاوری",
        gal10: "نمای کلینیک",
        logoTitle: "مرکز جراحی دست و شانه",
        logoSub: "تخصصی ارتوپدی اندام فوقانی",
        navHome: "صفحه اصلی",
        navServices: "خدمات ما",
        navAbout: "درباره ما",
        navDoctors: "تیم پزشکی",
        navContact: "تماس با ما",
        bookBtn: "رزرو نوبت آنلاین",
        heroBig: "دست و شانه", tpLabel: "مسیر درمان", tpTitle: "درمان شما در چهار مرحله", tp1Title: "دریافت نوبت", tp1Desc: "نوبت فوری یا نوبت بیمه‌های طرف قرارداد را دریافت کنید.", tp2Title: "معاینه و تشخیص", tp2Desc: "پزشک علائم شما را بررسی می‌کند و در صورت نیاز تصویربرداری یا آزمایش درخواست می‌دهد.", tp3Title: "درمان", tp3Desc: "روش مناسب، دارویی، غیرجراحی یا جراحی، با مشورت شما انتخاب می‌شود.", tp4Title: "توانبخشی و پیگیری", tp4Desc: "با فیزیوتراپی و ویزیت‌های پیگیری، حرکت و قدرت به‌تدریج برمی‌گردد.",
        logoLine1: "کلینیک جراحی",
        logoLine2: "دست و شانه",
        menuHome: "خانه",
        menuServices: "خدمات", ftServices: "خدمات و نوبت‌دهی", footerAddr: "یزد، خیابان طالقانی", statVisits: "بازدید سایت", statSurgery: "جراحی موفق", statYears: "سال تجربه", statDocs: "جراح متخصص", heroTitle: "جراحی فوق تخصصی دست و شانه", heroSub: "تشخیص و درمان پیشرفته بیماری‌ها و آسیب‌های دست، مچ، آرنج و شانه", heroNote: "توسط تیم پزشکان فوق تخصص با بهره‌گیری از جدیدترین روش‌های روز دنیا", heroBtn: "دریافت نوبت و مشاوره آنلاین", heroPhone: "تلفن تماس و مشاوره:", menuBooking: "نوبت‌دهی", bookUrgent: "نوبت‌دهی فوری", bookIns: "نوبت‌دهی بیمه‌های طرف قرارداد", aboutDoctor: "درباره دکتر",
        menuFaq: "سوالات متداول",
        heroLine: "کلینیک فوق تخصصی جراحی",
        heroText: "بهبودی کامل و بازگشت به حرکت با دقیق‌ترین جراحی‌های میکروسکوپی و آرتروسکوپی اندام فوقانی",
        heroBadge: "بازگشت به حرکت، با دقت و تخصص",
        heroTitle1: "مرکز تخصصی جراحی",
        heroTitle2: "دست و شانه",
        heroDesc: "ارائه بهترین روش‌های درمانی و جراحی‌های پیشرفته توسط تیمی مجرب و متخصص در حوزه جراحی دست، شانه و اندام فوقانی",
        introBtn: "معرفی مرکز",
        feat1Title: "تخصص و تجربه بالا",
        feat1Desc: "سال‌ها تجربه در جراحی‌های پیچیده دست و شانه",
        feat2Title: "پشتیبانی حرفه‌ای",
        feat2Desc: "همراهی کامل از تشخیص تا بهبودی کامل",
        feat3Title: "روش‌های درمانی پیشرفته",
        feat3Desc: "استفاده از جدیدترین تکنیک‌های جراحی",
        feat4Title: "خدمات با کیفیت",
        feat4Desc: "تمرکز بر رضایت و بهبود کیفیت زندگی بیماران",
        aboutLabel: "درباره ما",
        aboutTitle: "تخصص در جراحی دست، شانه و اندام فوقانی",
        aboutP1: "مرکز تخصصی جراحی دست و شانه با بهره‌گیری از تیمی مجرب از جراحان ارتوپد فوق‌تخصص، پیشرفته‌ترین روش‌های تشخیصی و درمانی را در اختیار بیماران قرار می‌دهد. تمرکز ما بر مشکلات دست، مچ، آرنج و شانه است.",
        aboutP2: "ما معتقدیم هر بیمار داستان منحصربه‌فردی دارد و درمان باید متناسب با شرایط فردی او طراحی شود. از آسیب‌های ورزشی تا بیماری‌های مزمن، در کنار شما هستیم.",
        stat1: "سال تجربه",
        stat2: "جراحی موفق",
        stat3: "رضایت بیماران",
        servicesLabel: "خدمات ما",
        servicesTitle: "خدمات تخصصی مرکز",
        servicesDesc: "طیف کامل خدمات تشخیصی، درمانی و جراحی برای دست، مچ، آرنج و شانه",
        srv1Title: "جراحی دست و مچ",
        srv1Desc: "درمان سندرم تونل کارپال، آسیب تاندون، شکستگی‌ها و ناهنجاری‌های مادرزادی با تکنیک‌های میکروسکوپی. همچنین مشکلاتی مانند انگشت ماشه‌ای، کیست مچ و آسیب اعصاب بررسی می‌شود. هدف، کاهش درد و بازگرداندن حس، قدرت و حرکت دقیق انگشتان است.",
        srv2Title: "جراحی شانه و آرنج",
        srv2Desc: "آرتروسکوپی شانه، ترمیم پارگی روتاتور کاف، دررفتگی مکرر و تعویض مفصل شانه. مشکلاتی مانند خشکی شانه، آرنج تنیس‌بازان و شکستگی‌ها نیز ارزیابی می‌شود. برنامه توانبخشی به بازیابی دامنه حرکت و قدرت کمک می‌کند.",
        srv3Title: "آسیب‌های ورزشی",
        srv3Desc: "تشخیص و درمان تخصصی آسیب‌های ورزشی اندام فوقانی با بازگشت سریع به فعالیت. کشیدگی و پارگی رباط، آسیب تاندون و دررفتگی از موارد شایع هستند. بازگشت به تمرین مرحله‌به‌مرحله برنامه‌ریزی می‌شود تا خطر آسیب دوباره کمتر شود.",
        srv4Title: "جراحی اعصاب محیطی",
        srv4Desc: "ترمیم آسیب‌های عصبی، انتقال تاندون و بازسازی عملکرد دست پس از آسیب‌های شدید",
        srv5Title: "درمان‌های غیرجراحی",
        srv5Desc: "فیزیوتراپی تخصصی، تزریق‌های هدایت‌شده با سونوگرافی و توانبخشی پیشرفته",
        srv6Title: "مشاوره و تشخیص",
        srv6Desc: "ارزیابی دقیق با تصویربرداری پیشرفته و برنامه‌ریزی درمانی شخصی‌سازی شده",
        doctorsLabel: "تیم پزشکی",
        doctorsTitle: "جراحان متخصص ما",
        doctorsDesc: "تیمی از بهترین فوق‌تخصص‌های جراحی دست و شانه",
        doc1Name: "دکتر محمد قریشیان",
        doc1Spec: "فوق‌تخصص جراحی دست و اعصاب محیطی",
        doc1Desc: "بیش از ۱۵ سال تجربه در جراحی‌های پیچیده دست و میکروسکوپی",
        doc2Name: "دکتر عباس عبدلی",
        doc2Spec: "فوق‌تخصص جراحی شانه و آرنج",
        doc2Desc: "متخصص آرتروسکوپی و تعویض مفصل شانه با نتایج درخشان",
        doc3Name: "دکتر کوثر کوثری پور",
        doc3Spec: "فوق‌تخصص جراحی اندام فوقانی",
        doc3Desc: "تخصص در آسیب‌های ورزشی و ترمیم تاندون‌ها و رباط‌ها",
        doc4Name: "دکتر سید حسین سعید",
        doc4Spec: "تخصص (تکمیل شود)",
        doc4Desc: "معرفی کوتاه (تکمیل شود)",
        ctaTitle: "آماده بازگشت به زندگی فعال هستید؟",
        ctaDesc: "همین امروز نوبت مشاوره خود را رزرو کنید و اولین قدم را به سوی بهبودی بردارید.",
        ctaBtn: "رزرو نوبت رایگان",
        contactLabel: "تماس با ما",
        contactTitle: "رزرو نوبت و ارتباط",
        contactDesc: "برای دریافت نوبت یا مشاوره با ما در تماس باشید",
        contactInfoTitle: "اطلاعات تماس",
        phoneLabel: "تلفن",
        emailLabel: "ایمیل",
        addressLabel: "آدرس",
        addressValue: "تهران، ایران",
        hoursLabel: "ساعات کاری",
        hoursValue: "شنبه تا چهارشنبه: ۹ صبح تا ۷ عصر",
        formName: "نام و نام خانوادگی",
        formPhone: "شماره تماس",
        formService: "نوع خدمت",
        formOpt1: "مشاوره عمومی",
        formOpt2: "جراحی دست",
        formOpt3: "جراحی شانه",
        formOpt4: "آسیب ورزشی",
        formMessage: "پیام (اختیاری)",
        formSubmit: "ارسال درخواست نوبت",
        formSuccess: "درخواست شما با موفقیت ثبت شد. به زودی با شما تماس می‌گیریم.",
        footerDesc: "مرکز تخصصی جراحی ارتوپدی دست، شانه و اندام فوقانی با تیمی مجرب و تجهیزات پیشرفته.",
        footerLinks: "دسترسی سریع",
        footerServices: "خدمات",
        footerContact: "تماس",
        copyright: "© ۱۴۰۴ مرکز جراحی دست و شانه. تمامی حقوق محفوظ است."
      },
      en: {
        navGallery: "Gallery",
        galleryLabel: "Gallery",
        galleryTitle: "A look inside the clinic",
        galleryDesc: "Our space, equipment and care team",
        gal1: "Reception",
        gal2: "Examination room",
        gal3: "Operating room",
        gal4: "Medical equipment",
        gal5: "Physiotherapy",
        gal6: "Care team",
        gal7: "Waiting area",
        gal8: "Imaging",
        gal9: "Recovery room",
        gal10: "Clinic exterior",
        logoTitle: "Hand & Shoulder Clinic",
        logoSub: "Upper Limb Orthopedic Specialty",
        navHome: "Home",
        navServices: "Services",
        navAbout: "About Us",
        navDoctors: "Our Team",
        navContact: "Contact",
        bookBtn: "Book Online",
        heroBig: "Hand & Shoulder", tpLabel: "Treatment path", tpTitle: "Your treatment in four steps", tp1Title: "Book a visit", tp1Desc: "Book an urgent visit or a contracted insurance visit.", tp2Title: "Exam and diagnosis", tp2Desc: "The doctor reviews your symptoms and orders imaging or tests if needed.", tp3Title: "Treatment", tp3Desc: "The right option, medication, non-surgical care or surgery, is chosen with you.", tp4Title: "Rehab and follow-up", tp4Desc: "Physiotherapy and follow-up visits gradually restore movement and strength.",
        logoLine1: "Hand & Shoulder",
        logoLine2: "Surgery Clinic",
        menuHome: "Home",
        menuServices: "Services", ftServices: "Services & Booking", footerAddr: "Taleghani Street, Yazd", statVisits: "Site visits", statSurgery: "Successful surgeries", statYears: "Years of experience", statDocs: "Specialist surgeons", heroTitle: "Specialized hand and shoulder surgery", heroSub: "Advanced diagnosis and treatment of hand, wrist, elbow and shoulder conditions", heroNote: "By a team of subspecialists using up-to-date methods", heroBtn: "Book a visit or online consultation", heroPhone: "Phone and consultation:", menuBooking: "Booking", bookUrgent: "Urgent booking", bookIns: "Contracted insurance booking", aboutDoctor: "About the doctor",
        menuFaq: "FAQ",
        heroLine: "Specialist Surgery Clinic for",
        heroText: "Full recovery and a return to movement through precise upper-limb microsurgery and arthroscopy",
        heroBadge: "Return to Motion, with Precision & Expertise",
        heroTitle1: "Specialized Center for",
        heroTitle2: "Hand & Shoulder Surgery",
        heroDesc: "Providing the best advanced treatments and surgical methods by an experienced and specialized team in hand, shoulder and upper limb surgery",
        introBtn: "About the Center",
        feat1Title: "High Expertise & Experience",
        feat1Desc: "Years of experience in complex hand and shoulder surgeries",
        feat2Title: "Professional Support",
        feat2Desc: "Full accompaniment from diagnosis to complete recovery",
        feat3Title: "Advanced Treatment Methods",
        feat3Desc: "Using the latest surgical techniques",
        feat4Title: "Quality Services",
        feat4Desc: "Focus on patient satisfaction and quality of life",
        aboutLabel: "About Us",
        aboutTitle: "Specialized in Hand, Shoulder & Upper Limb Surgery",
        aboutP1: "The Hand & Shoulder Surgery Center utilizes an experienced team of fellowship-trained orthopedic surgeons to provide the most advanced diagnostic and treatment methods. We focus on problems of the hand, wrist, elbow and shoulder.",
        aboutP2: "We believe every patient has a unique story and treatment should be tailored to their individual condition. From sports injuries to chronic diseases, we are by your side.",
        stat1: "Years Experience",
        stat2: "Successful Surgeries",
        stat3: "Patient Satisfaction",
        servicesLabel: "Our Services",
        servicesTitle: "Specialized Center Services",
        servicesDesc: "Full range of diagnostic, therapeutic and surgical services for hand, wrist, elbow and shoulder",
        srv1Title: "Hand & Wrist Surgery",
        srv1Desc: "Treatment of carpal tunnel syndrome, tendon injuries, fractures and congenital deformities with microsurgical techniques. We also assess trigger finger, wrist cysts and nerve injuries. The goal is to ease pain and restore feeling, strength and fine finger movement.",
        srv2Title: "Shoulder & Elbow Surgery",
        srv2Desc: "Shoulder arthroscopy, rotator cuff repair, recurrent dislocation and shoulder joint replacement. We also assess frozen shoulder, tennis elbow and fractures. A rehabilitation plan helps you regain range of motion and strength.",
        srv3Title: "Sports Injuries",
        srv3Desc: "Specialized diagnosis and treatment of upper limb sports injuries with rapid return to activity. Ligament sprains and tears, tendon injuries and dislocations are common examples. Your return to training is planned step by step to lower the risk of re-injury.",
        srv4Title: "Peripheral Nerve Surgery",
        srv4Desc: "Nerve injury repair, tendon transfer and hand function reconstruction after severe injuries",
        srv5Title: "Non-Surgical Treatments",
        srv5Desc: "Specialized physiotherapy, ultrasound-guided injections and advanced rehabilitation",
        srv6Title: "Consultation & Diagnosis",
        srv6Desc: "Accurate evaluation with advanced imaging and personalized treatment planning",
        doctorsLabel: "Medical Team",
        doctorsTitle: "Our Specialist Surgeons",
        doctorsDesc: "A team of the best fellowship-trained hand and shoulder surgeons",
        doc1Name: "Dr. Mohammad Ghoreishian",
        doc1Spec: "Fellowship in Hand & Peripheral Nerve Surgery",
        doc1Desc: "Over 15 years of experience in complex hand and microsurgery",
        doc2Name: "Dr. Abbas Abdoli",
        doc2Spec: "Fellowship in Shoulder & Elbow Surgery",
        doc2Desc: "Specialist in arthroscopy and shoulder joint replacement with outstanding results",
        doc3Name: "Dr. Kosar Kosaripour",
        doc3Spec: "Fellowship in Upper Limb Surgery",
        doc3Desc: "Expertise in sports injuries and tendon & ligament repair",
        doc4Name: "Dr. Seyed Hossein Saeed",
        doc4Spec: "Specialty (to be added)",
        doc4Desc: "Short bio (to be added)",
        ctaTitle: "Ready to Return to an Active Life?",
        ctaDesc: "Book your consultation appointment today and take the first step toward recovery.",
        ctaBtn: "Book Free Appointment",
        contactLabel: "Contact Us",
        contactTitle: "Book Appointment & Contact",
        contactDesc: "Contact us to get an appointment or consultation",
        contactInfoTitle: "Contact Information",
        phoneLabel: "Phone",
        emailLabel: "Email",
        addressLabel: "Address",
        addressValue: "Tehran, Iran",
        hoursLabel: "Working Hours",
        hoursValue: "Sat–Wed: 9 AM – 7 PM",
        formName: "Full Name",
        formPhone: "Phone Number",
        formService: "Service Type",
        formOpt1: "General Consultation",
        formOpt2: "Hand Surgery",
        formOpt3: "Shoulder Surgery",
        formOpt4: "Sports Injury",
        formMessage: "Message (optional)",
        formSubmit: "Submit Appointment Request",
        formSuccess: "Your request has been successfully submitted. We will contact you soon.",
        footerDesc: "Specialized orthopedic surgery center for hand, shoulder and upper limb with an experienced team and advanced equipment.",
        footerLinks: "Quick Links",
        footerServices: "Services",
        footerContact: "Contact",
        copyright: "© 2025 Hand & Shoulder Clinic. All rights reserved."
      },
      ar: {
        navGallery: "الصور",
        galleryLabel: "الصور",
        galleryTitle: "نظرة على العيادة",
        galleryDesc: "المكان والتجهيزات وفريق العلاج",
        gal1: "الاستقبال",
        gal2: "غرفة الفحص",
        gal3: "غرفة العمليات",
        gal4: "الأجهزة الطبية",
        gal5: "العلاج الطبيعي",
        gal6: "الفريق العلاجي",
        gal7: "غرفة الانتظار",
        gal8: "التصوير الطبي",
        gal9: "غرفة الإفاقة",
        gal10: "واجهة العيادة",
        logoTitle: "مركز جراحة اليد والكتف",
        logoSub: "تخصص جراحة العظام للأطراف العلوية",
        navHome: "الرئيسية",
        navServices: "خدماتنا",
        navAbout: "من نحن",
        navDoctors: "الفريق الطبي",
        navContact: "اتصل بنا",
        bookBtn: "حجز موعد أونلاين",
        heroBig: "اليد والكتف", tpLabel: "مسار العلاج", tpTitle: "علاجك في أربع مراحل", tp1Title: "حجز الموعد", tp1Desc: "احجز موعداً عاجلاً أو موعداً عبر التأمين المتعاقد.", tp2Title: "الفحص والتشخيص", tp2Desc: "يقيّم الطبيب الأعراض ويطلب التصوير أو التحاليل عند الحاجة.", tp3Title: "العلاج", tp3Desc: "تُختار معك الطريقة المناسبة: دوائية أو غير جراحية أو جراحية.", tp4Title: "التأهيل والمتابعة", tp4Desc: "يعود الحراك والقوة تدريجياً بالعلاج الطبيعي وزيارات المتابعة.",
        logoLine1: "عيادة جراحة",
        logoLine2: "اليد والكتف",
        menuHome: "الرئيسية",
        menuServices: "الخدمات", ftServices: "الخدمات والمواعيد", footerAddr: "يزد، شارع طالقاني", statVisits: "زيارات الموقع", statSurgery: "عملية ناجحة", statYears: "سنة خبرة", statDocs: "جراحون متخصصون", heroTitle: "الجراحة التخصصية لليد والكتف", heroSub: "تشخيص وعلاج متقدم لأمراض وإصابات اليد والرسغ والمرفق والكتف", heroNote: "على يد فريق من الأطباء المتخصصين بأحدث الأساليب", heroBtn: "احجز موعداً أو استشارة عبر الإنترنت", heroPhone: "هاتف التواصل والاستشارة:", menuBooking: "حجز المواعيد", bookUrgent: "موعد عاجل", bookIns: "مواعيد التأمين المتعاقد", aboutDoctor: "عن الطبيب",
        menuFaq: "الأسئلة الشائعة",
        heroLine: "العيادة التخصصية الدقيقة لجراحة",
        heroText: "تعافٍ كامل وعودة إلى الحركة بأدق الجراحات المجهرية والمنظارية للطرف العلوي",
        heroBadge: "العودة إلى الحركة بدقة وتخصص",
        heroTitle1: "المركز التخصصي لجراحة",
        heroTitle2: "اليد والكتف",
        heroDesc: "تقديم أفضل طرق العلاج والجراحات المتقدمة من قبل فريق متمرس ومتخصص في جراحة اليد والكتف والأطراف العلوية",
        introBtn: "تعريف المركز",
        feat1Title: "تخصص وخبرة عالية",
        feat1Desc: "سنوات من الخبرة في جراحات اليد والكتف المعقدة",
        feat2Title: "دعم احترافي",
        feat2Desc: "مرافقة كاملة من التشخيص حتى الشفاء التام",
        feat3Title: "طرق علاجية متقدمة",
        feat3Desc: "استخدام أحدث تقنيات الجراحة",
        feat4Title: "خدمات عالية الجودة",
        feat4Desc: "التركيز على رضا المرضى وتحسين جودة حياتهم",
        aboutLabel: "من نحن",
        aboutTitle: "التخصص في جراحة اليد والكتف والأطراف العلوية",
        aboutP1: "يوفر مركز جراحة اليد والكتف التخصصي أحدث طرق التشخيص والعلاج باستخدام فريق متمرس من جراحي العظام الحاصلين على الزمالة. نركز على مشاكل اليد والرسغ والمرفق والكتف.",
        aboutP2: "نؤمن بأن لكل مريض قصة فريدة، ويجب أن يُصمم العلاج وفقًا لحالته الفردية. من الإصابات الرياضية إلى الأمراض المزمنة، نحن بجانبكم.",
        stat1: "سنوات الخبرة",
        stat2: "عمليات ناجحة",
        stat3: "رضا المرضى",
        servicesLabel: "خدماتنا",
        servicesTitle: "خدمات المركز التخصصية",
        servicesDesc: "مجموعة كاملة من الخدمات التشخيصية والعلاجية والجراحية لليد والمعصم والكوع والكتف",
        srv1Title: "جراحة اليد والمعصم",
        srv1Desc: "علاج متلازمة النفق الرسغي وإصابات الأوتار والكسور والتشوهات الخلقية بتقنيات المجهر. كما نقيّم الإصبع الزنادية وأكياس الرسغ وإصابات الأعصاب. الهدف تخفيف الألم واستعادة الإحساس والقوة وحركة الأصابع الدقيقة.",
        srv2Title: "جراحة الكتف والكوع",
        srv2Desc: "منظار الكتف وإصلاح تمزق الكفة المدورة والخلع المتكرر واستبدال مفصل الكتف. كما نقيّم الكتف المتجمدة ومرفق التنس والكسور. تساعد خطة التأهيل على استعادة مدى الحركة والقوة.",
        srv3Title: "الإصابات الرياضية",
        srv3Desc: "تشخيص وعلاج متخصص لإصابات الأطراف العلوية الرياضية مع العودة السريعة للنشاط. ومن الحالات الشائعة التواء الأربطة وتمزقها وإصابات الأوتار والخلع. تُخطط العودة إلى التمرين على مراحل لتقليل خطر تكرار الإصابة.",
        srv4Title: "جراحة الأعصاب الطرفية",
        srv4Desc: "إصلاح إصابات الأعصاب ونقل الأوتار واستعادة وظيفة اليد بعد الإصابات الشديدة",
        srv5Title: "العلاجات غير الجراحية",
        srv5Desc: "العلاج الطبيعي التخصصي والحقن الموجه بالموجات فوق الصوتية وإعادة التأهيل المتقدمة",
        srv6Title: "الاستشارة والتشخيص",
        srv6Desc: "تقييم دقيق بالتصوير المتقدم وتخطيط علاجي مخصص",
        doctorsLabel: "الفريق الطبي",
        doctorsTitle: "جراحونا المتخصصون",
        doctorsDesc: "فريق من أفضل جراحي اليد والكتف الحاصلين على الزمالة",
        doc1Name: "د. محمد قريشيان",
        doc1Spec: "زمالة جراحة اليد والأعصاب الطرفية",
        doc1Desc: "أكثر من ١٥ عامًا من الخبرة في جراحات اليد المعقدة والجراحة المجهرية",
        doc2Name: "د. عباس عبدلي",
        doc2Spec: "زمالة جراحة الكتف والكوع",
        doc2Desc: "متخصص في المنظار واستبدال مفصل الكتف بنتائج متميزة",
        doc3Name: "د. كوثر كوثري بور",
        doc3Spec: "زمالة جراحة الأطراف العلوية",
        doc3Desc: "خبرة في الإصابات الرياضية وإصلاح الأوتار والأربطة",
        doc4Name: "د. سيد حسين سعيد",
        doc4Spec: "التخصص (يضاف لاحقاً)",
        doc4Desc: "نبذة (تضاف لاحقاً)",
        ctaTitle: "هل أنتم مستعدون للعودة إلى حياة نشطة؟",
        ctaDesc: "احجزوا موعد الاستشارة اليوم واتخذوا الخطوة الأولى نحو الشفاء.",
        ctaBtn: "حجز موعد مجاني",
        contactLabel: "اتصل بنا",
        contactTitle: "حجز الموعد والتواصل",
        contactDesc: "تواصلوا معنا للحصول على موعد أو استشارة",
        contactInfoTitle: "معلومات الاتصال",
        phoneLabel: "الهاتف",
        emailLabel: "البريد الإلكتروني",
        addressLabel: "العنوان",
        addressValue: "طهران، إيران",
        hoursLabel: "ساعات العمل",
        hoursValue: "السبت–الأربعاء: ٩ صباحًا – ٧ مساءً",
        formName: "الاسم الكامل",
        formPhone: "رقم الهاتف",
        formService: "نوع الخدمة",
        formOpt1: "استشارة عامة",
        formOpt2: "جراحة اليد",
        formOpt3: "جراحة الكتف",
        formOpt4: "إصابة رياضية",
        formMessage: "الرسالة (اختياري)",
        formSubmit: "إرسال طلب الموعد",
        formSuccess: "تم تسجيل طلبكم بنجاح. سنتواصل معكم قريبًا.",
        footerDesc: "مركز متخصص في جراحة العظام لليد والكتف والأطراف العلوية مع فريق متمرس ومعدات متقدمة.",
        footerLinks: "روابط سريعة",
        footerServices: "الخدمات",
        footerContact: "اتصل",
        copyright: "© ٢٠٢٥ مركز جراحة اليد والكتف. جميع الحقوق محفوظة."
      }
    };

    let currentLang = 'fa';

    function setLanguage(lang) {
      currentLang = lang;
      try { localStorage.setItem('lang', lang); } catch (e) {}
      const t = translations[lang];
      const dir = (lang === 'en') ? 'ltr' : 'rtl';

      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
      document.body.dir = dir;
      document.body.lang = lang;

      // Update all elements with data-i18n
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
          el.textContent = t[key];
        }
      });

      // Update lang buttons
      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
      });
    }

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    // Mobile menu
    document.getElementById('mobileToggle')?.addEventListener('click', () => {
      document.getElementById('nav').classList.toggle('open');
    });

    // Header scroll
    window.addEventListener('scroll', () => {
      document.getElementById('header')?.classList.toggle('scrolled', window.scrollY > 40);
    });

    // Smooth active nav
    document.querySelectorAll('.nav a').forEach(link => {
      link.addEventListener('click', () => {
        document.getElementById('nav')?.classList.remove('open');
      });
    });

    // Scroll reveal for the four feature cards. Replays naturally in both directions.
    const featureCards = document.querySelectorAll('.feature-card');
    if ('IntersectionObserver' in window) {
      const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      }, {
        threshold: 0.18,
        rootMargin: '0px 0px -35px 0px'
      });

      featureCards.forEach((card) => featureObserver.observe(card));
    } else {
      featureCards.forEach((card) => card.classList.add('is-visible'));
    }

    // Reveal major page content on scroll in both directions.
    const revealTargets = document.querySelectorAll(
      '.section-header, .about-grid, .stat-item, .service-card, .doctor-card, .contact-grid, .cta-inner'
    );
    revealTargets.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      if (element.matches('.about-grid')) {
        element.classList.add('from-right');
      } else if (index % 2 === 1) {
        element.classList.add('from-left');
      } else {
        element.classList.add('from-right');
      }
    });

    if ('IntersectionObserver' in window) {
      const pageRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
      revealTargets.forEach((element) => pageRevealObserver.observe(element));
    } else {
      revealTargets.forEach((element) => element.classList.add('is-in-view'));
    }

    // Init
    var savedLang; try { savedLang = localStorage.getItem('lang'); } catch (e) {}
    setLanguage(translations[savedLang] ? savedLang : 'fa');
  
;(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=document.querySelectorAll('.section .section-header,#about .about-image,#about .about-content>*,.services-grid>.mc,.hang-row>.hang,.cf>div,.cf-card,.footer>*');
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
  set('.cf>div',[R,L]);
  set('.footer>*',[U]);
  els.forEach(function(el){el.classList.add('rv');io.observe(el)});
})();
;
// صفحهٔ فعال در منو: با اسکرول بین «خانه» و «خدمات» جابه‌جا می‌شود
(function(){
  var nav=document.querySelector('#siteBar.hd nav'),sec=document.getElementById('services');
  if(!nav||!sec)return;
  var home=nav.querySelector('a[href="#home"]'),srv=nav.querySelector('a[href="#services"]');
  if(!home||!srv)return;
  function mark(){
    var r=sec.getBoundingClientRect(),on=r.top<innerHeight*0.5&&r.bottom>innerHeight*0.3;
    (on?srv:home).setAttribute('aria-current','page');
    (on?home:srv).removeAttribute('aria-current');
  }
  addEventListener('scroll',mark,{passive:true});addEventListener('hashchange',mark);mark();
})();

;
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
  box.addEventListener('click',function(e){if(!e.target.closest('.lang-btn')){e.stopPropagation();box.querySelector('.lang-btn.active').click()}});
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
;
// آمار هیرو: نمایش عدد متناسب با زبان
(function(){
  var root=document.documentElement,L={fa:'fa-IR',en:'en-US',ar:'ar-EG'};
  function paint(){document.querySelectorAll('.hx-stats b[data-n]').forEach(function(b){b.textContent=(b.dataset.p||'')+Number(b.dataset.n).toLocaleString(L[root.lang]||'fa-IR')})}
  new MutationObserver(paint).observe(root,{attributeFilter:['lang']});paint();
})();
