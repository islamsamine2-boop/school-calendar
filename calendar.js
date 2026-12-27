
/* ===== Block: script_1 ===== */


const VERIFIED_SOURCE_LINKS = {
 ministryCalendar:{role:"event",publisher:"وزارة التربية الوطنية",title:"الرزنامة – الموقع الرسمي لوزارة التربية الوطنية",url:"https://www.education.gov.dz/%D8%A7%D9%84%D8%B1%D8%B2%D9%86%D8%A7%D9%85%D8%A9/",supports:"تتضمن الصفحة بنود الرزنامة المدرسية المنشورة: الاختبارات والعطل والتسجيلات والحركة والتنظيمات المدرسية."},
 ministry2025:{role:"date",publisher:"وزارة التربية الوطنية",title:"بيان تعديل رزنامة الدخول المدرسي والاختبارات والعطل 2025–2026",publishedAt:"2025-08-12",url:"https://www.education.gov.dz/2025/08/12/%D8%AA%D8%B9%D9%84%D9%86-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%D8%A9-%D8%B9%D9%86-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84-%D8%A7%D9%84/",supports:"بيان رسمي بشأن تعديل رزنامة السنة الدراسية 2025–2026؛ يستخدم للأحداث التي تقع ضمن نطاق هذا البيان فقط."},
 aps2026_27:{role:"date",publisher:"وكالة الأنباء الجزائرية (APS)",title:"وزارة التربية تعلن رزنامة الاختبارات الفصلية والعطل 2026–2027",publishedAt:"2026-10-05",url:"https://www.aps.dz/algerie/education-et-technologie/muvl2ulo-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9-%D8%AA%D8%B9%D9%84%D9%86-%D8%B9%D9%86-%D8%B1%D8%B2%D9%86%D8%A7%D9%85%D8%A9-%D8%A7%D9%84%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%81%D8%B5%D9%84%D9%8A%D8%A9-%D9%88%D8%A7%D9%84%D8%B9%D8%B7%D9%84-%D8%A7%D9%84%D9%85%D8%AF%D8%B1%D8%B3%D9%8A%D8%A9-%D9%84%D9%84%D8%B3%D9%86%D8%A9-%D8%A7%D9%84%D8%AF%D8%B1%D8%A7%D8%B3%D9%8A%D8%A9-2026-2027",supports:"تغطية لوكالة الأنباء لبيان وزارة التربية الخاص باختبارات وعطل السنة الدراسية 2026–2027."},
 apsPrimary2026:{role:"event",publisher:"وكالة الأنباء الجزائرية (APS)",title:"التسجيل في السنة الأولى ابتدائي سيكون حصريًا عبر فضاء الأولياء",publishedAt:"2026-04-20",url:"https://www.aps.dz/algerie/education-et-technologie/mo6ddmz9-%D8%B9%D9%85%D9%84%D9%8A%D8%A9-%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84-%D9%81%D9%8A-%D8%A7%D9%84%D8%B3%D9%86%D8%A9-%D8%A7%D9%84%D8%A7%D9%94%D9%88%D9%84%D9%89-%D8%A7%D8%A8%D8%AA%D8%AF%D8%A7%D9%8A%D9%94%D9%8A-%D8%B3%D8%AA%D9%83%D9%88%D9%86-%D8%AD%D8%B5%D8%B1%D9%8A%D8%A7-%D8%B9%D8%A8%D8%B1-%D8%A7%D9%84%D9%81%D8%B6%D8%A7%D8%A1-%D8%A7%D9%84%D9%85%D8%AE%D8%B5%D8%B5-%D9%84%D9%84%D8%A7%D9%94%D9%88%D9%84%D9%8A%D8%A7%D8%A1-%D8%B6%D9%85%D9%86-%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D9%85-%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%D9%8A-%D9%84%D9%84%D9%82%D8%B7%D8%A7%D8%B9",supports:"يحدد الإعلان فترة التسجيل في 2026 وموعد نشر النتائج."},
 teacherTransfer2026:{role:"event",publisher:"وزارة التربية الوطنية",title:"بلاغ بخصوص الحركة التنقلية للأساتذة 2026–2027",publishedAt:"2026-07-01",url:"https://www.education.gov.dz/2026/07/01/%D8%A8%D9%84%D8%A7%D8%BA-%D8%A8%D8%AE%D8%B5%D9%88%D8%B5-%D8%A7%D9%84%D8%AD%D8%B1%D9%83%D8%A9-%D8%A7%D9%84%D8%AA%D9%86%D9%82%D9%84%D9%8A%D8%A9-%D9%84%D9%84%D8%A3%D8%B3%D8%A7%D8%AA%D8%B0%D8%A9-%D8%A8/",supports:"بلاغ الوزارة الخاص بالحركة التنقلية للأساتذة للسنة الدراسية 2026–2027."},
 examStatement2026:{role:"event",publisher:"وزارة التربية الوطنية",title:"بيان حول رزنامة الامتحانات المدرسية",publishedAt:"2026-03-17",url:"https://www.education.gov.dz/2026/03/17/%D8%A8%D9%8A%D8%A7%D9%86-%D8%AD%D9%88%D9%84-%D8%B1%D8%B2%D9%86%D8%A7%D9%85%D8%A9-%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AF%D8%B1%D8%B3%D9%8A%D8%A9/",supports:"البيان الرسمي الخاص برزنامة الامتحانات المدرسية لسنة 2026."},
 examUpdate2026:{role:"date",publisher:"وزارة التربية الوطنية",title:"بلاغ تعديل رزنامة اختبارات الفصل الثالث 2025–2026",publishedAt:"2026-03-18",url:"https://www.education.gov.dz/2026/03/18/%D8%A8%D9%84%D8%A7%D8%BA-%D8%A8%D8%AE%D8%B5%D9%88%D8%B5-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84-%D8%B1%D8%B2%D9%86%D8%A7%D9%85%D8%A9-%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%81%D8%B5-2/",supports:"بلاغ تعديل رزنامة اختبارات الفصل الثالث للسنة الدراسية 2025–2026."},
 eidFitr2026:{role:"date",publisher:"وكالة الأنباء الجزائرية (APS) نقلًا عن اللجنة الوطنية للأهلة والمواقيت الشرعية",title:"الجمعة أول أيام عيد الفطر المبارك في الجزائر",publishedAt:"2026-03-19",url:"https://www.aps.dz/algerie/societe/mmxuv2vs-%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9-%D8%A7%D9%94%D9%88%D9%84-%D8%A7%D9%94%D9%8A%D8%A7%D9%85-%D8%B9%D9%8A%D8%AF-%D8%A7%D9%84%D9%81%D8%B7%D8%B1-%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%83-%D9%81%D9%8A-%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D9%8A%D9%94%D8%B1",supports:"إعلان ثبوت هلال شوال وتأكيد يوم عيد الفطر في الجزائر لعام 2026."},
 eidAdha2026:{role:"date",publisher:"وكالة الأنباء الجزائرية (APS) نقلًا عن وزارة الشؤون الدينية والأوقاف",title:"عيد الأضحى سيكون يوم الأربعاء 27 مايو 2026",publishedAt:"2026-05-17",url:"https://www.aps.dz/algerie/societe/mpa81bg2-%D8%B9%D9%8A%D8%AF-%D8%A7%D9%84%D8%A7%D9%94%D8%B6%D8%AD%D9%89-%D8%B3%D9%8A%D9%83%D9%88%D9%86-%D9%8A%D9%88%D9%85-%D8%A7%D9%84%D8%A7%D9%94%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1-27-%D9%85%D8%A7%D9%8A%D9%88-2026",supports:"نقل إعلان الوزارة بشأن غرة ذي الحجة وموعد عيد الأضحى لعام 2026."},
 unWomen:{role:"date",publisher:"الأمم المتحدة",title:"اليوم الدولي للمرأة – 8 مارس",url:"https://www.un.org/en/observances/international-womens-day",supports:"مصدر أممي يثبت تاريخ المناسبة السنوي في 8 مارس."},
 unEnvironment:{role:"date",publisher:"الأمم المتحدة / برنامج الأمم المتحدة للبيئة",title:"اليوم العالمي للبيئة – 5 يونيو",url:"https://www.un.org/en/observances/world-environment-day",supports:"مصدر أممي يثبت تاريخ المناسبة السنوي في 5 يونيو."},
 unescoTeachers:{role:"date",publisher:"منظمة الأمم المتحدة للتربية والعلم والثقافة (UNESCO)",title:"اليوم العالمي للمعلمين – 5 أكتوبر",url:"https://www.unesco.org/ar/days/teachers?hub=123",supports:"صفحة اليونسكو الرسمية تحدد المناسبة سنويًا في 5 أكتوبر."},
 unescoArabic:{role:"date",publisher:"منظمة الأمم المتحدة للتربية والعلم والثقافة (UNESCO)",title:"اليوم العالمي للغة العربية – 18 ديسمبر",url:"https://www.unesco.org/ar/world-arabic-language-day",supports:"صفحة اليونسكو الرسمية تحدد المناسبة سنويًا في 18 ديسمبر."},
 labourLaw:{role:"date",publisher:"وزارة العمل والتشغيل والضمان الاجتماعي",title:"تشريع العمل – الأعياد والعطل القانونية",url:"https://www.mtess.gov.dz/en/labour-legislation/",supports:"صفحة الوزارة تدرج أول مايو ضمن الأعياد القانونية المدفوعة الأجر."},
 algeriaHolidays:{role:"date",publisher:"سفارة الجزائر لدى إيطاليا – وزارة الشؤون الخارجية",title:"معلومات عن الجزائر – الأعياد الوطنية",url:"https://embrome.mfa.gov.dz/en/discover-algeria/about-algeria",supports:"صفحة رسمية جزائرية بالخارج تعرض تواريخ رأس السنة، يناير، عيد الاستقلال وذكرى الثورة."},
 apsLabour2026:{role:"event",publisher:"وكالة الأنباء الجزائرية (APS) نقلًا عن وزارة العمل والوظيفة العمومية",title:"الجمعة 1 مايو عطلة مدفوعة الأجر",publishedAt:"2026-04-28",url:"https://www.aps.dz/algerie/societe/moik4vrr-%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9-1-%D9%85%D8%A7%D9%8A%D9%88-%D8%B9%D8%B7%D9%84%D8%A9-%D9%85%D8%AF%D9%81%D9%88%D8%B9%D8%A9-%D8%A7%D9%84%D8%A7%D9%94%D8%AC%D8%B1",supports:"إعلان خاص بعطلة عيد العمال لسنة 2026."},
 knowledgeDay2026:{role:"event",publisher:"وكالة الأنباء الجزائرية (APS)",title:"بلمهدي يشرف على انطلاق أسبوع يوم العلم",publishedAt:"2026-04-16",url:"https://www.aps.dz/algerie/education-et-technologie/mo1nbvdt-%D8%A8%D9%84%D9%85%D9%87%D8%AF%D9%8A-%D9%8A%D8%B4%D8%B1%D9%81-%D8%A8%D8%A7%D9%84%D8%B9%D8%A7%D8%B5%D9%85%D8%A9-%D8%B9%D9%84%D9%89-%D8%A7%D9%86%D8%B7%D9%84%D8%A7%D9%82-%D8%A3%D8%B3%D8%A8%D9%88%D8%B9-%D9%8A%D9%88%D9%85-%D8%A7%D9%84%D8%B9%D9%84%D9%85",supports:"تغطية أنشطة يوم العلم في الجزائر، وتذكر أن المناسبة تصادف 16 أبريل."},
 algeriaHistory:{role:"date",publisher:"وزارة الشؤون الخارجية الجزائرية / وزارة الدفاع الوطني",title:"التواريخ والمحطات الوطنية في تاريخ الجزائر",url:"https://www.mfa.gov.dz/discover-algeria/history-of-algeria",supports:"مرجع رسمي لتواريخ الثورة والاستقلال ومحطات تاريخ الجزائر."},
 algeriaMemorialDays:{role:"date",publisher:"وزارة الدفاع الوطني – المتحف المركزي للجيش",title:"الأعياد والأيام الوطنية والتاريخية",url:"https://www.mdn.dz/site_principal/sommaire/presentation/mca/missions_an.php",supports:"يعرض مناسبات وطنية منها 19 مارس و17 أكتوبر و11 ديسمبر و18 فبراير و8 ماي و20 أوت."},
 unDays:{role:"date",publisher:"الأمم المتحدة",title:"قائمة الأيام والأسابيع الدولية",url:"https://www.un.org/observances/list-days-weeks",supports:"القائمة الرسمية للأيام والأسابيع الدولية المعتمدة لدى الأمم المتحدة والوكالات التابعة لها."}
};
for (const [k,v] of Object.entries(VERIFIED_SOURCE_LINKS)) v.url = v.url.replace(/^URL_.*$/, v.url);
function attachVerifiedSources(){
 const schoolCats=/العطل المدرسية|الاختبارات والفروض|الامتحانات الوطنية|التوجيه|تسجيل الأولى ابتدائي|التربية التحضيرية|التسجيل الاستثنائي|الحركة التنقلية|النقل الولائي|الدخول المدرسي|إعادة الإدماج|تقييم المكتسبات|الإعلانات والنتائج|قرارات وتعديلات وزارية/;
 // Keep this helper local: the richer source-audit helpers are declared inside a later module.
 const generalSourceKeys=["ministryCalendar","labourLaw","algeriaHolidays","algeriaHistory","algeriaMemorialDays","unDays"];
 const generalSourceUrls=new Set(generalSourceKeys.map(k=>VERIFIED_SOURCE_LINKS&&VERIFIED_SOURCE_LINKS[k]?String(VERIFIED_SOURCE_LINKS[k].url||""):"").filter(Boolean));
 const hasDirectSource=e=>{
  const list=Array.isArray(e&&e.sources)?e.sources:[];
  return list.some(item=>{
   const url=typeof item==="string"?item:(item&&typeof item==="object"?item.url:"");
   const clean=String(url||"").trim();
   return /^https?:\/\//i.test(clean)&&!generalSourceUrls.has(clean);
  });
 };
 DATA.forEach(e=>{
  const y=Number(e.date.slice(0,4)), t=e.title||"", c=e.category||"";
  // Preserve sources explicitly attached to DATA; add mapped references without overwriting them. General landing pages remain references, not proof of an individual event date.
  const a=Array.isArray(e.sources)?e.sources.map(x=>x&&typeof x==="object"?{...x}:x):[];
  const add=(key)=>{const x=VERIFIED_SOURCE_LINKS[key];if(x&&!a.some(z=>z&&typeof z==="object"&&z.url===x.url&&z.role===x.role))a.push({...x});};
  if(schoolCats.test(c)) add('ministryCalendar');
  if(y>=2025 && y<=2026 && /2025–2026|2025-2026/.test(t) && /العطل المدرسية|الاختبارات والفروض|الامتحانات الوطنية|الدخول المدرسي/.test(c)) add('ministry2025');
  if(y===2026 && /التسجيل في السنة الأولى ابتدائي|رفع التحفظات|نتائج دراسة طلبات التسجيل/.test(t)) add('apsPrimary2026');
  if(y===2026 && /الحركة التنقلية للأساتذة/.test(c)) add('teacherTransfer2026');
  if(y===2026 && /بيان رزنامة الامتحانات المدرسية/.test(t)) add('examStatement2026');
  if(y===2026 && /بلاغ تعديل رزنامة اختبارات الفصل الثالث/.test(t)) add('examUpdate2026');
  if(y>=2026 && y<=2027 && /2026–2027|2026-2027/.test(t) && /العطل المدرسية|الاختبارات والفروض/.test(c)) add('aps2026_27');
  if(/اليوم العالمي للمرأة/.test(t)) add('unWomen');
  if(/اليوم العالمي للبيئة/.test(t)) add('unEnvironment');
  if(/اليوم العالمي للمعلم/.test(t)) add('unescoTeachers');
  if(/اليوم العالمي للغة العربية/.test(t)) add('unescoArabic');
  if(/عيد العمال/.test(t)){add('labourLaw');if(y===2026)add('apsLabour2026');}
  if(/عيد الاستقلال|ذكرى اندلاع الثورة|يناير \/ رأس السنة الأمازيغية|رأس السنة الميلادية/.test(t)) add('algeriaHolidays');
  if(/المناسبات الوطنية والتاريخية|المناسبات الوطنية والثقافية/.test(c)) add('algeriaMemorialDays');
  if(c==='الأيام العالمية') add('unDays');
  if(y===2026 && /عيد الفطر/.test(t)) add('eidFitr2026');
  if(y===2026 && /عيد الأضحى/.test(t)) add('eidAdha2026');
  if(y===2026 && /يوم العلم في الجزائر/.test(t)) add('knowledgeDay2026');
  e.sources=a;
  e.sourceStatus=hasDirectSource(e)?'documented':'pending';
 });
 // === Additional estimated Islamic/Hijri occasions (2025–2035) via Umm al-Qura ===
 (function addEstimatedHijriDays(){
  try {
   const fmt=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"});
   const specs=[[7, 27, "الإسراء والمعراج", "المناسبة الدينية في 27 رجب (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [8, 15, "ليلة البراءة", "ليلة النصف من شعبان (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [9, 1, "أولى ليالي رمضان", "بداية شهر رمضان المبارك (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [9, 15, "قرقيعان", "مناسبة شعبية تقليدية منتصف شهر رمضان (تاريخ تقديري يخضع لثبوت الهلال)."], [9, 27, "ليلة القدر", "تُتحرّى في الوتر من العشر الأواخر من رمضان، والمشهور ليلة 27 (تاريخ تقديري)."], [12, 8, "يوم التروية", "اليوم الثامن من ذي الحجة (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [12, 8, "موسم الحج", "بداية مناسك الحج من 8 إلى 13 ذي الحجة (تاريخ تقديري يخضع لثبوت الهلال)."], [12, 9, "يوم عرفة", "اليوم التاسع من ذي الحجة والوقوف بعرفة (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [1, 1, "رأس السنة الهجرية", "فاتح شهر محرم وبداية السنة الهجرية الجديدة (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [1, 10, "يوم عاشوراء", "العاشر من شهر محرم (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."], [3, 12, "المولد النبوي الشريف", "ذكرى المولد النبوي الشريف في 12 ربيع الأول (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي)."]];
   const existing=new Set(DATA.map(e=>e.date+"||"+(e.title||"").trim()));
   const d=new Date("2025-01-01T12:00:00Z"), end=new Date("2035-12-31T12:00:00Z");
   while(d<=end){
    const parts=fmt.formatToParts(d);
    const hm=Number((parts.find(p=>p.type==="month")||{}).value);
    const hd=Number((parts.find(p=>p.type==="day")||{}).value);
    const iso=d.toISOString().slice(0,10);
    for(const [m,day,title,details] of specs){
     if(hm===m && hd===day){
      const key=iso+"||"+title;
      if(!existing.has(key)){
       DATA.push({date:iso,title:title,category:"المناسبات الدينية التقديرية",details:details,sources:[],sourceStatus:"estimated"});
       existing.add(key);
      }
     }
    }
    d.setUTCDate(d.getUTCDate()+1);
   }
   DATA.sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  } catch(_) {}
 })();
 const verified=DATA.filter(hasDirectSource).length;
 const pending=DATA.length-verified;
 const unique=new Set(DATA.map(e=>e.title)).size;
 const set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=String(v)};
 set('sourceVerifiedCount',verified);set('sourcePendingCount',pending);set('sourceUniqueCount',unique);
}
attachVerifiedSources();
const COLORS={"الاختبارات والفروض": "#8B0000", "الامتحانات الوطنية": "#F08080", "العطل المدرسية": "#006400", "الحركة التنقلية للأساتذة": "#0085A8", "الحركة التنقلية للإداريين": "#D2691E", "الإعلانات والنتائج": "#FFD700", "التوجيه": "#FF69B4", "تسجيل الأولى ابتدائي": "#4B0082", "التربية التحضيرية": "#1E90FF", "التسجيل الاستثنائي": "#32CD32", "النقل الولائي للأساتذة": "#2F4F4F", "النقل الولائي للإداريين": "#00CED1", "الدخول المدرسي": "#1010B8", "إعادة الإدماج": "#8B4513", "تقييم المكتسبات": "#9370DB", "الأعياد والعطل الرسمية": "#08751C", "المناسبات الدينية التقديرية": "#A58B00", "المناسبات غير الرسمية": "#68717D", "قرارات وتعديلات وزارية": "#00695C", "المناسبات الوطنية والتاريخية": "#7B1E3A", "المناسبات الوطنية والثقافية": "#A0522D", "الأيام العالمية": "#245A9A", "مناسبات تربوية": "#6B4EA0", "مناسبات تربوية متداولة": "#8A6D3B"};
const M=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const W=["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const $=id=>document.getElementById(id);
let current=new Date();let mode="month";let weekAnchor=new Date();
for(let i=0;i<12;i++){let o=document.createElement("option");o.value=i;o.textContent=M[i];$("month").append(o)}
for(let y=2025;y<=2035;y++){let o=document.createElement("option");o.value=y;o.textContent=y;$("year").append(o)}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dateText(s){let [y,m,d]=s.split("-").map(Number);return d+" "+M[m-1]+" "+y}
let searchQuery="",activeCategory="";
function normalizeSearch(value){return String(value||"").toLocaleLowerCase("ar").normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").trim()}
const EVENTS_BY_DATE=new Map();
const EVENTS_BY_MONTH=new Map();
for(const event of DATA){
 const day=event.date;
 if(!EVENTS_BY_DATE.has(day))EVENTS_BY_DATE.set(day,[]);
 EVENTS_BY_DATE.get(day).push(event);
 const month=day.slice(0,7);
 if(!EVENTS_BY_MONTH.has(month))EVENTS_BY_MONTH.set(month,[]);
 EVENTS_BY_MONTH.get(month).push(event);
}
function matchesFilters(e){
 const q=normalizeSearch(searchQuery);
 const hay=normalizeSearch([e.title,e.category,e.details,e.date].join(" "));
 return (!q||hay.includes(q))&&(!activeCategory||e.category===activeCategory);
}
function getEvents(s){return (EVENTS_BY_DATE.get(s)||[]).filter(matchesFilters)}
function populateCategoryFilter(){
 const select=$("categoryFilter");
 [...new Set(DATA.map(e=>e.category))].sort((a,b)=>a.localeCompare(b,"ar")).forEach(c=>{
  const option=document.createElement("option");option.value=c;option.textContent=c;select.append(option);
 });
}
function updateFilterCount(){
 const count=DATA.reduce((n,e)=>n+(matchesFilters(e)?1:0),0);
 $("filterCount").textContent=(searchQuery||activeCategory)?("النتائج: "+count):("إجمالي الأحداث: "+DATA.length);
}
let customCategoryColors={};
function color(c){return customCategoryColors[c]||COLORS[c]||"#64748b"}
const SETTINGS_KEY="algeria-calendar-phase5-settings-v1";
function readCustomSettings(){try{return JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}")}catch(_){return {}}}
function applyCustomSettings(){
 const settings=readCustomSettings();
 document.body.classList.toggle("dark-mode",!!settings.dark);
 document.body.classList.toggle("calendar-compact",settings.density==="compact");
 const scale=Math.max(.85,Math.min(1.25,Number(settings.fontScale)||1));document.body.style.setProperty("--user-font-scale",String(scale));
 customCategoryColors=settings.colors&&typeof settings.colors==="object"?settings.colors:{};
 if($("darkToggle"))$("darkToggle").checked=!!settings.dark;
 if($("fontScale")){$("fontScale").value=String(scale);$("fontScaleValue").textContent=Math.round(scale*100)+"%"}
 if($("eventDensity"))$("eventDensity").value=settings.density==="compact"?"compact":"comfortable";
 hijriEnabled=settings.hijri!==false;
 document.body.classList.toggle("hide-hijri",!hijriEnabled);
 if($("hijriToggle"))$("hijriToggle").checked=hijriEnabled;
 if($("notifyEnabled"))$("notifyEnabled").value=settings.notifyEnabled==="on"?"on":"off";
 if($("notifyScope"))$("notifyScope").value=settings.notifyScope||"key";
 if($("notifyLead"))$("notifyLead").value=String(settings.notifyLead??3);
}
function saveCustomSettings(){
 const settings={dark:$("darkToggle").checked,fontScale:Number($("fontScale").value),density:$("eventDensity").value,hijri:$("hijriToggle")?$("hijriToggle").checked:true,notifyEnabled:$("notifyEnabled")?$("notifyEnabled").value:"off",notifyScope:$("notifyScope")?$("notifyScope").value:"key",notifyLead:$("notifyLead")?Number($("notifyLead").value):3,colors:customCategoryColors};
 try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings))}catch(_){/* يبقى الإعداد فعالاً خلال الجلسة حتى إن كان التخزين محظوراً */}
 applyCustomSettings();renderLegend();render();
}
function buildCategoryColorControls(){
 const host=$("categoryColors");host.replaceChildren();
 [...new Set(DATA.map(e=>e.category))].sort((a,b)=>a.localeCompare(b,"ar")).forEach(category=>{
  const row=document.createElement("label");row.className="category-color";
  const name=document.createElement("span");name.textContent=category;
  const input=document.createElement("input");input.type="color";input.value=color(category);input.setAttribute("aria-label","لون تصنيف "+category);
  input.addEventListener("input",()=>{customCategoryColors={...customCategoryColors,[category]:input.value};renderLegend();render()});
  row.append(name,input);host.append(row);
 });
}
function openCustomization(){buildCategoryColorControls();applyCustomSettings();$("customBack").classList.add("show");$("customBack").setAttribute("aria-hidden","false")}
function closeCustomization(){saveCustomSettings();$("customBack").classList.remove("show");$("customBack").setAttribute("aria-hidden","true")}
function resetCustomization(){customCategoryColors={};$("darkToggle").checked=false;$("fontScale").value="1";$("eventDensity").value="comfortable";saveCustomSettings();buildCategoryColorControls()}

function openEvent(e){
 $("modaldate").textContent="تفاصيل الحدث";
 $("modalbody").replaceChildren();
 const box=document.createElement("article");box.className="event-detail-card";
 const c=color(e.category);box.style.setProperty("--event-color",c);
 const title=document.createElement("h4");title.textContent=e.title;
 const cat=document.createElement("span");cat.className="event-category";cat.textContent=e.category;
 const meta=document.createElement("div");meta.className="event-meta";
 const date=document.createElement("div");date.innerHTML="<small>التاريخ المدرج</small>";
 const dateValue=document.createElement("strong");const evH=hijriText(e.date);dateValue.textContent=dateText(e.date)+(evH&&hijriEnabled?(" · "+evH+" (تقديري)"):"");date.append(dateValue);
 const status=document.createElement("div");status.innerHTML="<small>حالة التحقق من التاريخ</small>";
 const statusValue=document.createElement("strong");statusValue.className="event-status";
 const estimated=/تقريبي|تقديري|غير نهائي/i.test(e.title+" "+(e.details||""));
 statusValue.classList.add(estimated?"estimated":"unknown");
 statusValue.textContent=estimated?"⚠ تاريخ تقديري":(Array.isArray(e.sources)&&e.sources.length?"✓ توجد مصادر مرتبطة بالحدث":"؟ بانتظار التوثيق");
 if(!estimated&&Array.isArray(e.sources)&&e.sources.length)statusValue.classList.add("documented");
 status.append(statusValue);meta.append(date,status);
 const desc=document.createElement("p");desc.textContent=e.details||"لا تتوفر تفاصيل إضافية موثقة لهذا الحدث في قاعدة البيانات الحالية.";
 const source=document.createElement("section");source.className="event-source";
 const sources=Array.isArray(e.sources)?e.sources:[];
 const sh=document.createElement("h5");sh.textContent="المصادر والتوثيق · "+sources.length+" مصدر";source.append(sh);
 const sourceList=document.createElement("div");sourceList.className="source-list";
 const roleNames={event:"مصدر إعلان الحدث",date:"مصدر تأكيد التاريخ",details:"مصدر التفاصيل"};
 sources.forEach((item,index)=>{
  if(!item||typeof item!=="object")return;
  const card=document.createElement("div");card.className="source-entry";
  const role=document.createElement("span");role.className="source-role";role.textContent=roleNames[item.role]||"مصدر إضافي";card.append(role);
  const publisher=document.createElement("strong");publisher.textContent=item.publisher||"جهة النشر غير محددة";card.append(publisher);
  if(item.title){const t=document.createElement("p");t.textContent="العنوان: "+item.title;card.append(t)}
  if(item.publishedAt){const d=document.createElement("p");d.textContent="تاريخ النشر: "+item.publishedAt;card.append(d)}
  if(item.supports){const sp=document.createElement("p");sp.textContent="ما الذي يثبته المصدر؟ "+item.supports;card.append(sp)}
  if(item.url){try{const u=new URL(item.url);if(u.protocol==="https:"||u.protocol==="http:"){const a=document.createElement("a");a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";a.textContent="فتح المصدر الأصلي";card.append(a)}}catch(_){}}
  sourceList.append(card);
 });
 if(sources.length)source.append(sourceList);
 else{
  const note=document.createElement("p");note.className="source-note";note.textContent="بانتظار التوثيق: لم نعثر بعد على إعلان أو مقال مباشر يثبت هذا الحدث. لن نضع رابطًا عامًا أو ننسب المعلومة إلى جهة لم تعلن عنها.";source.append(note);
 }
 const guidance=document.createElement("div");guidance.className="source-guidance";
 const cName=String(e.category||"");let guide="يجب إضافة مصدر أولي مناسب لطبيعة الحدث، ثم مصادر مستقلة للتغطية أو التفاصيل عند الحاجة.";
 if(/العطل المدرسية|الاختبارات|التوجيه|الدخول المدرسي|التسجيل|الحركة التنقلية|قرارات وتعديلات وزارية|الإعلانات والنتائج/.test(cName))guide="الجهة المرجعية المناسبة: وزارة التربية الوطنية أو مديريات التربية والبلاغات الرسمية ذات الصلة.";
 else if(/الدينية/.test(cName)||/عيد الفطر|عيد الأضحى|رأس السنة الهجرية|المولد النبوي|عاشوراء/.test(e.title||""))guide="الجهة المرجعية المناسبة: وزارة الشؤون الدينية والأوقاف والجهات المختصة بإعلان ثبوت الهلال؛ وتبقى التواريخ الحسابية تقديرية حتى الإعلان الرسمي.";
 else if(/الرسمية/.test(cName)||/الوطني|الاستقلال|الثورة|العمال/.test(e.title||""))guide="الجهة المرجعية المناسبة: الجريدة الرسمية أو رئاسة الجمهورية أو الوزارة المعنية، ويمكن إضافة تغطية إخبارية مستقلة.";
 else if(/الثقافية/.test(cName))guide="الجهة المرجعية المناسبة: وزارة الثقافة والمؤسسة الثقافية أو الجهة المنظمة للفعالية.";
 else if(/الرياضية/.test(cName))guide="الجهة المرجعية المناسبة: الاتحاد الرياضي أو الهيئة المنظمة، مع مصادر رياضية موثوقة للتغطية.";
 else if(/غير الرسمية/.test(cName))guide="تُراجع الجهة الدولية أو المنظمة صاحبة المناسبة، ويمكن إرفاق مصادر إخبارية أو ثقافية موثوقة للتفاصيل.";
 guidance.textContent=guide;source.append(guidance);
 box.append(title,cat,meta,desc,source);$("modalbody").append(box);$("back").classList.add("show");$("back").setAttribute("aria-hidden","false");
}
function openDay(s){
 const dH=hijriText(s);$("modaldate").textContent=dateText(s)+(dH&&hijriEnabled?(" · "+dH+" (تقديري)"):"");$("modalbody").replaceChildren();
 let es=getEvents(s);
 if(!es.length){$("modalbody").textContent="لا توجد أحداث مسجلة لهذا اليوم في قاعدة البيانات الحالية."}
 es.forEach(e=>{
  const item=document.createElement("button");item.type="button";item.className="detail event-detail-card";item.style.width="100%";item.style.textAlign="right";item.style.cursor="pointer";
  const b=document.createElement("b");b.textContent=e.title;
  const sm=document.createElement("small");sm.textContent=e.category;
  item.append(b,sm);item.addEventListener("click",()=>openEvent(e));$("modalbody").append(item);
 });
 $("back").classList.add("show");
}
function dzFindNearestCategoryEvent(cat){
  if(!cat||typeof DATA==="undefined")return null;
  const curY=current.getFullYear(),curM=current.getMonth()+1;
  const curYm=curY*100+curM;
  const matches=DATA.filter(e=>e.category===cat).sort((a,b)=>a.date.localeCompare(b.date));
  if(!matches.length)return null;
  // Prefer current month or next upcoming event from current view month
  const exactOrNext=matches.find(e=>{
    const [ey,em]=e.date.split("-").map(Number);
    return (ey*100+em)>=curYm;
  });
  return exactOrNext||matches[0];
}
function dzApplyLegendHighlights(){
  const cur=(typeof activeCategory!=="undefined")?activeCategory:"";
  const cal=$("calendar");
  const yv=$("yearView");
  if(cal){
    cal.classList.toggle("dz-has-cat-filter",Boolean(cur));
    cal.querySelectorAll(".day").forEach(dayEl=>{
      if(!cur){
        dayEl.classList.remove("dz-cat-match");
        dayEl.style.removeProperty("--dz-match-color");
        return;
      }
      const hasEv=dayEl.querySelectorAll(".event").length>0;
      dayEl.classList.toggle("dz-cat-match",hasEv);
      if(hasEv)dayEl.style.setProperty("--dz-match-color",color(cur));
      else dayEl.style.removeProperty("--dz-match-color");
    });
  }
  if(yv){
    yv.classList.toggle("dz-has-cat-filter",Boolean(cur));
  }
}
function dzTriggerCalendarPulse(){
  ["calendar","yearView","upcomingView","monthlist"].forEach(id=>{
    const el=$(id);
    if(!el)return;
    el.classList.remove("dz-filter-anim");
    void el.offsetWidth;
    el.classList.add("dz-filter-anim");
    clearTimeout(el._dzPulseT);
    el._dzPulseT=setTimeout(()=>el.classList.remove("dz-filter-anim"),450);
  });
}
function dzSetCategoryFromLegend(cat,opts){
  opts=opts||{};
  activeCategory=cat||"";
  const sel=$("categoryFilter");
  if(sel)sel.value=activeCategory;
  render();
  renderLegend();
  if(typeof updateFilterCount==="function")updateFilterCount();
  dzApplyLegendHighlights();
  dzTriggerCalendarPulse();
  if(opts.scroll){
    const target=$("calendar")||$("yearView")||$("monthlist");
    if(target){
      const r=target.getBoundingClientRect();
      if(r.top>window.innerHeight*0.75||r.bottom<80){
        target.scrollIntoView({behavior:"smooth",block:"nearest"});
      }
    }
  }
}
function dzEnsureLegendBanner(){
  const legend=$("legend");
  if(!legend)return null;
  let banner=$("legendFilterBanner");
  if(!banner){
    banner=document.createElement("div");
    banner.id="legendFilterBanner";
    banner.className="legend-filter-banner";
    banner.hidden=true;
    banner.setAttribute("role","status");
    banner.setAttribute("aria-live","polite");
    legend.insertAdjacentElement("afterend",banner);
  }
  return banner;
}
function renderLegend(){
  const legend=$("legend");
  if(!legend||typeof DATA==="undefined")return;
  legend.replaceChildren();
  const counts=new Map();
  for(const ev of DATA){
    counts.set(ev.category,(counts.get(ev.category)||0)+1);
  }
  const cats=[...counts.keys()].sort((a,b)=>a.localeCompare(b,"ar"));
  const cur=(typeof activeCategory!=="undefined")?activeCategory:"";
  legend.classList.toggle("has-filter",Boolean(cur));

  // "All" pill
  const allBtn=document.createElement("button");
  allBtn.type="button";
  allBtn.className="key key-all"+(!cur?" active":"");
  allBtn.style.setProperty("--key-color","#006b43");
  allBtn.setAttribute("aria-pressed",String(!cur));
  allBtn.title="عرض جميع الأحداث والتصنيفات";
  const allDot=document.createElement("i");
  allDot.className="dot";
  allDot.style.background="#006b43";
  const allCount=document.createElement("span");
  allCount.className="key-count";
  allCount.textContent=DATA.length;
  allBtn.append(allDot,document.createTextNode("الكل"),allCount);
  allBtn.addEventListener("click",()=>{
    dzSetCategoryFromLegend("",{scroll:false});
    if(typeof showToast==="function")showToast("تم عرض جميع الأحداث ("+DATA.length+")");
  });
  legend.append(allBtn);

  cats.forEach(c=>{
    const col=color(c);
    const isActive=(cur===c);
    const cntNum=counts.get(c)||0;
    const k=document.createElement("button");
    k.type="button";
    k.className="key"+(isActive?" active just-activated":"");
    k.style.setProperty("--key-color",col);
    k.setAttribute("aria-pressed",String(isActive));
    k.setAttribute("data-category",c);
    k.title=isActive
      ?("إلغاء تصفية: "+c+" (عرض الكل)")
      :("اضغط لعرض أحداث «"+c+"» فقط ("+cntNum+")");
    const dot=document.createElement("i");
    dot.className="dot";
    dot.style.background=col;
    const cnt=document.createElement("span");
    cnt.className="key-count";
    cnt.textContent=cntNum;
    k.append(dot,document.createTextNode(c),cnt);
    k.addEventListener("click",()=>{
      const nextCat=isActive?"":c;
      dzSetCategoryFromLegend(nextCat,{scroll:Boolean(nextCat)});
      if(typeof showToast==="function"){
        if(nextCat){
          const curMonthPrefix=current.getFullYear()+"-"+String(current.getMonth()+1).padStart(2,"0");
          const inCurMonth=DATA.filter(e=>e.category===nextCat&&e.date.startsWith(curMonthPrefix)).length;
          if(mode==="month"&&inCurMonth===0){
            showToast("تصفية: "+nextCat+" — لا توجد أحداث في هذا الشهر ("+cntNum+" حدث في الرزنامة كاملة)");
          }else{
            showToast("تصفية الرزنامة: "+nextCat+" ("+cntNum+" حدث)");
          }
        }else{
          showToast("تم إلغاء التصفية وعرض جميع الأحداث");
        }
      }
    });
    legend.append(k);
  });

  // Update banner below legend
  const banner=dzEnsureLegendBanner();
  if(banner){
    if(cur){
      const activeCol=color(cur);
      const totalCat=counts.get(cur)||0;
      const curMonthPrefix=current.getFullYear()+"-"+String(current.getMonth()+1).padStart(2,"0");
      const inCurMonth=DATA.filter(e=>e.category===cur&&e.date.startsWith(curMonthPrefix)).length;
      banner.style.setProperty("--active-key-color",activeCol);
      banner.replaceChildren();
      const info=document.createElement("span");
      info.className="lfb-info";
      const dot=document.createElement("i");
      dot.className="lfb-dot";
      dot.style.background=activeCol;
      const msg=(mode==="month")
        ?("التصفية النشطة: «"+cur+"» — "+inCurMonth+" في هذا الشهر / "+totalCat+" إجمالاً")
        :("التصفية النشطة: «"+cur+"» — "+totalCat+" حدث");
      info.append(dot,document.createTextNode(msg));
      const actions=document.createElement("span");
      actions.className="lfb-actions";
      if(mode==="month"&&inCurMonth===0){
        const nearest=dzFindNearestCategoryEvent(cur);
        if(nearest){
          const [ny,nm]=nearest.date.split("-").map(Number);
          const jump=document.createElement("button");
          jump.type="button";
          jump.className="lfb-jump";
          jump.textContent="الذهاب لأقرب حدث ("+M[nm-1]+" "+ny+") ←";
          jump.addEventListener("click",()=>{
            current=new Date(ny,nm-1,1);
            weekAnchor=new Date(current);
            mode="month";
            render();
            renderLegend();
            dzApplyLegendHighlights();
            dzTriggerCalendarPulse();
            const target=$("calendar");
            if(target)target.scrollIntoView({behavior:"smooth",block:"nearest"});
          });
          actions.append(jump);
        }
      }
      const clr=document.createElement("button");
      clr.type="button";
      clr.className="lfb-clear";
      clr.textContent="عرض الكل ×";
      clr.addEventListener("click",()=>dzSetCategoryFromLegend("",{scroll:false}));
      actions.append(clr);
      banner.append(info,actions);
      banner.hidden=false;
    }else{
      banner.hidden=true;
    }
  }
  dzApplyLegendHighlights();
}
const W_SHORT=["أح","إث","ثل","أر","خم","جم","سب"];
function clampYear(y){return Math.max(2025,Math.min(2035,y))}
function renderYearView(y){
 const host=$("yearView");host.replaceChildren();
 const todayIso=iso(new Date());
 const yearEvents=DATA.filter(e=>e.date.startsWith(y+"-")&&matchesFilters(e));
 if(searchQuery||activeCategory){
  const summary=document.createElement("div");summary.className="year-view-summary";
  summary.textContent=yearEvents.length?("النتائج المطابقة في سنة "+y+": "+yearEvents.length+" حدث"):("لا توجد أحداث مطابقة لعبارة البحث أو التصنيف في سنة "+y+".");
  host.append(summary);
 }
 for(let mm=0;mm<12;mm++){
  const prefix=y+"-"+String(mm+1).padStart(2,"0");
  const monthFiltered=(EVENTS_BY_MONTH.get(prefix)||[]).filter(matchesFilters);
  const card=document.createElement("section");card.className="year-month-card";card.setAttribute("aria-label",M[mm]+" "+y);
  card.style.animationDelay=(mm*20)+"ms";
  const head=document.createElement("button");head.type="button";head.className="ym-head";
  head.setAttribute("title","عرض شهر "+M[mm]+" "+y);
  const headTitle=document.createElement("span");headTitle.textContent=M[mm];
  const badge=document.createElement("span");badge.className="ym-badge";badge.textContent=monthFiltered.length+" حدث";
  head.append(headTitle,badge);
  head.addEventListener("click",()=>{current=new Date(y,mm,1);weekAnchor=new Date(current);mode="month";render()});
  const wd=document.createElement("div");wd.className="ym-weekdays";
  W.forEach((full,idx)=>{const wEl=document.createElement("div");wEl.textContent=W_SHORT[idx];wEl.title=full;wd.append(wEl)});
  const daysGrid=document.createElement("div");daysGrid.className="ym-days";
  const first=new Date(y,mm,1);const lastDay=new Date(y,mm+1,0).getDate();const leading=first.getDay();
  const totalCells=Math.ceil((leading+lastDay)/7)*7;
  for(let i=0;i<totalCells;i++){
   const dayNum=i-leading+1;
   if(dayNum<1||dayNum>lastDay){
    const empty=document.createElement("span");empty.className="ym-day muted";empty.setAttribute("aria-hidden","true");daysGrid.append(empty);continue;
   }
   const s=y+"-"+String(mm+1).padStart(2,"0")+"-"+String(dayNum).padStart(2,"0");
   const es=getEvents(s);
   const btn=document.createElement("button");btn.type="button";btn.className="ym-day";
   if(s===todayIso)btn.classList.add("today");
   if(es.length){
    btn.classList.add("has-events");
    btn.style.setProperty("--ev-color",color(es[0].category));
    btn.title=dateText(s)+" ("+es.length+"): "+es.slice(0,4).map(e=>e.title).join(" · ")+(es.length>4?" …":"");
   }else{btn.title=dateText(s);}
   btn.setAttribute("aria-label",dateText(s)+(es.length?(" - "+es.length+" أحداث"):""));
   const numEl=document.createElement("span");numEl.className="ym-num";numEl.textContent=dayNum;btn.append(numEl);
   if(es.length){const cEl=document.createElement("span");cEl.className="ym-count";cEl.textContent=es.length;btn.append(cEl)}
   btn.addEventListener("click",()=>openDay(s));
   daysGrid.append(btn);
  }
  card.append(head,wd,daysGrid);host.append(card);
 }
 return yearEvents;
}
function render(){
 let y=current.getFullYear(),m=current.getMonth();
 $("month").value=m;$("year").value=y;
 $("month").disabled=(mode==="year"||mode==="upcoming");
 $("monthMode").setAttribute("aria-pressed",mode==="month");
 $("weekMode").setAttribute("aria-pressed",mode==="week");
 $("yearMode").setAttribute("aria-pressed",mode==="year");
 $("upcomingMode").setAttribute("aria-pressed",mode==="upcoming");
 renderStats(y);
 renderCountdown();
 const listBox=$("monthlist");
 listBox.replaceChildren();
 if(mode==="upcoming"){
  $("title").textContent="جدول الأحداث القادمة · مرتبة حسب التاريخ";
  $("calendarBox").hidden=true;
  $("yearView").hidden=true;
  $("upcomingView").hidden=false;
  renderUpcomingView();
  $("listHeading").textContent="أحداث سنة "+y;
  listBox.classList.add("year-scroll");
  DATA.filter(e=>e.date.startsWith(y+"-")&&matchesFilters(e)).forEach(e=>{
   const it=document.createElement("div");it.className="item";
   const b=document.createElement("b");b.textContent=dateText(e.date)+" — "+e.title;
   const sm=document.createElement("small");sm.textContent=e.category;
   it.append(b,sm);it.onclick=()=>openEvent(e);listBox.append(it);
  });
  updateFilterCount();
  return;
 }
 $("upcomingView").hidden=true;
 if(mode==="year"){
  $("title").textContent=y+" · عرض السنة كاملة";
  $("calendarBox").hidden=true;
  $("yearView").hidden=false;
  const yearEvents=renderYearView(y);
  $("listHeading").textContent="أحداث سنة "+y+" ("+yearEvents.length+")";
  listBox.classList.add("year-scroll");
  if(!yearEvents.length){
   const empty=document.createElement("div");empty.className="filter-empty";
   empty.textContent=(searchQuery||activeCategory)?"لا توجد نتائج مطابقة في هذه السنة. جرّب تغيير عبارة البحث أو التصنيف.":"لا توجد أحداث مسجلة لهذه السنة حاليًا.";
   listBox.append(empty);
  }else{
   yearEvents.forEach(e=>{
    const it=document.createElement("div");it.className="item";
    const b=document.createElement("b");b.textContent=dateText(e.date)+" — "+e.title;
    const sm=document.createElement("small");sm.textContent=e.category;
    it.append(b,sm);it.onclick=()=>openEvent(e);listBox.append(it);
   });
  }
  updateFilterCount();
  return;
 }
 $("calendarBox").hidden=false;
 $("yearView").hidden=true;
 listBox.classList.remove("year-scroll");
 $("listHeading").textContent="أحداث الشهر المحدد";
 $("title").textContent=M[m]+" "+y+" · "+(mode==="month"?"عرض الشهر":"عرض الأسبوع");
 $("weekdays").replaceChildren();W.forEach(w=>{let x=document.createElement("div");x.textContent=w;$("weekdays").append(x)});
 let start;if(mode==="month"){let first=new Date(y,m,1);start=new Date(y,m,1-first.getDay())}else{start=new Date(weekAnchor);start.setDate(start.getDate()-start.getDay())}
 let total=mode==="month"?42:7;$("days").className="days"+(mode==="week"?" week":"");$("days").replaceChildren();
 for(let i=0;i<total;i++){let d=new Date(start);d.setDate(start.getDate()+i);let s=iso(d),es=getEvents(s);let cell=document.createElement("div");cell.className="day";if(d.getMonth()!==m&&mode==="month")cell.classList.add("muted");if(s===iso(new Date()))cell.classList.add("today");cell.addEventListener("click",()=>openDay(s));let num=document.createElement("div");num.className="num";num.textContent=d.getDate();if(s===iso(new Date())){let tag=document.createElement("span");tag.className="todaytag";tag.textContent="اليوم";num.append(" ",tag)}const hStr=hijriText(s);if(hStr&&hijriEnabled){const hs=document.createElement("span");hs.className="hijri-inline";hs.textContent=hStr;num.append(hs)}cell.append(num);es.slice(0,4).forEach(e=>{let b=document.createElement("button");b.className="ev";let c=color(e.category);b.style.setProperty("--c",c);b.style.setProperty("--bg",c);b.style.setProperty("--fg","#fff");b.textContent=e.title;b.addEventListener("click",ev=>{ev.stopPropagation();openEvent(e)});cell.append(b)});if(es.length>4){let more=document.createElement("button");more.type="button";more.className="ev-more";more.textContent="+"+(es.length-4)+" مناسبات أخرى";more.addEventListener("click",ev=>{ev.stopPropagation();openDay(s)});cell.append(more)}$("days").append(cell)}
 let prefix=y+"-"+String(m+1).padStart(2,"0");let list=(EVENTS_BY_MONTH.get(prefix)||[]).filter(matchesFilters);
 if(!list.length){let empty=document.createElement("div");empty.className="filter-empty";empty.textContent=(searchQuery||activeCategory)?"لا توجد نتائج مطابقة في هذا الشهر. جرّب تغيير عبارة البحث أو التصنيف.":"لا توجد أحداث مسجلة لهذا الشهر حاليًا.";listBox.append(empty)}
 list.forEach(e=>{let it=document.createElement("div");it.className="item";let b=document.createElement("b");b.textContent=dateText(e.date)+" — "+e.title;let sm=document.createElement("small");sm.textContent=e.category;it.append(b,sm);it.onclick=()=>openEvent(e);listBox.append(it)});
 updateFilterCount();
}
$("prev").onclick=()=>{if(mode==="year"){current=new Date(clampYear(current.getFullYear()-1),current.getMonth(),1)}else{current=new Date(current.getFullYear(),current.getMonth()-1,1)}weekAnchor=new Date(current);render()};
$("next").onclick=()=>{if(mode==="year"){current=new Date(clampYear(current.getFullYear()+1),current.getMonth(),1)}else{current=new Date(current.getFullYear(),current.getMonth()+1,1)}weekAnchor=new Date(current);render()};
$("today").onclick=()=>{let n=new Date();current=new Date(n.getFullYear(),n.getMonth(),1);weekAnchor=n;mode="month";render();openDay(iso(n))};
$("month").onchange=()=>{current=new Date(current.getFullYear(),+$("month").value,1);weekAnchor=new Date(current);if(mode==="year")mode="month";render()};
$("year").onchange=()=>{current=new Date(+$("year").value,current.getMonth(),1);weekAnchor=new Date(current);render()};

$("eventSearch").addEventListener("input",e=>{searchQuery=e.target.value;render()});
$("categoryFilter").addEventListener("change",e=>{activeCategory=e.target.value;render()});
$("resetFilters").addEventListener("click",()=>{searchQuery="";activeCategory="";filterYear="";filterFrom="";filterTo="";filterStatus="";quickFilter="";upcomingLimit=60;$("eventSearch").value="";$("categoryFilter").value="";$("filterYear").value="";$("filterFrom").value="";$("filterTo").value="";$("filterStatus").value="";document.querySelectorAll(".chip-btn[data-quick]").forEach(b=>b.classList.toggle("active",b.getAttribute("data-quick")===""));render();$("eventSearch").focus()});

$("monthMode").onclick=()=>{mode="month";render()};$("weekMode").onclick=()=>{mode="week";weekAnchor=new Date(current);render()};$("yearMode").onclick=()=>{mode="year";render()};


function openNotes(){ $("notesBack").classList.add("show"); $("notesBack").setAttribute("aria-hidden","false"); }
function closeNotes(){ $("notesBack").classList.remove("show"); $("notesBack").setAttribute("aria-hidden","true"); }
$("notesOpen").onclick=openNotes;
$("customizeOpen").onclick=openCustomization;
$("customClose").onclick=$("customDone").onclick=closeCustomization;
$("customBack").addEventListener("click",e=>{if(e.target===$("customBack"))closeCustomization()});
$("darkToggle").addEventListener("change",()=>{document.body.classList.toggle("dark-mode",$("darkToggle").checked);});
$("fontScale").addEventListener("input",()=>{$("fontScaleValue").textContent=Math.round(Number($("fontScale").value)*100)+"%";document.body.style.setProperty("--user-font-scale",$("fontScale").value)});
$("eventDensity").addEventListener("change",()=>document.body.classList.toggle("calendar-compact",$("eventDensity").value==="compact"));
$("customReset").onclick=resetCustomization;
$("notesClose").onclick=$("notesDone").onclick=closeNotes;
$("notesBack").addEventListener("click",e=>{if(e.target===$("notesBack"))closeNotes()});

function openPrintSettings(){ $("printBack").classList.add("show"); $("printBack").setAttribute("aria-hidden","false"); }
function closePrintSettings(){ $("printBack").classList.remove("show"); $("printBack").setAttribute("aria-hidden","true"); }
$("print").onclick=openPrintSettings;
$("printClose").onclick=$("pCancel").onclick=closePrintSettings;
$("printBack").addEventListener("click",e=>{if(e.target===$("printBack"))closePrintSettings()});
$("pSize").onchange=()=>{$("pCustomSize").hidden=$("pSize").value!=="custom"};
$("pScope").onchange=()=>{$("pRange").hidden=$("pScope").value!=="range"};
$("pMargin").onchange=()=>{$("pCustomMargin").hidden=$("pMargin").value!=="custom" && $("pScale").value!=="custom"};
$("pScale").onchange=()=>{$("pCustomMargin").hidden=$("pMargin").value!=="custom" && $("pScale").value!=="custom"};
function esc(s){return String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function monthCalendar(y,m){
  let first=new Date(y,m,1),start=new Date(y,m,1-first.getDay()),out='<table class="pr-calendar"><thead><tr>'+W.map(w=>'<th>'+w+'</th>').join('')+'</tr></thead><tbody>';
  for(let r=0;r<6;r++){out+='<tr>';for(let c=0;c<7;c++){let d=new Date(start);d.setDate(start.getDate()+r*7+c);let es=DATA.filter(e=>e.date===iso(d));out+='<td class="'+(d.getMonth()!==m?'pr-muted':'')+'"><div class="pr-num">'+d.getDate()+'</div>'+es.map(e=>'<span class="pr-event" style="--ev:'+color(e.category)+'">'+esc(e.title)+'</span>').join('')+'</td>';}out+='</tr>';}return out+'</tbody></table>';
}

function eventsOnly(y,m){
 const list=DATA.filter(e=>e.date.startsWith(y+"-"+String(m+1).padStart(2,"0")));
 if(!list.length)return '<p class="pr-empty">لا توجد أحداث مسجلة لهذا الشهر.</p>';
 return '<div class="pr-events-only">'+list.map(e=>'<article class="pr-event-row"><span class="pr-date">'+esc(dateText(e.date))+'</span><span class="pr-event-label" style="--ev:'+color(e.category)+'">'+esc(e.title)+'</span><span class="pr-category">'+esc(e.category)+'</span>'+(e.details?'<p>'+esc(e.details)+'</p>':'')+'</article>').join('')+'</div>';
}
function weekCalendar(anchor){
 let start=new Date(anchor);start.setDate(start.getDate()-start.getDay());
 let out='<table class="pr-calendar"><thead><tr>'+W.map(w=>'<th>'+w+'</th>').join('')+'</tr></thead><tbody><tr>';
 for(let i=0;i<7;i++){let d=new Date(start);d.setDate(start.getDate()+i);let es=DATA.filter(e=>e.date===iso(d));out+='<td><div class="pr-num">'+d.getDate()+' '+M[d.getMonth()]+'</div>'+es.map(e=>'<span class="pr-event" style="--ev:'+color(e.category)+'">'+esc(e.title)+'</span>').join('')+'</td>';}
 return out+'</tr></tbody></table>';
}
function buildPrint(){
 $("printRoot").innerHTML="";
 const scope=$("pScope").value, y=current.getFullYear(),m=current.getMonth();
 const legend=$("pLegend").checked?'<div class="pr-legend">'+[...new Set(DATA.map(e=>e.category))].sort().map(c=>'<span class="pr-key"><i class="pr-dot" style="background:'+color(c)+'"></i>'+esc(c)+'</span>').join('')+'</div>':'';
 let pages=[];
 if(scope==="month"){pages.push({title:M[m]+" "+y,body:monthCalendar(y,m),events:DATA.filter(e=>e.date.startsWith(y+"-"+String(m+1).padStart(2,"0")))})}
 else if(scope==="events"){pages.push({title:"أحداث "+M[m]+" "+y,body:eventsOnly(y,m),events:DATA.filter(e=>e.date.startsWith(y+"-"+String(m+1).padStart(2,"0")))})}
 else if(scope==="week"){let st=new Date(weekAnchor);st.setDate(st.getDate()-st.getDay());let en=new Date(st);en.setDate(st.getDate()+6);pages.push({title:"الأسبوع "+iso(st)+" — "+iso(en),body:weekCalendar(weekAnchor),events:DATA.filter(e=>e.date>=iso(st)&&e.date<=iso(en))})}
 else if(scope==="year"){for(let mm=0;mm<12;mm++){pages.push({title:M[mm]+" "+y,body:monthCalendar(y,mm),events:DATA.filter(e=>e.date.startsWith(y+"-"+String(mm+1).padStart(2,"0")))})}}
 else if(scope==="upcoming"){const todayIso=iso(new Date());const upList=DATA.filter(e=>e.date>=todayIso&&matchesFilters(e)).sort((a,b)=>a.date.localeCompare(b.date));const pHijri=$("pHijri")&&$("pHijri").checked;const rows=upList.map(e=>'<article class="pr-event-row"><span class="pr-date">'+esc(dateText(e.date))+(pHijri?'<br><small>'+esc(hijriText(e.date))+'</small>':'')+'</span><span class="pr-event-label" style="--ev:'+color(e.category)+'">'+esc(e.title)+'</span><span class="pr-category">'+esc(e.category)+'</span>'+(e.details?'<p>'+esc(e.details)+'</p>':'')+'</article>').join('');pages.push({title:"الأحداث القادمة ("+upList.length+")",body:upList.length?'<div class="pr-events-only">'+rows+'</div>':'<p class="pr-empty">لا توجد أحداث قادمة.</p>',events:upList})}
 else {let a=$("pFrom").value,b=$("pTo").value;if(!a||!b||a>b){alert("يرجى تحديد فترة صحيحة.");return;}let months=[];let d=new Date(a+"T12:00:00"),end=new Date(b+"T12:00:00");while(d<=end){let k=d.getFullYear()+"-"+d.getMonth();if(!months.includes(k))months.push(k);d.setDate(1);d.setMonth(d.getMonth()+1)}months.forEach(k=>{let [yy,mm]=k.split("-").map(Number);let ev=DATA.filter(e=>e.date>=a&&e.date<=b&&e.date.startsWith(yy+"-"+String(mm+1).padStart(2,"0")));let body=monthCalendar(yy,mm);pages.push({title:M[mm]+" "+yy+" · "+a+" إلى "+b,body,events:ev})})}
 let includeDetails=$("pDetails").checked;
 $("printRoot").innerHTML=pages.map((p,i)=>'<section class="pr-page"><header class="pr-head"><h1>الجمهورية الجزائرية الديمقراطية الشعبية · وزارة التربية الوطنية</h1><p>الرزنامة المدرسية الجزائرية التفاعلية</p></header><div class="pr-title">'+esc(p.title)+'</div>'+(i===0?legend:'')+(i===0&&$("pStats")&&$("pStats").checked?('<p style="font-size:8pt;background:#f3f7f3;padding:2mm 3mm;border-radius:2mm;margin:0 0 3mm">إحصائيات سنة '+y+': إجمالي السجلات '+DATA.filter(e=>e.date.startsWith(y+"-")).length+' · أيام العطل الرسمية '+new Set(DATA.filter(e=>e.date.startsWith(y+"-")&&e.category==="الأعياد والعطل الرسمية").map(e=>e.date)).size+' · أيام العطل المدرسية '+new Set(DATA.filter(e=>e.date.startsWith(y+"-")&&e.category==="العطل المدرسية").map(e=>e.date)).size+'</p>'):'')+p.body+(includeDetails?'<div class="pr-list"><h3>تفاصيل الأحداث</h3>'+p.events.map(e=>'<div class="pr-item"><b>'+esc(dateText(e.date))+' — '+esc(e.title)+'</b><p>'+esc(e.category)+' · '+esc(e.details||"")+'</p></div>').join('')+'</div>':'')+'<div class="pr-foot">تنبيه: تواريخ المناسبات الدينية تقديرية وليست نهائية؛ يُرجى اعتماد البلاغ الرسمي وعدم الاعتماد على هذه التواريخ وحدها. · الرزنامة المدرسية الجزائرية · '+(i+1)+' / '+pages.length+'</div></section>').join('');
 const size=$("pSize").value,orientation=$("pOrientation").value;
 const sizes={A4:[210,297],A3:[297,420],A5:[148,210],B4:[250,353],B5:[176,250],Letter:[215.9,279.4],Legal:[215.9,355.6]};
 let w,h;if(size==="custom"){w=+$("pWidth").value;h=+$("pHeight").value;if(!(w>=50&&h>=50&&w<=1000&&h<=1000)){alert("أدخل عرضًا وارتفاعًا بين 50 و1000 مم.");return;}}else [w,h]=sizes[size];
 if(orientation==="landscape"&&h>w)[w,h]=[h,w];if(orientation==="portrait"&&w>h)[w,h]=[h,w];
 let margin=$("pMargin").value==="custom"?+$("pMarginValue").value:+$("pMargin").value;
 let scale=$("pScale").value==="custom"?+$("pScaleValue").value:$("pScale").value==="fit"?"fit":+$("pScale").value;
 if(margin<0||margin>50||scale!=="fit"&&(scale<30||scale>200)){alert("تحقق من قيمة الهوامش أو المقياس.");return;}
 const style=document.getElementById("dynamicPrintStyle")||document.head.appendChild(Object.assign(document.createElement("style"),{id:"dynamicPrintStyle"}));
 style.textContent='@page{size:'+w+'mm '+h+'mm;margin:'+margin+'mm} @media print{#printRoot{zoom:'+(scale==="fit"?1:scale/100)+'} #printRoot .pr-calendar td{height:'+(scope==="week"?'42':'24')+'mm}}';
 if(!$("pColor").checked){$("printRoot").style.filter="grayscale(1)"}else{$("printRoot").style.filter="none"}
 closePrintSettings();window.print();
}
$("pGo").onclick=buildPrint;
function closeEventModal(){$("back").classList.remove("show");$("back").setAttribute("aria-hidden","true")}
$("close").onclick=closeEventModal;$("back").onclick=e=>{if(e.target===$("back"))closeEventModal()};document.addEventListener("keydown",e=>{if(e.key==="Escape")closeEventModal()});
// Keep the print document alive while the browser print-preview window is open.
 // Some Chromium-based browsers fire afterprint while the preview UI is still active.
 // Clear only when the user starts a new print job, not when preview settings are changed.
 window.addEventListener("afterprint",()=>{});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closePrintSettings();closeNotes();if($("customBack").classList.contains("show"))closeCustomization()}});

function saveBlobFile(blob, filename){
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");
 a.href=url; a.download=filename; a.style.display="none";
 document.body.appendChild(a); a.click();
 setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},1500);
}
function downloadCurrentHTML(){
 const html="<!doctype html>\n"+document.documentElement.outerHTML;
 saveBlobFile(new Blob([html],{type:"text/html;charset=utf-8"}),"Algeria_Calendar_2025_2035.html");
}
function exportAllEventsICS(){
 const escICS=v=>String(v||"").replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");
 const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/, "Z");
 const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Algeria Calendar//AR","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:التقويم الجزائري الشامل 2025-2035"];
 DATA.forEach((e,i)=>{
  const start=String(e.date).replace(/-/g,"");
  const d=new Date(e.date+"T12:00:00"); d.setDate(d.getDate()+1);
  const end=d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
  lines.push("BEGIN:VEVENT",`UID:algeria-calendar-${i}-${start}@chatgpt.local`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${start}`,`DTEND;VALUE=DATE:${end}`,`SUMMARY:${escICS(e.title)}`,`CATEGORIES:${escICS(e.category)}`,`DESCRIPTION:${escICS(e.details||"")}`,"END:VEVENT");
 });
 lines.push("END:VCALENDAR");
 saveBlobFile(new Blob(["\uFEFF"+lines.join("\r\n")],{type:"text/calendar;charset=utf-8"}),"Algeria_Calendar_2025_2035.ics");
}
$("downloadHtml").addEventListener("click",downloadCurrentHTML);
$("exportIcs").addEventListener("click",exportAllEventsICS);


/* === المرحلة المطوّرة: الإضافات الاحترافية الجديدة === */
const NOTES_KEY="algeria-calendar-personal-notes-v1";
let filterYear="",filterFrom="",filterTo="",filterStatus="",quickFilter="",upcomingLimit=60;
let hijriEnabled=true;

const hijriFormatter=(()=>{
 try{return new Intl.DateTimeFormat("ar-DZ-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"})}
 catch(_){try{return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"})}catch(_2){return null}}
})();
function hijriText(isoStr){
 if(!hijriFormatter||!isoStr)return "";
 try{const d=new Date(isoStr+"T12:00:00");return hijriFormatter.format(d);}catch(_){return ""}
}
function showToast(msg,duration=4200){
 const t=$("inlineToast");if(!t)return;
 t.textContent=msg;t.classList.add("show");
 clearTimeout(showToast._timer);
 showToast._timer=setTimeout(()=>t.classList.remove("show"),duration);
}

/* الملاحظات الشخصية */
function readPersonalNotes(){try{const a=JSON.parse(localStorage.getItem(NOTES_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}}
function savePersonalNotes(list){try{localStorage.setItem(NOTES_KEY,JSON.stringify(list))}catch(_){}}
function renderPersonalNotes(){
 const host=$("personalNoteList");if(!host)return;
 host.replaceChildren();
 const list=readPersonalNotes();
 if(!list.length){const p=document.createElement("p");p.style.cssText="font-size:11px;color:#718074;margin:4px 0 0";p.textContent="لا توجد ملاحظات شخصية محفوظة بعد.";host.append(p);return}
 list.forEach((n,idx)=>{
  const row=document.createElement("div");row.className="pnote-item";
  const body=document.createElement("div");
  const head=document.createElement("strong");head.style.display="block";head.textContent=n.date?dateText(n.date):"ملاحظة عامة";
  const txt=document.createElement("span");txt.textContent=n.text;
  body.append(head,txt);
  const del=document.createElement("button");del.type="button";del.textContent="حذف";
  del.addEventListener("click",()=>{const next=readPersonalNotes();next.splice(idx,1);savePersonalNotes(next);renderPersonalNotes();showToast("تم حذف الملاحظة.")});
  row.append(body,del);host.append(row);
 });
}
function populateYearFilter(){
 const sel=$("filterYear");if(!sel)return;
 for(let y=2025;y<=2035;y++){const o=document.createElement("option");o.value=String(y);o.textContent=String(y);sel.append(o)}
}

/* تصفية متقدمة شاملة */
function matchesQuickFilter(e){
 if(!quickFilter)return true;
 const c=e.category||"";
 if(quickFilter==="national")return /الوطنية|التاريخية|الثقافية/.test(c);
 if(quickFilter==="holidays")return /الأعياد والعطل الرسمية|العطل المدرسية/.test(c);
 if(quickFilter==="exams")return /الاختبارات والفروض|الامتحانات الوطنية/.test(c);
 return true;
}
function matchesAllFilters(e){
 const q=normalizeSearch(searchQuery);
 const hay=normalizeSearch([e.title,e.category,e.details,e.date].join(" "));
 if(q&&!hay.includes(q))return false;
 if(activeCategory&&e.category!==activeCategory)return false;
 if(filterYear&&!e.date.startsWith(filterYear+"-"))return false;
 if(filterFrom&&e.date<filterFrom)return false;
 if(filterTo&&e.date>filterTo)return false;
 if(filterStatus==="documented"&&!(Array.isArray(e.sources)&&e.sources.length))return false;
 if(filterStatus==="pending"&&(Array.isArray(e.sources)&&e.sources.length))return false;
 if(!matchesQuickFilter(e))return false;
 return true;
}

/* Override matchesFilters cleanly so all existing views use advanced filters too */
matchesFilters=matchesAllFilters;

/* لوحة إحصائيات السنة */
function renderStats(y){
 const heading=$("statsHeading"),grid=$("statsGrid"),bars=$("statsBars"),note=$("statsNote");
 if(!heading||!grid||!bars||!note)return;
 heading.textContent="إحصائيات سنة "+y;
 const yearEvents=DATA.filter(e=>e.date.startsWith(y+"-"));
 const officialHolidayDates=new Set(yearEvents.filter(e=>e.category==="الأعياد والعطل الرسمية").map(e=>e.date));
 const schoolHolidayDates=new Set(yearEvents.filter(e=>e.category==="العطل المدرسية").map(e=>e.date));
 const nationalCount=yearEvents.filter(e=>/الوطنية|التاريخية|الثقافية/.test(e.category||"")).length;
 const allHolidayDates=new Set([...officialHolidayDates,...schoolHolidayDates]);
 // حساب أيام الدراسة التقديرية (الأحد–الخميس باستثناء العطل المسجلة في هذه السنة)
 let weekDays=0,studyEstimate=0;
 const d=new Date(y,0,1);
 while(d.getFullYear()===y){
  const dow=d.getDay();
  if(dow>=0&&dow<=4){
   weekDays++;
   const s=iso(d);
   if(!allHolidayDates.has(s))studyEstimate++;
  }
  d.setDate(d.getDate()+1);
 }
 const cards=[
  {v:yearEvents.length,l:"إجمالي السجلات",s:"سجلات السنة كاملة"},
  {v:officialHolidayDates.size,l:"أيام العطل الرسمية",s:"تواريخ فريدة"},
  {v:schoolHolidayDates.size,l:"أيام العطل المدرسية",s:schoolHolidayDates.size?"المدرجة في الرزنامة":"لم تُنشر بعد للسنة"},
  {v:nationalCount,l:"وطنية وتاريخية وثقافية",s:"أحداث ومناسبات"}
 ];
 grid.replaceChildren();
 cards.forEach(c=>{
  const el=document.createElement("div");el.className="stat-card";
  const st=document.createElement("strong");st.textContent=String(c.v);
  const sp=document.createElement("span");sp.textContent=c.l;
  const sm=document.createElement("small");sm.textContent=c.s;
  el.append(st,sp,sm);grid.append(el);
 });
 // توزيع التصنيفات الأعلى
 const catMap=new Map();
 yearEvents.forEach(e=>catMap.set(e.category,(catMap.get(e.category)||0)+1));
 const top=[...catMap.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6);
 const maxVal=top.length?top[0][1]:1;
 bars.replaceChildren();
 top.forEach(([cat,cnt])=>{
  const row=document.createElement("button");row.type="button";row.className="stat-bar-row";row.title="تصفية حسب: "+cat;
  const lbl=document.createElement("span");lbl.textContent=cat;lbl.style.overflow="hidden";lbl.style.textOverflow="ellipsis";lbl.style.whiteSpace="nowrap";
  const track=document.createElement("div");track.className="stat-bar-track";
  const fill=document.createElement("div");fill.className="stat-bar-fill";fill.style.width=Math.max(4,Math.round((cnt/maxVal)*100))+"%";fill.style.setProperty("--c",color(cat));
  track.append(fill);
  const num=document.createElement("strong");num.textContent=String(cnt);
  row.append(lbl,track,num);
  row.addEventListener("click",()=>{activeCategory=cat;$("categoryFilter").value=cat;render();$("categoryFilter").scrollIntoView({behavior:"smooth",block:"center"})});
  bars.append(row);
 });
 const isCompleteYear=schoolHolidayDates.size>0;
 note.textContent=isCompleteYear
  ?("تقدير الأيام المتاحة للدراسة (الأحد–الخميس خارج العطل المدرسية والرسمية المسجلة لسنة "+y+"): نحو "+studyEstimate+" يوماً من أصل "+weekDays+" يوم عمل.")
  :("ملاحظة: لم تُنشر بعد تفاصيل العطل المدرسية الكاملة لسنة "+y+"؛ إجمالي أيام العمل (الأحد–الخميس) "+weekDays+" يوماً، وتُحتسب منه العطل الرسمية المسجلة فقط ("+studyEstimate+" يوماً).");
}

/* العد التنازلي للعطل والمناسبات القادمة */
function daysBetweenToday(isoDate){
 const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const [yy,mm,dd]=isoDate.split("-").map(Number);
 const target=new Date(yy,mm-1,dd);
 return Math.round((target-today)/86400000);
}
function renderCountdown(){
 const host=$("countdownGrid");if(!host)return;
 host.replaceChildren();
 const todayIso=iso(new Date());
 const keyCats=/الأعياد والعطل الرسمية|العطل المدرسية|الامتحانات الوطنية|المناسبات الوطنية والتاريخية|المناسبات الدينية التقديرية/;
 const seen=new Set();
 const upcoming=DATA.filter(e=>e.date>=todayIso&&keyCats.test(e.category||""))
  .sort((a,b)=>a.date.localeCompare(b.date))
  .filter(e=>{const k=e.title;if(seen.has(k))return false;seen.add(k);return true;})
  .slice(0,6);
 if(!upcoming.length){
  const p=document.createElement("p");p.className="note";p.textContent="لا توجد مناسبات قادمة ضمن نطاق بيانات الرزنامة.";host.append(p);return;
 }
 upcoming.forEach(e=>{
  const diff=daysBetweenToday(e.date);
  const card=document.createElement("button");card.type="button";card.className="cd-card";
  card.style.setProperty("--c",color(e.category));
  const top=document.createElement("div");top.className="cd-top";
  const badge=document.createElement("span");badge.className="cd-days";
  badge.textContent=diff===0?"اليوم":(diff===1?"غداً":("بعد "+diff+" يوم"));
  const cat=document.createElement("span");cat.className="cd-cat";cat.textContent=e.category;
  top.append(badge,cat);
  const title=document.createElement("div");title.className="cd-title";title.textContent=e.title;
  const dt=document.createElement("div");dt.className="cd-date";
  const h=hijriText(e.date);
  dt.textContent=dateText(e.date)+(h&&hijriEnabled?(" · "+h+" (تقديري)"):"");
  card.append(top,title,dt);
  card.addEventListener("click",()=>openEvent(e));
  host.append(card);
 });
}

/* عرض جدول الأحداث القادمة المستقل */
function renderUpcomingView(){
 const host=$("upcomingView");if(!host)return;
 host.replaceChildren();
 const todayIso=iso(new Date());
 const list=DATA.filter(e=>e.date>=todayIso&&matchesFilters(e)).sort((a,b)=>a.date.localeCompare(b.date));
 const wrap=document.createElement("div");wrap.className="upcoming-controls";
 const countEl=document.createElement("span");countEl.className="filtercount";
 countEl.textContent="عدد الأحداث القادمة المطابقة: "+list.length;
 wrap.append(countEl);host.append(wrap);
 if(!list.length){
  const empty=document.createElement("div");empty.className="filter-empty";
  empty.textContent="لا توجد أحداث قادمة مطابقة لخيارات البحث والتصفية الحالية.";host.append(empty);return;
 }
 const tWrap=document.createElement("div");tWrap.className="upcoming-table-wrap";
 const tbl=document.createElement("table");tbl.className="upcoming-table";
 tbl.innerHTML='<thead><tr><th>التاريخ</th><th>الحدث</th><th>التصنيف</th><th>العد التنازلي</th><th>التوثيق</th></tr></thead>';
 const tb=document.createElement("tbody");
 list.slice(0,upcomingLimit).forEach(e=>{
  const tr=document.createElement("tr");tr.className="up-row";
  const tdDate=document.createElement("td");tdDate.textContent=dateText(e.date);
  const h=hijriText(e.date);
  if(h&&hijriEnabled){const hs=document.createElement("span");hs.className="hijri-inline";hs.textContent=h+" (تقديري)";tdDate.append(hs)}
  const tdTitle=document.createElement("td");tdTitle.style.fontWeight="800";tdTitle.textContent=e.title;
  const tdCat=document.createElement("td");
  const pill=document.createElement("span");pill.className="up-cat-pill";pill.style.setProperty("--c",color(e.category));pill.textContent=e.category;tdCat.append(pill);
  const diff=daysBetweenToday(e.date);
  const tdCd=document.createElement("td");tdCd.style.whiteSpace="nowrap";tdCd.style.fontWeight="800";
  tdCd.textContent=diff===0?"اليوم":(diff===1?"غداً":("بعد "+diff+" يوم"));
  const tdSt=document.createElement("td");
  const hasSrc=Array.isArray(e.sources)&&e.sources.length;
  const st=document.createElement("span");st.className=hasSrc?"up-status-ok":"up-status-pending";
  st.textContent=hasSrc?"✓ موثق بمصدر":"بانتظار التوثيق";tdSt.append(st);
  tr.append(tdDate,tdTitle,tdCat,tdCd,tdSt);
  tr.addEventListener("click",()=>openEvent(e));
  tb.append(tr);
 });
 tbl.append(tb);tWrap.append(tbl);host.append(tWrap);
 if(list.length>upcomingLimit){
  const moreWrap=document.createElement("div");moreWrap.className="upcoming-more-wrap";
  const btn=document.createElement("button");btn.type="button";btn.className="upcoming-more-btn";
  btn.textContent="عرض المزيد ("+(list.length-upcomingLimit)+" حدث متبقٍ)";
  btn.addEventListener("click",()=>{upcomingLimit+=80;renderUpcomingView()});
  moreWrap.append(btn);host.append(moreWrap);
 }
}

/* مركز المصادر */
function openSourcesCenter(){
 const body=$("sourcesCenterBody");body.replaceChildren();
 const countByUrl=new Map();
 DATA.forEach(e=>{(e.sources||[]).forEach(s=>{if(s&&s.url)countByUrl.set(s.url,(countByUrl.get(s.url)||0)+1)})});
 const roleNames={event:"إعلان الحدث",date:"تأكيد التاريخ",details:"تفاصيل إضافية"};
 Object.values(VERIFIED_SOURCE_LINKS).forEach(src=>{
  const card=document.createElement("article");card.className="src-center-card";
  const h=document.createElement("h4");h.textContent=src.publisher||"جهة رسمية";
  const t=document.createElement("p");t.style.fontWeight="700";t.textContent=src.title||"";
  const sp=document.createElement("p");sp.textContent=src.supports||"";
  const meta=document.createElement("div");meta.className="src-center-meta";
  const r=document.createElement("span");r.textContent="الدور: "+(roleNames[src.role]||"مرجع");
  const cnt=document.createElement("span");cnt.textContent="مرتبط بـ "+(countByUrl.get(src.url)||0)+" سجل";
  meta.append(r,cnt);
  if(src.publishedAt){const dt=document.createElement("span");dt.textContent="تاريخ النشر/التحقق: "+src.publishedAt;meta.append(dt)}
  else{const dt=document.createElement("span");dt.textContent="مرجع رسمي مستمر";meta.append(dt)}
  card.append(h,t,sp,meta);
  if(src.url){const a=document.createElement("a");a.href=src.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="فتح المصدر الأصلي ↗";card.append(a)}
  body.append(card);
 });
 $("sourcesBack").classList.add("show");$("sourcesBack").setAttribute("aria-hidden","false");
}
function closeSourcesCenter(){$("sourcesBack").classList.remove("show");$("sourcesBack").setAttribute("aria-hidden","true")}

/* التنبيهات القابلة للتخصيص */
function notifyMatchesScope(e,scope){
 const c=e.category||"";
 if(scope==="all")return true;
 if(scope==="holidays")return c==="الأعياد والعطل الرسمية";
 if(scope==="exams")return /الاختبارات والفروض|الامتحانات الوطنية/.test(c);
 return /الأعياد والعطل الرسمية|العطل المدرسية|الامتحانات الوطنية|المناسبات الوطنية والتاريخية/.test(c);
}
function checkUpcomingAlerts(forceToast=false){
 const s=readCustomSettings();
 const enabled=s.notifyEnabled==="on";
 if(!enabled&&!forceToast)return;
 const lead=Number(s.notifyLead??3);
 const scope=s.notifyScope||"key";
 const todayIso=iso(new Date());
 const hits=DATA.filter(e=>{
  if(e.date<todayIso)return false;
  const diff=daysBetweenToday(e.date);
  return diff>=0&&diff<=lead&&notifyMatchesScope(e,scope);
 }).sort((a,b)=>a.date.localeCompare(b.date));
 if(hits.length){
  const e=hits[0];
  const diff=daysBetweenToday(e.date);
  const msg="تنبيه: "+e.title+" ("+(diff===0?"اليوم":diff===1?"غداً":"بعد "+diff+" أيام")+")";
  showToast(msg,6000);
  if("Notification" in window&&Notification.permission==="granted"){
   try{new Notification("الرزنامة الجزائرية",{body:msg})}catch(_){}
  }
 }else if(forceToast){
  showToast("لا توجد مناسبات ضمن نطاق التنبيه خلال الأيام "+lead+" القادمة.",4200);
 }
}

/* النسخ الاحتياطي والاستعادة (JSON) */
function exportBackupJSON(){
 const payload={
  app:"Algeria_Calendar_2025_2035",
  exportedAt:new Date().toISOString(),
  settings:readCustomSettings(),
  personalNotes:readPersonalNotes()
 };
 saveBlobFile(new Blob([JSON.stringify(payload,null,2)],{type:"application/json;charset=utf-8"}),"Algeria_Calendar_Backup.json");
 if($("backupStatus"))$("backupStatus").textContent="تم تصدير النسخة الاحتياطية بنجاح.";
 showToast("تم تصدير النسخة الاحتياطية (JSON).");
}
function importBackupJSON(file){
 if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const parsed=JSON.parse(String(reader.result||"{}"));
   if(parsed.settings&&typeof parsed.settings==="object"){
    try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(parsed.settings))}catch(_){}
   }
   if(Array.isArray(parsed.personalNotes)){
    savePersonalNotes(parsed.personalNotes.filter(n=>n&&typeof n.text==="string"));
   }
   applyCustomSettings();renderLegend();renderPersonalNotes();render();
   if($("backupStatus"))$("backupStatus").textContent="تمت استعادة النسخة الاحتياطية بنجاح.";
   showToast("تمت استعادة الإعدادات والملاحظات الشخصية بنجاح.");
  }catch(_){
   if($("backupStatus"))$("backupStatus").textContent="تعذر قراءة الملف: تأكد من أنه ملف JSON صالح للرزنامة.";
   showToast("ملف النسخة الاحتياطية غير صالح.");
  }
 };
 reader.readAsText(file,"utf-8");
}

/* ربط الأحداث الجديدة */
$("upcomingMode").addEventListener("click",()=>{mode="upcoming";render()});
$("sourcesOpen").addEventListener("click",openSourcesCenter);
$("sourcesOpenFromSummary").addEventListener("click",openSourcesCenter);
$("sourcesClose").addEventListener("click",closeSourcesCenter);
$("sourcesDone").addEventListener("click",closeSourcesCenter);
$("sourcesBack").addEventListener("click",e=>{if(e.target===$("sourcesBack"))closeSourcesCenter()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSourcesCenter()});

$("advToggle").addEventListener("click",()=>{
 const box=$("advFilters");const open=box.hidden;
 box.hidden=!open;$("advToggle").setAttribute("aria-expanded",String(open));
 $("advToggle").textContent=open?"بحث متقدم ▴":"بحث متقدم ▾";
});
$("filterYear").addEventListener("change",e=>{filterYear=e.target.value;if(filterYear){current=new Date(Number(filterYear),current.getMonth(),1)}render()});
$("filterFrom").addEventListener("change",e=>{filterFrom=e.target.value;render()});
$("filterTo").addEventListener("change",e=>{filterTo=e.target.value;render()});
$("filterStatus").addEventListener("change",e=>{filterStatus=e.target.value;render()});
document.querySelectorAll(".chip-btn[data-quick]").forEach(btn=>{
 btn.addEventListener("click",()=>{
  quickFilter=btn.getAttribute("data-quick")||"";
  document.querySelectorAll(".chip-btn[data-quick]").forEach(b=>b.classList.toggle("active",b===btn));
  render();
 });
});

$("savePersonalNote").addEventListener("click",()=>{
 const txt=($("personalNoteText").value||"").trim();
 if(!txt){showToast("يرجى كتابة نص الملاحظة أولاً.");return}
 const dt=$("personalNoteDate").value||"";
 const list=readPersonalNotes();list.unshift({date:dt,text:txt,createdAt:new Date().toISOString()});
 savePersonalNotes(list);$("personalNoteText").value="";renderPersonalNotes();showToast("تم حفظ الملاحظة الشخصية.");
});
$("clearPersonalNoteDate").addEventListener("click",()=>{$("personalNoteDate").value="";$("personalNoteText").value=""});
$("backupExportBtn").addEventListener("click",exportBackupJSON);
$("backupImportInput").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)importBackupJSON(f);e.target.value=""});
$("hijriToggle").addEventListener("change",()=>{hijriEnabled=$("hijriToggle").checked;document.body.classList.toggle("hide-hijri",!hijriEnabled);render();renderCountdown()});
$("notifyTestBtn").addEventListener("click",()=>{
 if("Notification" in window&&Notification.permission==="default"){
  Notification.requestPermission().then(p=>{
   if($("notifyStatus"))$("notifyStatus").textContent=p==="granted"?"تم تفعيل إشعارات المتصفح.":"تعمل التنبيهات داخل الصفحة.";
   checkUpcomingAlerts(true);
  }).catch(()=>checkUpcomingAlerts(true));
 }else{
  if($("notifyStatus"))$("notifyStatus").textContent=("Notification" in window&&Notification.permission==="granted")?"إشعارات المتصفح مفعّلة.":"تعمل التنبيهات داخل الصفحة (قد لا يدعم المتصفح الإشعارات أو لم يُمنح الإذن).";
  checkUpcomingAlerts(true);
 }
});

populateYearFilter();renderPersonalNotes();
applyCustomSettings();renderLegend();populateCategoryFilter();render();
checkUpcomingAlerts(false);

/* === تطوير المنصة الشاملة + Side Drawer بالسحب === */
const AGENDA_KEY="algeria-calendar-agenda-v1";
const WILAYA_NOTES_KEY="algeria-calendar-wilaya-notes-v1";
const WILAYAS=["أدرار","الشلف","الأغواط","أم البواقي","باتنة","بجاية","بسكرة","بشار","البليدة","البويرة","تمنراست","تبسة","تلمسان","تيارت","تيزي وزو","الجزائر","الجلفة","جيجل","سطيف","سعيدة","سكيكدة","سيدي بلعباس","عنابة","قالمة","قسنطينة","المدية","مستغانم","المسيلة","معسكر","ورقلة","وهران","البيض","إليزي","برج بوعريريج","بومرداس","الطارف","تندوف","تيسمسيلت","الوادي","خنشلة","سوق أهراس","تيبازة","ميلة","عين الدفلى","النعامة","عين تموشنت","غرداية","غليزان","تيميمون","برج باجي مختار","أولاد جلال","بني عباس","عين صالح","عين قزام","تقرت","جانت","المغير","المنيعة","أفلو","بريكة","القنطرة","بئر العاتر","العريشة","قصر الشلالة","عين وسارة","مسعد","قصر البخاري","بوسعادة","الأبيض سيدي الشيخ"];
let activeSection="all",selectedWilaya="",statsScope="year";

function readAgenda(){try{const a=JSON.parse(localStorage.getItem(AGENDA_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}}
function saveAgenda(list){try{localStorage.setItem(AGENDA_KEY,JSON.stringify(list))}catch(_){}}
function readWilayaNotes(){try{const o=JSON.parse(localStorage.getItem(WILAYA_NOTES_KEY)||"{}");return o&&typeof o==="object"?o:{}}catch(_){return {}}}
function saveWilayaNotes(o){try{localStorage.setItem(WILAYA_NOTES_KEY,JSON.stringify(o))}catch(_){}}

function matchesSection(e){
 if(activeSection==="all"||activeSection==="personal"||activeSection==="wilayas")return true;
 const c=e.category||"";
 if(activeSection==="education")return /العطل المدرسية|الاختبارات|الامتحانات الوطنية|التوجيه|تسجيل الأولى ابتدائي|التربية التحضيرية|التسجيل الاستثنائي|الحركة التنقلية|النقل الولائي|الدخول المدرسي|إعادة الإدماج|تقييم المكتسبات|الإعلانات والنتائج|قرارات وتعديلات وزارية|مناسبات تربوية/.test(c);
 if(activeSection==="work")return c==="الأعياد والعطل الرسمية";
 if(activeSection==="national")return /الوطنية|التاريخية|الثقافية|الأعياد والعطل الرسمية/.test(c);
 if(activeSection==="religious")return /الدينية/.test(c);
 if(activeSection==="international")return c==="الأيام العالمية"||c==="المناسبات غير الرسمية";
 if(activeSection==="seasons")return /البيئة|المياه|الغابات|الأرض|المحيطات|التنوع|الأراضي الرطبة/.test(e.title||"");
 return true;
}

const _origMatchesAll=matchesFilters;
matchesFilters=function(e){return _origMatchesAll(e)&&matchesSection(e)};

function renderDashboard(){
 const host=$("dashboardBar");if(!host)return;
 const today=new Date(),tIso=iso(today);
 const tEvents=DATA.filter(e=>e.date===tIso);
 const tAgenda=readAgenda().filter(a=>a.date===tIso);
 const upcomingCount=DATA.filter(e=>e.date>=tIso).length;
 const h=hijriText(tIso);
 host.replaceChildren();
 const c1=document.createElement("div");c1.className="dash-card";
 c1.innerHTML="<h3>اليوم</h3><p>"+esc(dateText(tIso))+"</p>"+(h&&hijriEnabled?"<small>"+esc(h)+" (تقديري)</small>":"");
 const c2=document.createElement("div");c2.className="dash-card";
 c2.innerHTML="<h3>أحداث اليوم</h3><p>"+(tEvents.length+tAgenda.length)+" حدث / موعد</p><small>"+(tEvents.length?esc(tEvents[0].title):tAgenda.length?esc(tAgenda[0].title):"لا توجد أحداث مدرجة اليوم")+"</small>";
 const c3=document.createElement("div");c3.className="dash-card";
 c3.innerHTML="<h3>الأحداث القادمة</h3><p>"+upcomingCount+" سجل قادم</p><small>مرتبة ضمن الرزنامة حتى 2035</small>";
 host.append(c1,c2,c3);
}

function renderSectionContext(){
 const box=$("sectionContextBox");if(!box)return;
 box.replaceChildren();
 if(activeSection==="all"){box.hidden=true;return}
 box.hidden=false;
 const y=current.getFullYear();
 if(activeSection==="work"){
  const hols=new Set(DATA.filter(e=>e.date.startsWith(y+"-")&&e.category==="الأعياد والعطل الرسمية").map(e=>e.date));
  let wd=0;const d=new Date(y,0,1);while(d.getFullYear()===y){const dw=d.getDay();if(dw>=0&&dw<=4&&!hols.has(iso(d)))wd++;d.setDate(d.getDate()+1)}
  box.innerHTML="<h3>العمل والوظائف — "+y+"</h3><p class=\"sec-desc\">يعرض هذا القسم العطل الرسمية المدفوعة الأجر ويحسب أيام العمل القياسية (الأحد–الخميس باستثناء العطل الرسمية المدرجة): <strong>"+wd+" يوم عمل تقريباً</strong>. لا تُدرج مسابقات توظيف إلا من بلاغات رسمية موثقة؛ يمكنك حفظ مواعيد الترشح والنتائج في «الحياة الشخصية».</p>";
 }else if(activeSection==="religious"){
  box.innerHTML="<h3>المناسبات الدينية والتقويم الهجري</h3><p class=\"sec-desc\">تواريخ المناسبات الدينية المستقبلية والتاريخ الهجري المعروض تقديرية وحسابية، وقد تختلف بحسب ثبوت الهلال والإعلان الرسمي لوزارة الشؤون الدينية والأوقاف.</p>";
 }else if(activeSection==="seasons"){
  box.innerHTML="<h3>الفصول والمواسم الفلكية — "+y+"</h3><p class=\"sec-desc\">التواريخ التالية فلكية تقريبية لبداية كل فصل، مع تصفية الأيام البيئية والموسمية المدرجة في قاعدة البيانات:</p><div class=\"seasons-grid\"><div class=\"season-card\"><strong>الربيع</strong><span>20–21 مارس</span><small>الاعتدال الربيعي</small></div><div class=\"season-card\"><strong>الصيف</strong><span>20–21 يونيو</span><small>الانقلاب الصيفي</small></div><div class=\"season-card\"><strong>الخريف</strong><span>22–23 سبتمبر</span><small>الاعتدال الخريفي</small></div><div class=\"season-card\"><strong>الشتاء</strong><span>21–22 ديسمبر</span><small>الانقلاب الشتوي</small></div></div>";
 }else if(activeSection==="personal"){
  const h=document.createElement("h3");h.textContent="الأجندة الشخصية (مواعيد، تذكيرات، أعياد ميلاد ومناسبات عائلية)";
  const p=document.createElement("p");p.className="sec-desc";p.textContent="تُحفظ مواعيدك محلياً على جهازك فقط، وتشملها النسخة الاحتياطية JSON.";
  const form=document.createElement("form");form.className="agenda-form";
  form.innerHTML='<input type="date" id="agDate" required aria-label="تاريخ الموعد"><input type="text" id="agTitle" placeholder="عنوان الموعد أو التذكير..." required aria-label="عنوان الموعد"><select id="agType" aria-label="النوع"><option value="موعد">موعد</option><option value="تذكير">تذكير</option><option value="عيد ميلاد">عيد ميلاد</option><option value="مناسبة عائلية">مناسبة عائلية</option><option value="مسابقة / عمل">مسابقة / عمل</option></select><button type="submit">إضافة</button>';
  form.addEventListener("submit",ev=>{
   ev.preventDefault();
   const dt=$("agDate").value,ti=($("agTitle").value||"").trim(),tp=$("agType").value;
   if(!dt||!ti)return;
   const l=readAgenda();l.push({date:dt,title:ti,type:tp,id:Date.now()});l.sort((a,b)=>a.date.localeCompare(b.date));
   saveAgenda(l);renderSectionContext();renderDashboard();updateNotifBadge();showToast("تمت إضافة الموعد إلى أجندتك الشخصية.");
  });
  const list=document.createElement("div");list.className="agenda-list";
  const items=readAgenda();
  if(!items.length){list.innerHTML='<p class="sec-desc" style="margin:0">لا توجد مواعيد شخصية بعد. أضف أول موعد أعلاه.</p>'}
  else items.forEach((it,idx)=>{
   const row=document.createElement("div");row.className="agenda-item";
   const info=document.createElement("div");info.innerHTML="<strong>"+esc(dateText(it.date))+" — "+esc(it.title)+"</strong><br><small style=\"color:#64776a\">"+esc(it.type)+"</small>";
   const del=document.createElement("button");del.type="button";del.textContent="حذف";
   del.onclick=()=>{const next=readAgenda();next.splice(idx,1);saveAgenda(next);renderSectionContext();renderDashboard();updateNotifBadge()};
   row.append(info,del);list.append(row);
  });
  box.append(h,p,form,list);
 }else if(activeSection==="wilayas"){
  const h=document.createElement("h3");h.textContent="الفعاليات المحلية حسب الولايات الجزائرية (69 ولاية)";
  const p=document.createElement("p");p.className="sec-desc";p.textContent="لا تُضاف فعاليات محلية غير موثقة تلقائياً. اختر ولاية لإدارة ملاحظاتك ومواعيدك المحلية الخاصة بها (محفوظة على جهازك).";
  const tb=document.createElement("div");tb.className="wilaya-toolbar";
  const sr=document.createElement("input");sr.type="search";sr.placeholder="ابحث باسم أو رقم الولاية...";
  tb.append(sr);
  const grid=document.createElement("div");grid.className="wilaya-grid";
  const detail=document.createElement("div");detail.style.marginTop="10px";
  const wNotes=readWilayaNotes();
  const drawGrid=(q="")=>{
   grid.replaceChildren();
   WILAYAS.forEach((name,i)=>{
    const code=String(i+1).padStart(2,"0");
    if(q&&!(name.includes(q)||code.includes(q)))return;
    const cnt=(wNotes[code]||[]).length;
    const b=document.createElement("button");b.type="button";b.className="wilaya-tile"+(selectedWilaya===code?" active":"");
    b.innerHTML="<b>"+code+" · "+esc(name)+"</b><small>"+(cnt?(cnt+" ملاحظة محلية"):"اضغط لإضافة موعد")+"</small>";
    b.onclick=()=>{selectedWilaya=code;drawGrid(sr.value);drawDetail(code,name)};
    grid.append(b);
   });
  };
  const drawDetail=(code,name)=>{
   detail.replaceChildren();
   const wrap=document.createElement("div");wrap.className="personal-note-box";wrap.style.marginTop="0";
   const hh=document.createElement("h4");hh.textContent="ولاية "+code+" — "+name;
   const fm=document.createElement("div");fm.className="agenda-form";fm.style.gridTemplateColumns="140px 1fr auto";
   fm.innerHTML='<input type="date" id="wnDate"><input type="text" id="wnText" placeholder="فعالية أو موعد محلي بالولاية..."><button type="button" id="wnSave">حفظ</button>';
   const ul=document.createElement("div");ul.className="personal-note-list";
   const arr=readWilayaNotes()[code]||[];
   arr.forEach((item,idx)=>{
    const r=document.createElement("div");r.className="pnote-item";
    r.innerHTML="<div><strong>"+esc(item.date?dateText(item.date):"ملاحظة عامة")+"</strong><br><span>"+esc(item.text)+"</span></div>";
    const d=document.createElement("button");d.type="button";d.textContent="حذف";
    d.onclick=()=>{const all=readWilayaNotes();all[code].splice(idx,1);saveWilayaNotes(all);drawDetail(code,name);drawGrid(sr.value)};
    r.append(d);ul.append(r);
   });
   wrap.append(hh,fm,ul);detail.append(wrap);
   setTimeout(()=>{const sb=$("wnSave");if(sb)sb.onclick=()=>{
    const t=($("wnText").value||"").trim(),dt=$("wnDate").value||"";if(!t)return;
    const all=readWilayaNotes();if(!Array.isArray(all[code]))all[code]=[];all[code].unshift({date:dt,text:t});
    saveWilayaNotes(all);drawDetail(code,name);drawGrid(sr.value);showToast("تم حفظ الموعد لولاية "+name);
   }},0);
  };
  sr.addEventListener("input",()=>drawGrid(sr.value.trim()));
  drawGrid();
  if(selectedWilaya)drawDetail(selectedWilaya,WILAYAS[Number(selectedWilaya)-1]||"");
  box.append(h,p,tb,grid,detail);
 }else{
  const labels={education:"التعليم والمدارس",national:"المناسبات الوطنية والتاريخية والثقافية",international:"الأيام العالمية والبيئية والصحية والعلمية"};
  box.innerHTML="<h3>"+esc(labels[activeSection]||"القسم")+"</h3><p class=\"sec-desc\">التقويم مصفّى الآن لعرض أحداث هذا القسم فقط. اضغط «الكل» لإظهار كامل الرزنامة.</p>";
 }
}

/* إحصائيات شهرية وسنوية */
const _origRenderStats=renderStats;
renderStats=function(y){
 if(statsScope==="year"){_origRenderStats(y);return}
 const m=current.getMonth(),prefix=y+"-"+String(m+1).padStart(2,"0");
 const heading=$("statsHeading"),grid=$("statsGrid"),bars=$("statsBars"),note=$("statsNote");
 if(!heading||!grid||!bars||!note)return;
 heading.textContent="إحصائيات "+M[m]+" "+y;
 const evs=DATA.filter(e=>e.date.startsWith(prefix));
 const off=new Set(evs.filter(e=>e.category==="الأعياد والعطل الرسمية").map(e=>e.date)).size;
 const sch=new Set(evs.filter(e=>e.category==="العطل المدرسية").map(e=>e.date)).size;
 const doc=evs.filter(e=>e.sources&&e.sources.length).length;
 grid.replaceChildren();
 [{v:evs.length,l:"سجلات الشهر",s:M[m]},{v:off,l:"أيام عطل رسمية",s:"تواريخ فريدة"},{v:sch,l:"أيام عطل مدرسية",s:"مدرجة للشهر"},{v:doc,l:"سجلات موثقة",s:"بمصادر متحققة"}].forEach(c=>{
  const el=document.createElement("div");el.className="stat-card";
  el.innerHTML="<strong>"+c.v+"</strong><span>"+esc(c.l)+"</span><small>"+esc(c.s)+"</small>";grid.append(el);
 });
 bars.replaceChildren();note.textContent="إحصائيات محسوبة مباشرةً من سجلات "+M[m]+" "+y+" في قاعدة البيانات.";
};

/* تحديث شارة الإشعارات ومركز التنبيهات */
function getActiveAlerts(){
 const s=readCustomSettings(),lead=Number(s.notifyLead??3),scope=s.notifyScope||"key",todayIso=iso(new Date());
 const sys=DATA.filter(e=>e.date>=todayIso&&daysBetweenToday(e.date)<=lead&&notifyMatchesScope(e,scope)).slice(0,12)
  .map(e=>({date:e.date,title:e.title,sub:e.category,event:e}));
 const ag=readAgenda().filter(a=>a.date>=todayIso&&daysBetweenToday(a.date)<=Math.max(lead,7))
  .map(a=>({date:a.date,title:a.title,sub:"أجندة شخصية · "+a.type,event:null}));
 return [...sys,...ag].sort((a,b)=>a.date.localeCompare(b.date));
}
function updateNotifBadge(){
 const badge=$("notifBadge");if(!badge)return;
 const n=getActiveAlerts().length;badge.textContent=String(n);badge.hidden=(n===0);
}
function openNotifCenter(){
 const body=$("notifBody");body.replaceChildren();
 const list=getActiveAlerts();
 if(!list.length){body.innerHTML='<p class="note">لا توجد تنبيهات قادمة ضمن نطاقك الحالي. يمكنك تعديل نطاق ومهلة التنبيه من «الإعدادات والتخصيص».</p>'}
 else list.forEach(item=>{
  const diff=daysBetweenToday(item.date);
  const c=document.createElement("div");c.className="src-center-card";c.style.cursor=item.event?"pointer":"default";
  c.innerHTML="<h4>"+esc(item.title)+"</h4><p>"+esc(dateText(item.date))+" · "+(diff===0?"اليوم":diff===1?"غداً":"بعد "+diff+" يوم")+" — "+esc(item.sub)+"</p>";
  if(item.event)c.onclick=()=>{closeNotifCenter();openEvent(item.event)};
  body.append(c);
 });
 $("notifBack").classList.add("show");$("notifBack").setAttribute("aria-hidden","false");
}
function closeNotifCenter(){$("notifBack").classList.remove("show");$("notifBack").setAttribute("aria-hidden","true")}

/* مقارنة السنوات وأرشيف 2025–2035 */
function yearMetrics(y){
 const evs=DATA.filter(e=>e.date.startsWith(y+"-"));
 const off=new Set(evs.filter(e=>e.category==="الأعياد والعطل الرسمية").map(e=>e.date)).size;
 const sch=new Set(evs.filter(e=>e.category==="العطل المدرسية").map(e=>e.date)).size;
 const ex=evs.filter(e=>/الاختبارات|الامتحانات الوطنية/.test(e.category||"")).length;
 const nat=evs.filter(e=>/الوطنية|التاريخية|الثقافية/.test(e.category||"")).length;
 const doc=evs.filter(e=>e.sources&&e.sources.length).length;
 return {total:evs.length,off,sch,ex,nat,doc,pending:evs.length-doc};
}
function renderCompareTable(){
 const a=Number($("cmpYearA").value),b=Number($("cmpYearB").value);
 const ma=yearMetrics(a),mb=yearMetrics(b);
 const rows=[
  ["إجمالي السجلات",ma.total,mb.total],
  ["أيام العطل الرسمية (فريدة)",ma.off,mb.off],
  ["أيام العطل المدرسية (فريدة)",ma.sch,mb.sch],
  ["سجلات الاختبارات والامتحانات",ma.ex,mb.ex],
  ["المناسبات الوطنية والتاريخية والثقافية",ma.nat,mb.nat],
  ["سجلات موثقة بمصدر",ma.doc,mb.doc],
  ["سجلات بانتظار التوثيق",ma.pending,mb.pending]
 ];
 $("compareTableHost").innerHTML='<div class="upcoming-table-wrap"><table class="upcoming-table"><thead><tr><th>المؤشر</th><th>'+a+'</th><th>'+b+'</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><strong>'+r[0]+'</strong></td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</tbody></table></div>';
}
function openCompareCenter(){
 const sa=$("cmpYearA"),sb=$("cmpYearB");
 if(!sa.options.length){
  for(let y=2025;y<=2035;y++){
   sa.add(new Option(y,y));sb.add(new Option(y,y));
  }
  sa.value=String(current.getFullYear());sb.value=String(Math.min(2035,current.getFullYear()+1));
  sa.onchange=sb.onchange=renderCompareTable;
 }
 const chips=$("archiveChips");chips.replaceChildren();
 for(let y=2025;y<=2035;y++){
  const cnt=DATA.filter(e=>e.date.startsWith(y+"-")).length;
  const ch=document.createElement("button");ch.type="button";ch.className="chip-btn"+(y===current.getFullYear()?" active":"");
  ch.textContent=y+" ("+cnt+")";
  ch.onclick=()=>{current=new Date(y,0,1);mode="year";closeCompareCenter();render()};
  chips.append(ch);
 }
 renderCompareTable();
 $("compareBack").classList.add("show");$("compareBack").setAttribute("aria-hidden","false");
}
function closeCompareCenter(){$("compareBack").classList.remove("show");$("compareBack").setAttribute("aria-hidden","true")}

/* مركز التصدير */
function openExportCenter(){$("exportBack").classList.add("show");$("exportBack").setAttribute("aria-hidden","false")}
function closeExportCenter(){$("exportBack").classList.remove("show");$("exportBack").setAttribute("aria-hidden","true")}

/* تطبيق إظهار/إخفاء الأقسام */
function applyVisibilitySettings(){
 const s=readCustomSettings();
 const map={visDashboard:"dashboardPanel",visStats:"statsPanel",visCountdown:"countdownPanel",visSources:"sourceSummaryPanel"};
 Object.entries(map).forEach(([chkId,panelId])=>{
  const visible=s[chkId]!==false;
  const el=$(panelId);if(el)el.style.display=visible?"":"none";
  const chk=$(chkId);if(chk)chk.checked=visible;
 });
}

/* تمديد حفظ واسترجاع الإعدادات لتشمل الأجندة والولايات وإظهار الأقسام */
const _origApplyCustom=applyCustomSettings;
applyCustomSettings=function(){_origApplyCustom();applyVisibilitySettings()};
const _origSaveCustom=saveCustomSettings;
saveCustomSettings=function(){
 _origSaveCustom();
 const s=readCustomSettings();
 ["visDashboard","visStats","visCountdown","visSources"].forEach(id=>{const el=$(id);if(el)s[id]=el.checked});
 try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(s))}catch(_){}
 applyVisibilitySettings();
};

/* تمديد النسخ الاحتياطي ليشمل الأجندة الشخصية وملاحظات الولايات */
exportBackupJSON=function(){
 const payload={app:"Algeria_Calendar_2025_2035",exportedAt:new Date().toISOString(),settings:readCustomSettings(),personalNotes:readPersonalNotes(),agenda:readAgenda(),wilayaNotes:readWilayaNotes()};
 saveBlobFile(new Blob([JSON.stringify(payload,null,2)],{type:"application/json;charset=utf-8"}),"Algeria_Calendar_Backup.json");
 if($("backupStatus"))$("backupStatus").textContent="تم تصدير النسخة الاحتياطية الكاملة بنجاح.";
 showToast("تم تصدير النسخة الاحتياطية (الإعدادات + الملاحظات + الأجندة).");
};
const _origImportBackup=importBackupJSON;
importBackupJSON=function(file){
 if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const parsed=JSON.parse(String(reader.result||"{}"));
   if(parsed.settings&&typeof parsed.settings==="object")try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(parsed.settings))}catch(_){}
   if(Array.isArray(parsed.personalNotes))savePersonalNotes(parsed.personalNotes.filter(n=>n&&typeof n.text==="string"));
   if(Array.isArray(parsed.agenda))saveAgenda(parsed.agenda.filter(n=>n&&n.date&&n.title));
   if(parsed.wilayaNotes&&typeof parsed.wilayaNotes==="object")saveWilayaNotes(parsed.wilayaNotes);
   applyCustomSettings();renderLegend();renderPersonalNotes();renderSectionContext();renderDashboard();updateNotifBadge();render();
   if($("backupStatus"))$("backupStatus").textContent="تمت استعادة النسخة الاحتياطية الكاملة بنجاح.";
   showToast("تمت استعادة الإعدادات والملاحظات والأجندة.");
  }catch(_){
   if($("backupStatus"))$("backupStatus").textContent="ملف JSON غير صالح.";showToast("تعذر استعادة النسخة الاحتياطية.");
  }
 };
 reader.readAsText(file,"utf-8");
};

/* السحب الذكي لفتح وإغلاق Side Drawer من الجهة اليمنى (RTL) دون تعارض مع التمرير */
(function initDrawerSwipe(){
 const back=$("customBack"),drawer=back?back.querySelector(".customdialog"):null;
 if(!back||!drawer)return;
 let startX=0,startY=0,tracking=false,modeSwipe="",deltaX=0;
 document.addEventListener("touchstart",e=>{
  if(e.touches.length!==1)return;
  const t=e.touches[0];startX=t.clientX;startY=t.clientY;deltaX=0;tracking=false;modeSwipe="";
  const isOpen=back.classList.contains("show");
  if(!isOpen&&startX>=window.innerWidth-36){tracking=true;modeSwipe="open"}
  else if(isOpen&&drawer.contains(e.target)){tracking=true;modeSwipe="close"}
 },{passive:true});
 document.addEventListener("touchmove",e=>{
  if(!tracking||e.touches.length!==1)return;
  const t=e.touches[0],dx=t.clientX-startX,dy=t.clientY-startY;
  if(Math.abs(dy)>Math.abs(dx)*1.2&&Math.abs(dy)>10){tracking=false;drawer.classList.remove("dragging");drawer.style.transform="";return}
  if(modeSwipe==="close"&&dx>8){
   deltaX=dx;drawer.classList.add("dragging");drawer.style.transform="translateX("+Math.min(dx,drawer.offsetWidth)+"px)";
  }else if(modeSwipe==="open"&&dx<-24){deltaX=dx}
 },{passive:true});
 document.addEventListener("touchend",()=>{
  if(!tracking)return;
  drawer.classList.remove("dragging");drawer.style.transform="";
  if(modeSwipe==="open"&&deltaX<-55)openCustomization();
  else if(modeSwipe==="close"&&deltaX>65)closeCustomization();
  tracking=false;modeSwipe="";deltaX=0;
 },{passive:true});
})();

/* ربط الأزرار الجديدة */
document.querySelectorAll("#sectionsNav .sec-btn").forEach(btn=>{
 btn.addEventListener("click",()=>{
  activeSection=btn.getAttribute("data-section")||"all";
  document.querySelectorAll("#sectionsNav .sec-btn").forEach(b=>b.classList.toggle("active",b===btn));
  renderSectionContext();render();
 });
});
$("statsYearBtn").addEventListener("click",()=>{statsScope="year";$("statsYearBtn").classList.add("active");$("statsMonthBtn").classList.remove("active");renderStats(current.getFullYear())});
$("statsMonthBtn").addEventListener("click",()=>{statsScope="month";$("statsMonthBtn").classList.add("active");$("statsYearBtn").classList.remove("active");renderStats(current.getFullYear())});
$("notifCenterOpen").addEventListener("click",openNotifCenter);
$("notifClose").addEventListener("click",closeNotifCenter);
$("notifDone").addEventListener("click",closeNotifCenter);
$("notifBack").addEventListener("click",e=>{if(e.target===$("notifBack"))closeNotifCenter()});
$("compareOpen").addEventListener("click",openCompareCenter);
$("compareClose").addEventListener("click",closeCompareCenter);
$("compareDone").addEventListener("click",closeCompareCenter);
$("compareBack").addEventListener("click",e=>{if(e.target===$("compareBack"))closeCompareCenter()});
$("exportCenterOpen").addEventListener("click",openExportCenter);
$("exportClose").addEventListener("click",closeExportCenter);
$("exportDone").addEventListener("click",closeExportCenter);
$("exportBack").addEventListener("click",e=>{if(e.target===$("exportBack"))closeExportCenter()});
$("expGoPdf").addEventListener("click",()=>{closeExportCenter();openPrintSettings()});
$("expGoHtml").addEventListener("click",()=>{closeExportCenter();downloadCurrentHTML()});
$("expGoIcs").addEventListener("click",()=>{closeExportCenter();exportAllEventsICS()});
$("expGoJson").addEventListener("click",()=>{closeExportCenter();exportBackupJSON()});
["visDashboard","visStats","visCountdown","visSources"].forEach(id=>{const el=$(id);if(el)el.addEventListener("change",applyVisibilitySettings)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeNotifCenter();closeCompareCenter();closeExportCenter()}});

const _origRenderFn=render;
render=function(){_origRenderFn();renderDashboard();renderSectionContext();updateNotifBadge()};
renderDashboard();applyVisibilitySettings();updateNotifBadge();

/* === وحدات المرحلة الجديدة v2 === */
const REVIEW_KEY="algeria-calendar-review-queue-v1";
let deferredInstallPrompt=null;

function readReviewQueue(){try{const a=JSON.parse(localStorage.getItem(REVIEW_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}}
function saveReviewQueue(l){try{localStorage.setItem(REVIEW_KEY,JSON.stringify(l))}catch(_){}updateReviewBadge()}
function updateReviewBadge(){
 const b=$("reviewBadge");if(!b)return;const n=readReviewQueue().length;b.textContent=String(n);b.hidden=(n===0);
}

/* 1. موسوعة تاريخ الجزائر (خط زمني منظم بمصادر رسمية موثقة دون اختلاق) */
const HISTORY_ERAS=[
 {era:"العهد القديم والممالك النوميدية",period:"قبل الميلاد – القرن 5م",summary:"ممالك الأمازيغ ونوميديا وماسينيسا ويوغرطة وتراث تيمقاد وجميلة وتيبازة.",dates:[]},
 {era:"العهد الإسلامي والدول المغاربية",period:"القرن 7م – القرن 16م",summary:"دخول الإسلام ونشوء الدول الرستمية والحمادية والزيانية بتلمسان وبجاية وقلعة بني حماد.",dates:[]},
 {era:"العهد العثماني والإيالة الجزائرية",period:"1518 – 1830",summary:"تشكّل الإيالة الجزائرية ودورها البحري المتوسطي والعمراني في مدينة الجزائر.",dates:[]},
 {era:"المقاومة الشعبية والحركة الوطنية",period:"1830 – 1954",summary:"ثورات الأمير عبد القادر وفاطمة نسومر والمقراني والشيخ بوعمامة، ثم مجازر 8 ماي 1945 والحركة الوطنية.",dates:["02-18","05-08","04-16"]},
 {era:"ثورة التحرير الكبرى",period:"1954 – 1962",summary:"اندلاع ثورة أول نوفمبر 1954، إضراب الطلبة 19 ماي 1956، مؤتمر الصومام، مظاهرات 11 ديسمبر 1960 و17 أكتوبر 1961 ووقف إطلاق النار.",dates:["11-01","05-19","08-20","12-11","10-17","03-19"]},
 {era:"الاستقلال وبناء الدولة الوطنية",period:"1962 – الحاضر",summary:"استرجاع السيادة الوطنية في 5 جويلية 1962، تأميم المحروقات في 24 فبراير 1971، وترسيم يناير عيداً وطنياً.",dates:["07-05","02-24","01-12"]}
];
function openHistory(){
 const body=$("historyBody");body.replaceChildren();
 const note=document.createElement("p");note.className="honest-note";
 note.textContent="تعرض هذه الموسوعة خطاً زمنياً موجزاً مرتبطاً بالأحداث الرسمية المدرجة في الرزنامة. أما الصور الأرشيفية والوثائق الكاملة فتحتاج أصول وسائط رسمية موثقة (خارج ملف HTML وحده).";
 body.append(note);
 HISTORY_ERAS.forEach(item=>{
  const card=document.createElement("article");card.className="era-card";
  card.innerHTML="<h4>"+esc(item.era)+" ("+esc(item.period)+")</h4><p>"+esc(item.summary)+"</p>";
  if(item.dates.length){
   const evRow=document.createElement("div");evRow.className="era-events";
   item.dates.forEach(md=>{
    const hit=DATA.find(e=>e.date.endsWith("-"+md)&&/الوطنية|الأعياد|الثقافية/.test(e.category||""));
    if(!hit)return;
    const ch=document.createElement("button");ch.type="button";ch.className="era-ev-chip";
    ch.textContent=hit.title+" ("+md+")";
    ch.onclick=()=>{closeToolModal("historyBack");openEvent(hit)};
    evRow.append(ch);
   });
   card.append(evRow);
  }
  body.append(card);
 });
 const ref=document.createElement("div");ref.className="src-center-card";
 ref.innerHTML="<h4>المراجع الرسمية المعتمدة</h4><p>وزارة الشؤون الخارجية الجزائرية ووزارة الدفاع الوطني (المتحف المركزي للجيش).</p>"+
  "<a href=\""+VERIFIED_SOURCE_LINKS.algeriaHistory.url+"\" target=\"_blank\" rel=\"noopener noreferrer\">التواريخ والمحطات الوطنية ↗</a><br>"+
  "<a href=\""+VERIFIED_SOURCE_LINKS.algeriaMemorialDays.url+"\" target=\"_blank\" rel=\"noopener noreferrer\">الأعياد والأيام الوطنية والتاريخية ↗</a>";
 body.append(ref);
 openToolModal("historyBack");
}

/* 3. حاسبة العطل الطويلة (الجسور) */
function renderBridgeCalc(y){
 const host=$("bridgeBody");host.replaceChildren();
 const holDates=[...new Set(DATA.filter(e=>e.date.startsWith(y+"-")&&e.category==="الأعياد والعطل الرسمية").map(e=>e.date))].sort();
 if(!holDates.length){host.innerHTML='<p class="note">لا توجد عطل رسمية مسجلة لهذه السنة.</p>';return}
 const holSet=new Set(holDates);
 const results=[];
 holDates.forEach(ds=>{
  const d=new Date(ds+"T12:00:00");const dow=d.getDay();
  const title=(DATA.find(e=>e.date===ds&&e.category==="الأعياد والعطل الرسمية")||{}).title||"عطلة رسمية";
  if(dow===0){ // الأحد -> يليه الجمعة والسبت قبله = 3 أيام تلقائياً
   results.push({title,date:ds,dayName:W[dow],total:3,leaveDays:0,desc:"متصل مباشرةً بعطلة نهاية الأسبوع (الجمعة والسبت السابقين)."});
  }else if(dow===4){ // الخميس -> يليه الجمعة والسبت بعده = 3 أيام تلقائياً
   results.push({title,date:ds,dayName:W[dow],total:3,leaveDays:0,desc:"متصل مباشرةً بعطلة نهاية الأسبوع (الجمعة والسبت التاليين)."});
  }else if(dow===1){ // الإثنين -> الأحد يوم عمل بين السبت والإثنين
   const sun=new Date(d);sun.setDate(d.getDate()-1);
   results.push({title,date:ds,dayName:W[dow],total:4,leaveDays:1,desc:"إذا أُخذ يوم الأحد ("+dateText(iso(sun))+") إجازة (وهو يوم عمل رسمي) تصبح المدة 4 أيام متتالية."});
  }else if(dow===3){ // الأربعاء -> الخميس يوم عمل بين الأربعاء والجمعة
   const thu=new Date(d);thu.setDate(d.getDate()+1);
   results.push({title,date:ds,dayName:W[dow],total:4,leaveDays:1,desc:"إذا أُخذ يوم الخميس ("+dateText(iso(thu))+") إجازة (وهو يوم عمل رسمي) تصبح المدة 4 أيام متتالية."});
  }else{
   results.push({title,date:ds,dayName:W[dow],total:(dow===5||dow===6?2:1),leaveDays:0,desc:(dow===5||dow===6?"يصادف عطلة نهاية الأسبوع.":"عطلة في منتصف الأسبوع.")});
  }
 });
 results.forEach(r=>{
  const c=document.createElement("article");c.className="bridge-card";
  c.innerHTML="<h4>"+esc(r.title)+" — "+esc(r.dayName)+" "+esc(dateText(r.date))+"</h4>"+
   "<div class=\"bridge-badges\"><span>مدة متصلة: "+r.total+" أيام</span>"+
   (r.leaveDays?"<span class=\"workday\">أيام عمل للإجازة (ليست عطلة رسمية): "+r.leaveDays+"</span>":"<span>دون أيام إجازة إضافية</span>")+"</div>"+
   "<p style=\"margin:3px 0 0;font-size:11px;line-height:1.55\">"+esc(r.desc)+"</p>";
  host.append(c);
 });
}
function openBridge(){
 const sel=$("bridgeYear");
 if(!sel.options.length){for(let y=2025;y<=2035;y++)sel.add(new Option(y,y));sel.onchange=()=>renderBridgeCalc(Number(sel.value))}
 sel.value=String(current.getFullYear());renderBridgeCalc(Number(sel.value));openToolModal("bridgeBack");
}

/* 5. مركز الأخبار والبلاغات الرسمية */
function openNews(){
 const host=$("newsBody");host.replaceChildren();
 const dated=Object.values(VERIFIED_SOURCE_LINKS).filter(s=>s.publishedAt).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
 dated.forEach(s=>{
  const c=document.createElement("article");c.className="news-card";
  c.innerHTML="<h4>"+esc(s.title)+"</h4><p><strong>الجهة الناشرة:</strong> "+esc(s.publisher)+"</p><p><strong>تاريخ النشر:</strong> "+esc(s.publishedAt)+"</p><p>"+esc(s.supports||"")+"</p>"+
   "<a href=\""+s.url+"\" target=\"_blank\" rel=\"noopener noreferrer\">قراءة البلاغ الرسمي الأصلي ↗</a>";
  host.append(c);
 });
 openToolModal("newsBack");
}

/* 6. الويدجت المصغّر */
function renderMiniWidget(){
 const host=$("miniWidgetBody");if(!host)return;
 const tIso=iso(new Date()),h=hijriText(tIso);
 const nextHol=DATA.filter(e=>e.date>=tIso&&e.category==="الأعياد والعطل الرسمية").sort((a,b)=>a.date.localeCompare(b.date))[0];
 const todayEvs=DATA.filter(e=>e.date===tIso);
 host.innerHTML="<div class=\"mini-widget-item\"><b>"+esc(dateText(tIso))+"</b><small>"+(h&&hijriEnabled?esc(h)+" (تقديري)":"اليوم")+"</small></div>"+
  "<div class=\"mini-widget-item\"><b>أحداث اليوم ("+todayEvs.length+")</b><small>"+(todayEvs.length?esc(todayEvs.slice(0,2).map(e=>e.title).join(" · ")):"لا توجد أحداث مدرجة اليوم")+"</small></div>"+
  (nextHol?"<div class=\"mini-widget-item\"><b>العطلة الرسمية القادمة</b><small>"+esc(nextHol.title)+" — بعد "+daysBetweenToday(nextHol.date)+" يوم</small></div>":"");
}

/* 8. مقارنة الرزنامات التعليمية */
function extractSeasonRow(season,label,pattern,catRe){
 const hits=DATA.filter(e=>e.date>=(season.slice(0,4)+"-08-01")&&e.date<=(season.slice(5)+"-07-31")&&pattern.test(e.title||"")&&(!catRe||catRe.test(e.category||""))).map(e=>e.date).sort();
 if(!hits.length)return "غير مدرج بعد";
 return hits.length===1?dateText(hits[0]):(dateText(hits[0])+" → "+dateText(hits[hits.length-1])+" ("+hits.length+" يوم)");
}
function renderEduCompare(){
 const a=$("eduSeasonA").value,b=$("eduSeasonB").value;
 const defs=[
  ["دخول الإداريين",/الإداريين/,/الدخول المدرسي/],
  ["دخول الأساتذة",/للأساتذة/,/الدخول المدرسي/],
  ["دخول التلاميذ",/للتلاميذ/,/الدخول المدرسي/],
  ["عطلة الخريف",/عطلة الخريف/,/العطل المدرسية/],
  ["اختبارات الفصل الأول",/اختبارات الفصل الأول/,/الاختبارات/],
  ["عطلة الشتاء",/عطلة الشتاء/,/العطل المدرسية/],
  ["اختبارات الفصل الثاني",/اختبارات الفصل الثاني/,/الاختبارات/],
  ["عطلة الربيع",/عطلة الربيع/,/العطل المدرسية/],
  ["اختبارات الفصل الثالث",/اختبارات الفصل الثالث/,/الاختبارات/],
  ["امتحان شهادة التعليم المتوسط BEM",/BEM|التعليم المتوسط/,/الامتحانات الوطنية/],
  ["امتحان البكالوريا BAC",/BAC|البكالوريا/,/الامتحانات الوطنية/]
 ];
 const rows=defs.map(([lbl,re,cat])=>{
  const va=extractSeasonRow(a,lbl,re,cat),vb=extractSeasonRow(b,lbl,re,cat);
  const diff=(va!==vb)?' style="background:#fff9e8"':'';
  return "<tr"+diff+"><td><strong>"+lbl+"</strong></td><td>"+esc(va)+"</td><td>"+esc(vb)+"</td></tr>";
 }).join("");
 $("eduCompareBody").innerHTML='<div class="upcoming-table-wrap"><table class="upcoming-table"><thead><tr><th>المحطة التعليمية</th><th>'+a+'</th><th>'+b+'</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function openEduCompare(){renderEduCompare();openToolModal("eduCompareBack")}

/* 9. نظام اقتراح تصحيح الأحداث + قائمة المراجعة الإدارية المحلية */
function openReviewQueue(){
 const body=$("reviewQueueBody");body.replaceChildren();
 const list=readReviewQueue();
 if(!list.length){body.innerHTML='<p class="note">لا توجد اقتراحات تصحيح قيد المراجعة حالياً. يمكنك إرسال اقتراح من داخل نافذة تفاصيل أي حدث.</p>'}
 else list.forEach((r,idx)=>{
  const c=document.createElement("article");c.className="src-center-card";
  c.innerHTML="<h4>"+esc(r.eventTitle)+" ("+esc(r.eventDate)+")</h4><p><strong>الحالة:</strong> قيد المراجعة الإدارية (لم يُعدَّل الحدث الرسمي)</p><p><strong>الاقتراح:</strong> "+esc(r.note)+"</p>"+(r.sourceUrl?"<p><strong>المصدر المقترح:</strong> <a href=\""+esc(r.sourceUrl)+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+esc(r.sourceUrl)+"</a></p>":"");
  const del=document.createElement("button");del.type="button";del.className="chip-btn";del.textContent="حذف الاقتراح";
  del.onclick=()=>{const arr=readReviewQueue();arr.splice(idx,1);saveReviewQueue(arr);openReviewQueue()};
  c.append(del);body.append(c);
 });
 openToolModal("reviewBack");
}

// Inject suggestion form right inside openEvent()
const _origOpenEvent=openEvent;
openEvent=function(e){
 _origOpenEvent(e);
 const body=$("modalbody");
 const wrap=document.createElement("details");wrap.style.marginTop="10px";
 const sum=document.createElement("summary");sum.style.cssText="cursor:pointer;font-size:12px;font-weight:800;color:#7a5600";
 sum.textContent="اقتراح تصحيح أو تحديث لهذا الحدث (يُرسل لقائمة المراجعة)";
 const form=document.createElement("form");form.className="review-form";
 form.innerHTML='<textarea id="rvNote" rows="2" required placeholder="اشرح التصحيح أو التحديث المقترح..."></textarea><input id="rvSource" type="url" placeholder="رابط المصدر أو الدليل (https://...)"><button type="submit">إرسال إلى قائمة المراجعة</button>';
 form.addEventListener("submit",ev=>{
  ev.preventDefault();
  const note=($("rvNote").value||"").trim(),srcUrl=($("rvSource").value||"").trim();
  if(!note)return;
  const arr=readReviewQueue();arr.unshift({eventTitle:e.title,eventDate:e.date,note,sourceUrl:srcUrl,status:"pending_review",createdAt:new Date().toISOString()});
  saveReviewQueue(arr);$("rvNote").value="";$("rvSource").value="";
  showToast("تم حفظ اقتراحك في قائمة المراجعة الإدارية (دون تعديل الحدث الرسمي).");
 });
 wrap.append(sum,form);body.append(wrap);
};

/* مشاركة الأجندة الشخصية كملف ICS أو Web Share */
function exportPersonalAgendaICS(){
 const items=readAgenda();
 if(!items.length){showToast("أجندتك الشخصية فارغة.");return}
 const escICS=v=>String(v||"").replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");
 const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
 const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Algeria Calendar Family//AR","CALSCALE:GREGORIAN"];
 items.forEach((e,i)=>{
  const st=e.date.replace(/-/g,"");const d=new Date(e.date+"T12:00:00");d.setDate(d.getDate()+1);
  const en=d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
  lines.push("BEGIN:VEVENT","UID:family-"+i+"-"+st+"@algeria-cal","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+st,"DTEND;VALUE=DATE:"+en,"SUMMARY:"+escICS(e.title),"CATEGORIES:"+escICS(e.type||"شخصي"),"END:VEVENT");
 });
 lines.push("END:VCALENDAR");
 saveBlobFile(new Blob(["\uFEFF"+lines.join("\r\n")],{type:"text/calendar;charset=utf-8"}),"Algeria_Family_Agenda.ics");
}

/* إضافة زر مشاركة/تصدير الأجندة داخل قسم الحياة الشخصية وتنبيه واضح حول خريطة الحدود */
const _origRenderSecCtx=renderSectionContext;
renderSectionContext=function(){
 _origRenderSecCtx();
 const box=$("sectionContextBox");if(!box||box.hidden)return;
 if(activeSection==="personal"){
  const bar=document.createElement("div");bar.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
  const b1=document.createElement("button");b1.type="button";b1.className="upcoming-more-btn";b1.textContent="تصدير الأجندة العائلية (ICS)";b1.onclick=exportPersonalAgendaICS;
  const b2=document.createElement("button");b2.type="button";b2.className="chip-btn";b2.textContent="مشاركة عبر الجهاز";
  b2.onclick=()=>{
   const txt="الأجندة العائلية:\n"+readAgenda().map(a=>"- "+a.date+": "+a.title).join("\n");
   if(navigator.share){navigator.share({title:"الأجندة العائلية",text:txt}).catch(()=>{})}
   else{showToast("مشاركة الجهاز غير مدعومة هنا؛ يمكنك استخدام تصدير ICS أو JSON.")}
  };
  bar.append(b1,b2);box.append(bar);
 }
 if(activeSection==="wilayas"){
  const hn=document.createElement("p");hn.className="honest-note";hn.style.marginTop="8px";
  hn.textContent="ملاحظة هندسية حول الحدود الجغرافية: تُعرض جميع الولايات الجزائرية الـ "+WILAYAS.length+" بأسمائها وأرقامها الرسمية (01–"+String(WILAYAS.length).padStart(2,"0")+") في دليل إقليمي تفاعلي، لأن رسم حدود متجهية (SVG/GeoJSON) دقيقة يتطلب استيراد ملف جغرافي رسمي معتمد بدلاً من رسم حدود تقريبية غير صحيحة.";
  box.append(hn);
 }
};

/* دعم لغات الواجهة العربية RTL والفرنسية والإنجليزية */
const I18N={
 ar:{dir:"rtl",title:"الرزنامة الموسوعية المدرسية الجزائرية",sub:"تقويم تفاعلي للأحداث المدرسية والوطنية والقرارات · 2025–2035",today:"اليوم",prev:"‹ السابق",next:"التالي ›",month:"الشهر",week:"الأسبوع",year:"السنة كاملة",upcoming:"الأحداث القادمة"},
 fr:{dir:"ltr",title:"Calendrier Encyclopédique Algérien",sub:"Calendrier interactif scolaire, national et officiel · 2025–2035",today:"Aujourd'hui",prev:"‹ Préc.",next:"Suiv. ›",month:"Mois",week:"Semaine",year:"Année",upcoming:"À venir"},
 en:{dir:"ltr",title:"Algerian Interactive Calendar Platform",sub:"Interactive school, national & official calendar · 2025–2035",today:"Today",prev:"‹ Prev",next:"Next ›",month:"Month",week:"Week",year:"Full Year",upcoming:"Upcoming"}
};
function applyLanguage(lang){
 const t=I18N[lang]||I18N.ar;
 document.documentElement.lang=lang;document.documentElement.dir=t.dir;
 const h1=document.querySelector("header h1");if(h1)h1.textContent=t.title;
 const hp=document.querySelector("header p");if(hp)hp.textContent=t.sub;
 if($("today"))$("today").textContent=t.today;
 if($("prev"))$("prev").textContent=t.prev;
 if($("next"))$("next").textContent=t.next;
 if($("monthMode"))$("monthMode").textContent=t.month;
 if($("weekMode"))$("weekMode").textContent=t.week;
 if($("yearMode"))$("yearMode").textContent=t.year;
 if($("upcomingMode"))$("upcomingMode").textContent=t.upcoming;
 try{localStorage.setItem("algeria-cal-lang",lang)}catch(_){}
}

/* أدوات مساعدة للنوافذ */
function openToolModal(id){const el=$(id);if(el){el.classList.add("show");el.setAttribute("aria-hidden","false")}}
function closeToolModal(id){const el=$(id);if(el){el.classList.remove("show");el.setAttribute("aria-hidden","true")}}

/* PWA Service Worker + Install Prompt */
(function initPWA(){
 const banner=$("pwaStatusBanner"),btn=$("installPwaBtn");
 if(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1"){
  if("serviceWorker" in navigator){
   navigator.serviceWorker.register("./sw.js").catch(()=>{});
  }
 }else if(banner){
  banner.classList.add("show");
  banner.textContent="ملاحظة PWA: لتفعيل التثبيت والعمل دون اتصال عبر Service Worker، افتح الملفات المرفقة (HTML + manifest.json + sw.js + icons) عبر خادم محلي (localhost) أو رابط HTTPS.";
 }
 window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();deferredInstallPrompt=e;
  if(btn)btn.hidden=false;
 });
 if(btn)btn.addEventListener("click",async()=>{
  if(!deferredInstallPrompt)return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt=null;btn.hidden=true;
 });
})();

/* ربط الأزرار الجديدة */
$("openHistoryBtn").addEventListener("click",openHistory);
$("historyClose").addEventListener("click",()=>closeToolModal("historyBack"));
$("historyDone").addEventListener("click",()=>closeToolModal("historyBack"));
$("historyBack").addEventListener("click",e=>{if(e.target===$("historyBack"))closeToolModal("historyBack")});

$("openBridgeBtn").addEventListener("click",openBridge);
$("bridgeClose").addEventListener("click",()=>closeToolModal("bridgeBack"));
$("bridgeDone").addEventListener("click",()=>closeToolModal("bridgeBack"));
$("bridgeBack").addEventListener("click",e=>{if(e.target===$("bridgeBack"))closeToolModal("bridgeBack")});

$("openNewsBtn").addEventListener("click",openNews);
$("newsClose").addEventListener("click",()=>closeToolModal("newsBack"));
$("newsDone").addEventListener("click",()=>closeToolModal("newsBack"));
$("newsBack").addEventListener("click",e=>{if(e.target===$("newsBack"))closeToolModal("newsBack")});

$("openEduCompareBtn").addEventListener("click",openEduCompare);
$("eduSeasonA").addEventListener("change",renderEduCompare);
$("eduSeasonB").addEventListener("change",renderEduCompare);
$("eduCompareClose").addEventListener("click",()=>closeToolModal("eduCompareBack"));
$("eduCompareDone").addEventListener("click",()=>closeToolModal("eduCompareBack"));
$("eduCompareBack").addEventListener("click",e=>{if(e.target===$("eduCompareBack"))closeToolModal("eduCompareBack")});

$("openReviewQueueBtn").addEventListener("click",openReviewQueue);
$("reviewClose").addEventListener("click",()=>closeToolModal("reviewBack"));
$("reviewDone").addEventListener("click",()=>closeToolModal("reviewBack"));
$("reviewBack").addEventListener("click",e=>{if(e.target===$("reviewBack"))closeToolModal("reviewBack")});
$("exportReviewJsonBtn").addEventListener("click",()=>{
 saveBlobFile(new Blob([JSON.stringify(readReviewQueue(),null,2)],{type:"application/json;charset=utf-8"}),"Algeria_Calendar_Review_Queue.json");
 showToast("تم تصدير قائمة المراجعة الإدارية.");
});
$("clearReviewQueueBtn").addEventListener("click",()=>{saveReviewQueue([]);openReviewQueue();showToast("تم مسح قائمة المراجعة المحلية.")});

$("toggleWidgetBtn").addEventListener("click",()=>{renderMiniWidget();$("miniWidget").hidden=!$("miniWidget").hidden});
$("closeWidgetBtn").addEventListener("click",()=>{$("miniWidget").hidden=true});

$("uiLangSelect").addEventListener("change",e=>applyLanguage(e.target.value));
try{const savedLang=localStorage.getItem("algeria-cal-lang");if(savedLang&&I18N[savedLang]){$("uiLangSelect").value=savedLang;applyLanguage(savedLang)}}catch(_){}

document.addEventListener("keydown",e=>{if(e.key==="Escape"){["historyBack","bridgeBack","newsBack","eduCompareBack","reviewBack"].forEach(closeToolModal)}});
updateReviewBadge();renderMiniWidget();

/* === وحدة الخدمات الذكية والتكامل الوطني (v3) === */
const TASKS_KEY="algeria-calendar-tasks-v1";
const COMM_EVENTS_KEY="algeria-calendar-community-events-v1";
function readTasks(){try{const a=JSON.parse(localStorage.getItem(TASKS_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}}
function saveTasks(l){try{localStorage.setItem(TASKS_KEY,JSON.stringify(l))}catch(_){}}
function readCommEvents(){try{const a=JSON.parse(localStorage.getItem(COMM_EVENTS_KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}}
function saveCommEvents(l){try{localStorage.setItem(COMM_EVENTS_KEY,JSON.stringify(l))}catch(_){}}

/* 1. مركز الخدمات الحكومية (الروابط الرسمية الموثقة فقط) */
function renderSmartGov(){
 const host=$("stab-gov");host.replaceChildren();
 const note=document.createElement("p");note.className="honest-note";
 note.textContent="يعرض هذا الدليل الجهات والروابط الرسمية الموجودة والموثقة فعلياً داخل المشروع فقط، دون اختلاق عناوين مديريات أو روابط غير متحققة. إضافة دليل كامل لجميع مديريات التربية والجامعات والإدارات يتطلب قاعدة بيانات حكومية رسمية محدّثة.";
 host.append(note);
 const seen=new Set();
 const uniquePubs=Object.values(VERIFIED_SOURCE_LINKS).filter(s=>{if(seen.has(s.url))return false;seen.add(s.url);return true});
 uniquePubs.forEach(s=>{
  const c=document.createElement("article");c.className="src-center-card";
  c.innerHTML="<h4>"+esc(s.publisher)+"</h4><p>"+esc(s.title)+"</p><a href=\""+s.url+"\" target=\"_blank\" rel=\"noopener noreferrer\">زيارة الخدمة / المصدر الرسمي ↗</a>";
  host.append(c);
 });
 const decs=DATA.filter(e=>e.category==="قرارات وتعديلات وزارية");
 const arch=document.createElement("div");arch.className="src-center-card";
 arch.innerHTML="<h4>أرشيف الإعلانات والقرارات الوزارية ("+decs.length+")</h4>"+
  decs.map(d=>"<p>• "+esc(dateText(d.date))+" — "+esc(d.title)+"</p>").join("");
 host.append(arch);
}

/* 2. مركز التخطيط المتقدم (مهام + أولويات + سجل إنجازات + استيراد ICS) */
function renderSmartPlanner(){
 const host=$("stab-planner");host.replaceChildren();
 const form=document.createElement("form");form.className="agenda-form";
 form.innerHTML='<input type="date" id="tkDate" aria-label="تاريخ الاستحقاق"><input type="text" id="tkTitle" required placeholder="مهمة جديدة أو هدف..."><select id="tkPrio" aria-label="الأولوية"><option value="عالية">أولوية عالية</option><option value="متوسطة" selected>أولوية متوسطة</option><option value="منخفضة">أولوية منخفضة</option></select><button type="submit">إضافة مهمة</button>';
 form.addEventListener("submit",ev=>{
  ev.preventDefault();
  const title=($("tkTitle").value||"").trim();if(!title)return;
  const list=readTasks();list.unshift({id:Date.now(),title,date:$("tkDate").value||"",priority:$("tkPrio").value,done:false});
  saveTasks(list);renderSmartPlanner();showToast("تمت إضافة المهمة.");
 });
 const tasks=readTasks(),doneCnt=tasks.filter(t=>t.done).length;
 const summary=document.createElement("p");summary.className="sec-desc";summary.style.margin="0";
 summary.textContent="سجل الإنجازات: "+doneCnt+" مهمة مكتملة من أصل "+tasks.length+".";
 const listBox=document.createElement("div");listBox.style.cssText="display:grid;gap:6px";
 const pColors={"عالية":"#c62828","متوسطة":"#d59b1e","منخفضة":"#006b43"};
 if(!tasks.length){listBox.innerHTML='<p class="note">لا توجد مهام بعد. أضف أول مهمة أعلاه.</p>'}
 else tasks.forEach((t,idx)=>{
  const row=document.createElement("div");row.className="task-row"+(t.done?" done":"");
  row.style.setProperty("--c",pColors[t.priority]||"#006b43");
  const left=document.createElement("label");left.style.cssText="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1";
  const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!t.done;
  cb.onchange=()=>{const a=readTasks();a[idx].done=cb.checked;saveTasks(a);renderSmartPlanner()};
  const txt=document.createElement("span");txt.innerHTML="<strong>"+esc(t.title)+"</strong> "+(t.date?("("+esc(t.date)+")"):"")+" · "+esc(t.priority);
  left.append(cb,txt);
  const del=document.createElement("button");del.type="button";del.className="chip-btn";del.textContent="حذف";
  del.onclick=()=>{const a=readTasks();a.splice(idx,1);saveTasks(a);renderSmartPlanner()};
  row.append(left,del);listBox.append(row);
 });
 // استيراد تقويم خارجي (.ics)
 const impBox=document.createElement("div");impBox.className="personal-note-box";
 impBox.innerHTML='<h4>استيراد مواعيد من تقويم خارجي (.ics)</h4><p class="sec-desc" style="margin:0 0 6px">اختر ملف ICS من جهازك لإضافة مواعيده إلى أجندتك الشخصية محلياً.</p><input type="file" id="importIcsInput" accept=".ics,text/calendar">';
 host.append(form,summary,listBox,impBox);
 setTimeout(()=>{const inp=$("importIcsInput");if(inp)inp.addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>{
   const raw=String(r.result||"");const blocks=raw.split("BEGIN:VEVENT").slice(1);
   const ag=readAgenda();let added=0;
   blocks.forEach(b=>{
    const sm=b.match(/SUMMARY[^:]*:([^\r\n]+)/i),dm=b.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})/i);
    if(sm&&dm){ag.push({date:dm[1]+"-"+dm[2]+"-"+dm[3],title:sm[1].trim(),type:"مستورد (ICS)",id:Date.now()+added});added++}
   });
   ag.sort((a,b)=>a.date.localeCompare(b.date));saveAgenda(ag);renderDashboard();updateNotifBadge();
   showToast("تم استيراد "+added+" موعد إلى الأجندة الشخصية.");
  };r.readAsText(f,"utf-8");e.target.value="";
 })},0);
}

/* 3. مركز الفعاليات (إضافة محلية + حالات: معلنة، مؤجلة، ملغاة، منتهية + فلتر ولاية/حالة) */
function renderSmartEvents(){
 const host=$("stab-events");host.replaceChildren();
 const note=document.createElement("p");note.className="honest-note";
 note.textContent="لا يتضمن هذا المركز فعاليات وهمية. يمكنك إضافة فعاليات ثقافية أو رياضية أو علمية أو تطوعية موثقة محلياً مع تحديد الولاية والحالة.";
 const form=document.createElement("form");form.className="agenda-form";
 form.innerHTML='<input type="date" id="ceDate" required><input type="text" id="ceTitle" required placeholder="اسم الفعالية..."><select id="ceWilaya">'+WILAYAS.map((w,i)=>'<option value="'+String(i+1).padStart(2,"0")+'">'+String(i+1).padStart(2,"0")+" · "+w+'</option>').join("")+'</select><select id="ceStatus"><option value="معلنة">معلنة</option><option value="مؤجلة">مؤجلة</option><option value="ملغاة">ملغاة</option><option value="منتهية">منتهية</option></select><button type="submit" style="grid-column:1/-1">إضافة فعالية محلية</button>';
 form.addEventListener("submit",ev=>{
  ev.preventDefault();
  const title=($("ceTitle").value||"").trim(),dt=$("ceDate").value;if(!title||!dt)return;
  const arr=readCommEvents();arr.unshift({id:Date.now(),date:dt,title,wilaya:$("ceWilaya").value,status:$("ceStatus").value});
  saveCommEvents(arr);renderSmartEvents();showToast("تمت إضافة الفعالية.");
 });
 const filterRow=document.createElement("div");filterRow.className="compare-pickers";
 filterRow.innerHTML='<label>الحالة: <select id="ceFilterSt"><option value="">الكل</option><option value="معلنة">معلنة</option><option value="مؤجلة">مؤجلة</option><option value="ملغاة">ملغاة</option><option value="منتهية">منتهية</option></select></label>';
 const listHost=document.createElement("div");listHost.style.cssText="display:grid;gap:6px";
 const draw=(st="")=>{
  listHost.replaceChildren();
  const items=readCommEvents().filter(x=>!st||x.status===st);
  if(!items.length){listHost.innerHTML='<p class="note">لا توجد فعاليات مضافة مطابقة.</p>';return}
  const stCls={"معلنة":"","مؤجلة":"postponed","ملغاة":"cancelled","منتهية":"ended"};
  items.forEach((it,idx)=>{
   const wName=WILAYAS[Number(it.wilaya)-1]||it.wilaya;
   const r=document.createElement("div");r.className="task-row";
   r.innerHTML='<div><strong>'+esc(it.title)+'</strong><br><small>'+esc(dateText(it.date))+' · ولاية '+esc(wName)+'</small></div><div style="display:flex;gap:6px;align-items:center"><span class="status-pill '+(stCls[it.status]||"")+'">'+esc(it.status)+'</span><button type="button" class="chip-btn" data-del="'+it.id+'">حذف</button></div>';
   r.querySelector("[data-del]").onclick=()=>{saveCommEvents(readCommEvents().filter(x=>x.id!==it.id));draw(st)};
   listHost.append(r);
  });
 };
 host.append(note,form,filterRow,listHost);
 setTimeout(()=>{const f=$("ceFilterSt");if(f)f.onchange=()=>draw(f.value)},0);
 draw();
}

/* 4. أدوات التقويم المتقدم (مقارنة الأشهر + قوالب تقاويم جاهزة + تنبيه الطقس) */
function renderSmartAdv(){
 const host=$("stab-adv");host.replaceChildren();
 const y=current.getFullYear();
 const mBox=document.createElement("div");mBox.className="src-center-card";
 mBox.innerHTML='<h4>مقارنة شهرين داخل سنة '+y+'</h4><div class="compare-pickers"><label>الشهر الأول: <select id="cmpMonA">'+M.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join("")+'</select></label><label>الشهر الثاني: <select id="cmpMonB">'+M.map((n,i)=>'<option value="'+i+'"'+(i===Math.min(11,current.getMonth()+1)?" selected":"")+'>'+n+'</option>').join("")+'</select></label></div><div id="cmpMonOut" style="margin-top:8px"></div>';
 const tplBox=document.createElement("div");tplBox.className="src-center-card";
 tplBox.innerHTML='<h4>قوالب تقاويم جاهزة (تطبيق تصفية فوري)</h4><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"><button type="button" class="chip-btn" id="tplEdu">قالب التلميذ والولي</button><button type="button" class="chip-btn" id="tplWork">قالب الموظف والعطل</button><button type="button" class="chip-btn" id="tplNat">قالب المناسبات الوطنية</button><button type="button" class="chip-btn" id="tplAll">إظهار الكل</button></div>';
 const wNote=document.createElement("p");wNote.className="honest-note";
 wNote.textContent="عرض الطقس: يتطلب خدمة طقس خارجية (API ومفتاح وصول واتصالاً بالإنترنت) ولا يُعرض بطقس وهمي داخل ملف HTML مستقل.";
 host.append(mBox,tplBox,wNote);
 const drawMon=()=>{
  const ma=Number($("cmpMonA").value),mb=Number($("cmpMonB").value);
  const cnt=mm=>DATA.filter(e=>e.date.startsWith(y+"-"+String(mm+1).padStart(2,"0"))).length;
  $("cmpMonOut").innerHTML="<p><strong>"+M[ma]+" "+y+":</strong> "+cnt(ma)+" سجل &nbsp;|&nbsp; <strong>"+M[mb]+" "+y+":</strong> "+cnt(mb)+" سجل</p>";
 };
 setTimeout(()=>{
  $("cmpMonA").onchange=$("cmpMonB").onchange=drawMon;drawMon();
  const pick=sec=>{activeSection=sec;document.querySelectorAll("#sectionsNav .sec-btn").forEach(b=>b.classList.toggle("active",b.getAttribute("data-section")===sec));closeToolModal("smartBack");renderSectionContext();render()};
  $("tplEdu").onclick=()=>pick("education");
  $("tplWork").onclick=()=>pick("work");
  $("tplNat").onclick=()=>pick("national");
  $("tplAll").onclick=()=>pick("all");
 },0);
}

/* 5. مركز الإحصائيات الوطنية */
function renderSmartNatStats(){
 const host=$("stab-natstats");host.replaceChildren();
 const total=DATA.length,doc=DATA.filter(e=>e.sources&&e.sources.length).length;
 const wn=readWilayaNotes(),wCount=Object.values(wn).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0);
 const ceCount=readCommEvents().length;
 const grid=document.createElement("div");grid.className="data-grid";
 grid.innerHTML='<div class="data-box"><strong>'+total+'</strong><small>إجمالي السجلات (2025–2035)</small></div>'+
  '<div class="data-box"><strong>'+doc+'</strong><small>سجلات لها مصدر متحقق</small></div>'+
  '<div class="data-box"><strong>'+(total-doc)+'</strong><small>بانتظار التوثيق</small></div>'+
  '<div class="data-box"><strong>'+Object.keys(VERIFIED_SOURCE_LINKS).length+'</strong><small>جهات/مصادر رسمية</small></div>'+
  '<div class="data-box"><strong>'+wCount+'</strong><small>ملاحظات محلية بالولايات</small></div>'+
  '<div class="data-box"><strong>'+ceCount+'</strong><small>فعاليات محلية مضافة</small></div>';
 const srcNote=document.createElement("p");srcNote.className="honest-note";
 srcNote.textContent="مصدر الإحصائيات: قاعدة البيانات المضمنة (DATA) ومصفوفة المصادر الموثقة (VERIFIED_SOURCE_LINKS) بالإضافة إلى البيانات الشخصية المحفوظة على جهازك فقط.";
 host.append(grid,srcNote);
}

/* 6. الحسابات والخصوصية وإدارة البيانات المحلية */
function renderSmartPrivacy(){
 const host=$("stab-privacy");host.replaceChildren();
 const hn=document.createElement("p");hn.className="honest-note";
 hn.textContent="الحسابات الاختيارية والمزامنة السحابية بين الأجهزة تتطلب خادماً خلفياً وقاعدة بيانات ونظام مصادقة آمن؛ لذلك تُحفظ بياناتك الشخصية حالياً على هذا الجهاز فقط (خصوصية محلية 100%).";
 const grid=document.createElement("div");grid.className="data-grid";
 grid.innerHTML='<div class="data-box"><strong>'+readPersonalNotes().length+'</strong><small>ملاحظات شخصية</small></div>'+
  '<div class="data-box"><strong>'+readAgenda().length+'</strong><small>مواعيد الأجندة</small></div>'+
  '<div class="data-box"><strong>'+readTasks().length+'</strong><small>مهام التخطيط</small></div>'+
  '<div class="data-box"><strong>'+readCommEvents().length+'</strong><small>فعاليات محلية</small></div>'+
  '<div class="data-box"><strong>'+readReviewQueue().length+'</strong><small>اقتراحات مراجعة</small></div>'+
  '<div class="data-box"><strong>'+WILAYAS.length+'</strong><small>ولاية مدعومة محلياً</small></div>';
 const acts=document.createElement("div");acts.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
 const bExp=document.createElement("button");bExp.type="button";bExp.className="upcoming-more-btn";bExp.textContent="تصدير نسخة احتياطية كاملة (JSON)";bExp.onclick=exportBackupJSON;
 const bDel=document.createElement("button");bDel.type="button";bDel.className="chip-btn";bDel.style.cssText="border-color:#c62828;color:#a01c1c";bDel.textContent="مسح جميع بياناتي المحلية";
 bDel.onclick=()=>{
  if(!confirm("هل تريد مسح جميع الملاحظات والمواعيد والمهام والإعدادات الشخصية من هذا الجهاز؟"))return;
  [SETTINGS_KEY,NOTES_KEY,AGENDA_KEY,WILAYA_NOTES_KEY,TASKS_KEY,COMM_EVENTS_KEY,REVIEW_KEY,"algeria-cal-lang"].forEach(k=>{try{localStorage.removeItem(k)}catch(_){}});
  location.reload();
 };
 acts.append(bExp,bDel);
 host.append(hn,grid,acts);
}

/* زر «نسخ إلى التقويم الشخصي» داخل تفاصيل الحدث */
const _origOpenEventV2=openEvent;
openEvent=function(e){
 _origOpenEventV2(e);
 const body=$("modalbody");
 const btn=document.createElement("button");btn.type="button";btn.className="upcoming-more-btn";btn.style.marginTop="8px";
 btn.textContent="نسخ هذا الحدث إلى تقويمي الشخصي";
 btn.onclick=()=>{
  const ag=readAgenda();ag.push({date:e.date,title:e.title,type:"منسوخ من الرزنامة",id:Date.now()});
  ag.sort((a,b)=>a.date.localeCompare(b.date));saveAgenda(ag);renderDashboard();updateNotifBadge();
  showToast("تم نسخ الحدث إلى تقويمك الشخصي.");
 };
 body.append(btn);
};

/* التباين العالي + ربط التبويبات */
$("highContrastToggle").addEventListener("change",()=>{
 const on=$("highContrastToggle").checked;document.body.classList.toggle("high-contrast",on);
 const s=readCustomSettings();s.highContrast=on;try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(s))}catch(_){}
});
try{const s=readCustomSettings();if(s.highContrast){document.body.classList.add("high-contrast");$("highContrastToggle").checked=true}}catch(_){}

function switchSmartTab(name){
 document.querySelectorAll("#smartTabs .chip-btn").forEach(b=>b.classList.toggle("active",b.getAttribute("data-stab")===name));
 ["gov","planner","events","adv","natstats","privacy"].forEach(k=>{const el=$("stab-"+k);if(el)el.hidden=(k!==name)});
 if(name==="gov")renderSmartGov();
 if(name==="planner")renderSmartPlanner();
 if(name==="events")renderSmartEvents();
 if(name==="adv")renderSmartAdv();
 if(name==="natstats")renderSmartNatStats();
 if(name==="privacy")renderSmartPrivacy();
}
document.querySelectorAll("#smartTabs .chip-btn").forEach(b=>b.addEventListener("click",()=>switchSmartTab(b.getAttribute("data-stab"))));
$("openSmartBtn").addEventListener("click",()=>{switchSmartTab("gov");openToolModal("smartBack")});
$("smartClose").addEventListener("click",()=>closeToolModal("smartBack"));
$("smartDone").addEventListener("click",()=>closeToolModal("smartBack"));
$("smartBack").addEventListener("click",e=>{if(e.target===$("smartBack"))closeToolModal("smartBack")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeToolModal("smartBack")});

/* === مركز المعرفة والخدمات الذكية (v4) === */
const DND_KEY="algeria-calendar-dnd-v1";
const ALERT_LOG_KEY="algeria-calendar-alert-log-v1";
const TRIPS_KEY="algeria-calendar-trips-v1";
const PACK_KEY="algeria-calendar-pack-v1";
const STUDY_KEY="algeria-calendar-study-v1";

/* لوحة الوقت والتاريخ المباشرة */
function updateLiveClock(){
 const bar=$("liveClockBar");if(!bar)return;
 const now=new Date(),tIso=iso(now);
 const timeStr=now.toLocaleTimeString("ar-DZ",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
 const h=hijriText(tIso);
 bar.textContent="التوقيت المحلي: "+timeStr+" · "+dateText(tIso)+(h&&hijriEnabled?(" · "+h+" (تقديري)"):"");
}
updateLiveClock();setInterval(updateLiveClock,1000);

/* 1. مركز المعرفة */
function renderKbCenter(){
 const host=$("kbtab-kb");host.replaceChildren();
 host.innerHTML='<p class="honest-note">بطاقات مرجعية موجزة وموثقة المنهجية. الصور الأرشيفية عالية الدقة، والخرائط القديمة الممسوحة ضوئياً، وأرشيف الصحف التاريخية تتطلب استضافة وسائط خارجية (CMS/CDN) وليست مضمنة داخل ملف HTML واحد حفاظاً على سرعة التحميل.</p>';
 const items=[
  {t:"موسوعة الشخصيات التاريخية الجزائرية",b:"تضم أبرز رموز المقاومة والحركة الوطنية والعلم: الأمير عبد القادر، لالة فاطمة نسومر، الشيخ عبد الحميد بن باديس، العربي بن مهيدي، ديدوش مراد، حسيبة بن بوعلي، وغيرهم. المرجع الرسمي: وزارة المجاهدين وذوي الحقوق ووزارة الدفاع الوطني."},
  {t:"المعالم الأثرية والتراث العالمي (اليونسكو)",b:"أبرز المواقع الجزائرية المصنفة ضمن التراث العالمي لليونسكو: قلعة بني حماد، تيمقاد، جميلة، تيبازة، قصبة الجزائر، وادي مزاب، وطاسيلي ناجر."},
  {t:"سجل الإنجازات العلمية والفكرية",b:"من أعلام الفكر والعلم المرتبطين بتاريخ الجزائر: ابن خلدون (مقدمة علم الاجتماع)، ومالك بن نبي، والعلماء والباحثون المعاصرون في الطب والفيزياء والرياضيات."},
  {t:"الأكلات والحرف التقليدية الجزائرية",b:"الكسكس (المصنف كتراث غير مادي مشترك لدى اليونسكو)، الشخشوخة، الرشتة، المحاجب، الطاجين؛ ومن الحرف: صناعة الفخار، الزربية التقليدية، النحاس القسنطيني، الفضة القبائلية والتارقية."},
  {t:"اللهجات والتنوع الثقافي",b:"تجمع الجزائر تنوعاً لغوياً وثقافياً ثرياً بين اللغة العربية والأمازيغية بلهجاتها (القبائلية، الشاوية، المزابية، التارقية، الشنوية) والدارجة الجزائرية بتنوعها الجهوي."}
 ];
 items.forEach(it=>{
  const d=document.createElement("details");d.className="kb-card";d.open=(it===items[0]);
  d.innerHTML="<summary>"+esc(it.t)+"</summary><p>"+esc(it.b)+"</p>";
  host.append(d);
 });
}

/* 2. المتابعة والتنبيهات المتقدمة (عدم الإزعاج + ملخص أسبوعي/شهري + سجل التنبيهات) */
function readDnd(){try{return JSON.parse(localStorage.getItem(DND_KEY)||'{"enabled":false,"from":"22:00","to":"07:00"}')}catch(_){return {enabled:false,from:"22:00",to:"07:00"}}}
function renderKbFollow(){
 const host=$("kbtab-follow");host.replaceChildren();
 const dnd=readDnd(),tIso=iso(new Date());
 const wk=DATA.filter(e=>e.date>=tIso&&daysBetweenToday(e.date)<=7).length;
 const mo=DATA.filter(e=>e.date>=tIso&&daysBetweenToday(e.date)<=30).length;
 const sum=document.createElement("div");sum.className="data-grid";
 sum.innerHTML='<div class="data-box"><strong>'+wk+'</strong><small>ملخص الأسبوع القادم (7 أيام)</small></div><div class="data-box"><strong>'+mo+'</strong><small>ملخص الشهر القادم (30 يوماً)</small></div><div class="data-box"><strong>'+readPersonalNotes().length+'</strong><small>ملاحظات متابعة</small></div>';
 const dndBox=document.createElement("div");dndBox.className="src-center-card";
 dndBox.innerHTML='<h4>أوقات عدم الإزعاج (Do Not Disturb)</h4><div class="compare-pickers" style="margin-top:6px"><label><input type="checkbox" id="dndToggle"'+(dnd.enabled?" checked":"")+'> تفعيل</label><label>من: <input type="time" id="dndFrom" value="'+esc(dnd.from)+'"></label><label>إلى: <input type="time" id="dndTo" value="'+esc(dnd.to)+'"></label><button type="button" class="chip-btn" id="dndSave">حفظ</button></div>';
 const log=JSON.parse(localStorage.getItem(ALERT_LOG_KEY)||"[]");
 const logBox=document.createElement("div");logBox.className="src-center-card";
 logBox.innerHTML='<h4>سجل التنبيهات ('+log.length+')</h4>'+(log.length?log.slice(0,8).map(l=>"<p>• "+esc(l)+"</p>").join(""):"<p>لا توجد تنبيهات مسجلة بعد.</p>")+'<button type="button" class="chip-btn" id="clearAlertLog" style="margin-top:6px">مسح السجل</button>';
 host.append(sum,dndBox,logBox);
 setTimeout(()=>{
  if($("dndSave"))$("dndSave").onclick=()=>{
   localStorage.setItem(DND_KEY,JSON.stringify({enabled:$("dndToggle").checked,from:$("dndFrom").value,to:$("dndTo").value}));
   showToast("تم حفظ إعدادات عدم الإزعاج.");
  };
  if($("clearAlertLog"))$("clearAlertLog").onclick=()=>{localStorage.removeItem(ALERT_LOG_KEY);renderKbFollow()};
 },0);
}

/* 3. السفر والسياحة (مخطط رحلات مربوط بالمناسبات + قائمة تجهيزات) */
function renderKbTravel(){
 const host=$("kbtab-travel");host.replaceChildren();
 const form=document.createElement("form");form.className="agenda-form";
 form.innerHTML='<input type="date" id="trFrom" required><input type="date" id="trTo" required><select id="trWilaya">'+WILAYAS.map((w,i)=>'<option value="'+w+'">'+String(i+1).padStart(2,"0")+" · "+w+'</option>').join("")+'</select><button type="submit">إضافة رحلة</button>';
 form.addEventListener("submit",ev=>{
  ev.preventDefault();
  const a=$("trFrom").value,b=$("trTo").value,w=$("trWilaya").value;
  if(!a||!b||a>b){showToast("تحقق من تواريخ الرحلة.");return}
  const arr=JSON.parse(localStorage.getItem(TRIPS_KEY)||"[]");
  arr.unshift({id:Date.now(),from:a,to:b,wilaya:w});localStorage.setItem(TRIPS_KEY,JSON.stringify(arr));
  renderKbTravel();showToast("تمت إضافة الرحلة.");
 });
 const tripsBox=document.createElement("div");tripsBox.style.cssText="display:grid;gap:7px";
 const trips=JSON.parse(localStorage.getItem(TRIPS_KEY)||"[]");
 if(!trips.length){tripsBox.innerHTML='<p class="note">لم تُضف رحلات بعد. اختر وجهة وتواريخ لعرض المناسبات المتزامنة معها.</p>'}
 else trips.forEach(tr=>{
  const ov=DATA.filter(e=>e.date>=tr.from&&e.date<=tr.to&&/الأعياد|العطل|الوطنية|الثقافية/.test(e.category||""));
  const c=document.createElement("div");c.className="src-center-card";
  c.innerHTML="<h4>رحلة إلى "+esc(tr.wilaya)+" ("+esc(dateText(tr.from))+" → "+esc(dateText(tr.to))+")</h4>"+
   "<p>المناسبات/العطل المتزامنة مع الرحلة: "+(ov.length?ov.slice(0,4).map(e=>esc(e.title)).join(" · "):"لا توجد")+"</p>";
  const del=document.createElement("button");del.type="button";del.className="chip-btn";del.textContent="حذف";
  del.onclick=()=>{const arr=JSON.parse(localStorage.getItem(TRIPS_KEY)||"[]").filter(x=>x.id!==tr.id);localStorage.setItem(TRIPS_KEY,JSON.stringify(arr));renderKbTravel()};
  c.append(del);tripsBox.append(c);
 });
 // قائمة تجهيزات الرحلات
 const packDefaults=["وثائق الهوية","شاحن وهاتف","أدوية شخصية","ملابس مناسبة للطقس","مياه ووجبة خفيفة"];
 const packState=JSON.parse(localStorage.getItem(PACK_KEY)||"{}");
 const packBox=document.createElement("div");packBox.className="src-center-card";
 packBox.innerHTML="<h4>قائمة تجهيزات الرحلات</h4>";
 packDefaults.forEach(item=>{
  const row=document.createElement("label");row.className="pack-row";
  const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!packState[item];
  cb.onchange=()=>{const st=JSON.parse(localStorage.getItem(PACK_KEY)||"{}");st[item]=cb.checked;localStorage.setItem(PACK_KEY,JSON.stringify(st))};
  row.append(cb,document.createTextNode(item));packBox.append(row);
 });
 host.append(form,tripsBox,packBox);
}

/* 4. التعليم والأطوار + جدول المراجعة */
function renderKbEdu(){
 const host=$("kbtab-edu");host.replaceChildren();
 const bar=document.createElement("div");bar.style.cssText="display:flex;flex-wrap:wrap;gap:6px";
 const out=document.createElement("div");out.style.cssText="display:grid;gap:6px";
 const stages=[["التعليم الابتدائي",/ابتدائي|تقييم المكتسبات/],["التعليم المتوسط",/متوسط|BEM/],["التعليم الثانوي",/ثانوي|بكالوريا|BAC/],["التربية التحضيرية",/تحضيري/]];
 const showStage=(lbl,re)=>{
  const list=DATA.filter(e=>re.test((e.title||"")+" "+(e.category||""))).slice(0,25);
  out.innerHTML="<h4 style='margin:4px 0;color:var(--green)'>"+esc(lbl)+" (أبرز "+list.length+" سجل)</h4>"+list.map(e=>"<div class='pack-row'><strong>"+esc(dateText(e.date))+"</strong> — "+esc(e.title)+"</div>").join("");
 };
 stages.forEach(([lbl,re],i)=>{
  const b=document.createElement("button");b.type="button";b.className="chip-btn"+(i===0?" active":"");b.textContent=lbl;
  b.onclick=()=>{bar.querySelectorAll(".chip-btn").forEach(x=>x.classList.toggle("active",x===b));showStage(lbl,re)};
  bar.append(b);
 });
 const stBox=document.createElement("div");stBox.className="personal-note-box";
 stBox.innerHTML='<h4>جدول المراجعة الشخصي</h4><form id="studyForm" class="agenda-form" style="grid-template-columns:120px 1fr auto"><input type="text" id="stDay" placeholder="اليوم (مثلاً الأحد)" required><input type="text" id="stSub" placeholder="المادة / الدرس..." required><button type="submit">إضافة</button></form><div id="studyList"></div>';
 const note=document.createElement("p");note.className="honest-note";
 note.textContent="رزنامة الجامعات والمنح الرسمية تختلف حسب كل جامعة وموسم، ولا تُدرج دون بلاغات رسمية معتمدة.";
 host.append(bar,out,stBox,note);
 showStage(stages[0][0],stages[0][1]);
 const drawStudy=()=>{
  const list=JSON.parse(localStorage.getItem(STUDY_KEY)||"[]");const sl=$("studyList");if(!sl)return;
  sl.innerHTML=list.map((it,idx)=>'<div class="pack-row" style="justify-content:space-between"><span><strong>'+esc(it.day)+'</strong>: '+esc(it.sub)+'</span><button type="button" class="chip-btn" data-sdel="'+idx+'">حذف</button></div>').join("")||'<p class="note">لا توجد حصص مراجعة بعد.</p>';
  sl.querySelectorAll("[data-sdel]").forEach(b=>b.onclick=()=>{const a=JSON.parse(localStorage.getItem(STUDY_KEY)||"[]");a.splice(Number(b.getAttribute("data-sdel")),1);localStorage.setItem(STUDY_KEY,JSON.stringify(a));drawStudy()});
 };
 setTimeout(()=>{
  const sf=$("studyForm");if(sf)sf.onsubmit=ev=>{
   ev.preventDefault();const a=JSON.parse(localStorage.getItem(STUDY_KEY)||"[]");
   a.push({day:$("stDay").value.trim(),sub:$("stSub").value.trim()});localStorage.setItem(STUDY_KEY,JSON.stringify(a));
   $("stSub").value="";drawStudy();
  };drawStudy();
 },0);
}

/* 5. مراقبة جودة البيانات (فحص حقيقي لقاعدة DATA) */
function renderKbQuality(){
 const host=$("kbtab-quality");host.replaceChildren();
 const seen=new Map(),dups=[],byDate=new Map();
 DATA.forEach(e=>{
  const k=e.date+"||"+(e.title||"").trim();
  seen.set(k,(seen.get(k)||0)+1);
  if(seen.get(k)===2)dups.push(e);
  byDate.set(e.date,(byDate.get(e.date)||0)+1);
 });
 const heavyDates=[...byDate.entries()].filter(([,c])=>c>=6).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const tIso=iso(new Date());
 const pastCnt=DATA.filter(e=>e.date<tIso).length;
 const pendingCnt=DATA.filter(e=>!(e.sources&&e.sources.length)).length;
 const grid=document.createElement("div");grid.className="data-grid";
 grid.innerHTML='<div class="data-box"><strong>'+dups.length+'</strong><small>سجلات متكررة (نفس اليوم والعنوان)</small></div>'+
  '<div class="data-box"><strong>'+pastCnt+'</strong><small>أحداث سابقة (مؤرشفة زمنياً)</small></div>'+
  '<div class="data-box"><strong>'+pendingCnt+'</strong><small>سجلات بانتظار مصدر</small></div>';
 const details=document.createElement("div");details.style.cssText="display:grid;gap:6px";
 if(dups.length){details.innerHTML+=dups.slice(0,5).map(d=>'<div class="dq-item"><strong>تكرار: '+esc(d.date)+'</strong>'+esc(d.title)+'</div>').join("")}
 if(heavyDates.length){details.innerHTML+=heavyDates.map(([dt,c])=>'<div class="dq-item"><strong>كثافة عالية: '+esc(dateText(dt))+'</strong>'+c+' أحداث مسجلة في نفس اليوم</div>').join("")}
 const hn=document.createElement("p");hn.className="honest-note";
 hn.textContent="فحص سلامة الروابط الخارجية (HTTP 200/404) تلقائياً لا يمكن تنفيذه من المتصفح وحده بسبب قيود CORS، ويتطلب أداة فحص على الخادم.";
 host.append(grid,details,hn);
}

/* 6. مولد التقارير والأسئلة الشائعة */
function renderKbUx(){
 const host=$("kbtab-ux");host.replaceChildren();
 const y=current.getFullYear(),m=current.getMonth();
 const rep=document.createElement("div");rep.className="src-center-card";
 rep.innerHTML='<h4>مولد تقارير شهرية وسنوية</h4><p>تصدير تقرير نصي منظم (CSV/TXT) جاهز للمراجعة أو المشاركة.</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="upcoming-more-btn" id="genYearCsv">تصدير تقرير سنة '+y+' (CSV)</button><button type="button" class="chip-btn" id="genMonthCsv">تصدير تقرير '+M[m]+' '+y+' (CSV)</button></div>';
 const faq=document.createElement("div");faq.style.cssText="display:grid;gap:6px";
 [
  ["هل تواريخ المناسبات الدينية المستقبلية نهائية؟","لا؛ جميع التواريخ الهجرية والدينية المستقبلية تقديرية وحسابية، ويجب اعتماد البلاغ الرسمي للجنة الأهلة ووزارة الشؤون الدينية والأوقاف."],
  ["هل تُحفظ ملاحظاتي ومواعيدي على الإنترنت؟","تُحفظ محلياً على جهازك فقط (localStorage) لحماية خصوصيتك، ويمكنك تصدير نسخة احتياطية JSON واستعادتها في أي وقت."],
  ["كيف أُثبّت الرزنامة كتطبيق PWA يعمل دون إنترنت؟","ارفع ملف HTML مع manifest.json وsw.js والأيقونات على استضافة HTTPS أو localhost، وسيظهر خيار التثبيت في المتصفح تلقائياً."]
 ].forEach(([q,a])=>{const d=document.createElement("details");d.className="kb-card";d.innerHTML="<summary>"+esc(q)+"</summary><p>"+esc(a)+"</p>";faq.append(d)});
 host.append(rep,faq);
 const dlCsv=(rows,name)=>{
  const csv="\uFEFFالتاريخ,العنوان,التصنيف,حالة التوثيق\r\n"+rows.map(e=>[e.date,'"'+String(e.title||"").replace(/"/g,'""')+'"','"'+String(e.category||"").replace(/"/g,'""')+'"',(e.sources&&e.sources.length?"موثق":"بانتظار التوثيق")].join(",")).join("\r\n");
  saveBlobFile(new Blob([csv],{type:"text/csv;charset=utf-8"}),name);
  showToast("تم تنزيل التقرير: "+name);
 };
 setTimeout(()=>{
  if($("genYearCsv"))$("genYearCsv").onclick=()=>dlCsv(DATA.filter(e=>e.date.startsWith(y+"-")),"Algeria_Calendar_Report_"+y+".csv");
  if($("genMonthCsv"))$("genMonthCsv").onclick=()=>dlCsv(DATA.filter(e=>e.date.startsWith(y+"-"+String(m+1).padStart(2,"0"))),"Algeria_Calendar_Report_"+y+"_"+String(m+1).padStart(2,"0")+".csv");
 },0);
}

function switchKbTab(name){
 document.querySelectorAll("#kbTabs .chip-btn").forEach(b=>b.classList.toggle("active",b.getAttribute("data-kbtab")===name));
 ["kb","follow","travel","edu","quality","ux"].forEach(k=>{const el=$("kbtab-"+k);if(el)el.hidden=(k!==name)});
 if(name==="kb")renderKbCenter();
 if(name==="follow")renderKbFollow();
 if(name==="travel")renderKbTravel();
 if(name==="edu")renderKbEdu();
 if(name==="quality")renderKbQuality();
 if(name==="ux")renderKbUx();
}
document.querySelectorAll("#kbTabs .chip-btn").forEach(b=>b.addEventListener("click",()=>switchKbTab(b.getAttribute("data-kbtab"))));
$("openKnowledgeBtn").addEventListener("click",()=>{switchKbTab("kb");openToolModal("knowledgeBack")});
$("knowledgeClose").addEventListener("click",()=>closeToolModal("knowledgeBack"));
$("knowledgeDone").addEventListener("click",()=>closeToolModal("knowledgeBack"));
$("knowledgeBack").addEventListener("click",e=>{if(e.target===$("knowledgeBack"))closeToolModal("knowledgeBack")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeToolModal("knowledgeBack")});





/* === V5: المنصة الوطنية الشاملة === */
(function(){
  const NAT_FAIRS_KEY="algeria-calendar-nat-fairs-v5";
  const NAT_PRO_TASKS_KEY="algeria-calendar-nat-pro-tasks-v5";
  const NAT_CMS_KEY="algeria-calendar-nat-cms-v5";
  const NAT_AUDIT_KEY="algeria-calendar-nat-audit-v5";
  const NAT_SNAP_KEY="algeria-calendar-nat-snap-v5";

  const ALL_LOCAL_KEYS=[
    typeof SETTINGS_KEY!=="undefined"?SETTINGS_KEY:"algeria-calendar-phase5-settings-v1",
    typeof NOTES_KEY!=="undefined"?NOTES_KEY:"algeria-calendar-personal-notes-v1",
    typeof AGENDA_KEY!=="undefined"?AGENDA_KEY:"algeria-calendar-agenda-v1",
    typeof WILAYA_NOTES_KEY!=="undefined"?WILAYA_NOTES_KEY:"algeria-calendar-wilaya-notes-v1",
    typeof REVIEW_KEY!=="undefined"?REVIEW_KEY:"algeria-calendar-review-queue-v1",
    typeof TASKS_KEY!=="undefined"?TASKS_KEY:"algeria-calendar-tasks-v1",
    typeof COMM_EVENTS_KEY!=="undefined"?COMM_EVENTS_KEY:"algeria-calendar-community-events-v1",
    NAT_FAIRS_KEY,NAT_PRO_TASKS_KEY,NAT_CMS_KEY,NAT_AUDIT_KEY
  ];

  const MONTHS_AR=["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const SEASONS_DZ=[
    {name:"الشتاء",period:"ديسمبر – فيفري",desc:"موسم الأمطار والغراسة الشتوية، التخطيط للسنة الدراسية الجديدة وبداية التحضيرات للأنشطة الثقافية والصحراوية السياحية.",tag:"تقديري / موسمي"},
    {name:"الربيع",period:"مارس – ماي",desc:"ذروة الرحلات الداخلية، المهرجانات الربيعية، حملات التشجير والبيئة، والتحضيرات للامتحانات الفصلية والرسمية.",tag:"تقديري / موسمي"},
    {name:"الصيف",period:"جوان – أوت",desc:"العطلة الصيفية، الموسم السياحي الساحلي، الحصاد الزراعي، وموسم الأعراس والمعارض الصيفية.",tag:"تقديري / موسمي"},
    {name:"الخريف",period:"سبتمبر – نوفمبر",desc:"الدخول المدرسي والجامعي، موسم جني التمور والزيتون، استئناف النشاط الجمعوي والمهني، والصالونات الوطنية.",tag:"تقديري / موسمي"}
  ];

  const PRO_META={
    teacher:{label:"المعلمون",kw:/دخول|مدرس|عطل|اختبار|امتحان|تكوين|فصل|ترب/i},
    student:{label:"الطلبة",kw:/امتحان|بكالوري|متوسط|اختبار|دخول|تسجيل|جامع|عطل|منح/i},
    employee:{label:"الموظفون",kw:/عطل|عيد|رسم|رأس السنة|استقلال|ثور|عمال|شغل|ماي/i},
    researcher:{label:"الباحثون",kw:/علم|تاريخ|مؤتمر|يوم|بيئ|صحة|ثقاف|وطن|ذاكر/i},
    ngo:{label:"الجمعيات",kw:/بيئ|شجر|مرأ|طفل|تطوع|صح|وطن|إنسان|معاق/i},
    business:{label:"أصحاب المؤسسات",kw:/عطل|رسم|عمال|اقتصاد|سنة|معرض|عيد/i}
  };

  function jLoad(k,def){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v===null?def:v}catch(_){return def}}
  function jSave(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}}
  function evDate(e){return e.start||e.date||""}
  function evTitle(e){return e.title||e.name||""}
  function evCat(e){return e.category||e.type||"عام"}
  function evOfficial(e){
    const s=String(e.status||e.verification||"").toLowerCase();
    return s.includes("مؤكد")||s.includes("رسم")||s.includes("official")||Boolean(e.source_url||e.url);
  }
  function addAudit(action,detail){
    const log=jLoad(NAT_AUDIT_KEY,[]);
    log.unshift({at:new Date().toISOString(),action,detail});
    jSave(NAT_AUDIT_KEY,log.slice(0,80));
  }
  function downloadBlob(content,filename,mime){
    const blob=new Blob([content],{type:mime});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;a.download=filename;document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},400);
  }
  function astroSeasons(year){
    // Meeus approximate equinox/solstice day calculation (estimate only, ±1 day)
    const y=(year-2000)/1000;
    const j2d=jd=>{
      const Z=Math.floor(jd+0.5),A=Z<2299161?Z:Z+1+Math.floor((Z-1867216.25)/36524.25)-Math.floor(Math.floor((Z-1867216.25)/36524.25)/4);
      const B=A+1524,C=Math.floor((B-122.1)/365.25),D=Math.floor(365.25*C),E=Math.floor((B-D)/30.6001);
      const day=B-D-Math.floor(30.6001*E);
      const mon=E<14?E-1:E-13;
      const yr=mon>2?C-4716:C-4715;
      return `${yr}-${String(mon).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    };
    const jdeSpring=2451623.80984+365242.37404*y+0.05169*y*y;
    const jdeSummer=2451716.56767+365241.62603*y+0.00325*y*y;
    const jdeAutumn=2451810.21715+365242.01767*y-0.11575*y*y;
    const jdeWinter=2451900.05952+365242.74049*y-0.06223*y*y;
    return [
      {name:"الاعتدال الربيعي",date:j2d(jdeSpring),season:"بداية فصل الربيع فلكياً"},
      {name:"الانقلاب الصيفي",date:j2d(jdeSummer),season:"أطول نهار في السنة وبداية الصيف"},
      {name:"الاعتدال الخريفي",date:j2d(jdeAutumn),season:"تساوي الليل والنهار وبداية الخريف"},
      {name:"الانقلاب الشتوي",date:j2d(jdeWinter),season:"أقصر نهار في السنة وبداية الشتاء"}
    ];
  }

  function populateSelects(){
    const years=[...new Set(DATA.map(e=>evDate(e).slice(0,4)).filter(Boolean))].sort();
    ["natLifeYear","natAstroYear","natRepYear"].forEach(id=>{
      const sel=$(id);if(!sel||sel.options.length)return;
      if(id==="natLifeYear"||id==="natRepYear"){const o=document.createElement("option");o.value="all";o.textContent="كل السنوات (2025–2035)";sel.appendChild(o)}
      years.forEach(y=>{const o=document.createElement("option");o.value=y;o.textContent=y;if(y==="2026"&&id==="natAstroYear")o.selected=true;sel.appendChild(o)});
    });
    const wList=typeof WILAYAS!=="undefined"?WILAYAS:[];
    ["natFairWilaya","natWeatherWilaya"].forEach(id=>{
      const sel=$(id);if(!sel||sel.options.length)return;
      wList.forEach((w,i)=>{const o=document.createElement("option");o.value=String(i+1).padStart(2,"0");o.textContent=`${String(i+1).padStart(2,"0")} - ${w}`;sel.appendChild(o)});
    });
    ["natMemMonth","natRepMonth"].forEach(id=>{
      const sel=$(id);if(!sel||sel.options.length>1)return;
      MONTHS_AR.forEach((m,i)=>{const o=document.createElement("option");o.value=String(i+1).padStart(2,"0");o.textContent=`${i+1} - ${m}`;sel.appendChild(o)});
      if(id==="natMemMonth")sel.value=String(new Date().getMonth()+1).padStart(2,"0");
    });
    const md=$("natMemDay");
    if(md&&md.options.length<=1){for(let d=1;d<=31;d++){const o=document.createElement("option");o.value=String(d).padStart(2,"0");o.textContent=`يوم ${d}`;md.appendChild(o)}}
    const rc=$("natRepCat");
    if(rc&&rc.options.length<=1){
      [...new Set(DATA.map(evCat))].sort().forEach(c=>{const o=document.createElement("option");o.value=c;o.textContent=c;rc.appendChild(o)});
    }
  }

  function renderLife(){
    const yr=$("natLifeYear").value,kind=$("natLifeKind").value,q=normalizeSearch($("natLifeSearch").value);
    const list=DATA.filter(e=>{
      const d=evDate(e);if(yr!=="all"&&!d.startsWith(yr))return false;
      const t=evTitle(e)+" "+evCat(e);
      const isNat=/وطن|ثور|استقلال|شهيد|حري|ذاكر|مجاهد/.test(t);
      const isAwr=/عالم|دول|يوم |بيئ|صح|مرأ|طفل|معل|لغ|تراث|كتاب|شجر/.test(t);
      if(kind==="national"&&!isNat)return false;
      if(kind==="awareness"&&!isAwr)return false;
      if(kind==="all"&&!isNat&&!isAwr)return false;
      if(q&&!normalizeSearch(t).includes(q))return false;
      return true;
    }).sort((a,b)=>evDate(a).localeCompare(evDate(b))).slice(0,80);
    $("natLifeList").innerHTML=list.length?list.map(e=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(evTitle(e))}</span><span class="nat-badge nat-badge-off">${esc(evDate(e))}</span></div><div class="nat-item-meta">${esc(evCat(e))}</div></div>`).join(""):`<div class="nat-item">لا توجد نتائج مطابقة.</div>`;
    $("natSeasonsCards").innerHTML=SEASONS_DZ.map(s=>`<div class="nat-card"><h4>${esc(s.name)} <span class="nat-badge nat-badge-est">${esc(s.tag)}</span></h4><p><strong>${esc(s.period)}</strong></p><p>${esc(s.desc)}</p></div>`).join("");
    renderFairs();
  }

  function renderFairs(){
    const items=jLoad(NAT_FAIRS_KEY,[]);
    $("natFairList").innerHTML=items.length?items.map((it,i)=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(it.title)}</span><button type="button" class="chip-btn" data-delfair="${i}">حذف</button></div><div class="nat-item-meta">${esc(it.date||"بدون تاريخ")} · ${esc(it.cat)} · ولاية ${esc(it.wilaya)}</div></div>`).join(""):`<div class="nat-item">لا توجد معارض أو حملات مضافة محلياً بعد. أضف فعاليتك أعلاه لتُحفظ على جهازك.</div>`;
    $("natFairList").querySelectorAll("[data-delfair]").forEach(b=>b.addEventListener("click",()=>{
      const arr=jLoad(NAT_FAIRS_KEY,[]);arr.splice(Number(b.getAttribute("data-delfair")),1);jSave(NAT_FAIRS_KEY,arr);renderFairs();
    }));
  }

  function renderMemory(){
    const m=$("natMemMonth").value,d=$("natMemDay").value,q=normalizeSearch($("natMemQuery").value);
    const items=DATA.filter(e=>{
      const dt=evDate(e);if(dt.length<10)return false;
      if(m&&dt.slice(5,7)!==m)return false;
      if(d!=="0"&&dt.slice(8,10)!==d)return false;
      const t=evTitle(e)+" "+evCat(e)+" "+(e.description||"");
      const isHist=/وطن|تاريخ|ثور|استقلال|شهيد|ذاكر|مقاوم|معرك|فاتح|5 جويلية|1 نوفمبر|19 مارس|8 ماي|17 أكتوبر/.test(t);
      if(!isHist&&!q)return false;
      if(q&&!normalizeSearch(t).includes(q))return false;
      return true;
    }).sort((a,b)=>evDate(a).localeCompare(evDate(b))).slice(0,60);
    $("natMemList").innerHTML=items.length?items.map(e=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(evTitle(e))}</span><span class="nat-badge nat-badge-off">${esc(evDate(e))}</span></div><div class="nat-item-meta">${esc(evCat(e))}${e.source_url?` · <a href="${esc(e.source_url)}" target="_blank" rel="noopener noreferrer">المصدر</a>`:""}</div></div>`).join(""):`<div class="nat-item">لا توجد أحداث ذاكرة وطنية مطابقة لهذا الشهر/اليوم.</div>`;
  }

  function renderWeather(){
    const y=Number($("natAstroYear").value)||2026;
    const astro=astroSeasons(y);
    $("natAstroGrid").innerHTML=astro.map(a=>`<div class="nat-card"><h4>${esc(a.name)}</h4><p><strong>${esc(a.date)}</strong> <span class="nat-badge nat-badge-est">تقديري فلكياً</span></p><p>${esc(a.season)}</p></div>`).join("");
    const env=DATA.filter(e=>/بيئ|مناخ|شجر|ماء|غاب|صحراء|تصحر|أرض|تنوع|طاقة/.test(evTitle(e)+" "+evCat(e))).slice(0,50);
    $("natEnvList").innerHTML=env.length?env.map(e=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(evTitle(e))}</span><span class="nat-badge nat-badge-off">${esc(evDate(e))}</span></div><div class="nat-item-meta">${esc(evCat(e))}</div></div>`).join(""):`<div class="nat-item">لم يُعثر على أيام بيئية مطابقة.</div>`;
  }

  let activePro="teacher";
  function renderPro(){
    const meta=PRO_META[activePro]||PRO_META.teacher;
    $("natProTitle").textContent=`أحداث ذات صلة: ${meta.label}`;
    const evs=DATA.filter(e=>meta.kw.test(evTitle(e)+" "+evCat(e))).slice(0,30);
    $("natProEvents").innerHTML=evs.length?evs.map(e=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(evTitle(e))}</span><span class="nat-badge nat-badge-off">${esc(evDate(e))}</span></div><div class="nat-item-meta">${esc(evCat(e))}</div></div>`).join(""):`<div class="nat-item">لا توجد أحداث مطابقة.</div>`;
    const allTasks=jLoad(NAT_PRO_TASKS_KEY,{});
    const tasks=allTasks[activePro]||[];
    $("natProTasks").innerHTML=tasks.length?tasks.map((t,i)=>`<div class="nat-item"><div class="nat-item-head"><span><input type="checkbox" ${t.done?"checked":""} data-togglepro="${i}"> ${esc(t.text)}</span><button type="button" class="chip-btn" data-delpro="${i}">حذف</button></div><div class="nat-item-meta">${esc(t.date||"بدون تاريخ")}</div></div>`).join(""):`<div class="nat-item">لا توجد مهام مضافة لفئة ${esc(meta.label)} بعد.</div>`;
    $("natProTasks").querySelectorAll("[data-delpro]").forEach(b=>b.addEventListener("click",()=>{
      const m=jLoad(NAT_PRO_TASKS_KEY,{});(m[activePro]||[]).splice(Number(b.getAttribute("data-delpro")),1);jSave(NAT_PRO_TASKS_KEY,m);renderPro();
    }));
    $("natProTasks").querySelectorAll("[data-togglepro]").forEach(c=>c.addEventListener("change",()=>{
      const m=jLoad(NAT_PRO_TASKS_KEY,{});const idx=Number(c.getAttribute("data-togglepro"));if(m[activePro]&&m[activePro][idx]){m[activePro][idx].done=c.checked;jSave(NAT_PRO_TASKS_KEY,m)}
    }));
  }

  function filteredReport(){
    const yr=$("natRepYear").value,mo=$("natRepMonth").value,cat=$("natRepCat").value;
    return DATA.filter(e=>{
      const d=evDate(e);
      if(yr!=="all"&&!d.startsWith(yr))return false;
      if(mo!=="0"&&d.slice(5,7)!==mo)return false;
      if(cat!=="all"&&evCat(e)!==cat)return false;
      return true;
    }).sort((a,b)=>evDate(a).localeCompare(evDate(b)));
  }
  function renderReports(){
    const rows=filteredReport();
    const off=rows.filter(evOfficial).length;
    const est=rows.length-off;
    const srcCount=typeof VERIFIED_SOURCE_LINKS!=="undefined"?Object.keys(VERIFIED_SOURCE_LINKS).length:0;
    $("natRepKpi").innerHTML=`
      <div class="nat-kpi-box"><strong>${rows.length}</strong><span>إجمالي الأحداث</span></div>
      <div class="nat-kpi-box"><strong>${off}</strong><span>رسمية/بمصدر</span></div>
      <div class="nat-kpi-box"><strong>${est}</strong><span>أخرى/تقديرية</span></div>
      <div class="nat-kpi-box"><strong>${srcCount}</strong><span>مصادر موثقة</span></div>`;
    const tb=$("natRepTable").querySelector("tbody");
    tb.innerHTML=rows.slice(0,120).map(e=>`<tr><td>${esc(evDate(e))}</td><td>${esc(evTitle(e))}</td><td>${esc(evCat(e))}</td><td>${evOfficial(e)?"موثق":"تقديري/عام"}</td></tr>`).join("");
  }

  function buildReportCsv(rows){
    const q=s=>`"${String(s||"").replace(/"/g,'""')}"`;
    return "\uFEFFDate,Title,Category,Status\n"+rows.map(e=>[evDate(e),evTitle(e),evCat(e),evOfficial(e)?"official":"estimated"].map(q).join(",")).join("\n");
  }
  function buildReportIcs(rows){
    const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Algeria Calendar Platform v5//AR","CALSCALE:GREGORIAN"];
    rows.slice(0,500).forEach((e,i)=>{
      const d=evDate(e).replace(/-/g,"");if(d.length!==8)return;
      lines.push("BEGIN:VEVENT",`UID:dz-cal-v5-${i}-${d}@local`,`DTSTART;VALUE=DATE:${d}`,`SUMMARY:${evTitle(e).replace(/\r?\n/g," ")}`,`CATEGORIES:${evCat(e).replace(/\r?\n/g," ")}`,"END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }
  function buildReportHtml(rows){
    const tr=rows.map(e=>`<tr><td>${esc(evDate(e))}</td><td>${esc(evTitle(e))}</td><td>${esc(evCat(e))}</td></tr>`).join("");
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير الرزنامة الجزائرية</title><style>body{font-family:Tahoma,Arial,sans-serif;padding:24px;line-height:1.6}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #ddd;padding:7px;text-align:right}th{background:#f0f6f3}
</style></head><body><h1>تقرير الرزنامة الجزائرية (${rows.length} حدث)</h1><p>تم التوليد محلياً من المنصة الوطنية الشاملة.</p><table><thead><tr><th>التاريخ</th><th>الحدث</th><th>التصنيف</th></tr></thead><tbody>${tr}</tbody></table>



</body></html>`;
  }

  function nlpSearch(raw){
    const q=normalizeSearch(raw||"");
    if(!q)return [];
    const ym=q.match(/\b(202[5-9]|203[0-5])\b/);
    const yr=ym?ym[1]:"";
    const monthNames=[["جانفي","يناير","01"],["فيفري","فبراير","02"],["مارس","03"],["افريل","أبريل","04"],["ماي","مايو","05"],["جوان","يونيو","06"],["جويلية","يوليو","07"],["اوت","أغسطس","08"],["سبتمبر","09"],["اكتوبر","أكتوبر","10"],["نوفمبر","11"],["ديسمبر","12"]];
    let mo="";
    for(const arr of monthNames){if(arr.slice(0,-1).some(w=>q.includes(normalizeSearch(w)))){mo=arr[arr.length-1];break}}
    const intentHoliday=/عطل|عيد|رسم|إجاز/.test(q);
    const intentEdu=/امتحان|بكالور|مدرس|دخول|اختبار|فصل/.test(q);
    const intentRel=/رمضان|فطر|أضح|اضح|مولد|هجر|عاشور|دين/.test(q);
    const intentNat=/ثور|استقلال|وطن|شهيد|1 نوفمبر|5 جويل/.test(q);
    const stop=/202[5-9]|203[0-5]|عطل|عيد|رسم|إجاز|امتحان|بكالور|مدرس|دخول|اختبار|فصل|رمضان|دين|ثور|وطن|جانفي|يناير|فيفري|فبراير|مارس|افريل|أبريل|ماي|مايو|جوان|يونيو|جويلية|يوليو|اوت|أغسطس|سبتمبر|اكتوبر|أكتوبر|نوفمبر|ديسمبر|في|من|على|عن|كل|ال|اعطني|ابحث/g;
    const leftover=q.replace(stop," ").trim();
    return DATA.filter(e=>{
      const d=evDate(e);
      if(yr&&!d.startsWith(yr))return false;
      if(mo&&d.slice(5,7)!==mo)return false;
      const t=normalizeSearch(evTitle(e)+" "+evCat(e));
      if(intentHoliday&&!/عطل|عيد|رسم|إجاز/.test(t))return false;
      if(intentEdu&&!/امتحان|بكالور|مدرس|دخول|اختبار|فصل/.test(t))return false;
      if(intentRel&&!/رمضان|فطر|اضح|مولد|هجر|عاشور|دين/.test(t))return false;
      if(intentNat&&!/ثور|استقلال|وطن|شهيد/.test(t))return false;
      if(leftover&&leftover.length>=2&&!t.includes(leftover))return false;
      return true;
    }).sort((a,b)=>evDate(a).localeCompare(evDate(b))).slice(0,50);
  }

  function renderSuggestions(){
    const checked=[...$("natInterests").querySelectorAll("input:checked")].map(x=>x.value);
    const today=new Date().toISOString().slice(0,10);
    const list=DATA.filter(e=>{
      if(evDate(e)<today)return false;
      const t=evTitle(e)+" "+evCat(e);
      return (checked.includes("official")&&/عطل|رسم|رأس السنة/.test(t))||
             (checked.includes("religious")&&/رمضان|عيد|مولد|هجر|عاشور/.test(t))||
             (checked.includes("edu")&&/مدرس|امتحان|بكالور|دخول|فصل/.test(t))||
             (checked.includes("national")&&/وطن|استقلال|ثور|شهيد/.test(t))||
             (checked.includes("env")&&/بيئ|شجر|ماء|مناخ/.test(t));
    }).sort((a,b)=>evDate(a).localeCompare(evDate(b))).slice(0,20);
    $("natSuggestList").innerHTML=list.length?list.map(e=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(evTitle(e))}</span><span class="nat-badge nat-badge-off">${esc(evDate(e))}</span></div></div>`).join(""):`<div class="nat-item">اختر اهتماماً واحداً على الأقل.</div>`;
  }

  function detectConflicts(){
    const agenda=jLoad(typeof AGENDA_KEY!=="undefined"?AGENDA_KEY:"algeria-calendar-agenda-v1",[]);
    const byDate={};
    agenda.forEach(a=>{
      const d=a.date||"";if(!d)return;
      (byDate[d]=byDate[d]||[]).push(a);
    });
    const conflicts=[];
    Object.keys(byDate).forEach(d=>{
      if(byDate[d].length>1)conflicts.push({date:d,items:byDate[d]});
    });
    return conflicts;
  }

  function renderCms(){
    const items=jLoad(NAT_CMS_KEY,[]);
    $("natCmsList").innerHTML=items.length?items.map((it,i)=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(it.title)} <span class="nat-badge nat-badge-loc">${esc(it.status)}</span></span><button type="button" class="chip-btn" data-delcms="${i}">حذف</button></div><div class="nat-item-meta">${esc(it.date)}${it.source?` · ${esc(it.source)}`:""}</div></div>`).join(""):`<div class="nat-item">لا توجد أحداث محلية مجدولة بعد.</div>`;
    $("natCmsList").querySelectorAll("[data-delcms]").forEach(b=>b.addEventListener("click",()=>{
      const arr=jLoad(NAT_CMS_KEY,[]);const rem=arr.splice(Number(b.getAttribute("data-delcms")),1)[0];jSave(NAT_CMS_KEY,arr);addAudit("حذف حدث محلي",rem?rem.title:"");renderCms();
    }));
    const log=jLoad(NAT_AUDIT_KEY,[]);
    $("natAuditList").innerHTML=log.length?log.slice(0,25).map(l=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(l.action)}</span><span class="nat-item-meta">${esc(l.at.slice(0,19).replace("T"," "))}</span></div><div class="nat-item-meta">${esc(l.detail||"")}</div></div>`).join(""):`<div class="nat-item">لا توجد تغييرات مسجلة بعد.</div>`;
  }

  function renderTech(){
    let bytes=0;
    ALL_LOCAL_KEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v)bytes+=v.length}catch(_){}});
    const online=navigator.onLine?"متصل":"غير متصل";
    const sw=("serviceWorker" in navigator)?"مدعوم":"غير مدعوم";
    $("natTechKpi").innerHTML=`
      <div class="nat-kpi-box"><strong>${online}</strong><span>حالة الاتصال</span></div>
      <div class="nat-kpi-box"><strong>${sw}</strong><span>Service Worker</span></div>
      <div class="nat-kpi-box"><strong>${(bytes/1024).toFixed(1)} KB</strong><span>تخزين محلي</span></div>
      <div class="nat-kpi-box"><strong>${DATA.length}</strong><span>أحداث DATA</span></div>`;
  }

  function exportAllLocalDb(){
    const dump={exportedAt:new Date().toISOString(),app:"AlgeriaCalendarPlatform",version:"5.0",storage:{}};
    ALL_LOCAL_KEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v!==null)dump.storage[k]=JSON.parse(v)}catch(_){}});
    return dump;
  }

  function runSelfTests(){
    const checks=[];
    const test=(name,fn)=>{try{const r=fn();checks.push({name,ok:Boolean(r),msg:typeof r==="string"?r:(r?"نجح":"فشل")})}catch(err){checks.push({name,ok:false,msg:String(err)})}};
    test("وجود مصفوفة DATA (>=1400 حدث)",()=>Array.isArray(DATA)&&DATA.length>=1400?`${DATA.length} حدثاً`:"");
    test("سلامة التواريخ في DATA",()=>{const bad=DATA.filter(e=>!/^\d{4}-\d{2}-\d{2}$/.test(evDate(e))).length;return bad===0?"جميع التواريخ صالحة":`تواريخ غير قياسية: ${bad}`});
    test("وجود VERIFIED_SOURCE_LINKS",()=>typeof VERIFIED_SOURCE_LINKS==="object"&&Object.keys(VERIFIED_SOURCE_LINKS).length>0?`${Object.keys(VERIFIED_SOURCE_LINKS).length} مصدر`:false);
    test("عمل محرك البحث الطبيعي",()=>nlpSearch("2026").length>0?`${nlpSearch("2026").length} نتيجة لـ 2026`:false);
    test("عمل الحساب الفلكي (2026)",()=>astroSeasons(2026).length===4?astroSeasons(2026)[0].date:false);
    test("عمل كشف تعارض المواعيد",()=>Array.isArray(detectConflicts())?`${detectConflicts().length} تعارض حالي`:false);
    test("عمل توليد CSV / ICS",()=>buildReportIcs(DATA.slice(0,2)).includes("BEGIN:VCALENDAR")&&buildReportCsv(DATA.slice(0,2)).includes("Title"));
    test("وجود AlgeriaCalendarAPI",()=>typeof window.AlgeriaCalendarAPI==="object"&&window.AlgeriaCalendarAPI.version==="5.0");
    $("natTestResults").innerHTML=checks.map(c=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(c.name)}</span><span class="nat-badge ${c.ok?"nat-badge-off":"nat-badge-srv"}">${c.ok?"نجح":"فشل"}</span></div><div class="nat-item-meta">${esc(c.msg)}</div></div>`).join("");
  }

  function switchNatTab(tab){
    document.querySelectorAll("#natTabs .chip-btn").forEach(b=>b.classList.toggle("active",b.getAttribute("data-nattab")===tab));
    document.querySelectorAll("#nationalBack .nat-panel").forEach(p=>p.classList.toggle("active",p.id==="natPanel-"+tab));
    if(tab==="life")renderLife();
    if(tab==="memory")renderMemory();
    if(tab==="weather")renderWeather();
    if(tab==="pro")renderPro();
    if(tab==="reports")renderReports();
    if(tab==="smartai")renderSuggestions();
    if(tab==="cms")renderCms();
    if(tab==="tech")renderTech();
  }

  // Expose documented local API
  window.AlgeriaCalendarAPI={
    version:"5.0",
    getEvents:(yr)=>yr?DATA.filter(e=>evDate(e).startsWith(String(yr))):DATA.slice(),
    search:(q)=>nlpSearch(q),
    getByDate:(d)=>DATA.filter(e=>evDate(e)===d),
    getStats:(yr)=>{const rows=yr?DATA.filter(e=>evDate(e).startsWith(String(yr))):DATA;return{total:rows.length,official:rows.filter(evOfficial).length}},
    getSources:()=>typeof VERIFIED_SOURCE_LINKS!=="undefined"?{...VERIFIED_SOURCE_LINKS}:{},
    getAstroSeasons:(y)=>astroSeasons(Number(y)||2026),
    detectConflicts,
    exportDB:exportAllLocalDb
  };

  // Wire events
  populateSelects();
  document.querySelectorAll("#natTabs .chip-btn").forEach(b=>b.addEventListener("click",()=>switchNatTab(b.getAttribute("data-nattab"))));
  $("openNationalBtn").addEventListener("click",()=>{switchNatTab("life");openToolModal("nationalBack")});
  $("nationalClose").addEventListener("click",()=>closeToolModal("nationalBack"));
  $("nationalDone").addEventListener("click",()=>closeToolModal("nationalBack"));
  $("nationalBack").addEventListener("click",e=>{if(e.target===$("nationalBack"))closeToolModal("nationalBack")});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeToolModal("nationalBack")});

  ["natLifeYear","natLifeKind"].forEach(id=>$(id).addEventListener("change",renderLife));
  $("natLifeSearch").addEventListener("input",renderLife);
  $("natFairAdd").addEventListener("click",()=>{
    const title=$("natFairTitle").value.trim();if(!title)return;
    const arr=jLoad(NAT_FAIRS_KEY,[]);
    arr.unshift({title,date:$("natFairDate").value,cat:$("natFairCat").value,wilaya:$("natFairWilaya").value});
    jSave(NAT_FAIRS_KEY,arr);$("natFairTitle").value="";renderFairs();if(typeof showToast==="function")showToast("تمت إضافة الفعالية محلياً");
  });

  ["natMemMonth","natMemDay"].forEach(id=>$(id).addEventListener("change",renderMemory));
  $("natMemQuery").addEventListener("input",renderMemory);
  $("natJumpHistoryBtn").addEventListener("click",()=>{closeToolModal("nationalBack");const b=$("openHistoryBtn");if(b)b.click()});

  $("natAstroYear").addEventListener("change",renderWeather);

  document.querySelectorAll("#natProRoles .chip-btn").forEach(b=>b.addEventListener("click",()=>{
    activePro=b.getAttribute("data-pro");
    document.querySelectorAll("#natProRoles .chip-btn").forEach(x=>x.classList.toggle("active",x===b));
    renderPro();
  }));
  $("natProTaskAdd").addEventListener("click",()=>{
    const text=$("natProTaskText").value.trim();if(!text)return;
    const m=jLoad(NAT_PRO_TASKS_KEY,{});m[activePro]=m[activePro]||[];
    m[activePro].unshift({text,date:$("natProTaskDate").value,done:false});
    jSave(NAT_PRO_TASKS_KEY,m);$("natProTaskText").value="";renderPro();
  });

  ["natRepYear","natRepMonth","natRepCat"].forEach(id=>$(id).addEventListener("change",renderReports));
  $("natExpCsv").addEventListener("click",()=>downloadBlob(buildReportCsv(filteredReport()),"algeria-calendar-report-v5.csv","text/csv;charset=utf-8"));
  $("natExpIcs").addEventListener("click",()=>downloadBlob(buildReportIcs(filteredReport()),"algeria-calendar-report-v5.ics","text/calendar;charset=utf-8"));
  $("natExpHtml").addEventListener("click",()=>downloadBlob(buildReportHtml(filteredReport()),"algeria-calendar-report-v5.html","text/html;charset=utf-8"));
  $("natExpPdf").addEventListener("click",()=>{window.print()});

  $("natNlpRun").addEventListener("click",()=>{
    const res=nlpSearch($("natNlpQuery").value);
    $("natNlpResults").innerHTML=res.length?res.map(e=>`<div class="nat-item"><div class="nat-item-head"><span>${esc(evTitle(e))}</span><span class="nat-badge nat-badge-off">${esc(evDate(e))}</span></div><div class="nat-item-meta">${esc(evCat(e))}</div></div>`).join(""):`<div class="nat-item">لم تُطابق العبارة أحداثاً في DATA.</div>`;
  });
  $("natSuggestBtn").addEventListener("click",renderSuggestions);
  $("natParseAdd").addEventListener("click",()=>{
    const raw=$("natParseInput").value.trim();if(!raw)return;
    let date="";
    const m1=raw.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    const m2=raw.match(/\b(\d{2})\/(\d{2})\/(20\d{2})\b/);
    if(m1)date=m1[1];else if(m2)date=`${m2[3]}-${m2[2]}-${m2[1]}`;else if(raw.includes("غداً")||raw.includes("غدا")){const d=new Date(Date.now()+86400000);date=d.toISOString().slice(0,10)}else{date=new Date().toISOString().slice(0,10)}
    const tm=raw.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
    const title=raw.replace(/\b20\d{2}-\d{2}-\d{2}\b/g,"").replace(/\b\d{2}\/\d{2}\/20\d{2}\b/g,"").replace(/\b([01]?\d|2[0-3]):[0-5]\d\b/g,"").replace(/غداً|غدا/g,"").trim()||"موعد شخصي";
    const key=typeof AGENDA_KEY!=="undefined"?AGENDA_KEY:"algeria-calendar-agenda-v1";
    const ag=jLoad(key,[]);
    ag.unshift({id:"nat-"+Date.now(),title,date,time:tm?tm[0]:"",category:"شخصي"});
    jSave(key,ag);$("natParseInput").value="";
    const c=detectConflicts();
    $("natConflictBox").innerHTML=`<div class="nat-item"><div class="nat-item-head"><span>تمت إضافة: ${esc(title)}</span><span class="nat-badge nat-badge-off">${esc(date)}${tm?" "+esc(tm[0]):""}</span></div><div class="nat-item-meta">تعارضات حالية: ${c.length}</div></div>`;
    if(typeof showToast==="function")showToast("تم تحليل الموعد وإضافته");
  });
  $("natCheckConflicts").addEventListener("click",()=>{
    const c=detectConflicts();
    $("natConflictBox").innerHTML=c.length?c.map(x=>`<div class="nat-item"><div class="nat-item-head"><span>تعارض في ${esc(x.date)}</span><span class="nat-badge nat-badge-srv">${x.items.length} مواعيد</span></div><div class="nat-item-meta">${x.items.map(i=>esc(i.title+(i.time?" ("+i.time+")":""))).join(" · ")}</div></div>`).join(""):`<div class="nat-item">لا توجد تعارضات في مواعيدك الشخصية الحالية.</div>`;
  });

  $("natCmsSave").addEventListener("click",()=>{
    const title=$("natCmsTitle").value.trim(),date=$("natCmsDate").value;
    if(!title||!date)return;
    const arr=jLoad(NAT_CMS_KEY,[]);
    arr.unshift({title,date,status:$("natCmsStatus").value,source:$("natCmsSource").value.trim()});
    jSave(NAT_CMS_KEY,arr);addAudit("إضافة/جدولة حدث محلي",`${title} (${date})`);
    $("natCmsTitle").value="";$("natCmsSource").value="";renderCms();
  });
  $("natJumpReviewBtn").addEventListener("click",()=>{closeToolModal("nationalBack");const b=$("openReviewQueueBtn");if(b)b.click()});
  $("natSnapBtn").addEventListener("click",()=>{
    jSave(NAT_SNAP_KEY,jLoad(NAT_CMS_KEY,[]));addAudit("لقطة احتياطية","حفظ نسخة من الأحداث المحلية");renderCms();
    if(typeof showToast==="function")showToast("تم حفظ اللقطة الاحتياطية محلياً");
  });
  $("natRestoreBtn").addEventListener("click",()=>{
    const snap=jLoad(NAT_SNAP_KEY,null);if(!snap){if(typeof showToast==="function")showToast("لا توجد لقطة محفوظة");return}
    jSave(NAT_CMS_KEY,snap);addAudit("استعادة نسخة","استرجاع آخر لقطة محفوظة");renderCms();
    if(typeof showToast==="function")showToast("تمت الاستعادة");
  });

  $("natDeepCopy").addEventListener("click",()=>{
    const t=$("natDeepType").value,v=$("natDeepVal").value.trim();
    const url=location.href.split("#")[0]+`#nat=${encodeURIComponent(t)}&v=${encodeURIComponent(v)}`;
    $("natDeepOut").textContent=url;
    if(navigator.clipboard)navigator.clipboard.writeText(url).catch(()=>{});
    if(typeof showToast==="function")showToast("تم توليد الرابط المباشر");
  });
  $("natDbExport").addEventListener("click",()=>downloadBlob(JSON.stringify(exportAllLocalDb(),null,2),"algeria-calendar-local-db-v5.json","application/json"));
  $("natDbImport").addEventListener("change",e=>{
    const f=e.target.files&&e.target.files[0];if(!f)return;
    const r=new FileReader();
    r.onload=()=>{try{const d=JSON.parse(r.result);const st=d.storage||d;Object.keys(st).forEach(k=>{if(ALL_LOCAL_KEYS.includes(k))jSave(k,st[k])});addAudit("استيراد قاعدة بيانات محلية",f.name);renderTech();if(typeof showToast==="function")showToast("تم استيراد البيانات المحلية")}catch(_){if(typeof showToast==="function")showToast("ملف JSON غير صالح")}};
    r.readAsText(f);
  });
  $("natRunTests").addEventListener("click",runSelfTests);

  // Handle incoming deep links (#nat=...)
  if(location.hash.startsWith("#nat=")){
    const p=new URLSearchParams(location.hash.slice(1));
    const kind=p.get("nat"),val=p.get("v")||"";
    if(kind){
      setTimeout(()=>{
        openToolModal("nationalBack");
        if(kind==="wilaya"){switchNatTab("weather");if(val)$("natWeatherWilaya").value=val.padStart(2,"0")}
        else if(kind==="day"&&val.length>=10){switchNatTab("memory");$("natMemMonth").value=val.slice(5,7);$("natMemDay").value=val.slice(8,10);renderMemory()}
        else if(kind==="month"&&val.length>=7){switchNatTab("reports");$("natRepYear").value=val.slice(0,4);$("natRepMonth").value=val.slice(5,7);renderReports()}
      },250);
    }
  }
})();


/* === V5.1: 2-Hub Standalone Pages Router === */
(function(){
  const btnCal = $("hubBtnCalendar");
  const btnDis = $("hubBtnDiscover");
  const btnSmart = $("hubBtnSmart");
  const sectionsPanel = $("sectionsPanel");
  const spBar = $("spHeaderBar");
  const spTitle = $("spHeaderTitle");
  const spDesc = $("spHeaderDesc");
  const spBack = $("spBackBtn");

  const MONTHS_AR = ["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const PAGE_META = {
    "menu-cal": { hub: "cal" },
    "menu-discover": { hub: "dis" },
    "menu-smart": { hub: "smart" },
    "cal-calendar": { hub: "cal", title: "التقويم", desc: "العرض الشهري والأسبوعي والسنوي وجدول الأحداث القادمة (2025–2035)." },
    "cal-sections": { hub: "cal", title: "أقسام الرزنامة", desc: "اختر نوع الرزنامة لعرضها بشكل مستقل ومنظّم." },
    "cal-appointments": { hub: "cal", title: "المواعيد", desc: "المواعيد الشخصية والعائلية والمهام وكشف التعارض (محفوظة محلياً)." },
    "cal-sources": { hub: "cal", title: "حالة التوثيق والمصادر", desc: "تصنيف فعلي للأحداث ومصادرها وروابط التحقق." },
    "cal-countdown": { hub: "cal", title: "العد التنازلي", desc: "الوقت المتبقي لأقرب العطل والأعياد والمناسبات القادمة." },
    "cal-stats": { hub: "cal", title: "إحصائيات السنة", desc: "إحصائيات ورسوم بيانية حقيقية مستخرجة مباشرة من DATA." },
    "cal-alerts": { hub: "cal", title: "التنبيهات والإشعارات", desc: "متابعة المواعيد والأحداث القريبة وإدارة التنبيهات." },
    "cal-settings": { hub: "cal", title: "التخصيص والإعدادات", desc: "المظهر، الألوان، النسخ الاحتياطي، التصدير، والطباعة." },
    "dis-wilayas": { hub: "dis", title: "الولايات الجزائرية (69 ولاية)", desc: "ابحث عن أي ولاية لإضافة أو عرض ملاحظاتك ومناسباتها المحلية." },
    "dis-archive": { hub: "dis", title: "مركز البيانات والأرشيف الوطني", desc: "الأرشيف الزمني، استيراد/تصدير ICS، المساعد الذكي، الحاسبة، الخريطة، بطاقات اليوم ومولّد الجداول." },
    "dis-suite": { hub: "dis", title: "الخدمات الوطنية والعرض العام", desc: "المناسبات حسب القطاعات، الفلك وأطوار القمر، الوثائق والنشرات، الجمعيات، تذكير المواسم، مختبر التقويمات، وشاشة العرض العام." },
    "dis-history": { hub: "dis", title: "موسوعة تاريخ الجزائر", desc: "المراحل التاريخية والأحداث الوطنية والذاكرة الجزائرية.", hostModal: "historyBack" },
    "dis-culture": { hub: "dis", title: "الثقافة والتراث", desc: "الشخصيات، الأكلات والحرف التقليدية، والتنوع الثقافي.", hostModal: "knowledgeBack", kbTab: "kb" },
    "dis-landmarks": { hub: "dis", title: "المعالم التاريخية والسياحية", desc: "المعالم الأثرية والوجهات السياحية ومخطط الرحلات.", hostModal: "knowledgeBack", kbTab: "travel" },
    "dis-news": { hub: "dis", title: "الأخبار والإعلانات الرسمية", desc: "الإعلانات والمستجدات الرسمية مع روابط مصادرها الأصلية.", hostModal: "newsBack" },
    "dis-events": { hub: "dis", title: "الفعاليات والمهرجانات", desc: "الأيام الوطنية والتوعوية، المواسم، الأسواق، والمعارض.", hostModal: "nationalBack", natTab: "life" },
    "dis-institutions": { hub: "dis", title: "دليل المؤسسات والهيئات", desc: "الوزارات ومديريات التربية والجامعات والإدارات والخدمات الرسمية.", hostModal: "smartBack" }
  };

  // Tag all remaining direct sections inside #mainContent as .hub-cal-only so strict page routing hides them unless active
  const mainEl = $("mainContent");
  if (mainEl) {
    [...mainEl.children].forEach(ch => {
      if (ch.id === "hubShell" || ch.id === "dashboardPanel" || ch.id === "sectionsPanel" || ch.id === "statsPanel" || ch.id === "countdownPanel" || ch.id === "sourceSummaryPanel") return;
      if (ch.classList.contains("hub-cal-main")) return;
      if (ch.tagName === "SECTION") ch.classList.add("hub-cal-only");
    });
  }

  let currentPage = "menu-cal";
  let cdTimer = null;
  let hosted = null; // { node, parent, next }

  function restoreHosted(){
    if (!hosted) return;
    try {
      if (hosted.next && hosted.next.parentNode === hosted.parent) hosted.parent.insertBefore(hosted.node, hosted.next);
      else hosted.parent.appendChild(hosted.node);
    } catch (_) {}
    hosted = null;
    const h = $("sp-dis-host");
    if (h) h.classList.remove("active");
  }

  function mountModalBody(modalId, kbTab, natTab){
    restoreHosted();
    const modal = $(modalId);
    if (!modal) return false;
    // Trigger existing renderers without leaving the modal overlay open
    if (modalId === "historyBack") {
      if (typeof openHistory === "function") { try { openHistory(); closeToolModal("historyBack"); } catch (_) {} }
      else { const b = $("openHistoryBtn"); if (b) { b.click(); closeToolModal("historyBack"); } }
    }
    if (modalId === "newsBack") {
      if (typeof openNews === "function") { try { openNews(); closeToolModal("newsBack"); } catch (_) {} }
      else { const b = $("openNewsBtn"); if (b) { b.click(); closeToolModal("newsBack"); } }
    }
    if (modalId === "smartBack") {
      const opener = $("openSmartBtn");
      if (opener) { opener.click(); closeToolModal("smartBack"); }
    }
    if (modalId === "knowledgeBack") {
      const opener = $("openKnowledgeBtn");
      if (opener) { opener.click(); closeToolModal("knowledgeBack"); }
      if (kbTab) { const tb = document.querySelector(`#kbTabs [data-kbtab="${kbTab}"]`); if (tb) tb.click(); }
    }
    if (modalId === "nationalBack") {
      const opener = $("openNationalBtn");
      if (opener) { opener.click(); closeToolModal("nationalBack"); }
      if (natTab) { const tb = document.querySelector(`#natTabs [data-nattab="${natTab}"]`); if (tb) tb.click(); }
    }
    const body = modal.querySelector(".tool-modal-body");
    const host = $("sp-dis-host");
    if (!body || !host) return false;
    hosted = { node: body, parent: body.parentNode, next: body.nextSibling };
    host.appendChild(body);
    host.classList.add("active");
    return true;
  }

  function loadJson(k, d){ try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v === null ? d : v; } catch (_) { return d; } }
  function saveJson(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }

  function openPage(page){
    const meta = PAGE_META[page] || PAGE_META["menu-cal"];
    currentPage = page;
    document.body.setAttribute("data-page", page);

    const isDis = meta.hub === "dis";
    const isSmart = meta.hub === "smart";
    btnCal.classList.toggle("active", !isDis && !isSmart);
    btnCal.setAttribute("aria-selected", String(!isDis && !isSmart));
    btnDis.classList.toggle("active", isDis);
    btnDis.setAttribute("aria-selected", String(isDis));
    if (btnSmart) {
      btnSmart.classList.toggle("active", isSmart);
      btnSmart.setAttribute("aria-selected", String(isSmart));
    }

    const isMenu = page === "menu-cal" || page === "menu-discover" || page === "menu-smart";
    spBar.hidden = isMenu;
    if (!isMenu) {
      spBar.classList.toggle("is-dis", isDis);
      spTitle.textContent = meta.title || "";
      spDesc.textContent = meta.desc || "";
      spBack.textContent = isDis ? "→ العودة إلى اكتشف الجزائر" : "→ العودة إلى قائمة الرزنامة";
    }

    restoreHosted();
    document.querySelectorAll(".sp-page").forEach(p => p.classList.toggle("active", p.id === "sp-" + page));
    if (meta.hostModal) mountModalBody(meta.hostModal, meta.kbTab, meta.natTab);

    if (cdTimer) { clearInterval(cdTimer); cdTimer = null; }
    if (page === "cal-appointments") renderAppts();
    if (page === "cal-sources") renderSourcesPage();
    if (page === "cal-countdown") { renderCountdownPage(); cdTimer = setInterval(renderCountdownPage, 60000); }
    if (page === "cal-stats") renderStatsPage();
    if (page === "cal-alerts") renderAlertsPage();
    if (page === "dis-wilayas") renderWilayasPage();
    if (page === "dis-archive" && window.__renderArchiveInit) window.__renderArchiveInit();
    if (page === "dis-suite" && window.__renderSuiteInit) window.__renderSuiteInit();

    try { localStorage.setItem("algeria-calendar-last-page-v51", page); } catch (_) {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAppts(){
    const key = typeof AGENDA_KEY !== "undefined" ? AGENDA_KEY : "algeria-calendar-agenda-v1";
    const list = loadJson(key, []);
    const byDate = {};
    list.forEach(a => { if (a.date) (byDate[a.date] = byDate[a.date] || []).push(a); });
    const conflicts = Object.keys(byDate).filter(d => byDate[d].length > 1);
    const ban = $("spApptConflictBanner");
    if (conflicts.length) {
      ban.hidden = false;
      ban.textContent = `تنبيه: يوجد ${conflicts.length} تاريخ يحتوي على أكثر من موعد واحد (${conflicts.slice(0,4).join("، ")}).`;
    } else ban.hidden = true;

    const sorted = list.slice().sort((a,b) => String(a.date||"").localeCompare(String(b.date||"")));
    $("spApptList").innerHTML = sorted.length ? sorted.map((a, idx) => `
      <div class="sp-item">
        <div class="sp-item-top">
          <span>${esc(a.title || "موعد")} <span class="nat-badge nat-badge-loc">${esc(a.category || "شخصي")}</span></span>
          <button type="button" class="chip-btn" data-del-appt="${esc(a.id || String(idx))}">حذف</button>
        </div>
        <div class="sp-item-meta">${esc(a.date || "بدون تاريخ")}${a.time ? " · الساعة " + esc(a.time) : ""}</div>
      </div>`).join("") : `<div class="sp-item">لا توجد مواعيد محفوظة بعد. أضف أول موعد شخصي أو عائلي من النموذج أعلاه.</div>`;
    $("spApptList").querySelectorAll("[data-del-appt]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-del-appt");
      const arr = loadJson(key, []).filter((x, i) => String(x.id || i) !== id);
      saveJson(key, arr);
      renderAppts();
    }));
  }

  const DOC_AUDIT_KEY = "algeria-calendar-doc-audit-v1";
  const DOC_CHANGES_KEY = "algeria-calendar-doc-changes-v1";
  const DOC_STATUS_LABELS = {
    confirmed: "مؤكدة",
    verifying: "قيد التحقق",
    estimated: "تقديرية",
    variable: "متغيرة",
    cancelled: "ملغاة"
  };
  const DOC_STATUS_BADGES = {
    confirmed: "nat-badge-off",
    verifying: "nat-badge-srv",
    estimated: "nat-badge-est",
    variable: "nat-badge-loc",
    cancelled: "nat-badge-srv"
  };
  const DOC_TYPE_LABELS = {
    official: "رسمي",
    media: "إعلامي",
    religious: "ديني",
    cultural: "ثقافي",
    academic: "أكاديمي",
    none: "بدون مصدر مباشر"
  };

  function docKey(e){ return (e.date || "") + "|" + (e.title || ""); }

  function extractEventUrls(e){
    const urls = [];
    if (e.url && String(e.url).trim()) urls.push(String(e.url).trim());
    if (Array.isArray(e.sources)) {
      e.sources.forEach(s => {
        if (typeof s === "string" && /^https?:\/\//i.test(s.trim())) urls.push(s.trim());
        else if (s && typeof s === "object" && s.url && String(s.url).trim()) urls.push(String(s.url).trim());
      });
    }
    return [...new Set(urls)];
  }

  // General landing pages are useful references, but they do not prove a particular event/date.
  function extractDirectEventUrls(e){
    const generalKeys = ["ministryCalendar", "labourLaw", "algeriaHolidays", "algeriaHistory", "algeriaMemorialDays", "unDays"];
    const general = new Set(generalKeys.map(k => VERIFIED_SOURCE_LINKS && VERIFIED_SOURCE_LINKS[k] ? VERIFIED_SOURCE_LINKS[k].url : "").filter(Boolean));
    return extractEventUrls(e).filter(u => !general.has(u));
  }

  function detectSourceType(e){
    const audit = loadJson(DOC_AUDIT_KEY, {})[docKey(e)];
    if (audit && audit.sourceType) return audit.sourceType;
    const urls = extractEventUrls(e).join(" ").toLowerCase();
    const txt = ((e.title || "") + " " + (e.category || "") + " " + (e.details || "") + " " + urls).toLowerCase();
    if (!urls) {
      if (/هجري|رمضان|الفطر|الأضحى|عاشوراء|المولد|الهلال/.test(txt)) return "religious";
      if (/الأمم المتحدة|unesco|اليوم العالمي|اليوم الدولي|تراث|ثقاف/.test(txt)) return "cultural";
      if (/جامعة|بحث|دراسة|أكاديم|علمي|التوجيه/.test(txt)) return "academic";
      if (/وزارة التربية|قرارات|بيان|عطلة رسمية/.test(txt) && e.category === "الأعياد والعطل الرسمية") return "official";
      return "none";
    }
    if (/aps\.dz|agency|press|وكالة الأنباء|صحيفة|جريدة/.test(txt)) return "media";
    if (/marw\.dz|الأوقاف|الشؤون الدينية/.test(txt)) return "religious";
    if (/unesco\.org|un\.org|who\.int|m-culture/.test(txt)) return "cultural";
    if (/mesrs\.dz|univ-|edu\.dz|academic/.test(txt)) return "academic";
    if (/\.gov\.dz|education\.gov\.dz|joradp\.dz|meteo\.dz/.test(txt)) return "official";
    return "media";
  }

  function classifyEvent(e){
    const audit = loadJson(DOC_AUDIT_KEY, {})[docKey(e)];
    if (audit && audit.status && DOC_STATUS_LABELS[audit.status]) return audit.status;
    const txt = (e.title || "") + " " + (e.details || "");
    if (/ملغى|ملغاة|أُلغي|تم إلغاء/.test(txt)) return "cancelled";
    if (/هجري|رمضان|الفطر|الأضحى|عاشوراء|المولد|الهلال|رصد|تقدير|رؤية/.test(txt)) return "estimated";
    if (/تعديل|محتمل|قابل للتغيير|متداول|قرارات وتعديلات|الحركة التنقلية|النقل الولائي|تسجيل الأولى/.test(e.category + " " + txt)) return "variable";
    if (extractDirectEventUrls(e).length > 0) return "confirmed";
    return "verifying";
  }

  function getUncertaintyReason(e, status){
    const audit = loadJson(DOC_AUDIT_KEY, {})[docKey(e)];
    if (audit && audit.uncertaintyReason) return audit.uncertaintyReason;
    if (status === "confirmed") return "";
    if (status === "estimated") return "تاريخ هجري أو مستقبلي يعتمد على رؤية الهلال والإعلان الرسمي لاحقاً.";
    if (status === "variable") return "موعد تنظيمي أو موسمي قابل للتعديل بقرارات أو بيانات وزارية سنوية.";
    if (status === "cancelled") return "أُشير إلى إلغاء هذا الحدث في التفاصيل أو في سجل التدقيق المحلي.";
    return "لا يتضمن الحدث رابط مصدر مباشر داخل DATA؛ يحتاج إلى إرفاق مصدر ومراجعة بشرية.";
  }

  function getReviewDate(e){
    const audit = loadJson(DOC_AUDIT_KEY, {})[docKey(e)];
    if (audit && audit.reviewDate) return audit.reviewDate;
    return "";
  }

  function findDateConflicts(){
    const groups = {};
    DATA.forEach(e => {
      const yr = (e.date || "").slice(0, 4);
      const norm = normalizeSearch(e.title || "");
      if (!yr || !norm) return;
      const k = yr + "::" + norm;
      (groups[k] = groups[k] || []).push(e);
    });
    const out = [];
    Object.values(groups).forEach(list => {
      const dates = [...new Set(list.map(x => x.date))];
      if (dates.length > 1) out.push({ title: list[0].title, year: (list[0].date || "").slice(0, 4), dates: dates.sort(), count: list.length });
    });
    return out;
  }

  function findBadOrMissingUrls(){
    let missing = 0;
    const malformed = [];
    DATA.forEach(e => {
      const urls = extractEventUrls(e);
      if (!extractDirectEventUrls(e).length) { missing++; }
      urls.forEach(u => {
        try {
          const parsed = new URL(u);
          if (!/^https?:$/i.test(parsed.protocol)) malformed.push({ title: e.title, url: u });
        } catch (_) {
          malformed.push({ title: e.title, url: u });
        }
      });
    });
    return { missing, malformed };
  }

  let editingDocEvent = null;
  function renderDocChangelog(){
    const log = loadJson(DOC_CHANGES_KEY, []);
    const box = $("spDocChangelog");
    if (!box) return;
    box.innerHTML = log.length ? log.slice(0, 30).map(l => `
      <div class="sp-item">
        <div class="sp-item-top"><span>${esc(l.title)}</span><span class="nat-badge nat-badge-loc">${esc(l.at.slice(0,19).replace("T"," "))}</span></div>
        <div class="sp-item-meta">${esc(l.change)}</div>
      </div>`).join("") : `<div class="sp-item">لا توجد تغييرات تدقيق محلية مسجّلة بعد. استخدم زر «تدقيق» بجانب أي حدث لتسجيل التغيير ومتى حدث.</div>`;
  }

  function renderSourcesPage(){
    const counts = { confirmed: 0, verifying: 0, estimated: 0, variable: 0, cancelled: 0 };
    const typeCounts = { official: 0, media: 0, religious: 0, cultural: 0, academic: 0, none: 0 };
    let withDirectUrl = 0;
    DATA.forEach(e => {
      counts[classifyEvent(e)]++;
      typeCounts[detectSourceType(e)]++;
      if (extractDirectEventUrls(e).length > 0) withDirectUrl++;
    });
    const total = DATA.length || 1;
    const pct = n => ((n / total) * 100).toFixed(1) + "%";
    const srcCount = typeof VERIFIED_SOURCE_LINKS !== "undefined" ? Object.keys(VERIFIED_SOURCE_LINKS).length : 0;

    $("spSrcKpi").innerHTML = `
      <div class="sp-kpi"><strong>${counts.confirmed}</strong><span>مؤكدة (${pct(counts.confirmed)})</span></div>
      <div class="sp-kpi is-rev"><strong>${counts.verifying}</strong><span>قيد التحقق (${pct(counts.verifying)})</span></div>
      <div class="sp-kpi is-est"><strong>${counts.estimated}</strong><span>تقديرية (${pct(counts.estimated)})</span></div>
      <div class="sp-kpi"><strong>${counts.variable}</strong><span>متغيرة (${pct(counts.variable)})</span></div>
      <div class="sp-kpi is-rev"><strong>${counts.cancelled}</strong><span>ملغاة (${counts.cancelled})</span></div>
      <div class="sp-kpi"><strong>${withDirectUrl}/${DATA.length}</strong><span>بمصدر مباشر (${srcCount} مرجع)</span></div>`;

    const qBars = $("spDocQualityBars");
    if (qBars) {
      qBars.innerHTML = `<div style="font-weight:800;font-size:.84rem;margin-bottom:6px">توزيع حالة التوثيق (أولي)</div>` +
        Object.keys(DOC_STATUS_LABELS).map(k => `
          <div class="sp-chart-row"><span>${DOC_STATUS_LABELS[k]}</span><div class="sp-bar-track"><div class="sp-bar-fill" style="width:${(counts[k]/total*100).toFixed(1)}%"></div></div><span class="sp-bar-val">${counts[k]}</span></div>`).join("");
    }
    const tBars = $("spDocSourceTypeBars");
    if (tBars) {
      tBars.innerHTML = `<div style="font-weight:800;font-size:.84rem;margin-bottom:6px">توزيع أنواع المصادر</div>` +
        Object.keys(DOC_TYPE_LABELS).map(k => `
          <div class="sp-chart-row"><span>${DOC_TYPE_LABELS[k]}</span><div class="sp-bar-track"><div class="sp-bar-fill" style="width:${(typeCounts[k]/total*100).toFixed(1)}%"></div></div><span class="sp-bar-val">${typeCounts[k]}</span></div>`).join("");
    }

    const st = $("spSrcStatus").value;
    const tp = $("spSrcType") ? $("spSrcType").value : "all";
    const q = normalizeSearch($("spSrcSearch").value);

    const filtered = DATA.filter(e => {
      const c = classifyEvent(e);
      const t = detectSourceType(e);
      if (st !== "all" && c !== st) return false;
      if (tp !== "all" && t !== tp) return false;
      if (q) {
        const hay = normalizeSearch(e.title + " " + e.category + " " + (e.details || "") + " " + getUncertaintyReason(e, c));
        if (!hay.includes(q)) return false;
      }
      return true;
    }).slice(0, 80);

    $("spSrcList").innerHTML = filtered.length ? filtered.map((e, i) => {
      const c = classifyEvent(e);
      const t = detectSourceType(e);
      const urls = extractEventUrls(e);
      const reason = getUncertaintyReason(e, c);
      const rev = getReviewDate(e);
      const linksHtml = urls.length ? urls.map((u, idx) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">فتح المصدر${urls.length > 1 ? " " + (idx+1) : ""}</a>`).join(" · ") : "بدون رابط مباشر";
      return `<div class="sp-item">
        <div class="sp-item-top">
          <span>${esc(e.title)}</span>
          <span style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
            <span class="nat-badge ${DOC_STATUS_BADGES[c]}">${DOC_STATUS_LABELS[c]}</span>
            <span class="nat-badge nat-badge-loc">${DOC_TYPE_LABELS[t]}</span>
            <button type="button" class="chip-btn" data-edit-doc="${esc(docKey(e))}">تدقيق</button>
          </span>
        </div>
        <div class="sp-item-meta">${esc(e.date)} · ${esc(e.category)} · ${linksHtml} · آخر مراجعة: ${rev ? esc(rev) : "لم يُسجَّل بعد"}</div>
        ${reason ? `<div class="sp-item-meta" style="color:#8a5300">سبب عدم التأكد: ${esc(reason)}</div>` : ""}
      </div>`;
    }).join("") : `<div class="sp-item">لا توجد نتائج مطابقة.</div>`;

    $("spSrcList").querySelectorAll("[data-edit-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-edit-doc");
        const ev = DATA.find(x => docKey(x) === k);
        if (!ev) return;
        editingDocEvent = ev;
        const cur = loadJson(DOC_AUDIT_KEY, {})[k] || {};
        $("spDocEdTitle").textContent = `تدقيق الحدث: ${ev.title} (${ev.date})`;
        $("spDocEdStatus").value = cur.status || classifyEvent(ev);
        $("spDocEdType").value = cur.sourceType || detectSourceType(ev);
        $("spDocEdDate").value = cur.reviewDate || new Date().toISOString().slice(0, 10);
        $("spDocEdReason").value = cur.uncertaintyReason || "";
        $("spDocEditor").hidden = false;
        $("spDocEditor").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    renderDocChangelog();
  }

  function runDocScan(){
    const box = $("spDocScanReport");
    if (!box) return;
    const urlRes = findBadOrMissingUrls();
    const conflicts = findDateConflicts();
    const rows = [];
    rows.push(`<div class="sp-item"><div class="sp-item-top"><span>أحداث بدون رابط مصدر مباشر</span><span class="nat-badge nat-badge-est">${urlRes.missing}</span></div><div class="sp-item-meta">لا تحتوي على رابط خاص بالحدث أو التاريخ؛ قد توجد مراجع عامة للجهة لكنها لا تكفي وحدها لإثبات موعد هذا الحدث.</div></div>`);
    rows.push(`<div class="sp-item"><div class="sp-item-top"><span>روابط غير صالحة بنيوياً (Syntax)</span><span class="nat-badge ${urlRes.malformed.length ? "nat-badge-srv" : "nat-badge-off"}">${urlRes.malformed.length}</span></div><div class="sp-item-meta">${urlRes.malformed.length ? urlRes.malformed.map(x => esc(x.title + ": " + x.url)).join(" · ") : "جميع الروابط الموجودة صالحة بنيوياً (الفحص الحي لرموز 404/500 يحتاج خادماً خلفياً بسبب CORS)."}</div></div>`);
    if (conflicts.length) {
      conflicts.slice(0, 20).forEach(cf => {
        rows.push(`<div class="sp-item"><div class="sp-item-top"><span>اختلاف تواريخ: ${esc(cf.title)} (${cf.year})</span><span class="nat-badge nat-badge-srv">${cf.dates.length} تواريخ</span></div><div class="sp-item-meta">التواريخ المسجّلة: ${cf.dates.map(esc).join(" ، ")} — لم يُختر تاريخ تلقائياً; يُراجع المصدر الرسمي.</div></div>`);
      });
    } else {
      rows.push(`<div class="sp-item"><div class="sp-item-top"><span>اختلاف التواريخ لنفس العنوان والسنة</span><span class="nat-badge nat-badge-off">0</span></div><div class="sp-item-meta">لم يُرصد تكرار بنفس العنوان والسنة بتواريخ متعارضة داخل DATA.</div></div>`);
    }
    box.hidden = false;
    box.innerHTML = rows.join("");
  }

  function exportDocQualityCsv(){
    const q = s => `"${String(s || "").replace(/"/g, '""')}"`;
    const header = "\uFEFFDate,Title,Category,Status,SourceType,DirectURLs,LastReview,UncertaintyReason\n";
    const body = DATA.map(e => {
      const c = classifyEvent(e);
      const t = detectSourceType(e);
      return [e.date, e.title, e.category, DOC_STATUS_LABELS[c], DOC_TYPE_LABELS[t], extractDirectEventUrls(e).join(" | "), getReviewDate(e) || "not-recorded", getUncertaintyReason(e, c)].map(q).join(",");
    }).join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "algeria-calendar-quality-audit-v5.csv";
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }

    function renderCountdownPage(){
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);
    $("spCdNow").textContent = `الوقت الحالي: ${now.toLocaleString("ar-DZ")}`;
    const flt = $("spCdFilter").value;
    const items = DATA.filter(e => {
      if (e.date < todayStr) return false;
      if (flt === "holidays") return e.category === "الأعياد والعطل الرسمية";
      if (flt === "national") return e.category === "المناسبات الوطنية والتاريخية";
      if (flt === "school") return e.category === "العطل المدرسية" || e.category === "الاختبارات والفروض";
      return e.category === "الأعياد والعطل الرسمية" || e.category === "المناسبات الوطنية والتاريخية" || e.category === "العطل المدرسية";
    }).sort((a,b) => a.date.localeCompare(b.date)).slice(0, 18);

    $("spCdGrid").innerHTML = items.length ? items.map(e => {
      const target = new Date(e.date + "T00:00:00");
      const diffMs = Math.max(0, target - now);
      const days = Math.floor(diffMs / 86400000);
      const hrs = Math.floor((diffMs % 86400000) / 3600000);
      const est = classifyEvent(e) === "estimated";
      return `<div class="sp-cd-card">
        <div style="font-size:.78rem;opacity:.8">${esc(e.category)}${est ? ' · <span class="nat-badge nat-badge-est">تقديري</span>' : ""}</div>
        <div style="font-weight:900;margin-top:4px">${esc(e.title)}</div>
        <div class="sp-cd-time">${days === 0 ? "اليوم!" : `${days} يوم و${hrs} ساعة`}</div>
        <div style="font-size:.8rem;opacity:.78">${esc(e.date)}</div>
      </div>`;
    }).join("") : `<div class="sp-item">لا توجد أحداث قادمة ضمن هذا التصنيف.</div>`;
  }

  function renderStatsPage(){
    const sel = $("spStatYear");
    if (!sel.options.length) {
      [...new Set(DATA.map(e => e.date.slice(0,4)))].sort().forEach(y => {
        const o = document.createElement("option"); o.value = y; o.textContent = y;
        if (y === "2026") o.selected = true;
        sel.appendChild(o);
      });
    }
    const yr = sel.value || "2026";
    const rows = DATA.filter(e => e.date.startsWith(yr));
    const hols = rows.filter(e => e.category === "الأعياد والعطل الرسمية").length;
    const nat = rows.filter(e => e.category === "المناسبات الوطنية والتاريخية").length;
    const sch = rows.filter(e => e.category === "العطل المدرسية" || e.category === "الاختبارات والفروض").length;
    $("spStatKpi").innerHTML = `
      <div class="sp-kpi"><strong>${rows.length}</strong><span>إجمالي أحداث ${yr}</span></div>
      <div class="sp-kpi"><strong>${hols}</strong><span>الأعياد والعطل الرسمية</span></div>
      <div class="sp-kpi"><strong>${nat}</strong><span>الوطنية والتاريخية</span></div>
      <div class="sp-kpi"><strong>${sch}</strong><span>العطل والاختبارات المدرسية</span></div>`;

    const byM = Array(12).fill(0);
    const byC = {};
    rows.forEach(e => {
      const m = parseInt(e.date.slice(5,7), 10) - 1;
      if (m >= 0 && m < 12) byM[m]++;
      byC[e.category] = (byC[e.category] || 0) + 1;
    });
    const maxM = Math.max(1, ...byM);
    $("spChartMonths").innerHTML = MONTHS_AR.map((mn, i) => `
      <div class="sp-chart-row"><span>${mn}</span><div class="sp-bar-track"><div class="sp-bar-fill" style="width:${(byM[i]/maxM*100).toFixed(1)}%"></div></div><span class="sp-bar-val">${byM[i]}</span></div>`).join("");

    const topC = Object.entries(byC).sort((a,b) => b[1] - a[1]);
    const maxC = Math.max(1, topC[0] ? topC[0][1] : 1);
    $("spChartCats").innerHTML = topC.map(([c, v]) => `
      <div class="sp-chart-row"><span title="${esc(c)}">${esc(c)}</span><div class="sp-bar-track"><div class="sp-bar-fill" style="width:${(v/maxC*100).toFixed(1)}%"></div></div><span class="sp-bar-val">${v}</span></div>`).join("");
    const yrBox = $("spChartYears");
    if (yrBox) {
      const byY = {};
      DATA.forEach(e => { const y = e.date.slice(0, 4); byY[y] = (byY[y] || 0) + 1; });
      const yrs = Object.keys(byY).sort();
      const maxY = Math.max(1, ...yrs.map(y => byY[y]));
      yrBox.innerHTML = yrs.map(y => `<div class="sp-chart-row"><span>${y}</span><div class="sp-bar-track"><div class="sp-bar-fill" style="width:${(byY[y]/maxY*100).toFixed(1)}%"></div></div><span class="sp-bar-val">${byY[y]}</span></div>`).join("");
    }
  }

  function renderAlertsPage(){
    const today = new Date().toISOString().slice(0, 10);
    const limit = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
    const key = typeof AGENDA_KEY !== "undefined" ? AGENDA_KEY : "algeria-calendar-agenda-v1";
    const personal = loadJson(key, []).filter(a => a.date >= today && a.date <= limit).map(a => ({ date: a.date, title: a.title, cat: "موعد شخصي" }));
    const off = DATA.filter(e => e.date >= today && e.date <= limit).map(e => ({ date: e.date, title: e.title, cat: e.category }));
    const all = personal.concat(off).sort((a,b) => a.date.localeCompare(b.date)).slice(0, 30);
    $("spAlertUpcoming").innerHTML = all.length ? all.map(x => `<div class="sp-item"><div class="sp-item-top"><span>${esc(x.title)}</span><span class="nat-badge nat-badge-off">${esc(x.date)}</span></div><div class="sp-item-meta">${esc(x.cat)}</div></div>`).join("") : `<div class="sp-item">لا توجد أحداث أو مواعيد خلال الثلاثين يوماً القادمة.</div>`;
  }

  const WILAYA_PROFILES = {"01": {"tifinagh": "ⴰⴷⵔⴰⵔ", "overview": "تقع ولاية أدرار (رقم 01 في التقسيم الإداري الجزائري) بالجنوب الغربي للجزائر. يسودها المناخ الصحراوي، وتغلب الرمال على تضاريسها مع هضاب صخرية قاحلة شمالاً تُعرف بالحمادات، ويطغى عليها الطابع الريفي الحضري مع كثافة سكانية منخفضة قياساً بمساحتها الواسعة.", "major_cities": ["أدرار", "رقان", "تسابيت", "زاوية كنتة", "تمنطيط", "أولف", "فنوغيل"], "admin": [["عاصمة الولاية", "أدرار"], ["رمز الولاية", "01"], ["ولاية منذ", "1974"], ["الموقع الرسمي", "wilaya-adrar.dz"], ["المساحة", "427,368 كم²"], ["تعداد السكان", "399,714 نسمة (إحصاء 2008 م)"], ["الكثافة", "0,93 نسمة/كم²"], ["عدد الدوائر", "11"], ["عدد البلديات", "28"], ["عدد القصور", "299"]], "dialect": "يتحدث السكان اللغة العربية، إلى جانب اللغة الزناتية لا سيما في منطقة قورارة (نواحي تيميمون)، وهي لغة فرقة أهليل المحلية للتراث الفلكلوري والشعبي.", "pop_note": "تقدّر مساحة الولاية بـ 427,000 كم² ويبلغ عدد سكانها 389,898 نسمة وفق إحصاء 2008 (موزعين على 11 دائرة و28 بلدية و299 قصراً).", "pyramid_2008": [["85 سنة فأكثر", "639", "640"], ["80 إلى 84 سنة", "664", "908"], ["75 إلى 79 سنة", "1,628", "1,842"], ["70 إلى 74 سنة", "1,879", "2,232"], ["65 إلى 69 سنة", "3,001", "3,456"], ["60 إلى 64 سنة", "3,239", "3,677"], ["55 إلى 59 سنة", "4,744", "4,649"], ["50 إلى 54 سنة", "5,533", "5,912"], ["45 إلى 49 سنة", "8,565", "8,868"], ["40 إلى 44 سنة", "9,616", "9,989"], ["35 إلى 39 سنة", "10,921", "10,824"], ["30 إلى 34 سنة", "12,401", "12,303"], ["25 إلى 29 سنة", "19,642", "20,097"], ["20 إلى 24 سنة", "23,175", "23,822"], ["15 إلى 19 سنة", "23,200", "24,561"], ["10 إلى 14 سنة", "22,451", "23,108"], ["5 إلى 9 سنوات", "21,253", "22,351"], ["0 إلى 4 سنوات", "23,287", "24,567"], ["غير معروف", "39", "31"]], "borders": [["شمالاً", "ولاية بشار، ولاية البيض، ولاية غرداية"], ["شرقاً", "ولاية غرداية، ولاية تمنراست"], ["غرباً", "ولاية تندوف، ولاية بشار، دولة موريتانيا"], ["جنوباً", "ولاية تمنراست، دولة مالي"]], "climate": [["مناخ شبه صحراوي", "يشمل شمال الولاية (شمال قورارة) بصيف حار وشتاء معتدل البرودة وأمطار نادرة ومفاجئة."], ["مناخ صحراوي", "يغطي معظم مساحة الولاية بصيف شديد الحرارة وشتاء معتدل."], ["مناخ شبه مداري", "صيف حار ورطب وشتاء جاف مع أمطار موسمية صيفية."]], "topography": [["الأودية", "وادي الساورة (مسعود)، وادي أمقيدن (المنيعة)، وادي قارته (شمال شرق تيديكلت)."], ["العرق", "أجزاء من العرق الغربي الكبير والعرق الشرقي الكبير (قورارة/تيميمون) وعرق شاش."], ["الهضاب", "هضبة تادمايت."], ["الحمائد", "سهول صحراوية قاحلة أبرزها حمادة تانزروفت."], ["السبخات", "منخفضات ملحية رسوبية وكلسية في مجاري الأودية، أبرزها سبخة تمنطيط."]], "ecology": "النظام البيئي الصحراوي بالمنطقة هش ومعرّض للتصحر الذي يهدد الواحات؛ ويعمل الفلاحون بدعم السلطات على توسيع الواحات واستحداث محيطات زراعية بتقنيات ري مقتصدة.", "flora": "إضافة إلى زراعة الواحات المعيشية، يمتد غطاء نباتي بري بالمراعي الحدودية (برج باجي مختار وتيمياوين) مثل: الرتم، الأكاسيا، ساليفا، وأريستيدا.", "fauna": "تعيش بالولاية أنواع صحراوية متعددة من أبرزها: الفنك، الغزال، الجربوع، قنفذ الصحراء، الجمال، الضربان، الأفاعي ذات القرون، العقارب، وسمك الرمل.", "water": "رغم ندرة المياه السطحية، تُزوَّد غالبية البلديات والقصور بمياه الشرب من المياه الجوفية المقدّر احتياطها بنحو 40 ألف مليار م³ (وتُشير السلطات المحلية إلى أن عدم تسديد نحو 70% من الفواتير أدى لتقليص ساعات التزويد).", "foggara": "اعتمد السكان تاريخياً نظام «الفقارة» التعاوني لاستغلال المياه الجوفية وتقاسمها بالحصص (وحدة القياس: القيراط). تراجع الاهتمام بترميمها بعد انتشار الآبار الارتوازية ما أدى إلى تضرر ونضوب كثير منها.", "admin_history": [["14 أوت 1905", "إنشاء أقاليم الجنوب الأربعة: عين الصفراء، غرداية، الواحات، وتقرت."], ["7 أوت 1957", "استبدال أقاليم الجنوب بمحافظات (الساورة والواحات)، فضُمّت أدرار وتيميمون إلى محافظة الساورة."], ["1962–1974", "بعد الاستقلال بقيت أدرار ضمن ولاية الساورة ممثلة بدائرتي أدرار وتيميمون."], ["1974 / 1983", "استحداث ولاية أدرار (رفع الولايات من 17 إلى 31)، واحتفظت بحدودها في تقسيم 1983 (48 ولاية)."]], "prehistory": "يعود تاريخ المنطقة لعصور ما قبل التاريخ (40 إلى 60 ألف سنة) بدليل الغابات المتحجرة في أولف وهضبة تادمايت والعرق الكبير، والنقوش الحجرية التي توثق الحياة اليومية القديمة والأدوات الحجرية في الهقار والطاسيلي وتوات وقورارة والساورة.", "jews_history": [["132–135 م", "هجرات مجتمعات يهودية ومجموعات متهوّدة قادمة من برقة عبر إقليم الجيتول هرباً من الرومان نحو توات ومزاب."], ["القرن الثالث م", "وصول جماعات قادمة من سوريا عبر برقة."], ["القرن السابع م", "قدوم جماعة يهودية من شبه جزيرة أيبيريا."]], "battles": [["15/10/1957", "انتفاضة حاسي صاكة"], ["06/11/1957", "معركة تسلقة"], ["27/11/1957", "معركة حاسي غنبو"], ["ديسمبر 1959", "عملية قصر تاغوزي"], ["13/03/1960", "معركة دماغ لعبيد"], ["08/10/1960", "معركة بوغرافة"], ["10/10/1961", "معركة حاسي قرقور"], ["20/10/1961", "معركة الضبابة"]], "nuclear_tests": [["13/02/1960", "اليربوع الأزرق (أول تجربة نووية فرنسية بمنطقة حمودية برقان)"], ["04/1960", "اليربوع الأبيض"], ["27/12/1960", "اليربوع الأحمر"], ["25/04/1961", "اليربوع الأخضر"]], "independence": "عقب الاستقلال (5 جويلية 1962) نشبت حرب الرمال في أكتوبر 1963 حول أقاليم أدرار وبشار وتندوف، وانتهت بوقف إطلاق النار في 20 فيفري 1964 بوساطة منظمة الوحدة الأفريقية. بقي الجيش الفرنسي في قاعدة رقان بموجب اتفاقيات إيفيان قبل إنهاء تواجده عام 1969.", "travelers": [["ابن بطوطة", "زار توات وذكر قصر «بودا» كأكبر قصورها ووصف كثرة نخيلها وتمورها وطبيعتها الرملية والملحية."], ["ابن خلدون", "أشار إلى فواكه توات وتيكورارين وأهمية «تمنطيط» كمركز عمراني ومحطة رئيسية لقوافل التجارة نحو بلاد السودان ومالي."], ["العياشي", "وصف في رحلته الحجازية قرى تسابيت وضريح سيدي محمد بن الصالح المعروف بعريان الراس."], ["ابن حوقل", "ذكر قلة المياه وطبيعة البراري بين بلاد السودان والمغرب وصعوبة مسالكها إلا شتاءً."], ["الحسن الوزان", "وصف إقليم قورارة (تيكورارين) بأنه منطقة مأهولة تضم عشرات القصور وسط حدائق النخيل شرق تسابيت."], ["عبد الكريم بن البكري", "وصف توات بكونها صحراء متعددة القصور تمتد من الشرق (تيميمون وشروين وتمنطيط ووادي الحناء) إلى الغرب وسط حدائق النخيل."], ["القاضي محمد بن عبد الحق", "ذكر أنها على مسيرة 13 يوماً من سجلماسة وتضم في القرن 11 نحو 200 قصر، أوسطها بودة وتيمي وتمنطيط."], ["أحمد الإدريسي الطاهري", "أشار إليها في كتاب «نسيم النفحات» كأرض ذات سباخ ورمال وشدة حرارة ينبت بها النخيل أساساً."]], "etymology": "«أدرار» اسم مذكر مفرد في اللغة الأمازيغية ويعني «الجبل» (جمعه: إدورار / إدهور)، وهي لفظة واسعة الانتشار في البلاد الأمازيغية.", "islamic_colonial": [["القرن 1 م / 517 م", "بحسب مارتان وأوليال استقرت جماعات يهودية بإقليم الجيتول وأسست قصور تخفيفت وتمنطيط وتماسخت وتسفاوت (سنة 517 م)؛ ووصلت لاحقاً جماعات من يثرب مع الفتوحات الإسلامية، قبل أن يعتنق قدماؤهم الإسلام بتمنطيط."], ["46 هـ / 666 م", "وصول الإسلام إلى توات على يد التجار والدعاة تزامناً مع حملة عقبة بن نافع الفهري، ثم شهدت المنطقة ردة مؤقتة."], ["82 هـ / 701 م", "عودة أهل توات إلى الإسلام بعد هزيمة الكاهنة على يد حسان بن النعمان في عهد عبد الملك بن مروان، فازدهرت الحركة العلمية والزوايا."], ["106 هـ / 725 م", "تشييد أقدم مسجد بالولاية بقصر تيلوت في تمنطيط."], ["القرن 20 م (الثورة)", "خضعت أدرار للاستعمار الفرنسي مطلع القرن العشرين وكانت ضمن الولاية السادسة التاريخية إبان الثورة التحريرية."]], "demographics": "يضم مجتمع ولاية أدرار عدة مكوّنات تاريخية: العرب (بنو معقل، كنتة بزاوية كنتة، أولاد علي بن موسى بتمنطيط، بنو هلال — ويُقسَّمون تقليدياً إلى الشرفاء والمرابطين والعرب)، الزناتة والأمازيغ، الطوارق (خاصة ببرج باجي مختار وتيمياوين والحي الغربي بني وسكت بأدرار)، إضافة إلى السكان الأصليين / الحراطين ومجتمعات إفريقية جنوب الصحراء.", "pop_growth": [["نسبة النمو السكاني", "2.57%"], ["1987", "216,931 نسمة"], ["1998", "311,951 نسمة"], ["2005", "387,635 نسمة"], ["2008", "389,898 نسمة"], ["2010", "422,331 نسمة"]], "zawiyas": ["زاوية الشيخ سيدي محمد بالكبير (أدرار)", "زاوية الشيخ العبقري (تيميمون)", "زاوية مولاي التهامي (أوقدیم)", "زاوية الشيخ سيدي علي بن حنيني (زاجلوا مرابطين)", "زاوية الشيخ الحسان (إن زغمير)", "زاوية الشيخ مولاي عبد الله (سالي)", "زاوية الشيخ باي (أولف)", "زاوية الشيخ مولاي عبد الله الرقاني (رقان)", "زاوية الشيخ عبد الكبير بالكبير (غمارة بودة)", "زاوية الضاوية (أدرار)", "زاوية الشيخ الحاج محمد البكاري (تيميمون)", "زاوية سيدي الحاج محمد بن سالم عبد الفتاح بلعياد (تسابيت)", "زاوية الشيخ سيدي الحبيب تسقاوت", "زاوية الشيخ الحج عبد الكريم بباحو", "زاوية الحاج أحمد الشيخ (تيلولين)", "زاوية الشيخ سيدي محمد ابالحاج (تيلولبين)", "الزاوية الأحمدية التيجانية (أوقروت — الشيخ سيدي الحاج صالح أوكادوا)"], "manuscripts_note": "تحتضن أدرار ما لا يقل عن 12,000 مخطوط موزعة على نحو 50 خزانة من قورارة شمالاً إلى تيديكلت جنوباً، وتغطي الفقه والحديث والتفسير والفلسفة والفلك والزراعة.", "manuscripts": [["الخزانة البكرية للحاج عبد الحق القاضي", "تمنطيط", "≈ 2,500 مخطوط"], ["خزانة الشيخ محمد باي بلعالم", "أولف", "1,500 مخطوط (منها الغنية في الفقه)"], ["خزانة الشيخ الحاج محمد بالكبير", "مدينة أدرار", "1,500 مخطوط"], ["خزانة المطارفة لمحمد الطيب (ت 1987)", "المطارفة", "600 مخطوط"], ["خزانة الحاج محمد باللوليد", "قصر بوكان", "≈ 500 مخطوط"], ["خزانة الحاج حسن", "أنزغمير", "≈ 400 مخطوط"], ["خزانة بني يلو", "بودة", "240 مخطوط"], ["خزانة سليماني علي بن محمد", "مدينة أدرار", "200 مخطوط"], ["خزانة الإمام المغيلي", "زاوية كنتة", "150 مخطوط (متبقية)"], ["خزانة كوسام", "أدرار", "≈ 150 مخطوط"]], "folklore": "تبرز فرقة «أهل الليل» المصنّفة ضمن التراث العالمي لليونسكو، إلى جانب طبوع أخرى مثل: البارود، برزانة، الشلالي، التيندي الزمار، الطبل، الحضرة، قرقابو، وداراني.", "economy_agri_trade": [["الفلاحة", "تغلب الزراعة الواحية المعيشية المروية بالمياه الجوفية، وتتصدر برج باجي مختار تربية الماشية بالولاية وتُقام بها تظاهرة «عيد الجمل» السنوية."], ["التجارة والمقايضة", "تطورت التجارة مع شبكة الطرق (نحو 1,400 كم عن وهران)، وتشمل تجارة المقايضة مع دول الساحل/مالي تصدير التمور والتبغ واستيراد المواشي والجمال تحت رقابة الجمارك والتجارة والفلاحة والبيطرة."]], "economy_infra": [["الطرق الوطنية", "2,188 كم"], ["الطرق الولائية", "650 كم"], ["الطرق البلدية", "429 كم"], ["مشاريع طرق (2010–2014)", "400 كم إضافية + إعادة بناء جسر فم الخنق (انهار خريف 2008)"], ["السكن (أكتوبر 2009)", "9,000 وحدة منجزة و5,590 قيد الإنجاز (+23,000 وحدة بمخطط 2010–2014)"]], "economy_energy": [["النفط والغاز (السبع)", "أول اكتشاف زيت عام 1980، واحتياطي غاز طبيعي يُقدَّر بـ 170 مليار م³ واحتياطي نفطي بـ 600 مليون برميل."], ["مصفاة السبع", "شراكة سوناطراك (30%) وشركة صينية (70%)، قيمة العقد 106 مليون دولار، قدرة 600,000 طن/سنة، 8 أنواع وقود منها الكيروسين لبشار وتندوف وتمنراست (500 عامل صيني و1,200 جزائري)."], ["غاز المدينة", "تغطية 2,500 مسكن بأدرار منذ 2000، ومشروع ربط بئر السبع بعين صالح (2008–2010) بشبكة نقل طولها 1,149 كم وتوزيع 785 كم."]], "tourism": [["القصور", "تيميمون، تمنطيط، زاوية كنتة، وأهمها قصر حماد الأثري، إضافة إلى العديد من الحصون والقصبات المتميزة بهندستها المعمارية ومخطوطاتها."], ["الطبيعة", "الواحات الممتدة من أقصى قورارة شمالاً إلى حدود تيديكلت، مغارة قصر تماسخت، الأشجار المتحجرة، وكهوف الشارف بمنطقة أولف (تيمقتن)."], ["الفنادق والمخيمات", "فندق توات (أدرار)، فندق قورارة (تيميمون)، فندق تيمي، نزل أقرينج، فندق الجامعة الإفريقية، ومخيمات: مراقن (أدرار)، النخيل، ووردة الرمال (تيميمون)."], ["مشاريع 2009", "إنجاز مركز الإعلام والتوجيه السياحي، ومركزين للصناعة التقليدية برقان وشروين."]], "crafts": "صناعة الفخار، صناعة النسيج، الصناعة الجلدية، صناعة الحلي، السلالة، واللباس التقليدي.", "cuisine": "خبز القلة، العيش أو الطعام (أوشو)، المردود (بحكوكس)، التكبوس، السفوف (إفاريقن)، البطنة (تبطانت)، الكنود (خبز أنور)، وكسرة الرضفة (دقيق قمح يُطهى فوق حجارة مسطحة ويُغطى بالرماد وتشبه التقلة عند التوارق). الأسماء بين قوسين بالزناتية.", "transport_land": [["حضري", "حافلات من 9 إلى 25 مقعد أو سيارات الأجرة."], ["محلي", "حافلات لنقل الركاب بين البلديات والقصور ومركز الولاية (أدرار)."], ["بين الولايات", "خطوط نحو الجزائر، وهران، تلمسان، سطيف، بشار، بني عباس، تندوف، عين صالح، تمنراست، ورقلة، غرداية وغيرها (من محطة أدرار وبعضها من تيميمون)."]], "transport_air": [["مطار سيدي محمد بلكبير الدولي", "أُنشئ عام 1983؛ رحلات داخلية وأخرى دولية خاصة في موسم الحج."], ["مطار تيميمون (قورارة) الوطني", "سند رئيسي لقطاع السياحة بمدينة تيميمون."], ["مطار برج باجي مختار", "يربط أقصى جنوب الولاية بباقي الوطن."]], "health": [["مستشفيات ومراكز", "مستشفى ابن سينا (أدرار)، مستشفى محمد الهاشمي (تيميمون)، مستشفى رقان، مستشفى نور الدين الصحراوي (أولف)، مستشفى برج باجي مختار، مستشفى زاوية كنتة، مستشفى أوقروت، ومركز مستشفى تيليلا."], ["سعة المرافق الجديدة", "مستشفى تليلان (240 سرير)، مستشفى المسنين (120 سرير)، مستشفى الأمراض النفسية (120 سرير)، مركز السرطان (120 سرير)."], ["التغطية الصحية (2014)", "طبيب متخصص لكل 6,722 ساكن، ممارس عام لكل 1,200 ساكن، وصيدلي لكل 8,780 ساكن."]], "university": "بدأت عام 1986 بإنشاء المعهد الوطني العالي للشريعة بأدرار، وتحولت عام 2001 إلى جامعة أدرار (الجامعة الإفريقية / جامعة العقيد أحمد دراية على الطريق الوطني رقم 6)، وتضم 3 كليات: الآداب والعلوم الإنسانية، العلوم الاجتماعية والعلوم الإسلامية، والعلوم وعلوم الهندسة.", "parliament_2017_2022": [["عدد النواب", "5 نواب (الدورة التشريعية 2017–2022)"], ["التوزيع حسب الجنس", "رجال: 4 (80%) | نساء: 1 (20%)"], ["جبهة التحرير الوطني", "2 نواب (40%)"], ["تجمع أمل الجزائر", "1 نائب (20%)"], ["التجمع الوطني الديمقراطي", "1 نائب (20%)"], ["حزب الكرامة", "1 نائب (20%)"]], "gallery": [{"src": "assets/images/media_044.jpg", "cap": "خريطة موقع ولاية أدرار في الجزائر"}, {"src": "assets/images/media_045.jpg", "cap": "خريطة التقسيم الإداري لولاية أدرار"}, {"src": "assets/images/media_046.jpg", "cap": "سمكة الرمل بصحراء أدرار"}, {"src": "assets/images/media_047.jpg", "cap": "توزيع الماء بواحة تيميمون (الفقارة)"}, {"src": "assets/images/media_048.jpg", "cap": "نقوش حجرية في الصحراء الجزائرية"}, {"src": "assets/images/media_049.jpg", "cap": "الهرم السكاني 2008 (60 سنة فأكثر)"}, {"src": "assets/images/media_050.jpg", "cap": "الهرم السكاني 2008 (0 إلى 59 سنة)"}, {"src": "assets/images/media_051.jpg", "cap": "خريطة موريتانيا ونوميديا وإفريقية والجيتول"}, {"src": "assets/images/media_052.jpg", "cap": "مسجد وزاوية الشيخ سيدي محمد بالكبير"}, {"src": "assets/images/media_053.jpg", "cap": "رقصة البارود بإحدى ساحات أدرار"}, {"src": "assets/images/media_054.jpg", "cap": "شكل زراعة الواحة (تيميمون)"}, {"src": "assets/images/media_055.jpg", "cap": "حقل مستصلح مزروع بالقمح"}, {"src": "assets/images/media_056.jpg", "cap": "طريق بودة أكبر تجمع تجاري بأدرار"}, {"src": "assets/images/media_057.jpg", "cap": "التوزيع الجنسي لنواب البرلمان (2017–2022)"}, {"src": "assets/images/media_058.jpg", "cap": "التوزيع الحزبي لنواب البرلمان (2017–2022)"}, {"src": "assets/images/media_059.jpg", "cap": "دار السياحة لولاية أدرار"}, {"src": "assets/images/media_060.jpg", "cap": "سطح فندق قورارة بتيميمون"}, {"src": "assets/images/media_061.jpg", "cap": "حرفي يقوم بصناعة الفخار"}, {"src": "assets/images/media_062.jpg", "cap": "القدر وفوقه الكسكاس"}, {"src": "assets/images/media_063.jpg", "cap": "توزيع المياه عبر الفقارة"}, {"src": "assets/images/media_064.jpg", "cap": "كهوف الشارف بتيمقتن (أولف)"}, {"src": "assets/images/media_065.jpg", "cap": "معلم تقليدي بولاية أدرار"}], "references_note": "ملخص أبرز المراجع والوصلات الواردة في ملف ولاية أدرار:", "references_list": [["وصلات داخلية", "دوائر ولاية أدرار، دائرة أدرار، بلدية أدرار ومدينتها، الساورة، قائمة خزائن مخطوطات ولاية أدرار، قصبة لحرار."], ["وصلات خارجية", "موقع ولاية أدرار الرسمي (wilaya-adrar.dz)، موقع جامعة أدرار، إذاعة أدرار الجهوية (البث الحي)."], ["إحصاءات ومراجع رسمية", "الديوان الوطني للإحصائيات (إحصاء 2008 / rgph2008.ons.dz)، مديرية السياحة لولاية أدرار، أعضاء المجلس الشعبي الوطني (العهدة الثامنة 2017–2022)."], ["مراجع صحفية وتاريخية", "جريدة الخبر، جريدة الوطن، يومية المساء، صوت الأحرار، الشروق أون لاين، إسلام أون لاين، شبكة الإعلام العربية، وكالة الأنباء السعودية."], ["كتب ومصادر تراثية", "تحفة النظار لابن بطوطة (الجزء 1 و2)، الرحلة العياشية لعبد الله العياشي، صورة الأرض لابن حوقل، كتاب كريستين شانتون (2003)، رشيد بليل (Les oasis du Gourara)، إليزيه ريكلو (Nouvelle géographie universelle)."]], "hero": "assets/images/media_044.jpg", "hero_cap": "خريطة موقع ولاية أدرار في الجزائر"}, "02": {"hero": "assets/images/media_066.jpg", "hero_cap": "خريطة موقع ولاية الشلف في الجزائر", "gallery": []}, "03": {"hero": "assets/images/media_067.jpg", "hero_cap": "خريطة موقع ولاية الأغواط في الجزائر", "gallery": [{"src": "assets/images/media_068.jpg", "cap": "خريطة تقسيم ولاية الأغواط"}]}, "04": {"hero": "assets/images/media_069.jpg", "hero_cap": "صورة لولاية أم البواقي", "gallery": [{"src": "assets/images/media_070.jpg", "cap": "خريطة موقع ولاية أم البواقي في الجزائر"}]}, "05": {"hero": "assets/images/media_071.jpg", "hero_cap": "صورة من ولاية باتنة", "gallery": [{"src": "assets/images/media_072.jpg", "cap": "خريطة موقع ولاية باتنة في الجزائر"}]}, "06": {"hero": "assets/images/media_073.jpg", "hero_cap": "خريطة موقع ولاية بجاية في الجزائر", "gallery": []}, "07": {"hero": "assets/images/media_074.jpg", "hero_cap": "مشهد طبيعي بولاية بسكرة", "gallery": [{"src": "assets/images/media_075.jpg", "cap": "خريطة موقع ولاية بسكرة في الجزائر"}]}, "08": {"hero": "assets/images/media_076.jpg", "hero_cap": "واحة وقصر تقليدي بولاية بشار", "gallery": [{"src": "assets/images/media_077.jpg", "cap": "خريطة موقع ولاية بشار في الجزائر"}]}, "09": {"hero": "assets/images/media_078.jpg", "hero_cap": "خريطة موقع ولاية البليدة في الجزائر", "gallery": []}, "10": {"hero": "assets/images/media_079.jpg", "hero_cap": "خريطة موقع ولاية البويرة في الجزائر", "gallery": []}, "11": {"hero": "assets/images/media_080.jpg", "hero_cap": "واحة وجبال الهقار بولاية تمنراست", "gallery": [{"src": "assets/images/media_081.jpg", "cap": "خريطة موقع ولاية تمنراست في الجزائر"}]}, "12": {"hero": "assets/images/media_082.jpg", "hero_cap": "السور التاريخي لمدينة تبسة", "gallery": []}, "13": {"hero": "assets/images/media_083.jpg", "hero_cap": "مقر ولاية تلمسان", "gallery": [{"src": "assets/images/media_084.jpg", "cap": "خريطة موقع ولاية تلمسان في الجزائر"}]}, "14": {"hero": "assets/images/media_085.jpg", "hero_cap": "منظر ليلي لمدينة تيارت", "gallery": [{"src": "assets/images/media_086.jpg", "cap": "خريطة موقع ولاية تيارت في الجزائر"}]}, "15": {"hero": "assets/images/media_087.jpg", "hero_cap": "شارع بوسط مدينة تيزي وزو", "gallery": [{"src": "assets/images/media_088.jpg", "cap": "خريطة موقع ولاية تيزي وزو في الجزائر"}]}, "16": {"hero": "assets/images/media_089.jpg", "hero_cap": "خريطة موقع ولاية الجزائر في الجزائر", "gallery": [{"src": "assets/images/media_090.jpg", "cap": "خريطة بلديات ولاية الجزائر"}]}, "17": {"hero": "assets/images/media_091.jpg", "hero_cap": "خريطة موقع ولاية الجلفة في الجزائر", "gallery": []}, "18": {"hero": "assets/images/media_092.jpg", "hero_cap": "ساحل ولاية جيجل", "gallery": [{"src": "assets/images/media_093.jpg", "cap": "خريطة موقع ولاية جيجل في الجزائر"}]}, "19": {"hero": "assets/images/media_094.jpg", "hero_cap": "خريطة موقع ولاية سطيف في الجزائر", "gallery": [{"src": "assets/images/media_095.jpg", "cap": "خريطة بلديات ولاية سطيف"}]}, "20": {"hero": "assets/images/media_096.jpg", "hero_cap": "مقر بلدية سعيدة", "gallery": [{"src": "assets/images/media_097.jpg", "cap": "خريطة موقع ولاية سعيدة في الجزائر"}]}, "21": {"hero": "assets/images/media_098.jpg", "hero_cap": "شارع بوسط مدينة سكيكدة", "gallery": [{"src": "assets/images/media_099.jpg", "cap": "خريطة موقع ولاية سكيكدة في الجزائر"}]}, "22": {"hero": "assets/images/media_100.jpg", "hero_cap": "خريطة موقع ولاية سيدي بلعباس في الجزائر", "gallery": [{"src": "assets/images/media_101.jpg", "cap": "خريطة بلديات ولاية سيدي بلعباس"}]}, "23": {"hero": "assets/images/media_102.jpg", "hero_cap": "خريطة موقع ولاية عنابة في الجزائر", "gallery": []}, "24": {"hero": "assets/images/media_103.jpg", "hero_cap": "مناظر ومعالم من ولاية قالمة", "gallery": [{"src": "assets/images/media_104.jpg", "cap": "خريطة موقع ولاية قالمة في الجزائر"}]}, "25": {"hero": "assets/images/media_105.jpg", "hero_cap": "جسر في مدينة قسنطينة", "gallery": [{"src": "assets/images/media_106.jpg", "cap": "خريطة موقع ولاية قسنطينة في الجزائر"}]}, "26": {"hero": "assets/images/media_107.jpg", "hero_cap": "خريطة موقع ولاية المدية في الجزائر", "gallery": []}, "27": {"hero": "assets/images/media_108.jpg", "hero_cap": "مقر بلدية مستغانم", "gallery": [{"src": "assets/images/media_109.jpg", "cap": "خريطة موقع ولاية مستغانم في الجزائر"}]}, "28": {"hero": "assets/images/media_110.jpg", "hero_cap": "خريطة موقع ولاية المسيلة في الجزائر", "gallery": []}, "29": {"hero": "assets/images/media_111.jpg", "hero_cap": "ساحة الأمير عبد القادر في معسكر", "gallery": [{"src": "assets/images/media_112.jpg", "cap": "خريطة موقع ولاية معسكر في الجزائر"}]}, "30": {"hero": "assets/images/media_113.jpg", "hero_cap": "محطة القطار بولاية ورقلة", "gallery": [{"src": "assets/images/media_114.jpg", "cap": "خريطة موقع ولاية ورقلة في الجزائر"}]}, "31": {"hero": "assets/images/media_115.jpg", "hero_cap": "منظر من مدينة وهران", "gallery": [{"src": "assets/images/media_116.jpg", "cap": "خريطة موقع ولاية وهران في الجزائر"}]}, "32": {"hero": "assets/images/media_117.jpg", "hero_cap": "مدخل ولاية البيض", "gallery": [{"src": "assets/images/media_118.jpg", "cap": "خريطة موقع ولاية البيض في الجزائر"}]}, "33": {"hero": "assets/images/media_119.jpg", "hero_cap": "مديرية التنظيم والشؤون العامة بولاية إليزي", "gallery": [{"src": "assets/images/media_120.jpg", "cap": "خريطة موقع ولاية إليزي في الجزائر"}]}, "34": {"hero": "assets/images/media_121.jpg", "hero_cap": "خريطة موقع ولاية برج بوعريريج في الجزائر", "gallery": []}, "35": {"hero": "assets/images/media_122.jpg", "hero_cap": "خريطة موقع ولاية بومرداس في الجزائر", "gallery": []}, "36": {"hero": "assets/images/media_123.jpg", "hero_cap": "ساحة عامة بولاية الطارف", "gallery": [{"src": "assets/images/media_124.jpg", "cap": "خريطة بلديات ولاية الطارف"}]}, "37": {"hero": "assets/images/media_125.jpg", "hero_cap": "معلم الجمل بولاية تندوف", "gallery": [{"src": "assets/images/media_126.jpg", "cap": "خريطة موقع ولاية تندوف في الجزائر"}]}, "38": {"hero": "assets/images/media_127.jpg", "hero_cap": "جبال الونشريس بولاية تيسمسيلت", "gallery": [{"src": "assets/images/media_128.jpg", "cap": "خريطة موقع ولاية تيسمسيلت في الجزائر"}]}, "39": {"hero": "assets/images/media_129.jpg", "hero_cap": "خريطة موقع ولاية الوادي في الجزائر", "gallery": []}, "41": {"hero": "assets/images/media_130.jpg", "hero_cap": "إطلالة على مدينة سوق أهراس", "gallery": [{"src": "assets/images/media_131.jpg", "cap": "خريطة موقع ولاية سوق أهراس في الجزائر"}]}, "42": {"hero": "assets/images/media_132.jpg", "hero_cap": "مدينة تيبازة", "gallery": [{"src": "assets/images/media_133.jpg", "cap": "خريطة موقع ولاية تيبازة في الجزائر"}]}, "40": {"hero": "assets/images/media_134.jpg", "hero_cap": "مشهد جبلي من ولاية خنشلة", "gallery": [{"src": "assets/images/media_135.jpg", "cap": "خريطة موقع ولاية خنشلة في الجزائر"}]}, "43": {"hero": "assets/images/media_136.jpg", "hero_cap": "المدينة العتيقة بميلة", "gallery": [{"src": "assets/images/media_137.jpg", "cap": "خريطة موقع ولاية ميلة في الجزائر"}]}, "44": {"hero": "assets/images/media_138.jpg", "hero_cap": "ساحة عامة بولاية عين الدفلى", "gallery": [{"src": "assets/images/media_139.jpg", "cap": "خريطة موقع ولاية عين الدفلى في الجزائر"}]}, "45": {"hero": "assets/images/media_140.jpg", "hero_cap": "خريطة موقع ولاية النعامة في الجزائر", "gallery": []}, "46": {"hero": "assets/images/media_141.jpg", "hero_cap": "منظر من مدينة عين تموشنت", "gallery": [{"src": "assets/images/media_142.jpg", "cap": "خريطة موقع ولاية عين تموشنت في الجزائر"}]}, "47": {"hero": "assets/images/media_143.jpg", "hero_cap": "خريطة موقع ولاية غرداية في الجزائر", "gallery": []}, "48": {"hero": "assets/images/media_144.jpg", "hero_cap": "معلم ونخيل بولاية غليزان", "gallery": [{"src": "assets/images/media_145.jpg", "cap": "خريطة موقع ولاية غليزان في الجزائر"}]}, "49": {"hero": "assets/images/media_146.jpg", "hero_cap": "خريطة موقع ولاية تيميمون في الجزائر", "gallery": []}, "50": {"hero": "assets/images/media_147.jpg", "hero_cap": "الطريق الصحراوي بولاية برج باجي مختار", "gallery": [{"src": "assets/images/media_148.jpg", "cap": "خريطة موقع ولاية برج باجي مختار في الجزائر"}]}, "51": {"hero": "assets/images/media_149.jpg", "hero_cap": "طريق جبلي بولاية أولاد جلال", "gallery": [{"src": "assets/images/media_150.jpg", "cap": "خريطة موقع ولاية أولاد جلال في الجزائر"}]}, "54": {"hero": "assets/images/media_151.jpg", "hero_cap": "خريطة موقع ولاية عين قزام في الجزائر", "gallery": []}, "55": {"hero": "assets/images/media_152.jpg", "hero_cap": "أطلال قصر سلطان تقرت", "gallery": [{"src": "assets/images/media_153.jpg", "cap": "خريطة موقع ولاية تقرت في الجزائر"}]}, "56": {"hero": "assets/images/media_154.jpg", "hero_cap": "هضبة وواحة بولاية جانت", "gallery": [{"src": "assets/images/media_155.jpg", "cap": "خريطة موقع ولاية جانت في الجزائر"}]}, "57": {"hero": "assets/images/media_156.jpg", "hero_cap": "خريطة موقع ولاية المغير في الجزائر", "gallery": []}, "58": {"hero": "assets/images/media_157.jpg", "hero_cap": "القصر والواحة بولاية المنيعة", "gallery": [{"src": "assets/images/media_158.jpg", "cap": "خريطة موقع ولاية المنيعة في الجزائر"}]}, "59": {"hero": "assets/images/media_159.jpg", "hero_cap": "خريطة موقع ولاية أفلو في الجزائر", "gallery": []}, "60": {"hero": "assets/images/media_160.jpg", "hero_cap": "خريطة موقع ولاية بريكة في الجزائر", "gallery": []}, "61": {"hero": "assets/images/media_161.jpg", "hero_cap": "خريطة موقع ولاية القنطرة في الجزائر", "gallery": []}, "62": {"hero": "assets/images/media_162.jpg", "hero_cap": "خريطة موقع ولاية بئر العاتر في الجزائر", "gallery": []}, "63": {"hero": "assets/images/media_163.jpg", "hero_cap": "خريطة موقع ولاية العريشة في الجزائر", "gallery": [{"src": "assets/images/media_164.jpg", "cap": "خريطة جغرافية لموقع العريشة"}]}, "64": {"hero": "assets/images/media_165.jpg", "hero_cap": "مدخل مدينة قصر الشلالة", "gallery": [{"src": "assets/images/media_166.jpg", "cap": "خريطة بلديات ولاية قصر الشلالة"}, {"src": "assets/images/media_167.jpg", "cap": "خريطة جغرافية لموقع قصر الشلالة"}]}, "65": {"hero": "assets/images/media_168.jpg", "hero_cap": "خريطة موقع ولاية عين وسارة في الجزائر", "gallery": []}, "66": {"hero": "assets/images/media_169.jpg", "hero_cap": "خريطة موقع ولاية مسعد في الجزائر", "gallery": []}, "67": {"hero": "assets/images/media_170.jpg", "hero_cap": "خريطة موقع ولاية قصر البخاري في الجزائر", "gallery": []}, "68": {"hero": "assets/images/media_171.jpg", "hero_cap": "خريطة موقع ولاية بوسعادة في الجزائر", "gallery": [{"src": "assets/images/media_172.jpg", "cap": "الولايات المجاورة لولاية بوسعادة"}]}, "69": {"hero": "assets/images/media_173.jpg", "hero_cap": "خريطة موقع ولاية الأبيض سيدي الشيخ في الجزائر", "gallery": [{"src": "assets/images/media_174.jpg", "cap": "حدود ولاية الأبيض سيدي الشيخ"}]}, "52": {"hero": "assets/images/media_175.jpg", "hero_cap": "مقر المقاطعة الإدارية ببني عباس", "gallery": [{"src": "assets/images/media_176.jpg", "cap": "خريطة موقع ولاية بني عباس في الجزائر"}]}, "53": {"hero": "assets/images/media_177.jpg", "hero_cap": "مشهد صحراوي بولاية عين صالح", "gallery": [{"src": "assets/images/media_178.jpg", "cap": "خريطة موقع ولاية عين صالح في الجزائر"}]}};
  const WILAYA_REGION_MAP = {
    "01":"الجنوب","02":"الوسط","03":"الهضاب العليا","04":"الشرق","05":"الشرق","06":"الشرق","07":"الجنوب","08":"الجنوب",
    "09":"الوسط","10":"الوسط","11":"أقصى الجنوب","12":"الشرق","13":"الغرب","14":"الهضاب العليا","15":"الوسط","16":"الوسط",
    "17":"الهضاب العليا","18":"الشرق","19":"الشرق","20":"الهضاب العليا","21":"الشرق","22":"الغرب","23":"الشرق","24":"الشرق",
    "25":"الشرق","26":"الوسط","27":"الغرب","28":"الهضاب العليا","29":"الغرب","30":"الجنوب","31":"الغرب","32":"الهضاب العليا",
    "33":"أقصى الجنوب","34":"الشرق","35":"الوسط","36":"الشرق","37":"أقصى الجنوب","38":"الهضاب العليا","39":"الجنوب","40":"الشرق",
    "41":"الشرق","42":"الوسط","43":"الشرق","44":"الوسط","45":"الهضاب العليا","46":"الغرب","47":"الجنوب","48":"الغرب",
    "49":"الجنوب","50":"أقصى الجنوب","51":"الجنوب","52":"الجنوب","53":"أقصى الجنوب","54":"أقصى الجنوب","55":"الجنوب","56":"أقصى الجنوب",
    "57":"الجنوب","58":"الجنوب","59":"الهضاب العليا","60":"الشرق","61":"الجنوب","62":"الشرق","63":"الهضاب العليا","64":"الهضاب العليا",
    "65":"الهضاب العليا","66":"الهضاب العليا","67":"الوسط","68":"الهضاب العليا","69":"الهضاب العليا"
  };
  const WILAYA_REGION_COLORS = {
    "الوسط":["#006b43","#10b981"],
    "الشرق":["#0f4c5c","#38bdf8"],
    "الغرب":["#7c2d12","#f59e0b"],
    "الهضاب العليا":["#4e3620","#c9a24a"],
    "الجنوب":["#9a3412","#fb923c"],
    "أقصى الجنوب":["#581c87","#d4af37"]
  };
  let activeWRegion = "";
  const WPLACES_KEY = "algeria-calendar-wilaya-places-v1";
  const WPHOTOS_KEY = "algeria-calendar-wilaya-photos-v1";

  function makeWilayaSvg(code, name, region){
    const cols = WILAYA_REGION_COLORS[region] || ["#006b43","#34d399"];
    return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(name)}">
      <defs><linearGradient id="wg${code}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${cols[0]}"/><stop offset="100%" stop-color="${cols[1]}"/></linearGradient></defs>
      <rect width="320" height="240" fill="url(#wg${code})"/>
      <circle cx="270" cy="48" r="78" fill="rgba(255,255,255,.12)"/>
      <circle cx="48" cy="210" r="64" fill="rgba(0,0,0,.12)"/>
      <text x="160" y="96" text-anchor="middle" fill="rgba(255,255,255,.95)" font-size="52" font-weight="800" font-family="system-ui,sans-serif">${code}</text>
      <text x="160" y="142" text-anchor="middle" fill="#fff" font-size="22" font-weight="700" font-family="Cairo,system-ui,sans-serif">${esc(name)}</text>
      <text x="160" y="176" text-anchor="middle" fill="rgba(255,255,255,.88)" font-size="14" font-family="Cairo,system-ui,sans-serif">${esc(region)}</text>
    </svg>`;
  }

  function renderWilayasPage(){
    const wList = typeof WILAYAS !== "undefined" ? WILAYAS : [];
    const q = normalizeSearch($("spWilayaSearch").value);
    const notesKey = typeof WILAYA_NOTES_KEY !== "undefined" ? WILAYA_NOTES_KEY : "algeria-calendar-wilaya-notes-v1";
    const wNotes = loadJson(notesKey, {});
    const wPlaces = loadJson(WPLACES_KEY, {});
    const wPhotos = loadJson(WPHOTOS_KEY, {});

    const rBar = $("spWilayaRegionBar");
    if (rBar && !rBar.dataset.wired) {
      rBar.dataset.wired = "1";
      rBar.querySelectorAll("[data-wregion]").forEach(btn => btn.addEventListener("click", () => {
        activeWRegion = btn.getAttribute("data-wregion") || "";
        rBar.querySelectorAll("[data-wregion]").forEach(x => x.classList.toggle("active", x === btn));
        renderWilayasPage();
      }));
    }

    const filtered = wList.map((name, i) => {
      const code = String(i + 1).padStart(2, "0");
      return { code, name, region: WILAYA_REGION_MAP[code] || "الجزائر" };
    }).filter(w => (!activeWRegion || w.region === activeWRegion) && (!q || normalizeSearch(w.code + " " + w.name + " " + w.region).includes(q)));

    $("spWilayaGrid").innerHTML = filtered.map(w => {
      const pCount = (wPlaces[w.code] || []).length;
      const statusTxt = wNotes[w.code] ? "توجد ملاحظة محفوظة" : (pCount ? pCount + " أماكن مضافة" : "اضغط لاستكشاف الولاية");
      return `
      <button type="button" class="sp-wilaya-card" data-wcode="${w.code}" data-wname="${esc(w.name)}" data-wregion="${esc(w.region)}">
        <strong>${w.code} — ${esc(w.name)}</strong>
        <div style="font-size:.73rem;opacity:.78;margin-top:2px">${esc(w.region)}</div>
        <div style="font-size:.72rem;opacity:.68;margin-top:2px">${statusTxt}</div>
      </button>`;
    }).join("");

    const openWilayaDetail = (code, name, region) => {
      const cur = wNotes[code] || "";
      const places = (loadJson(WPLACES_KEY, {})[code]) || [];
      const customPhoto = (loadJson(WPHOTOS_KEY, {})[code]) || "";
      const box = $("spWilayaNoteBox");
      box.hidden = false;
      const wikiUrl = "https://ar.wikipedia.org/wiki/" + encodeURIComponent("ولاية " + name);
      const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " الجزائر");
      const commonsUrl = "https://commons.wikimedia.org/w/index.php?search=" + encodeURIComponent(name + " Algeria");

      box.innerHTML = `
        <div class="w-hero">
          <div class="w-photo-box" id="spWPhotoBox" style="background:#f8fafc">${(() => { const wp = WILAYA_PROFILES[code]; const heroSrc = customPhoto || (wp && (wp.hero || (wp.gallery && wp.gallery[0] && wp.gallery[0].src))); return heroSrc ? `<img src="${heroSrc}" alt="${esc(name)}" style="width:100%;height:100%;object-fit:contain;background:#f8fafc">` : makeWilayaSvg(code, name, region);})()}</div>
          <div>
            <h4 style="margin:0 0 6px">ولاية ${code} — ${esc(name)}</h4>
            <div class="w-badge-row">
              <span class="chip-btn" style="pointer-events:none">الموقع الجغرافي: ${esc(region)}</span>
              <span class="chip-btn" style="pointer-events:none">الترقيم الرسمي: ${code}</span>
            </div>
            <div style="font-size:.76rem;opacity:.78;margin:4px 0 8px">${customPhoto ? "صورة مرفقة محلياً على جهازك." : (WILAYA_PROFILES[code] && WILAYA_PROFILES[code].hero ? esc(WILAYA_PROFILES[code].hero_cap || ("صورة وخريطة ولاية " + name)) : "بطاقة تعريفية تخطيطية (لتصفّح الصور الحقيقية والدوائر والبلديات والشوارع، استخدم الروابط الموثوقة أدناه أو أضف صورة من جهازك).")}</div>
            <div class="w-badge-row">
              <a class="w-link-btn" href="${wikiUrl}" target="_blank" rel="noopener">ويكيبيديا</a>
              <a class="w-link-btn" href="${commonsUrl}" target="_blank" rel="noopener">صور حقيقية (Wikimedia)</a>
              <a class="w-link-btn" href="${mapsUrl}" target="_blank" rel="noopener">الخريطة والشوارع</a>
              <label class="w-link-btn" style="cursor:pointer">رفع صورة للولاية<input type="file" id="spWPhotoFile" accept="image/*" hidden></label>
            </div>
          </div>
        </div>

        ${(() => {
          const wp = WILAYA_PROFILES[code];
          if (!wp) return "";
          const tbl = (rows, hdr) => `<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.8rem;margin:6px 0">${hdr ? `<thead><tr>${hdr.map(h=>`<th style="text-align:right;padding:5px 7px;border-bottom:1.5px solid rgba(0,107,67,.25)">${esc(h)}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map(r=>`<tr>${r.map(c=>`<td style="padding:4px 7px;border-bottom:1px solid rgba(0,0,0,.08)">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
          const sec = (t, body) => `<details style="margin:7px 0;padding:8px 10px;border-radius:12px;border:1px solid rgba(0,107,67,.18);background:rgba(255,255,255,.45)"><summary style="cursor:pointer;font-weight:700;font-size:.86rem">${esc(t)}</summary><div style="margin-top:6px;font-size:.82rem;line-height:1.65">${body}</div></details>`;
          return `<div style="margin:12px 0">
            <h5 style="margin:0 0 6px">معلومات وصور ولاية ${esc(name)}${wp.tifinagh ? " (" + esc(wp.tifinagh) + ")" : ""}</h5>
            ${wp.overview ? sec("نبذة عامة وأهم المدن", `<p style="margin:0 0 6px">${esc(wp.overview)}</p><strong>أهم المدن:</strong> ${(wp.major_cities||[]).map(esc).join("، ")}`) : ""}
            ${wp.admin ? sec("الإدارة والأرقام والتقسيم الإداري", tbl(wp.admin, ["البند","القيمة"])) : ""}
            ${wp.dialect ? sec("اللهجة المحلية والمساحة والسكان", `<p style="margin:0 0 6px">${esc(wp.dialect)}</p><p style="margin:0">${esc(wp.pop_note||"")}</p>`) : ""}
            ${wp.pyramid_2008 ? sec("الهرم السكاني (إحصاء 2008)", tbl(wp.pyramid_2008, ["الفئة العمرية","إناث","ذكور"])) : ""}
            ${wp.borders ? sec("الموقع والحدود", tbl(wp.borders, ["الجهة","الحدود"])) : ""}
            ${wp.climate ? sec("المناخ", tbl(wp.climate, ["النوع","الوصف"])) : ""}
            ${wp.topography ? sec("الطوبوغرافيا", tbl(wp.topography, ["المعلم","التفاصيل"])) : ""}
            ${wp.ecology ? sec("البيئة والغطاء النباتي والحياة البرية", `<p style="margin:0 0 5px">${esc(wp.ecology)}</p><p style="margin:0 0 5px"><strong>الغطاء النباتي:</strong> ${esc(wp.flora||"")}</p><p style="margin:0"><strong>الثروة الحيوانية:</strong> ${esc(wp.fauna||"")}</p>`) : ""}
            ${wp.water ? sec("الماء ونظام الفقارة", `<p style="margin:0 0 5px">${esc(wp.water)}</p><p style="margin:0"><strong>الفقارة:</strong> ${esc(wp.foggara||"")}</p>`) : ""}
            ${wp.admin_history ? sec("الجغرافيا الإدارية وتطورها", tbl(wp.admin_history, ["التاريخ","الحدث"])) : ""}
            ${wp.prehistory ? sec("ما قبل التاريخ وتاريخ اليهود بأدرار", `<p style="margin:0 0 6px">${esc(wp.prehistory)}</p>${tbl(wp.jews_history||[], ["الحقبة","البيان"])}`) : ""}
            ${wp.battles ? sec("المعارك والتجارب النووية والاستقلال", `<strong>المعارك:</strong>${tbl(wp.battles, ["التاريخ","المعركة"])}<strong>التجارب النووية برقان:</strong>${tbl(wp.nuclear_tests||[], ["التاريخ","الاسم"])}<p style="margin:6px 0 0">${esc(wp.independence||"")}</p>`) : ""}
            ${wp.travelers ? sec("توات لدى المؤرخين والرحالة", tbl(wp.travelers, ["المؤرخ / الرحالة","ملخص الذكر"])) : ""}
            ${wp.etymology ? sec("أصل الكلمة", `<p style="margin:0">${esc(wp.etymology)}</p>`) : ""}
            ${wp.islamic_colonial ? sec("الحقبة الإسلامية وفترة الاستعمار", tbl(wp.islamic_colonial, ["الفترة","الأحداث"])) : ""}
            ${wp.demographics ? sec("التركيبة السكانية", `<p style="margin:0">${esc(wp.demographics)}</p>`) : ""}
            ${wp.pop_growth ? sec("النمو السكاني (1987–2010)", tbl(wp.pop_growth, ["المؤشر / السنة","البيان"])) : ""}
            ${wp.zawiyas ? sec("الثقافة: الزوايا (" + wp.zawiyas.length + ")", `<ul style="margin:0;padding-inline-start:18px">${wp.zawiyas.map(z=>`<li>${esc(z)}</li>`).join("")}</ul>`) : ""}
            ${wp.manuscripts ? sec("المخطوطات القديمة والخزائن", `<p style="margin:0 0 6px">${esc(wp.manuscripts_note || "")}</p>${tbl(wp.manuscripts, ["الخزانة","الموقع","العدد"])}`) : ""}
            ${wp.folklore ? sec("الفلكلور والتراث", `<p style="margin:0">${esc(wp.folklore)}</p>`) : ""}
            ${wp.economy_agri_trade ? sec("النشاط الاقتصادي: الفلاحة والتجارة", tbl(wp.economy_agri_trade, ["القطاع","التفاصيل"])) : ""}
            ${wp.economy_infra ? sec("المقاولات والطرق والسكن", tbl(wp.economy_infra, ["البند","الرقم / التفاصيل"])) : ""}
            ${wp.economy_energy ? sec("المحروقات والطاقة", tbl(wp.economy_energy, ["المشروع / القطاع","التفاصيل"])) : ""}
            ${wp.tourism ? sec("السياحة والفنادق والمخيمات", tbl(wp.tourism, ["المحور","التفاصيل"])) : ""}
            ${wp.crafts ? sec("الصناعة التقليدية", `<p style="margin:0">${esc(wp.crafts)}</p>`) : ""}
            ${wp.cuisine ? sec("فن الطهو الأدراري", `<p style="margin:0">${esc(wp.cuisine)}</p>`) : ""}
            ${wp.transport_land ? sec("النقل البري والجوي", `<strong>النقل البري:</strong>${tbl(wp.transport_land, ["النوع","التفاصيل"])}<strong>النقل الجوي (3 مطارات):</strong>${tbl(wp.transport_air, ["المطار","التفاصيل"])}`) : ""}
            ${wp.health ? sec("الصحة والمرافق الطبية", tbl(wp.health, ["البند","التفاصيل"])) : ""}
            ${wp.university ? sec("التعليم الجامعي (جامعة أدرار)", `<p style="margin:0">${esc(wp.university)}</p>`) : ""}
            ${wp.parliament_2017_2022 ? sec("نواب ولاية أدرار بالمجلس الشعبي الوطني (2017–2022)", tbl(wp.parliament_2017_2022, ["البيان","العدد / النسبة"])) : ""}
            ${wp.gallery && wp.gallery.length ? sec("ألبوم الصور والخرائط والرسوم البيانية (" + wp.gallery.length + ")", `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:8px">${wp.gallery.map(g=>`<figure style="margin:0;border-radius:10px;overflow:hidden;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.55)"><img src="${g.src}" alt="${esc(g.cap)}" style="width:100%;height:105px;object-fit:cover;display:block"><figcaption style="padding:4px 6px;font-size:.72rem;text-align:center;line-height:1.35">${esc(g.cap)}</figcaption></figure>`).join("")}</div>`) : ""}
            ${wp.references_list ? sec("وصلات أخرى والمراجع", `<p style="margin:0 0 5px">${esc(wp.references_note || "")}</p>${tbl(wp.references_list, ["الفئة","التفاصيل"])}`) : ""}
          </div>`;
        })()}
        <h5 style="margin:10px 0 6px">الدوائر والبلديات والمناطق والشوارع (إضافة محلية)</h5>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">
          <select class="nat-select" id="spWPlaceType">
            <option value="دائرة">دائرة</option>
            <option value="بلدية">بلدية</option>
            <option value="منطقة">منطقة / حي</option>
            <option value="شارع">شارع</option>
          </select>
          <input type="text" class="nat-input" id="spWPlaceName" placeholder="اسم الدائرة أو البلدية أو الشارع...">
          <input type="url" class="nat-input" id="spWPlaceImg" placeholder="رابط صورة (اختياري)">
          <button type="button" class="chip-btn active" id="spWPlaceAdd">إضافة المكان</button>
        </div>
        <div class="w-places-list" id="spWPlacesList">
          ${places.length ? places.map((p, idx) => `
            <div class="w-place-item">
              ${p.img ? `<img class="w-place-thumb" src="${esc(p.img)}" alt="${esc(p.name)}">` : `<div class="w-place-thumb" style="display:flex;align-items:center;justify-content:center;background:rgba(0,107,67,.12);font-size:.7rem;font-weight:700">${esc(p.type)}</div>`}
              <div style="flex:1"><strong>${esc(p.name)}</strong> <span style="font-size:.74rem;opacity:.7">(${esc(p.type)})</span>
                <div><a class="w-link-btn" style="margin-top:4px;padding:2px 8px;font-size:.72rem" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + " " + name + " الجزائر")}" target="_blank" rel="noopener">عرض على الخريطة</a></div>
              </div>
              <button type="button" class="chip-btn" data-del-place="${idx}">حذف</button>
            </div>`).join("") : `<div style="font-size:.8rem;opacity:.72;padding:6px 0">لم تُضَف دوائر أو بلديات أو شوارع محلية لهذه الولاية بعد.</div>`}
        </div>

        <h5 style="margin:12px 0 6px">ملاحظاتك الخاصة بهذه الولاية</h5>
        <textarea class="nat-textarea" id="spWNoteArea" placeholder="مناسباتك أو ملاحظاتك المحلية الخاصة بولاية ${esc(name)}...">${esc(cur)}</textarea>
        <div class="sp-filter-row" style="margin-top:6px"><button type="button" class="chip-btn active" id="spWNoteSave">حفظ الملاحظة</button></div>`;

      $("spWPhotoFile").addEventListener("change", (ev) => {
        const f = ev.target.files && ev.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const allP = loadJson(WPHOTOS_KEY, {});
            allP[code] = String(r.result || "");
            saveJson(WPHOTOS_KEY, allP);
            openWilayaDetail(code, name, region);
          } catch (_) {}
        };
        r.readAsDataURL(f);
      });
      $("spWPlaceAdd").addEventListener("click", () => {
        const pn = $("spWPlaceName").value.trim(); if (!pn) return;
        const pt = $("spWPlaceType").value;
        const pi = $("spWPlaceImg").value.trim();
        const all = loadJson(WPLACES_KEY, {});
        all[code] = all[code] || [];
        all[code].push({ type: pt, name: pn, img: pi });
        saveJson(WPLACES_KEY, all);
        renderWilayasPage();
        openWilayaDetail(code, name, region);
      });
      box.querySelectorAll("[data-del-place]").forEach(db => db.addEventListener("click", () => {
        const idx = Number(db.getAttribute("data-del-place"));
        const all = loadJson(WPLACES_KEY, {});
        if (Array.isArray(all[code])) { all[code].splice(idx, 1); saveJson(WPLACES_KEY, all); }
        renderWilayasPage();
        openWilayaDetail(code, name, region);
      }));
      $("spWNoteSave").addEventListener("click", () => {
        const all = loadJson(notesKey, {}); all[code] = $("spWNoteArea").value.trim(); saveJson(notesKey, all);
        if (typeof showToast === "function") showToast(`تم حفظ ملاحظة ولاية ${name}`);
        renderWilayasPage();
        openWilayaDetail(code, name, region);
      });
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    $("spWilayaGrid").querySelectorAll(".sp-wilaya-card").forEach(b => b.addEventListener("click", () => {
      openWilayaDetail(b.getAttribute("data-wcode"), b.getAttribute("data-wname"), b.getAttribute("data-wregion"));
    }));
  }

  // Wire primary hubs & navigation
  btnCal.addEventListener("click", () => openPage("menu-cal"));
  btnDis.addEventListener("click", () => openPage("menu-discover"));
  if (btnSmart) btnSmart.addEventListener("click", () => openPage("menu-smart"));
  spBack.addEventListener("click", () => {
    const meta = PAGE_META[currentPage] || PAGE_META["menu-cal"];
    openPage(meta.hub === "dis" ? "menu-discover" : "menu-cal");
  });

  document.querySelectorAll("[data-open-page]").forEach(b => b.addEventListener("click", () => openPage(b.getAttribute("data-open-page"))));
  document.querySelectorAll("[data-hub-click]").forEach(b => b.addEventListener("click", () => {
    const el = $(b.getAttribute("data-hub-click"));
    if (el) el.click();
  }));
  document.querySelectorAll("[data-hub-kb]").forEach(b => b.addEventListener("click", () => {
    const opener = $("openKnowledgeBtn"); if (opener) opener.click();
    setTimeout(() => { const t = document.querySelector(`#kbTabs [data-kbtab="${b.getAttribute("data-hub-kb")}"]`); if (t) t.click(); }, 40);
  }));
  document.querySelectorAll("[data-hub-nat]").forEach(b => b.addEventListener("click", () => {
    const opener = $("openNationalBtn"); if (opener) opener.click();
    setTimeout(() => { const t = document.querySelector(`#natTabs [data-nattab="${b.getAttribute("data-hub-nat")}"]`); if (t) t.click(); }, 40);
  }));
  document.querySelectorAll("[data-jump-sec]").forEach(b => b.addEventListener("click", () => {
    const sec = b.getAttribute("data-jump-sec");
    openPage("cal-calendar");
    setTimeout(() => {
      if (sec === "all") {
        const cf = $("categoryFilter"); if (cf) cf.value = "";
        const sf = $("sourceFilter"); if (sf) sf.value = "";
        const si = $("searchInput"); if (si) si.value = "";
        const qAll = document.querySelector('[data-quick=""]'); if (qAll) qAll.click();
      }
      const sb = document.querySelector(`#sectionsNav .sec-btn[data-section="${sec}"]`);
      if (sb) sb.click();
    }, 30);
  }));

  $("spApptAdd").addEventListener("click", () => {
    const title = $("spApptTitle").value.trim(); if (!title) return;
    const key = typeof AGENDA_KEY !== "undefined" ? AGENDA_KEY : "algeria-calendar-agenda-v1";
    const dt = $("spApptDate").value || new Date().toISOString().slice(0,10);
    const arr = loadJson(key, []);
    const sameDay = arr.filter(x => x.date === dt);
    if (sameDay.length) {
      let free = dt;
      for (let i = 1; i <= 14; i++) {
        const cand = new Date(new Date(dt + "T00:00:00").getTime() + i * 86400000).toISOString().slice(0, 10);
        if (!arr.some(x => x.date === cand)) { free = cand; break; }
      }
      if (!confirm(`تنبيه تعارض: لديك بالفعل ${sameDay.length} موعد في تاريخ ${dt} (${sameDay.map(s=>s.title).join("، ")}).\nأقرب يوم خالٍ مقترح: ${free}.\nهل تريد الحفظ في ${dt} على أي حال؟`)) return;
    }
    arr.unshift({ id: "ap-" + Date.now(), title, date: dt, time: $("spApptTime").value, category: $("spApptCat").value });
    saveJson(key, arr); $("spApptTitle").value = ""; renderAppts();
    if (typeof showToast === "function") showToast("تم حفظ الموعد محلياً");
  });

  $("spSrcStatus").addEventListener("change", renderSourcesPage);
  $("spSrcSearch").addEventListener("input", renderSourcesPage);
  if ($("spSrcType")) $("spSrcType").addEventListener("change", renderSourcesPage);
  if ($("spDocScanBtn")) $("spDocScanBtn").addEventListener("click", runDocScan);
  if ($("spDocExportCsv")) $("spDocExportCsv").addEventListener("click", exportDocQualityCsv);
  if ($("spDocEdCancel")) $("spDocEdCancel").addEventListener("click", () => { $("spDocEditor").hidden = true; editingDocEvent = null; });
  if ($("spDocEdSave")) $("spDocEdSave").addEventListener("click", () => {
    if (!editingDocEvent) return;
    const k = docKey(editingDocEvent);
    const all = loadJson(DOC_AUDIT_KEY, {});
    const prev = all[k] || {};
    const next = {
      status: $("spDocEdStatus").value,
      sourceType: $("spDocEdType").value,
      reviewDate: $("spDocEdDate").value || new Date().toISOString().slice(0, 10),
      uncertaintyReason: $("spDocEdReason").value.trim()
    };
    all[k] = next;
    saveJson(DOC_AUDIT_KEY, all);
    const diff = [];
    if (prev.status !== next.status) diff.push(`الحالة: ${DOC_STATUS_LABELS[prev.status] || "افتراضي"} ← ${DOC_STATUS_LABELS[next.status]}`);
    if (prev.sourceType !== next.sourceType) diff.push(`نوع المصدر: ${DOC_TYPE_LABELS[prev.sourceType] || "افتراضي"} ← ${DOC_TYPE_LABELS[next.sourceType]}`);
    if (prev.reviewDate !== next.reviewDate) diff.push(`تاريخ المراجعة: ${next.reviewDate}`);
    if (prev.uncertaintyReason !== next.uncertaintyReason && next.uncertaintyReason) diff.push(`السبب: ${next.uncertaintyReason}`);
    const log = loadJson(DOC_CHANGES_KEY, []);
    log.unshift({ at: new Date().toISOString(), title: editingDocEvent.title, change: diff.join(" · ") || "تحديث سجل التدقيق" });
    saveJson(DOC_CHANGES_KEY, log.slice(0, 100));
    $("spDocEditor").hidden = true;
    editingDocEvent = null;
    renderSourcesPage();
    if (typeof showToast === "function") showToast("تم حفظ سجل التدقيق وتحديث سجل التغييرات");
  });
  $("spCdFilter").addEventListener("change", renderCountdownPage);
  $("spStatYear").addEventListener("change", renderStatsPage);
  $("spWilayaSearch").addEventListener("input", renderWilayasPage);

  function syncHubBadges(){
    [["notifBadge","hubNotifBadge"],["reviewBadge","hubReviewBadge"]].forEach(([s,d]) => {
      const se = $(s), de = $(d); if (!se || !de) return;
      de.textContent = se.textContent; de.hidden = se.hidden;
    });
  }
  syncHubBadges();
  const obs = new MutationObserver(syncHubBadges);
  ["notifBadge","reviewBadge"].forEach(id => { const el = $(id); if (el) obs.observe(el, { childList: true, characterData: true, attributes: true, subtree: true }); });

  // Open directly on the main Calendar view so the user sees the calendar immediately; clicking "الرزنامة" opens the 8-card hub menu.
  openPage("cal-calendar");
})();


/* === National Data Archive & New Non-Duplicative Tools === */
(function(){
  const ARCH_LOG_KEY = "algeria-calendar-arch-log-v1";
  const ARCH_PREV_KEY = "algeria-calendar-arch-prev-agenda-v1";
  const MONTHS_AR = ["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const REGION_WILAYAS = {
    west: ["13","22","27","29","31","46","48","02"],
    center: ["16","09","10","15","06","35","42","26","44"],
    east: ["21","23","24","25","36","41","18","43"],
    highlands: ["04","05","07","12","14","17","19","20","28","34","38","40","45","51","52","55","57","58","59","60","61","62","63","64","65","66","67","68","69"],
    south: ["01","03","08","11","30","32","33","37","39","47","49","50","53","54","56"]
  };
  const REGION_NAMES = { west:"الشمال الغربي", center:"الشمال الأوسط", east:"الشمال الشرقي", highlands:"الهضاب العليا", south:"الجنوب والصحراء" };

  const jGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)||"null"); return v === null ? d : v; } catch(_){ return d; } };
  const jSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(_){} };
  const dl = (c, fn, mime) => { const b = new Blob([c], {type:mime}); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fn; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},400); };
  const csvQ = s => `"${String(s||"").replace(/"/g,'""')}"`;
  const buildCsv = rows => "\uFEFFDate,Title,Category,Details,URL\n" + rows.map(e => [e.date,e.title,e.category,e.details||"",e.url||""].map(csvQ).join(",")).join("\n");
  const buildIcs = rows => {
    const out = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Algeria Calendar Archive//AR","CALSCALE:GREGORIAN"];
    rows.slice(0, 1500).forEach((e, i) => {
      const d = String(e.date||"").replace(/-/g,"");
      if (d.length !== 8) return;
      out.push("BEGIN:VEVENT",`UID:dz-arch-${i}-${d}@local`,`DTSTART;VALUE=DATE:${d}`,`SUMMARY:${String(e.title||"").replace(/\r?\n/g," ")}`,`CATEGORIES:${String(e.category||"").replace(/\r?\n/g," ")}`,"END:VEVENT");
    });
    out.push("END:VCALENDAR");
    return out.join("\r\n");
  };
  const parseIcs = text => {
    const events = [];
    const blocks = String(text||"").split(/BEGIN:VEVENT/i).slice(1);
    blocks.forEach(bl => {
      const end = bl.split(/END:VEVENT/i)[0];
      const dtM = end.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})/i);
      const sumM = end.match(/SUMMARY[^:]*:([^\r\n]+)/i);
      const catM = end.match(/CATEGORIES[^:]*:([^\r\n]+)/i);
      if (dtM && sumM) {
        const date = `${dtM[1]}-${dtM[2]}-${dtM[3]}`;
        const title = sumM[1].trim();
        const dupInData = DATA.some(e => e.date === date && normalizeSearch(e.title) === normalizeSearch(title));
        const ag = jGet(typeof AGENDA_KEY!=="undefined"?AGENDA_KEY:"algeria-calendar-agenda-v1", []);
        const dupInAg = ag.some(a => a.date === date && normalizeSearch(a.title) === normalizeSearch(title));
        events.push({ date, title, category: catM ? catM[1].trim() : "مستورد", dup: dupInData || dupInAg, reason: dupInData ? "مطابق لحدث في DATA" : (dupInAg ? "موجود مسبقاً في المواعيد" : "") });
      }
    });
    return events;
  };

  function populateArchSelects(){
    const ySel = $("archYear"), mSel = $("archMonth"), cSel = $("archCat"), tlC = $("archTlCat");
    if (ySel && ySel.options.length <= 1) {
      [...new Set(DATA.map(e => (e.date||"").slice(0,4)))].sort().forEach(y => { const o=document.createElement("option");o.value=y;o.textContent=y;ySel.appendChild(o); });
    }
    if (mSel && mSel.options.length <= 1) {
      MONTHS_AR.forEach((m,i) => { const o=document.createElement("option");o.value=String(i+1).padStart(2,"0");o.textContent=`${i+1} - ${m}`;mSel.appendChild(o); });
    }
    const cats = [...new Set(DATA.map(e => e.category))].sort();
    [cSel, tlC].forEach(sel => {
      if (sel && sel.options.length <= 1) cats.forEach(c => { const o=document.createElement("option");o.value=c;o.textContent=c;sel.appendChild(o); });
    });
    if ($("archCalcD1") && !$("archCalcD1").value) $("archCalcD1").value = new Date().toISOString().slice(0,10);
    if ($("archCalcD2") && !$("archCalcD2").value) $("archCalcD2").value = "2027-01-01";
    if ($("archHijriIn") && !$("archHijriIn").value) $("archHijriIn").value = new Date().toISOString().slice(0,10);
    if ($("archTlStart") && !$("archTlStart").value) $("archTlStart").value = new Date().toISOString().slice(0,10);
    if ($("archTlEnd") && !$("archTlEnd").value) $("archTlEnd").value = new Date(Date.now()+60*86400000).toISOString().slice(0,10);
  }

  function renderArchList(){
    const today = new Date().toISOString().slice(0,10);
    const curYm = today.slice(0,7);
    const past = DATA.filter(e => e.date < today).length;
    const up = DATA.filter(e => e.date >= today).length;
    const bytes = JSON.stringify(DATA).length;
    $("archKpi").innerHTML = `
      <div class="sp-kpi"><strong>${DATA.length}</strong><span>إجمالي الأرشيف</span></div>
      <div class="sp-kpi"><strong>${past}</strong><span>أحداث سابقة</span></div>
      <div class="sp-kpi"><strong>${up}</strong><span>حالية وقادمة</span></div>
      <div class="sp-kpi"><strong>${(bytes/1024).toFixed(0)} KB</strong><span>حجم بيانات JSON</span></div>`;

    const sc = $("archScope").value, yr = $("archYear").value, mo = $("archMonth").value, cat = $("archCat").value, q = normalizeSearch($("archQuery").value);
    const list = DATA.filter(e => {
      if (sc === "past" && e.date >= today) return false;
      if (sc === "current" && !e.date.startsWith(curYm)) return false;
      if (sc === "upcoming" && e.date < today) return false;
      if (yr !== "all" && !e.date.startsWith(yr)) return false;
      if (mo !== "all" && e.date.slice(5,7) !== mo) return false;
      if (cat !== "all" && e.category !== cat) return false;
      if (q && !normalizeSearch(e.title + " " + (e.details||"") + " " + e.category).includes(q)) return false;
      return true;
    }).slice(0, 80);

    $("archList").innerHTML = list.length ? list.map((e, i) => `
      <div class="sp-item">
        <div class="sp-item-top">
          <span>${esc(e.title)}</span>
          <button type="button" class="chip-btn" data-arch-det="${i}">التفاصيل</button>
        </div>
        <div class="sp-item-meta">${esc(e.date)} · ${esc(e.category)}</div>
      </div>`).join("") : `<div class="sp-item">لا توجد أحداث مطابقة.</div>`;
    $("archList").querySelectorAll("[data-arch-det]").forEach(b => b.addEventListener("click", () => {
      const e = list[Number(b.getAttribute("data-arch-det"))]; if (!e) return;
      const box = $("archDetailBox"); box.hidden = false;
      const src = e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.url)}</a>` : "لا يوجد رابط مباشر مسجّل في DATA.";
      box.innerHTML = `<h4 style="margin-top:0">${esc(e.title)}</h4><p><strong>التاريخ:</strong> ${esc(e.date)} · <strong>التصنيف:</strong> ${esc(e.category)}</p><p>${esc(e.details||"لا توجد تفاصيل إضافية.")}</p><p><strong>المصدر:</strong> ${src}</p>`;
    }));
  }

  let pendingIcs = [];
  function renderArchLog(){
    const log = jGet(ARCH_LOG_KEY, []);
    $("archLogList").innerHTML = log.length ? log.slice(0,20).map(l => `<div class="sp-item"><div class="sp-item-top"><span>${esc(l.action)}</span><span class="nat-badge nat-badge-loc">${esc(l.at.slice(0,19).replace("T"," "))}</span></div><div class="sp-item-meta">${esc(l.detail)}</div></div>`).join("") : `<div class="sp-item">لا توجد عمليات استيراد مسجّلة بعد.</div>`;
  }
  function showIcsPreview(items){
    pendingIcs = items;
    const uniq = items.filter(x => !x.dup);
    $("archIcsCommit").hidden = uniq.length === 0;
    $("archIcsPreview").innerHTML = items.length ? items.map(x => `
      <div class="sp-item">
        <div class="sp-item-top"><span>${esc(x.title)}</span><span class="nat-badge ${x.dup?"nat-badge-srv":"nat-badge-off"}">${x.dup?"مكرر/متشابه":"جاهز للاستيراد"}</span></div>
        <div class="sp-item-meta">${esc(x.date)} · ${esc(x.category)}${x.reason ? " · " + esc(x.reason) : ""}</div>
      </div>`).join("") : `<div class="sp-item">لم يُعثر على أحداث VEVENT صالحة داخل الملف.</div>`;
  }

  function renderDailyCards(){
    const now = new Date();
    const mmdd = now.toISOString().slice(5,10);
    const today = now.toISOString().slice(0,10);
    const onThisDay = DATA.filter(e => e.date.slice(5,10) === mmdd);
    const nextNat = DATA.filter(e => e.date >= today && (e.category === "المناسبات الوطنية والتاريخية" || e.category === "الأعياد والعطل الرسمية")).sort((a,b)=>a.date.localeCompare(b.date))[0];
    const wList = typeof WILAYAS !== "undefined" ? WILAYAS : [];
    const dayIdx = Math.floor(now.getTime() / 86400000) % (wList.length || 1);
    const wName = wList[dayIdx] || "الجزائر";
    const wCode = String(dayIdx + 1).padStart(2, "0");

    $("archDailyGrid").innerHTML = `
      <div class="nat-card">
        <h4 style="margin-top:0">في مثل هذا اليوم (${esc(mmdd)})</h4>
        ${onThisDay.length ? onThisDay.slice(0,3).map(e => `<p><strong>${esc(e.date)}</strong> — ${esc(e.title)}<br><span style="opacity:.78;font-size:.82rem">${esc(e.category)}</span></p>`).join("") : `<p>لا يوجد حدث مسجّل بتاريخ ${esc(mmdd)} في البيانات الحالية.</p>`}
      </div>
      <div class="nat-card">
        <h4 style="margin-top:0">أقرب مناسبة وطنية أو رسمية</h4>
        ${nextNat ? `<p><strong>${esc(nextNat.title)}</strong></p><p>${esc(nextNat.date)} · ${esc(nextNat.category)}</p><p style="font-size:.82rem;opacity:.82">${esc(nextNat.details||"")}</p>` : `<p>لا توجد مناسبة قادمة.</p>`}
      </div>
      <div class="nat-card">
        <h4 style="margin-top:0">ولاية اليوم (من دليل الـ 69 ولاية)</h4>
        <p><strong>${wCode} — ولاية ${esc(wName)}</strong></p>
        <p style="font-size:.82rem;opacity:.8">يمكنك فتح دليل الولايات للاطلاع على ملاحظاتك ومناسباتك المحلية لهذه الولاية دون اختلاق إحصائيات غير موثقة.</p>
      </div>`;
  }

  let tlRows = [];
  function buildTimeline(){
    const s = $("archTlStart").value, e = $("archTlEnd").value, c = $("archTlCat").value;
    tlRows = DATA.filter(ev => (!s || ev.date >= s) && (!e || ev.date <= e) && (c === "all" || ev.category === c)).sort((a,b)=>a.date.localeCompare(b.date));
    $("archTlPreview").innerHTML = tlRows.length ? tlRows.slice(0,120).map(ev => `<div class="sp-item"><div class="sp-item-top"><span>${esc(ev.title)}</span><span class="nat-badge nat-badge-off">${esc(ev.date)}</span></div><div class="sp-item-meta">${esc(ev.category)}</div></div>`).join("") : `<div class="sp-item">لا توجد أحداث ضمن الفترة المحددة.</div>`;
  }

  function switchArchTab(tab){
    document.querySelectorAll("#archTabs .chip-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-archtab") === tab));
    document.querySelectorAll("#sp-dis-archive .arch-panel").forEach(p => p.classList.toggle("active", p.id === "archPanel-" + tab));
    if (tab === "archive") renderArchList();
    if (tab === "ics") renderArchLog();
    if (tab === "daily") renderDailyCards();
    if (tab === "timeline") buildTimeline();
  }

  window.__renderArchiveInit = () => { populateArchSelects(); renderArchList(); renderArchLog(); };

  document.querySelectorAll("#archTabs .chip-btn").forEach(b => b.addEventListener("click", () => switchArchTab(b.getAttribute("data-archtab"))));
  ["archScope","archYear","archMonth","archCat"].forEach(id => $(id).addEventListener("change", renderArchList));
  $("archQuery").addEventListener("input", renderArchList);

  $("archExpJson").addEventListener("click", () => dl(JSON.stringify(DATA, null, 2), "algeria-calendar-archive.json", "application/json"));
  $("archExpCsv").addEventListener("click", () => dl(buildCsv(DATA), "algeria-calendar-archive.csv", "text/csv;charset=utf-8"));
  $("archExpIcs").addEventListener("click", () => dl(buildIcs(DATA), "algeria-calendar-archive.ics", "text/calendar;charset=utf-8"));

  $("archIcsFile").addEventListener("change", e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => showIcsPreview(parseIcs(r.result)); r.readAsText(f);
  });
  $("archIcsSample").addEventListener("click", () => {
    const sample = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nDTSTART;VALUE=DATE:20261225\r\nSUMMARY:لقاء تطوعي محلي تجريبي\r\nCATEGORIES:تجريبي\r\nEND:VEVENT\r\nBEGIN:VEVENT\r\nDTSTART;VALUE=DATE:20250101\r\nSUMMARY:رأس السنة الميلادية\r\nCATEGORIES:عطلة\r\nEND:VEVENT\r\nEND:VCALENDAR";
    showIcsPreview(parseIcs(sample));
  });
  $("archIcsCommit").addEventListener("click", () => {
    const agKey = typeof AGENDA_KEY !== "undefined" ? AGENDA_KEY : "algeria-calendar-agenda-v1";
    const prev = jGet(agKey, []);
    jSet(ARCH_PREV_KEY, prev);
    const toAdd = pendingIcs.filter(x => !x.dup).map((x,i) => ({ id: "ics-" + Date.now() + "-" + i, title: x.title, date: x.date, category: x.category }));
    jSet(agKey, toAdd.concat(prev));
    const log = jGet(ARCH_LOG_KEY, []);
    log.unshift({ at: new Date().toISOString(), action: "استيراد ICS", detail: `أُضيف ${toAdd.length} حدث غير مكرر وتُخطّي ${pendingIcs.length - toAdd.length} مكرر.` });
    jSet(ARCH_LOG_KEY, log.slice(0, 50));
    $("archIcsCommit").hidden = true;
    $("archIcsUndo").hidden = false;
    pendingIcs = [];
    $("archIcsPreview").innerHTML = `<div class="sp-item">تم اعتماد ${toAdd.length} حدث داخل المواعيد الشخصية المحلية.</div>`;
    renderArchLog();
  });
  $("archIcsUndo").addEventListener("click", () => {
    const prev = jGet(ARCH_PREV_KEY, null);
    if (!prev) return;
    jSet(typeof AGENDA_KEY !== "undefined" ? AGENDA_KEY : "algeria-calendar-agenda-v1", prev);
    $("archIcsUndo").hidden = true;
    const log = jGet(ARCH_LOG_KEY, []);
    log.unshift({ at: new Date().toISOString(), action: "تراجع عن استيراد", detail: "تمت استعادة النسخة السابقة من المواعيد المحلية." });
    jSet(ARCH_LOG_KEY, log.slice(0, 50));
    renderArchLog();
  });

  // Assistant (strictly grounded in DATA)
  $("archAiAsk").addEventListener("click", () => {
    const raw = $("archAiQ").value.trim(); if (!raw) return;
    const q = normalizeSearch(raw);
    const yrM = q.match(/\b(202[5-9]|203[0-5])\b/);
    const yr = yrM ? yrM[1] : "";
    const stop = /متى|ما|هو|هي|في|سنة|عام|اعطني|ابحث|عن|ال|202[5-9]|203[0-5]/g;
    const terms = q.replace(stop, " ").split(/\s+/).filter(w => w.length >= 2);
    const hits = DATA.filter(e => {
      if (yr && !e.date.startsWith(yr)) return false;
      const hay = normalizeSearch(e.title + " " + e.category + " " + (e.details||""));
      return terms.length ? terms.every(t => hay.includes(t)) : Boolean(yr);
    }).slice(0, 20);
    $("archAiAns").innerHTML = hits.length ? hits.map(e => `<div class="sp-item"><div class="sp-item-top"><span>${esc(e.title)}</span><span class="nat-badge nat-badge-off">${esc(e.date)}</span></div><div class="sp-item-meta">${esc(e.category)}${e.url?` · <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">المصدر</a>`:""}</div></div>`).join("") : `<div class="sp-item">لم أجد نتيجة مطابقة في بيانات <code>DATA</code> الحالية — لا أختلق معلومات غير موجودة في الرزنامة. جرّب كلمات أبسط أو سنة بين 2025 و2035.</div>`;
  });

  // Date & Hijri calculator
  $("archCalcRun").addEventListener("click", () => {
    const v1 = $("archCalcD1").value, v2 = $("archCalcD2").value;
    if (!v1 || !v2) return;
    const d1 = new Date(v1 + "T00:00:00"), d2 = new Date(v2 + "T00:00:00");
    const days = Math.round((d2 - d1) / 86400000);
    const wd1 = d1.toLocaleDateString("ar-DZ", { weekday: "long" });
    const wd2 = d2.toLocaleDateString("ar-DZ", { weekday: "long" });
    $("archCalcOut").innerHTML = `الفرق: <strong>${Math.abs(days)}</strong> يوماً (${(Math.abs(days)/7).toFixed(1)} أسبوع تقريباً) · يوم ${esc(v1)}: <strong>${esc(wd1)}</strong> · يوم ${esc(v2)}: <strong>${esc(wd2)}</strong>.`;
  });
  $("archHijriRun").addEventListener("click", () => {
    const v = $("archHijriIn").value; if (!v) return;
    const d = new Date(v + "T12:00:00");
    let h = "";
    try { h = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { dateStyle: "full" }).format(d); }
    catch (_) { try { h = new Intl.DateTimeFormat("ar-TN-u-ca-islamic", { dateStyle: "full" }).format(d); } catch (__) { h = "تعذّر التحويل في هذا المتصفح."; } }
    $("archHijriOut").innerHTML = `<strong>${esc(h)}</strong><br><span style="font-size:.82rem">تنبيه: تحويل فلكي/تقويمي تقديري وقد يختلف بيوم حسب الرؤية والإعلان الرسمي في الجزائر.</span>`;
  });

  // Schematic regions map
  document.querySelectorAll("#archRegionSvg [data-reg]").forEach(el => {
    el.addEventListener("click", () => {
      const reg = el.getAttribute("data-reg");
      document.querySelectorAll("#archRegionSvg [data-reg]").forEach(x => x.classList.toggle("reg-active", x === el));
      $("archMapTitle").textContent = `إقليم ${REGION_NAMES[reg] || reg}`;
      const wList = typeof WILAYAS !== "undefined" ? WILAYAS : [];
      const codes = REGION_WILAYAS[reg] || [];
      $("archMapWilayas").innerHTML = codes.map(code => {
        const idx = parseInt(code, 10) - 1;
        const name = wList[idx] || ("ولاية " + code);
        return `<div class="sp-item"><div class="sp-item-top"><span>${code} — ${esc(name)}</span><span class="nat-badge nat-badge-loc">${REGION_NAMES[reg]}</span></div></div>`;
      }).join("");
    });
  });

  // Timeline generator
  $("archTlBuild").addEventListener("click", buildTimeline);
  $("archTlPrint").addEventListener("click", () => window.print());
  $("archTlCsv").addEventListener("click", () => { buildTimeline(); dl(buildCsv(tlRows), "algeria-timeline.csv", "text/csv;charset=utf-8"); });
  $("archTlIcs").addEventListener("click", () => { buildTimeline(); dl(buildIcs(tlRows), "algeria-timeline.ics", "text/calendar;charset=utf-8"); });
})();


/* === Public Services, Sectors, Moon Phases, Docs, NGOs, Seasons, Lab & Kiosk === */
(function(){
  const NGO_KEY = "algeria-calendar-ngos-v1";
  const SEASON_REM_KEY = "algeria-calendar-season-rem-v1";
  const LAB_SAVED_KEY = "algeria-calendar-lab-saved-v1";
  const MONTHS_AR = ["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const SEASONS_LIST = [
    { id:"tourism_summer", name:"موسم السياحة الصيفية", start:"06-01", tag:"تقديري / موسمي" },
    { id:"tourism_sahara", name:"موسم السياحة الصحراوية", start:"10-15", tag:"تقديري / موسمي" },
    { id:"culture_autumn", name:"موسم الصالونات والمعارض الثقافية", start:"10-01", tag:"تقديري / موسمي" },
    { id:"agri_harvest", name:"موسم الحصاد الزراعي", start:"05-15", tag:"تقديري / موسمي" },
    { id:"agri_olive", name:"موسم جني الزيتون والتمور", start:"10-20", tag:"تقديري / موسمي" }
  ];

  const jGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)||"null"); return v === null ? d : v; } catch(_){ return d; } };
  const jSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(_){} };
  const dl = (c, fn, mime) => { const b = new Blob([c], {type:mime}); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fn; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},400); };

  // Lunar phase calculation (synodic cycle approximation ±1 day)
  function moonAgeDays(dateObj){
    const knownNew = Date.UTC(2000, 0, 6, 18, 14, 0);
    const synodic = 29.53058867;
    const diffDays = (dateObj.getTime() - knownNew) / 86400000;
    return ((diffDays % synodic) + synodic) % synodic;
  }
  function getMonthMoonPhases(year, month){
    const out = [];
    const daysInM = new Date(year, month, 0).getDate();
    const targets = [
      { name:"محاق (ولادة الهلال)", emoji:"🌑", age:0 },
      { name:"تربيع أول", emoji:"🌓", age:7.38 },
      { name:"بدر (اكتمال القمر)", emoji:"🌕", age:14.77 },
      { name:"تربيع أخير", emoji:"🌗", age:22.15 }
    ];
    targets.forEach(t => {
      let bestDay = 1, bestDiff = 99;
      for (let d = 1; d <= daysInM; d++) {
        const age = moonAgeDays(new Date(Date.UTC(year, month - 1, d, 12, 0, 0)));
        let diff = Math.abs(age - t.age);
        if (diff > 14.77) diff = 29.53058867 - diff;
        if (diff < bestDiff) { bestDiff = diff; bestDay = d; }
      }
      out.push({ name:t.name, emoji:t.emoji, date:`${year}-${String(month).padStart(2,"0")}-${String(bestDay).padStart(2,"0")}` });
    });
    return out.sort((a,b)=>a.date.localeCompare(b.date));
  }

  let activeSector = "all";
  function renderSectors(){
    const rx = {
      state:/وطن|استقلال|ثور|رسم|دول|قرار|بيان|شهيد/,
      culture:/ثقاف|تراث|كتاب|لغ|فن|مسرح|شعر|تاريخ/,
      science:/علم|مدرس|جامع|تعليم|معل|طالب|اختبار|امتحان/,
      sport:/رياض|ألعاب|كرة|شباب/,
      env:/بيئ|شجر|ماء|مناخ|غاب|أرض|صحراء|تنوع/,
      social:/مرأ|طفل|معاق|تطوع|صح|عمال|أسرة|إنسان/
    };
    const rows = DATA.filter(e => activeSector === "all" ? true : rx[activeSector].test(e.title + " " + e.category + " " + (e.details||""))).slice(0, 60);
    $("pubSectorList").innerHTML = rows.length ? rows.map((e, i) => `
      <div class="sp-item"><div class="sp-item-top"><span>${esc(e.title)}</span><button type="button" class="chip-btn" data-sec-det="${i}">التفاصيل</button></div><div class="sp-item-meta">${esc(e.date)} · ${esc(e.category)}</div></div>`).join("") : `<div class="sp-item">لا توجد مناسبات مطابقة لهذا القطاع.</div>`;
    $("pubSectorList").querySelectorAll("[data-sec-det]").forEach(b => b.addEventListener("click", () => {
      const e = rows[Number(b.getAttribute("data-sec-det"))]; if (!e) return;
      const box = $("pubSectorDetail"); box.hidden = false;
      box.innerHTML = `<h4 style="margin-top:0">${esc(e.title)}</h4><p><strong>${esc(e.date)}</strong> · ${esc(e.category)}</p><p>${esc(e.details||"")}</p>${e.url?`<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">المصدر الأصلي</a>`:""}`;
    }));
  }

  function renderMoon(){
    const ySel = $("pubMoonYear"), mSel = $("pubMoonMonth");
    if (!ySel.options.length) { for (let y = 2025; y <= 2035; y++) { const o=document.createElement("option");o.value=y;o.textContent=y;if(y===2026)o.selected=true;ySel.appendChild(o); } }
    if (!mSel.options.length) { MONTHS_AR.forEach((m,i) => { const o=document.createElement("option");o.value=i+1;o.textContent=`${i+1} - ${m}`;if(i===new Date().getMonth())o.selected=true;mSel.appendChild(o); }); }
    const ph = getMonthMoonPhases(Number(ySel.value)||2026, Number(mSel.value)||12);
    $("pubMoonGrid").innerHTML = ph.map(p => `<div class="moon-card"><div class="moon-emoji">${p.emoji}</div><div style="font-weight:800;margin-top:4px">${esc(p.name)}</div><div style="font-size:.86rem;opacity:.85">${esc(p.date)}</div><div class="nat-badge nat-badge-est" style="margin-top:6px">تقديري فلكياً</div></div>`).join("");
  }

  function renderDocs(){
    const q = normalizeSearch($("pubDocSearch").value);
    const items = [];
    if (typeof VERIFIED_SOURCE_LINKS === "object") {
      Object.values(VERIFIED_SOURCE_LINKS).forEach(s => {
        if (!s || !s.title) return;
        items.push({ title:s.title, publisher:s.publisher||"جهة مرجعية", date:s.publishedAt||"دوري", url:s.url||"", desc:s.supports||"" });
      });
    }
    DATA.filter(e => e.url).forEach(e => items.push({ title:e.title, publisher:e.category, date:e.date, url:e.url, desc:e.details||"" }));
    const flt = items.filter(x => !q || normalizeSearch(x.title + " " + x.publisher + " " + x.date + " " + x.desc).includes(q));
    $("pubDocList").innerHTML = flt.length ? flt.map(x => `
      <div class="sp-item"><div class="sp-item-top"><span>${esc(x.title)}</span><span class="nat-badge nat-badge-off">${esc(x.date)}</span></div><div class="sp-item-meta">${esc(x.publisher)}${x.url?` · <a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">فتح الوثيقة / المصدر</a>`:""}</div></div>`).join("") : `<div class="sp-item">لا توجد وثائق مطابقة.</div>`;
  }

  function renderNgos(){
    const wSel = $("pubNgoWilaya");
    if (wSel && !wSel.options.length && typeof WILAYAS !== "undefined") {
      WILAYAS.forEach((w,i)=>{const o=document.createElement("option");o.value=String(i+1).padStart(2,"0");o.textContent=`${String(i+1).padStart(2,"0")} - ${w}`;wSel.appendChild(o);});
    }
    const arr = jGet(NGO_KEY, []);
    $("pubNgoList").innerHTML = arr.length ? arr.map((x,i) => `
      <div class="sp-item"><div class="sp-item-top"><span>${esc(x.name)} <span class="nat-badge nat-badge-loc">${esc(x.type)}</span></span><button type="button" class="chip-btn" data-del-ngo="${i}">حذف</button></div><div class="sp-item-meta">ولاية ${esc(x.wilaya)}${x.contact?" · "+esc(x.contact):""}</div></div>`).join("") : `<div class="sp-item">لا توجد جمعيات مسجّلة محلياً بعد.</div>`;
    $("pubNgoList").querySelectorAll("[data-del-ngo]").forEach(b => b.addEventListener("click", () => {
      const a = jGet(NGO_KEY, []); a.splice(Number(b.getAttribute("data-del-ngo")), 1); jSet(NGO_KEY, a); renderNgos();
    }));
  }

  function renderSeasonsRem(){
    const prefs = jGet(SEASON_REM_KEY, {});
    $("pubSeasonList").innerHTML = SEASONS_LIST.map(s => `
      <div class="sp-item"><div class="sp-item-top"><span>${esc(s.name)} <span class="nat-badge nat-badge-est">${esc(s.tag)}</span></span><label style="font-size:.84rem;display:flex;align-items:center;gap:5px"><input type="checkbox" ${prefs[s.id]?"checked":""} data-srem="${s.id}"> تذكير محلي</label></div><div class="sp-item-meta">البداية التقريبية: ${esc(s.start)} سنوياً</div></div>`).join("");
    $("pubSeasonList").querySelectorAll("[data-srem]").forEach(c => c.addEventListener("change", () => {
      const p = jGet(SEASON_REM_KEY, {}); p[c.getAttribute("data-srem")] = c.checked; jSet(SEASON_REM_KEY, p);
    }));
  }

  let labRows = [];
  function renderLab(){
    const cSel = $("pubLabCat");
    if (cSel && cSel.options.length <= 1) {
      [...new Set(DATA.map(e=>e.category))].sort().forEach(c=>{const o=document.createElement("option");o.value=c;o.textContent=c;cSel.appendChild(o);});
    }
    if (!$("pubLabStart").value) $("pubLabStart").value = new Date().toISOString().slice(0,10);
    if (!$("pubLabEnd").value) $("pubLabEnd").value = new Date(Date.now()+90*86400000).toISOString().slice(0,10);
    const saved = jGet(LAB_SAVED_KEY, []);
    $("pubLabSaved").innerHTML = saved.length ? saved.map((p,i)=>`<div class="sp-item"><div class="sp-item-top"><span>${esc(p.title)}</span><button type="button" class="chip-btn" data-del-lab="${i}">حذف</button></div><div class="sp-item-meta">${esc(p.start)} → ${esc(p.end)} · ${esc(p.cat)}</div></div>`).join("") : `<div class="sp-item">لا توجد قوالب محفوظة بعد.</div>`;
    $("pubLabSaved").querySelectorAll("[data-del-lab]").forEach(b=>b.addEventListener("click",()=>{const a=jGet(LAB_SAVED_KEY,[]);a.splice(Number(b.getAttribute("data-del-lab")),1);jSet(LAB_SAVED_KEY,a);renderLab();}));
  }
  function buildLab(){
    const s = $("pubLabStart").value, e = $("pubLabEnd").value, c = $("pubLabCat").value;
    labRows = DATA.filter(ev => (!s || ev.date >= s) && (!e || ev.date <= e) && (c === "all" || ev.category === c)).sort((a,b)=>a.date.localeCompare(b.date));
    $("pubLabPreview").innerHTML = labRows.length ? labRows.slice(0,80).map(ev=>`<div class="sp-item"><div class="sp-item-top"><span>${esc(ev.title)}</span><span class="nat-badge nat-badge-off">${esc(ev.date)}</span></div><div class="sp-item-meta">${esc(ev.category)}</div></div>`).join("") : `<div class="sp-item">لا توجد أحداث ضمن هذا النطاق.</div>`;
  }

  let kioskTimer = null, kioskRot = null, kioskIdx = 0;
  function getKioskList(){
    const today = new Date().toISOString().slice(0,10);
    return DATA.filter(e => e.date >= today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0, 20);
  }
  function renderKioskSlide(){
    const list = getKioskList();
    if (!list.length) return;
    const ev = list[kioskIdx % list.length];
    $("pubKioskTitle").textContent = ev.title;
    $("pubKioskMeta").textContent = `${ev.date} · ${ev.category}`;
  }
  function tickKiosk(){
    const now = new Date();
    $("pubKioskClock").textContent = now.toLocaleTimeString("ar-DZ", { hour:"2-digit", minute:"2-digit", second:"2-digit" });
    let h = "";
    try { h = " · " + new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { dateStyle:"medium" }).format(now) + " (تقديري)"; } catch(_){}
    $("pubKioskDate").textContent = now.toLocaleDateString("ar-DZ", { dateStyle:"full" }) + h;
  }
  function startKiosk(){
    stopKiosk();
    tickKiosk(); renderKioskSlide();
    kioskTimer = setInterval(tickKiosk, 1000);
    kioskRot = setInterval(() => { kioskIdx++; renderKioskSlide(); }, 7000);
  }
  function stopKiosk(){
    if (kioskTimer) { clearInterval(kioskTimer); kioskTimer = null; }
    if (kioskRot) { clearInterval(kioskRot); kioskRot = null; }
  }

  function switchPubTab(tab){
    document.querySelectorAll("#pubTabs .chip-btn").forEach(b=>b.classList.toggle("active",b.getAttribute("data-pubtab")===tab));
    document.querySelectorAll("#sp-dis-suite .pub-panel").forEach(p=>p.classList.toggle("active",p.id==="pubPanel-"+tab));
    if (tab !== "display") stopKiosk();
    if (tab === "sectors") renderSectors();
    if (tab === "moon") renderMoon();
    if (tab === "docs") renderDocs();
    if (tab === "ngos") renderNgos();
    if (tab === "seasons") renderSeasonsRem();
    if (tab === "lab") renderLab();
    if (tab === "display") startKiosk();
  }

  window.__renderSuiteInit = () => { renderSectors(); };
  document.querySelectorAll("#pubTabs .chip-btn").forEach(b=>b.addEventListener("click",()=>switchPubTab(b.getAttribute("data-pubtab"))));
  document.querySelectorAll("#pubSectorBtns .chip-btn").forEach(b=>b.addEventListener("click",()=>{
    activeSector = b.getAttribute("data-sec");
    document.querySelectorAll("#pubSectorBtns .chip-btn").forEach(x=>x.classList.toggle("active",x===b));
    renderSectors();
  }));
  $("pubMoonYear").addEventListener("change", renderMoon);
  $("pubMoonMonth").addEventListener("change", renderMoon);
  $("pubDocSearch").addEventListener("input", renderDocs);
  $("pubNgoAdd").addEventListener("click", () => {
    const name = $("pubNgoName").value.trim(); if (!name) return;
    const a = jGet(NGO_KEY, []); a.unshift({ name, type:$("pubNgoType").value, wilaya:$("pubNgoWilaya").value, contact:$("pubNgoContact").value.trim() });
    jSet(NGO_KEY, a); $("pubNgoName").value = ""; $("pubNgoContact").value = ""; renderNgos();
  });
  $("pubLabBuild").addEventListener("click", buildLab);
  $("pubLabSave").addEventListener("click", () => {
    const title = $("pubLabTitle").value.trim() || "تقويم مخصص";
    const a = jGet(LAB_SAVED_KEY, []); a.unshift({ title, start:$("pubLabStart").value, end:$("pubLabEnd").value, cat:$("pubLabCat").value });
    jSet(LAB_SAVED_KEY, a); renderLab();
  });
  $("pubLabHtml").addEventListener("click", () => {
    buildLab();
    const title = $("pubLabTitle").value.trim() || "تقويم مخصص";
    const tr = labRows.map(e=>`<tr><td>${esc(e.date)}</td><td>${esc(e.title)}</td><td>${esc(e.category)}</td></tr>`).join("");
    dl(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title></head><body style="font-family:Tahoma,sans-serif;padding:24px"><h1>${esc(title)}</h1><table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">${tr}</table></body></html>`, "custom-algeria-calendar.html", "text/html;charset=utf-8");
  });
  $("pubLabIcs").addEventListener("click", () => {
    buildLab();
    const out = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Algeria Calendar Lab//AR","CALSCALE:GREGORIAN"];
    labRows.forEach((e,i)=>{const d=e.date.replace(/-/g,"");out.push("BEGIN:VEVENT",`UID:dz-lab-${i}-${d}@local`,`DTSTART;VALUE=DATE:${d}`,`SUMMARY:${e.title}`,"END:VEVENT");});
    out.push("END:VCALENDAR");
    dl(out.join("\r\n"), "custom-algeria-calendar.ics", "text/calendar;charset=utf-8");
  });
  $("pubLabPrint").addEventListener("click", () => window.print());
  $("pubKioskNext").addEventListener("click", () => { kioskIdx++; renderKioskSlide(); });
  $("pubKioskFs").addEventListener("click", () => {
    const el = $("pubKioskStage");
    if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(()=>{});
    else if (document.exitFullscreen) document.exitFullscreen().catch(()=>{});
  });
})();


/* === Fixes: Complete AR/FR/EN UI translation & Working Section Visibility Toggles === */
(function(){
  const VIS_KEY = "algeria-calendar-vis-v1";
  const LANG_KEY = "algeria-calendar-ui-lang-v1";

  const HUB_TR = {
    ar: {
      dir: "rtl",
      h1: "الرزنامة الموسوعية المدرسية الجزائرية",
      hp: "تقويم تفاعلي للأحداث المدرسية والوطنية والقرارات · 2025–2035",
      calBtn: "الرزنامة",
      calSub: "كل ما يتعلق بالتواريخ والمواعيد",
      disBtn: "اكتشف الجزائر",
      disSub: "المعلومات والأحداث الجزائرية",
      calMenuTitle: "قوائم الرزنامة المستقلة",
      disMenuTitle: "قوائم اكتشف الجزائر المستقلة",
      legendSum: "مفتاح الألوان والتصنيفات",
      backCal: "→ العودة إلى قائمة الرزنامة",
      backDis: "→ العودة إلى اكتشف الجزائر",
      cards: {
        "cal-calendar": ["التقويم", "التقويم الشهري والأسبوعي والسنوي والتنقل بين 2025 و2035."],
        "cal-sections": ["أقسام الرزنامة", "الرزنامة الوطنية والمدرسية والجامعية والدينية والولائية والمهنية."],
        "cal-appointments": ["المواعيد", "المواعيد الشخصية والعائلية والملاحظات والمهام وكشف التعارض."],
        "cal-sources": ["حالة التوثيق والمصادر", "مؤكدة، قيد المراجعة، وتقديرية مع روابط المصادر وآخر تحقق."],
        "cal-countdown": ["العد التنازلي", "الوقت المتبقي لأقرب العطل والأعياد والمناسبات القادمة."],
        "cal-stats": ["إحصائيات السنة", "توزيع الأحداث والعطل حسب الشهر والتصنيف مع رسوم بيانية ومقارنات."],
        "cal-alerts": ["التنبيهات والإشعارات", "إدارة تنبيهات الأحداث والمواعيد وساعات عدم الإزعاج."],
        "cal-settings": ["التخصيص والإعدادات", "الوضع الليلي والألوان وطريقة العرض والتصدير والنسخ الاحتياطي."],
        "dis-history": ["موسوعة تاريخ الجزائر", "المراحل التاريخية والأحداث الوطنية والذاكرة المرتبطة بالتقويم."],
        "dis-wilayas": ["الولايات الجزائرية", "دليل الولايات الـ 69 ومناسباتها المحلية وملاحظاتك الخاصة بكل ولاية."],
        "dis-culture": ["الثقافة والتراث", "الشخصيات، الأكلات والحرف التقليدية، التنوع الثقافي، والتراث."],
        "dis-landmarks": ["المعالم التاريخية والسياحية", "المعالم الأثرية والوجهات السياحية ومخطط الرحلات."],
        "dis-news": ["الأخبار والإعلانات الرسمية", "الإعلانات والمستجدات الرسمية مع روابط مصادرها الأصلية."],
        "dis-events": ["الفعاليات والمهرجانات", "الأيام الوطنية والتوعوية، المواسم، الأسواق، والمعارض والحملات."],
        "dis-suite": ["الخدمات الوطنية والعرض العام", "القطاعات الوطنية، أطوار القمر، الوثائق، الجمعيات، ومختبر التقويمات."],
        "dis-archive": ["مركز البيانات والأرشيف الوطني", "الأرشيف الزمني، استيراد/تصدير ICS، المساعد الذكي، الحاسبة، والخريطة."],
        "dis-institutions": ["دليل المؤسسات والهيئات", "الوزارات ومديريات التربية والجامعات والإدارات والخدمات الرسمية."]
      }
    },
    fr: {
      dir: "ltr",
      h1: "Calendrier Scolaire et National Algérien",
      hp: "Calendrier interactif des événements scolaires, nationaux et officiels · 2025–2035",
      calBtn: "Calendrier",
      calSub: "Dates, rendez-vous et échéances",
      disBtn: "Découvrir l'Algérie",
      disSub: "Histoire, patrimoine et institutions",
      calMenuTitle: "Menus indépendants du calendrier",
      disMenuTitle: "Menus Découvrir l'Algérie",
      legendSum: "Légende des couleurs et catégories",
      backCal: "← Retour au menu Calendrier",
      backDis: "← Retour à Découvrir l'Algérie",
      cards: {
        "cal-calendar": ["Calendrier", "Vues mensuelle, hebdomadaire et annuelle (2025–2035)."],
        "cal-sections": ["Catégories", "National, scolaire, universitaire, religieux, wilayas et pro."],
        "cal-appointments": ["Rendez-vous", "Agenda personnel et familial, notes, tâches et conflits."],
        "cal-sources": ["Sources & Vérification", "Confirmé, à vérifier, estimé avec liens officiels."],
        "cal-countdown": ["Compte à rebours", "Temps restant avant les prochains jours fériés et événements."],
        "cal-stats": ["Statistiques", "Répartition par mois, catégorie et évolution annuelle."],
        "cal-alerts": ["Alertes", "Notifications d'événements et mode Ne pas déranger."],
        "cal-settings": ["Paramètres", "Mode sombre, couleurs, affichage et sauvegarde."],
        "dis-history": ["Histoire d'Algérie", "Chronologie historique et événements nationaux."],
        "dis-wilayas": ["Wilayas (69)", "Répertoire des 69 wilayas et notes locales."],
        "dis-culture": ["Culture & Patrimoine", "Personnalités, traditions et diversité culturelle."],
        "dis-landmarks": ["Monuments & Tourisme", "Sites archéologiques, destinations et itinéraires."],
        "dis-news": ["Actualités officielles", "Communiqués et annonces officielles vérifiées."],
        "dis-events": ["Événements & Festivals", "Journées nationales, saisons, salons et campagnes."],
        "dis-suite": ["Services & Affichage public", "Secteurs, phases lunaires, documents, associations et kiosque."],
        "dis-archive": ["Archives & Données", "Archive, import/export ICS, assistant, calculateur et carte."],
        "dis-institutions": ["Institutions", "Ministères, directions de l'éducation et universités."]
      }
    },
    en: {
      dir: "ltr",
      h1: "Algerian Interactive School & National Calendar",
      hp: "Interactive calendar for school, national, and official events · 2025–2035",
      calBtn: "Calendar",
      calSub: "Dates, schedules & reminders",
      disBtn: "Discover Algeria",
      disSub: "History, heritage & institutions",
      calMenuTitle: "Calendar Sections",
      disMenuTitle: "Discover Algeria Sections",
      legendSum: "Color Legend & Categories",
      backCal: "← Back to Calendar menu",
      backDis: "← Back to Discover Algeria",
      cards: {
        "cal-calendar": ["Calendar", "Monthly, weekly, and full-year views (2025–2035)."],
        "cal-sections": ["Calendar Sections", "National, school, university, religious, wilaya & work."],
        "cal-appointments": ["Appointments", "Personal & family schedule, notes, tasks & conflict check."],
        "cal-sources": ["Sources & Verification", "Confirmed, verifying, estimated with direct source links."],
        "cal-countdown": ["Countdown", "Time remaining until upcoming holidays and occasions."],
        "cal-stats": ["Year Statistics", "Monthly & category breakdowns and yearly evolution."],
        "cal-alerts": ["Alerts & Notifications", "Event reminders and Do Not Disturb settings."],
        "cal-settings": ["Settings & Theme", "Dark mode, colors, layout, export & backup."],
        "dis-history": ["History of Algeria", "Historical timeline and key national milestones."],
        "dis-wilayas": ["Wilayas (69)", "Directory of all 69 Algerian wilayas and local notes."],
        "dis-culture": ["Culture & Heritage", "Figures, traditions, crafts & cultural diversity."],
        "dis-landmarks": ["Landmarks & Tourism", "Archaeological sites, destinations & trip planner."],
        "dis-news": ["Official News", "Verified official statements and announcements."],
        "dis-events": ["Events & Festivals", "National days, seasons, fairs & campaigns."],
        "dis-suite": ["Public Services & Display", "Sectors, moon phases, docs, NGOs, lab & TV kiosk mode."],
        "dis-archive": ["Data Archive & Tools", "Archive, ICS import/export, assistant, calculator & map."],
        "dis-institutions": ["Institutions Directory", "Ministries, education offices & universities."]
      }
    }
  };

  function applyFullLang(lang){
    const L = HUB_TR[lang] || HUB_TR.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    const h1 = document.querySelector("header h1"); if (h1) h1.textContent = L.h1;
    const hp = document.querySelector("header p"); if (hp) hp.textContent = L.hp;
    const cb = $("hubBtnCalendar");
    if (cb) { const t = cb.querySelector(".hub-big-title"), s = cb.querySelector(".hub-big-sub"); if (t) t.textContent = L.calBtn; if (s) s.textContent = L.calSub; }
    const db = $("hubBtnDiscover");
    if (db) { const t = db.querySelector(".hub-big-title"), s = db.querySelector(".hub-big-sub"); if (t) t.textContent = L.disBtn; if (s) s.textContent = L.disSub; }
    const cm = document.querySelector("#hubPanelCalendar .hub-menu-title"); if (cm) cm.textContent = L.calMenuTitle;
    const dm = document.querySelector("#hubPanelDiscover .hub-menu-title"); if (dm) dm.textContent = L.disMenuTitle;
    const ls = document.querySelector("#legendPanel summary"); if (ls) ls.textContent = L.legendSum;
    document.querySelectorAll("[data-open-page]").forEach(btn => {
      const p = btn.getAttribute("data-open-page");
      const tr = L.cards[p];
      if (!tr) return;
      const t = btn.querySelector(".hub-card-title"), d = btn.querySelector(".hub-card-desc");
      if (t && !t.querySelector(".hub-row-badge")) t.textContent = tr[0];
      else if (t && t.firstElementChild) t.firstElementChild.textContent = tr[0];
      if (d) d.textContent = tr[1];
    });
    const back = $("spBackBtn");
    if (back && !back.parentElement.hidden) {
      back.textContent = back.parentElement.classList.contains("is-dis") ? L.backDis : L.backCal;
    }
    try { localStorage.setItem(LANG_KEY, lang); localStorage.setItem("algeria-calendar-lang", lang); } catch (_) {}
  }

  const langSel = $("uiLangSelect");
  if (langSel) {
    langSel.addEventListener("change", e => applyFullLang(e.target.value));
    let saved = "ar";
    try { saved = localStorage.getItem(LANG_KEY) || localStorage.getItem("algeria-calendar-lang") || "ar"; } catch (_) {}
    if (HUB_TR[saved]) { langSel.value = saved; applyFullLang(saved); }
  }

  // Fix 5: Working section visibility toggles
  const VIS_MAP = [
    ["visDashboard", "hide-vis-dashboard"],
    ["visStats", "hide-vis-stats"],
    ["visCountdown", "hide-vis-countdown"],
    ["visSources", "hide-vis-sources"]
  ];
  function loadVis(){ try { return JSON.parse(localStorage.getItem(VIS_KEY) || "{}") || {}; } catch (_) { return {}; } }
  function saveVis(obj){ try { localStorage.setItem(VIS_KEY, JSON.stringify(obj)); } catch (_) {} }
  function applyVis(){
    const prefs = loadVis();
    VIS_MAP.forEach(([id, cls]) => {
      const el = $(id);
      const visible = prefs[id] !== false;
      if (el) el.checked = visible;
      document.body.classList.toggle(cls, !visible);
    });
  }
  VIS_MAP.forEach(([id, cls]) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener("change", () => {
      const prefs = loadVis();
      prefs[id] = el.checked;
      saveVis(prefs);
      document.body.classList.toggle(cls, !el.checked);
    });
  });
  applyVis();
})();


/* === Full-Page Offline Translator (AR <-> FR <-> EN) with MutationObserver & WeakMap Restore === */
(function(){
  const LANG_KEY = "algeria-calendar-ui-lang-v1";
  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  let currentLang = "ar";
  let observer = null;
  let translating = false;

  // 1. All 24 DATA categories + core exact UI strings (FR, EN)
  const EXACT = {
    "مدعوم": ["Pris en charge", "Supported"],
    "قائمة الأحداث الرسمية من DATA": ["Liste des événements officiels (DATA)", "List of official events (DATA)"],
    "بحث نصي أو باللغة الطبيعية": ["Recherche texte ou langage naturel", "Text or natural-language search"],
    "إحصائيات سريعة": ["Statistiques rapides", "Quick statistics"],
    "تاريخ هجري أو مستقبلي يعتمد على رؤية الهلال والإعلان الرسمي لاحقاً.": ["Date hégirienne ou future soumise à l'observation du croissant et à l'annonce officielle.", "Hijri or future date subject to moon sighting and official announcement."],
    "حدث تنظيمي أو موسمي قابل للتعديل بقرارات أو بيانات وزارية سنوية.": ["Événement organisationnel ou saisonnier modifiable par décisions ministérielles annuelles.", "Organizational or seasonal event subject to annual ministerial notices."],
    "المراحل التاريخية والأحداث الوطنية والذاكرة الجزائرية.": ["Étapes historiques, événements nationaux et mémoire algérienne.", "Historical eras, national events, and Algerian memory."],
    "من أعلام الفكر والعلم المرتبطين بتاريخ الجزائر: ابن خلدون (مقدمة علم الاجتماع)، ومالك بن نبي، والعلماء والباحثون المعاصرون في الطب والفيزياء والرياضيات.": ["Grandes figures intellectuelles et scientifiques liées à l'Algérie : Ibn Khaldoun (fondateur de la sociologie), Malek Bennabi, et les chercheurs contemporains en médecine, physique et mathématiques.", "Notable thinkers and scientists linked to Algeria: Ibn Khaldun (founder of sociology), Malek Bennabi, and contemporary researchers in medicine, physics, and mathematics."],
    "الشخصيات، الأكلات والحرف التقليدية، والتنوع الثقافي.": ["Personnalités, gastronomie, artisanat traditionnel et diversité culturelle.", "Figures, traditional cuisine, crafts, and cultural diversity."],
    "تضم أبرز رموز المقاومة والحركة الوطنية والعلم: الأمير عبد القادر، لالة فاطمة نسومر، الشيخ عبد الحميد بن باديس، العربي بن مهيدي، ديدوش مراد، حسيبة بن بوعلي، وغيرهم. المرجع الرسمي: وزارة المجاهدين وذوي الحقوق ووزارة الدفاع الوطني.": ["Figures majeures de la résistance, du mouvement national et des sciences : Émir Abdelkader, Lalla Fatma N'Soumer, Cheikh Abdelhamid Ibn Badis, Larbi Ben M'hidi, Didouche Mourad, Hassiba Ben Bouali, etc. Référence officielle : ministères des Moudjahidine et de la Défense nationale.", "Major figures of resistance, the national movement, and scholarship: Emir Abdelkader, Lalla Fatma N'Soumer, Sheikh Abdelhamid Ibn Badis, Larbi Ben M'hidi, Didouche Mourad, Hassiba Ben Bouali, and others. Official reference: Ministries of Moudjahidine & National Defense."],
    "أبرز المواقع الجزائرية المصنفة ضمن التراث العالمي لليونسكو: قلعة بني حماد، تيمقاد، جميلة، تيبازة، قصبة الجزائر، وادي مزاب، وطاسيلي ناجر.": ["Principaux sites algériens classés au patrimoine mondial de l'UNESCO : Kalâa des Béni Hammad, Timgad, Djemila, Tipaza, Casbah d'Alger, vallée du M'Zab et Tassili n'Ajjer.", "Major Algerian UNESCO World Heritage sites: Al Qal'a of Beni Hammad, Timgad, Djemila, Tipaza, Casbah of Algiers, M'Zab Valley, and Tassili n'Ajjer."],
    "سجل الإنجازات العلمية والفكرية": ["Réalisations scientifiques et intellectuelles", "Scientific & Intellectual Achievements"],
    "ابن خلدون (مقدمة علم الاجتماع)، ومالك بن نبي، والعلماء والباحثون المعاصرون في الطب والفيزياء والرياضيات.": ["Ibn Khaldoun (fondateur de la sociologie), Malek Bennabi, et les chercheurs contemporains en médecine, physique et mathématiques.", "Ibn Khaldun (founder of sociology), Malek Bennabi, and contemporary researchers in medicine, physics, and mathematics."],
    "الكسكس (المصنف كتراث غير مادي مشترك لدى اليونسكو)، الشخشوخة، الرشتة، المحاجب، الطاجين؛ ومن الحرف: صناعة الفخار، الزربية التقليدية، النحاس القسنطيني، الفضة القبائلية والتارقية.": ["Couscous (patrimoine immatériel de l'UNESCO), chakhchoukha, rechta, mahjouba, tajine ; artisanat : poterie, tapis traditionnel, dinanderie de Constantine, bijoux kabyles et touaregs en argent.", "Couscous (UNESCO intangible heritage), chakhchoukha, rechta, mahjouba, tagine; crafts: pottery, traditional rugs, Constantine copperware, Kabyle and Tuareg silver jewelry."],
    "تجمع الجزائر تنوعاً لغوياً وثقافياً ثرياً بين اللغة العربية والأمازيغية بلهجاتها (القبائلية، الشاوية، المزابية، التارقية، الشنوية) والدارجة الجزائرية بتنوعها الجهوي.": ["L'Algérie réunit une riche diversité linguistique et culturelle entre l'arabe, le tamazight et ses variantes (kabyle, chaoui, mozabite, touareg, chenoui) et la darija algérienne régionale.", "Algeria unites rich linguistic and cultural diversity across Arabic, Tamazight variants (Kabyle, Chaoui, Mozabite, Tuareg, Chenoui), and regional Algerian Darija."],
    "العهد القديم والممالك النوميدية (قبل الميلاد – القرن 5م)": ["Antiquité et royaumes numides (av. J.-C. – Ve siècle)", "Antiquity & Numidian Kingdoms (BCE – 5th c. CE)"],
    "العهد الإسلامي والدول المغاربية (القرن 7م – القرن 16م)": ["Époque islamique et dynasties maghrébines (VIIe – XVIe siècle)", "Islamic Era & Maghrebi Dynasties (7th – 16th c. CE)"],
    "العهد العثماني والإيالة الجزائرية (1518 – 1830)": ["Époque ottomane et Régence d'Alger (1518 – 1830)", "Ottoman Era & Regency of Algiers (1518 – 1830)"],
    "المقاومة الشعبية والحركة الوطنية (1830 – 1954)": ["Résistance populaire et mouvement national (1830 – 1954)", "Popular Resistance & National Movement (1830 – 1954)"],
    "ثورة التحرير الكبرى (1954 – 1962)": ["Guerre de Libération nationale (1954 – 1962)", "War of National Liberation (1954 – 1962)"],
    "الاستقلال وبناء الدولة الوطنية (1962 – الحاضر)": ["Indépendance et construction de l'État (1962 – Présent)", "Independence & State Building (1962 – Present)"],
    "وزارة الشؤون الخارجية الجزائرية ووزارة الدفاع الوطني (المتحف المركزي للجيش).": ["Ministère des Affaires étrangères et Ministère de la Défense nationale (Musée central de l'Armée).", "Ministry of Foreign Affairs & Ministry of National Defense (Central Army Museum)."],
    "إعلان ثبوت هلال شوال وتأكيد يوم عيد الفطر في الجزائر لعام 2026.": ["Annonce de l'observation du croissant de Chawwal et confirmation de l'Aïd al-Fitr 2026 en Algérie.", "Announcement of Shawwal moon sighting confirming Eid al-Fitr 2026 in Algeria."],
    "إعلان خاص بعطلة عيد العمال لسنة 2026.": ["Annonce officielle relative au congé de la fête du Travail 2026.", "Official announcement for the 2026 Labour Day holiday."],
    "الأعياد والأيام الوطنية والتاريخية": ["Fêtes et journées nationales et historiques", "National & Historical Holidays and Days"],
    "الأمم المتحدة / برنامج الأمم المتحدة للبيئة": ["Nations Unies / Programme pour l'environnement (PNUE)", "United Nations / UN Environment Programme (UNEP)"],
    "البيان الرسمي الخاص برزنامة الامتحانات المدرسية لسنة 2026.": ["Communiqué officiel concernant le calendrier des examens scolaires 2026.", "Official statement on the 2026 school exams calendar."],
    "التسجيل في السنة الأولى ابتدائي سيكون حصريًا عبر فضاء الأولياء": ["L'inscription en 1re année primaire se fera exclusivement via Espace Parents", "1st grade enrollment will be exclusively through the Parents Portal"],
    "التواريخ والمحطات الوطنية في تاريخ الجزائر": ["Dates et jalons nationaux dans l'histoire de l'Algérie", "National Dates & Milestones in Algerian History"],
    "الجمعة 1 مايو عطلة مدفوعة الأجر": ["Vendredi 1er mai : congé payé", "Friday, May 1: Paid Holiday"],
    "الجمعة أول أيام عيد الفطر المبارك في الجزائر": ["Vendredi : premier jour de l'Aïd al-Fitr en Algérie", "Friday: First Day of Eid al-Fitr in Algeria"],
    "القائمة الرسمية للأيام والأسابيع الدولية المعتمدة لدى الأمم المتحدة والوكالات التابعة لها.": ["Liste officielle des journées et semaines internationales de l'ONU et de ses agences.", "Official list of UN international days and weeks across its agencies."],
    "اليوم الدولي للمرأة – 8 مارس": ["Journée internationale des femmes — 8 mars", "International Women's Day — March 8"],
    "اليوم العالمي للبيئة – 5 يونيو": ["Journée mondiale de l'environnement — 5 juin", "World Environment Day — June 5"],
    "اليوم العالمي للغة العربية – 18 ديسمبر": ["Journée mondiale de la langue arabe — 18 décembre", "World Arabic Language Day — December 18"],
    "اليوم العالمي للمعلمين – 5 أكتوبر": ["Journée mondiale des enseignants — 5 octobre", "World Teachers' Day — October 5"],
    "بلاغ الوزارة الخاص بالحركة التنقلية للأساتذة للسنة الدراسية 2026–2027.": ["Communiqué du ministère relatif au mouvement des enseignants 2026–2027.", "Ministry notice on the 2026–2027 teachers' transfer movement."],
    "بلاغ بخصوص الحركة التنقلية للأساتذة 2026–2027": ["Communiqué sur le mouvement des enseignants 2026–2027", "Notice on Teachers' Transfer Movement 2026–2027"],
    "بلاغ تعديل رزنامة اختبارات الفصل الثالث 2025–2026": ["Communiqué modifiant le calendrier des examens du 3e trimestre 2025–2026", "Notice revising 3rd term exam calendar 2025–2026"],
    "بلاغ تعديل رزنامة اختبارات الفصل الثالث للسنة الدراسية 2025–2026.": ["Communiqué modifiant les examens du 3e trimestre pour l'année scolaire 2025–2026.", "Notice revising 3rd term exams for the 2025–2026 school year."],
    "بلمهدي يشرف على انطلاق أسبوع يوم العلم": ["Belmehdi préside le lancement de la semaine de Youm El Ilm", "Belmehdi launches Knowledge Day (Youm El Ilm) Week"],
    "بيان تعديل رزنامة الدخول المدرسي والاختبارات والعطل 2025–2026": ["Communiqué modifiant la rentrée, les examens et les vacances 2025–2026", "Statement amending 2025–2026 school reopening, exams & holidays"],
    "بيان حول رزنامة الامتحانات المدرسية": ["Communiqué sur le calendrier des examens scolaires", "Statement on the school exams calendar"],
    "بيان رسمي بشأن تعديل رزنامة السنة الدراسية 2025–2026؛ يستخدم للأحداث التي تقع ضمن نطاق هذا البيان فقط.": ["Communiqué officiel modifiant l'année scolaire 2025–2026 ; utilisé uniquement pour les événements concernés.", "Official statement amending the 2025–2026 school year; applies only to events covered by this notice."],
    "تتضمن الصفحة بنود الرزنامة المدرسية المنشورة: الاختبارات والعطل والتسجيلات والحركة والتنظيمات المدرسية.": ["La page inclut les dates publiées : examens, vacances, inscriptions, mutations et organisation scolaire.", "Page lists published school dates: exams, holidays, enrollment, transfers, and regulations."],
    "تشريع العمل – الأعياد والعطل القانونية": ["Législation du travail — Fêtes et congés légaux", "Labour Law — Legal Holidays & Leave"],
    "تغطية أنشطة يوم العلم في الجزائر، وتذكر أن المناسبة تصادف 16 أبريل.": ["Couverture des activités de Youm El Ilm en Algérie (16 avril).", "Coverage of Knowledge Day (Youm El Ilm) activities in Algeria (April 16)."],
    "تغطية لوكالة الأنباء لبيان وزارة التربية الخاص باختبارات وعطل السنة الدراسية 2026–2027.": ["Couverture APS du communiqué du ministère sur les examens et vacances 2026–2027.", "APS coverage of Ministry exams and holidays statement for 2026–2027."],
    "سفارة الجزائر لدى إيطاليا – وزارة الشؤون الخارجية": ["Ambassade d'Algérie en Italie — Ministère des Affaires étrangères", "Embassy of Algeria in Italy — Ministry of Foreign Affairs"],
    "صفحة الوزارة تدرج أول مايو ضمن الأعياد القانونية المدفوعة الأجر.": ["La page du ministère inclut le 1er mai parmi les fêtes légales payées.", "Ministry page lists May 1 among legal paid holidays."],
    "صفحة اليونسكو الرسمية تحدد المناسبة سنويًا في 18 ديسمبر.": ["La page officielle de l'UNESCO fixe la journée au 18 décembre.", "Official UNESCO page sets the observance annually on December 18."],
    "صفحة اليونسكو الرسمية تحدد المناسبة سنويًا في 5 أكتوبر.": ["La page officielle de l'UNESCO fixe la journée au 5 octobre.", "Official UNESCO page sets the observance annually on October 5."],
    "صفحة رسمية جزائرية بالخارج تعرض تواريخ رأس السنة، يناير، عيد الاستقلال وذكرى الثورة.": ["Page officielle algérienne présentant le Nouvel An, Yennayer, l'Indépendance et la Révolution.", "Official Algerian diplomatic page listing New Year, Yennayer, Independence, and Revolution Day."],
    "عيد الأضحى سيكون يوم الأربعاء 27 مايو 2026": ["L'Aïd al-Adha aura lieu le mercredi 27 mai 2026", "Eid al-Adha will fall on Wednesday, May 27, 2026"],
    "قائمة الأيام والأسابيع الدولية": ["Liste des journées et semaines internationales", "List of International Days and Weeks"],
    "مرجع رسمي لتواريخ الثورة والاستقلال ومحطات تاريخ الجزائر.": ["Référence officielle des dates de la Révolution, de l'Indépendance et de l'histoire d'Algérie.", "Official reference for Revolution, Independence, and Algerian history milestones."],
    "مصدر أممي يثبت تاريخ المناسبة السنوي في 5 يونيو.": ["Source onusienne confirmant la date annuelle du 5 juin.", "UN source confirming the annual date of June 5."],
    "مصدر أممي يثبت تاريخ المناسبة السنوي في 8 مارس.": ["Source onusienne confirmant la date annuelle du 8 mars.", "UN source confirming the annual date of March 8."],
    "معلومات عن الجزائر – الأعياد الوطنية": ["Informations sur l'Algérie — Fêtes nationales", "About Algeria — National Holidays"],
    "منظمة الأمم المتحدة للتربية والعلم والثقافة (UNESCO)": ["Organisation des Nations Unies pour l'éducation, la science et la culture (UNESCO)", "UN Educational, Scientific and Cultural Organization (UNESCO)"],
    "نقل إعلان الوزارة بشأن غرة ذي الحجة وموعد عيد الأضحى لعام 2026.": ["Annonce du ministère sur Dhou al-Hijja et la date de l'Aïd al-Adha 2026.", "Ministry announcement on Dhu al-Hijjah and Eid al-Adha 2026."],
    "وزارة التربية تعلن رزنامة الاختبارات الفصلية والعطل 2026–2027": ["Le ministère de l'Éducation annonce les examens et vacances 2026–2027", "Ministry of Education announces 2026–2027 term exams & holidays"],
    "وزارة الدفاع الوطني – المتحف المركزي للجيش": ["Ministère de la Défense nationale — Musée central de l'Armée", "Ministry of National Defense — Central Army Museum"],
    "وزارة الشؤون الخارجية الجزائرية / وزارة الدفاع الوطني": ["Ministère des Affaires étrangères / Ministère de la Défense nationale", "Ministry of Foreign Affairs / Ministry of National Defense"],
    "وزارة العمل والتشغيل والضمان الاجتماعي": ["Ministère du Travail, de l'Emploi et de la Sécurité sociale", "Ministry of Labour, Employment and Social Security"],
    "وكالة الأنباء الجزائرية (APS)": ["Algérie Presse Service (APS)", "Algeria Press Service (APS)"],
    "وكالة الأنباء الجزائرية (APS) نقلًا عن اللجنة الوطنية للأهلة والمواقيت الشرعية": ["APS, d'après la Commission nationale des croissants lunaires", "APS, citing the National Lunar Sighting Commission"],
    "وكالة الأنباء الجزائرية (APS) نقلًا عن وزارة الشؤون الدينية والأوقاف": ["APS, d'après le ministère des Affaires religieuses et des Wakfs", "APS, citing the Ministry of Religious Affairs & Endowments"],
    "وكالة الأنباء الجزائرية (APS) نقلًا عن وزارة العمل والوظيفة العمومية": ["APS, d'après le ministère du Travail et de la Fonction publique", "APS, citing the Ministry of Labour & Public Service"],
    "يحدد الإعلان فترة التسجيل في 2026 وموعد نشر النتائج.": ["L'annonce précise la période d'inscription 2026 et la date des résultats.", "The notice specifies the 2026 enrollment window and results release date."],
    "يعرض مناسبات وطنية منها 19 مارس و17 أكتوبر و11 ديسمبر و18 فبراير و8 ماي و20 أوت.": ["Présente les dates nationales : 19 mars, 17 oct., 11 déc., 18 fév., 8 mai et 20 août.", "Lists national dates including Mar 19, Oct 17, Dec 11, Feb 18, May 8, and Aug 20."],
    "الولايات الجزائرية (69 ولاية)": ["Wilayas d'Algérie (69)", "Algerian Wilayas (69)"],
    "أرشيف الإعلانات والقرارات الوزارية": ["Archives des annonces et décisions ministérielles", "Archive of Ministerial Notices & Decisions"],
    "يعرض هذا المركز البلاغات الرسمية الموثقة فقط دون اختلاق أخبار. أما جلب الأخبار الحية تلقائياً من المواقع الخارجية فيتطلب خادماً وسيطاً (API/RSS Proxy) بسبب قيود المتصفح الأمنية (CORS).": ["Ce centre affiche uniquement les communiqués officiels vérifiés. Les actualités en direct nécessitent un serveur proxy (API/RSS) à cause des restrictions CORS du navigateur.", "This center displays verified official notices only. Fetching live external news requires a backend proxy server (API/RSS) due to browser CORS restrictions."],
    "يعرض هذا الدليل الجهات والروابط الرسمية الموجودة والموثقة فعلياً داخل المشروع فقط، دون اختلاق عناوين مديريات أو روابط غير متحققة. إضافة دليل كامل لجميع مديريات التربية والجامعات والإدارات يتطلب قاعدة بيانات حكومية رسمية محدّثة.": ["Ce répertoire affiche uniquement les organismes et liens officiels vérifiés dans le projet. Un annuaire complet nécessite une base gouvernementale officielle à jour.", "This directory shows only verified official agencies and links in the project. A full directory of all institutions requires an updated government database."],
    "العهد القديم والممالك النوميدية": ["Antiquité et royaumes numides", "Antiquity & Numidian Kingdoms"],
    "قبل الميلاد – القرن 5م": ["Avant J.-C. – Ve siècle", "BCE – 5th Century CE"],
    "ممالك الأمازيغ ونوميديا وماسينيسا ويوغرطة وتراث تيمقاد وجميلة وتيبازة.": ["Royaumes amazighs, Numidie, Massinissa, Jugurtha et sites de Timgad, Djemila et Tipaza.", "Amazigh kingdoms, Numidia, Massinissa, Jugurtha, and heritage of Timgad, Djemila & Tipaza."],
    "العهد الإسلامي والدول المغاربية": ["Époque islamique et dynasties maghrébines", "Islamic Era & Maghrebi Dynasties"],
    "القرن 7م – القرن 16م": ["VIIe – XVIe siècle", "7th – 16th Century CE"],
    "دخول الإسلام ونشوء الدول الرستمية والحمادية والزيانية بتلمسان وبجاية وقلعة بني حماد.": ["Arrivée de l'islam et essor des dynasties rostémide, hammadide et zianide (Tlemcen, Béjaïa, Kalâa).", "Arrival of Islam and rise of Rustamid, Hammadid & Ziyanid states (Tlemcen, Bejaia, Qal'at Beni Hammad)."],
    "العهد العثماني والإيالة الجزائرية": ["Époque ottomane et Régence d'Alger", "Ottoman Era & Regency of Algiers"],
    "تشكّل الإيالة الجزائرية ودورها البحري المتوسطي والعمراني في مدينة الجزائر.": ["Formation de la Régence d'Alger et son rôle maritime et urbain en Méditerranée.", "Formation of the Regency of Algiers and its Mediterranean maritime and urban role."],
    "المقاومة الشعبية والحركة الوطنية": ["Résistance populaire et mouvement national", "Popular Resistance & National Movement"],
    "ثورات الأمير عبد القادر وفاطمة نسومر والمقراني والشيخ بوعمامة، ثم مجازر 8 ماي 1945 والحركة الوطنية.": ["Révoltes de l'Émir Abdelkader, Lalla Fatma N'Soumer, El Mokrani et Cheikh Bouamama, puis massacres du 8 mai 1945 et mouvement national.", "Uprisings of Emir Abdelkader, Lalla Fatma N'Soumer, El Mokrani & Sheikh Bouamama, then May 8, 1945 and the national movement."],
    "ثورة التحرير الكبرى": ["Guerre de Libération nationale", "War of National Liberation"],
    "اندلاع ثورة أول نوفمبر 1954، إضراب الطلبة 19 ماي 1956، مؤتمر الصومام، مظاهرات 11 ديسمبر 1960 و17 أكتوبر 1961 ووقف إطلاق النار.": ["Déclenchement du 1er novembre 1954, grève des étudiants (19 mai 1956), congrès de la Soummam, manifestations du 11 déc. 1960 et 17 oct. 1961, cessez-le-feu.", "Outbreak on Nov 1, 1954, student strike (May 19, 1956), Soummam Congress, Dec 11, 1960 & Oct 17, 1961 protests, and ceasefire."],
    "الاستقلال وبناء الدولة الوطنية": ["Indépendance et construction de l'État", "Independence & State Building"],
    "1962 – الحاضر": ["1962 – Présent", "1962 – Present"],
    "استرجاع السيادة الوطنية في 5 جويلية 1962، تأميم المحروقات في 24 فبراير 1971، وترسيم يناير عيداً وطنياً.": ["Recouvrement de la souveraineté le 5 juillet 1962, nationalisation des hydrocarbures (24 fév. 1971) et officialisation de Yennayer.", "Independence on July 5, 1962, hydrocarbon nationalization (Feb 24, 1971), and Yennayer designated a national holiday."],
    "المراجع الرسمية المعتمدة": ["Références officielles", "Official References"],
    "وزارة الشؤون الخارجية الجزائرية ووزارة الدفاع الوطني (المتحف المركزي للجيش)": ["Ministère des Affaires étrangères et Ministère de la Défense nationale (Musée central de l'Armée)", "Ministry of Foreign Affairs & Ministry of National Defense (Central Army Museum)"],
    "التواريخ والمحطات الوطنية ↗": ["Dates et jalons nationaux ↗", "National Dates & Milestones ↗"],
    "الأعياد والأيام الوطنية والتاريخية ↗": ["Fêtes et journées nationales et historiques ↗", "National & Historical Holidays ↗"],
    "تعرض هذه الموسوعة خطاً زمنياً موجزاً مرتبطاً بالأحداث الرسمية المدرجة في الرزنامة. أما الصور الأرشيفية والوثائق الكاملة فتحتاج أصول وسائط رسمية موثقة (خارج ملف HTML وحده).": ["Cette encyclopédie présente une frise concise liée aux événements officiels. Les archives médias complètes nécessitent un hébergement externe.", "This encyclopedia shows a concise timeline linked to official calendar events. Full archival media requires external hosting."],
    "موسوعة الشخصيات التاريخية الجزائرية": ["Encyclopédie des figures historiques algériennes", "Algerian Historical Figures"],
    "رموز المقاومة والحركة الوطنية والعلم: الأمير عبد القادر، لالة فاطمة نسومر، الشيخ عبد الحميد بن باديس، العربي بن مهيدي، ديدوش مراد، حسيبة بن بوعلي، وغيرهم. المرجع الرسمي: وزارة المجاهدين وذوي الحقوق ووزارة الدفاع الوطني.": ["Figures de la résistance, du mouvement national et de la science : Émir Abdelkader, Lalla Fatma N'Soumer, Ibn Badis, Larbi Ben M'hidi, Didouche Mourad, Hassiba Ben Bouali, etc. Sources : ministères des Moudjahidine et de la Défense.", "Icons of resistance, the national movement, and scholarship: Emir Abdelkader, Lalla Fatma N'Soumer, Ibn Badis, Larbi Ben M'hidi, Didouche Mourad, Hassiba Ben Bouali, and more. Official sources: Ministries of Moudjahidine & Defense."],
    "المعالم الأثرية والتراث العالمي (اليونسكو)": ["Monuments et patrimoine mondial (UNESCO)", "Archaeological Sites & World Heritage (UNESCO)"],
    "الإنجازات العلمية والفكرية": ["Réalisations scientifiques et intellectuelles", "Scientific & Intellectual Achievements"],
    "الأكلات والحرف التقليدية الجزائرية": ["Cuisine et artisanat traditionnels algériens", "Traditional Algerian Cuisine & Crafts"],
    "اللهجات والتنوع الثقافي": ["Dialectes et diversité culturelle", "Dialects & Cultural Diversity"],
    "بطاقات مرجعية موجزة وموثقة المنهجية. الصور الأرشيفية عالية الدقة، والخرائط القديمة الممسوحة ضوئياً، وأرشيف الصحف التاريخية تتطلب استضافة وسائط خارجية (CMS/CDN) وليست مضمنة داخل ملف HTML واحد حفاظاً على سرعة التحميل.": ["Fiches de référence concises. Les images haute résolution et archives numérisées nécessitent un hébergement externe (CMS/CDN) pour préserver la vitesse.", "Concise reference cards. High-resolution scans and historical archives require external media hosting (CMS/CDN) to keep load times fast."],
    "إضافة رحلة": ["Ajouter un voyage", "Add Trip"],
    "لم تُضف رحلات بعد. اختر وجهة وتواريخ لعرض المناسبات المتزامنة معها.": ["Aucun voyage ajouté. Choisissez une destination et des dates pour voir les événements coïncidents.", "No trips added yet. Pick a destination and dates to see matching events."],
    "قائمة تجهيزات الرحلات": ["Liste de préparation de voyage", "Trip Packing Checklist"],
    "وثائق الهوية": ["Pièces d'identité", "ID Documents"],
    "شاحن وهاتف": ["Chargeur et téléphone", "Phone & Charger"],
    "أدوية شخصية": ["Médicaments personnels", "Personal Medication"],
    "ملابس مناسبة للطقس": ["Vêtements adaptés à la météo", "Weather-appropriate Clothes"],
    "مياه ووجبة خفيفة": ["Eau et collation", "Water & Snack"],
    "إجمالي الأرشيف": ["Total des archives", "Total Archive"],
    "أحداث ماضية": ["Événements passés", "Past Events"],
    "حالية وقادمة": ["En cours et à venir", "Current & Upcoming"],
    "حجم بيانات JSON": ["Taille des données JSON", "JSON Data Size"],
    "الجهة الناشرة:": ["Éditeur :", "Publisher:"],
    "تاريخ النشر:": ["Date de publication :", "Published:"],
    "قراءة البلاغ الرسمي الأصلي ↗": ["Lire le communiqué officiel ↗", "Read official notice ↗"],
    "زيارة الخدمة / المصدر الرسمي ↗": ["Visiter le service / source officielle ↗", "Visit official service / source ↗"],
    "الرزنامة – الموقع الرسمي لوزارة التربية الوطنية": ["Calendrier — Site officiel du ministère de l'Éducation nationale", "Calendar — Official Ministry of National Education Website"],
    "يعرض هذا الدليل الجهات والروابط الرسمية الموجودة والموثقة فعلياً داخل المشروع فقط، دون اختلاق عناوين مديريات غير متحققة. إضافة دليل كامل لجميع مديريات التربية والجامعات والإدارات يتطلب قاعدة بيانات حكومية رسمية محدثة.": ["Ce répertoire affiche uniquement les liens officiels vérifiés présents dans le projet. Un annuaire complet nécessite une base gouvernementale à jour.", "This directory shows only verified official links in the project. A complete directory requires an updated government database."],
    "كل السنوات (2025–2035)": ["Toutes les années (2025–2035)", "All Years (2025–2035)"],
    "ابحث في أيام الحياة اليومية...": ["Rechercher dans la vie quotidienne...", "Search daily life events..."],
    "ملخص الأسبوع القادم (7 أيام)": ["Résumé des 7 prochains jours", "Next 7 Days Summary"],
    "ملخص الشهر القادم (30 يوماً)": ["Résumé des 30 prochains jours", "Next 30 Days Summary"],
    "أوقات عدم الإزعاج (Do Not Disturb)": ["Heures silencieuses (Ne pas déranger)", "Quiet Hours (Do Not Disturb)"],
    "تفعيل": ["Activer", "Enable"],
    "لا توجد تنبيهات مسجلة بعد.": ["Aucune alerte enregistrée.", "No alerts logged yet."],
    "مسح السجل": ["Effacer le journal", "Clear log"],
    "إغلاق الويدجت": ["Fermer le widget", "Close widget"],
    "تثبيت": ["Installer", "Install"],
    "الاعتدال الربيعي": ["Équinoxe de printemps", "Vernal Equinox"],
    "بداية فصل الربيع فلكياً": ["Début astronomique du printemps", "Astronomical start of spring"],
    "الانقلاب الصيفي": ["Solstice d'été", "Summer Solstice"],
    "أطول نهار في السنة وبداية الصيف": ["Jour le plus long de l'année et début de l'été", "Longest day of the year & start of summer"],
    "الاعتدال الخريفي": ["Équinoxe d'automne", "Autumnal Equinox"],
    "تساوي الليل والنهار وبداية الخريف": ["Égalité du jour et de la nuit et début de l'automne", "Equal day & night and start of autumn"],
    "الانقلاب الشتوي": ["Solstice d'hiver", "Winter Solstice"],
    "أقصر نهار في السنة وبداية الشتاء": ["Jour le plus court de l'année et début de l'hiver", "Shortest day of the year & start of winter"],
    "الربيع": ["Printemps", "Spring"],
    "الصيف": ["Été", "Summer"],
    "الخريف": ["Automne", "Autumn"],
    "الشتاء": ["Hiver", "Winter"],
    "اليوم!": ["Aujourd'hui !", "Today!"],
    "تصنيف فعلي للأحداث ومصادرها وروابط التحقق.": ["Classification réelle des événements, sources et liens de vérification.", "Actual classification of events, sources, and verification links."],
    "لا يتضمن الحدث رابط مصدر مباشر داخل DATA؛ يحتاج إلى إرفاق مصدر ومراجعة بشرية.": ["Cet événement n'inclut pas de lien source direct dans DATA ; une vérification humaine est requise.", "This event has no direct source link in DATA; a source attachment and human review are required."],
    "لا توجد تغييرات تدقيق محلية مسجّلة بعد. استخدم زر «تدقيق» بجانب أي حدث لتسجيل التغيير ومتى حدث.": ["Aucune modification d'audit locale enregistrée. Utilisez le bouton « Auditer » près d'un événement pour enregistrer un changement.", "No local audit changes recorded yet. Use the \"Audit\" button beside any event to log what changed and when."],
    "لا توجد أحداث محفوظة بعد. أضف أول حدث شخصي أو عائلي من النموذج أعلاه.": ["Aucun événement enregistré. Ajoutez votre premier événement personnel ou familial ci-dessus.", "No saved events yet. Add your first personal or family event using the form above."],
    "أضف مهمة أو التزاماً...": ["Ajouter une tâche ou un engagement...", "Add a task or commitment..."],
    "، وإدارة قائمة مهام والتزامات خاصة بك محفوظة محلياً.": [", et gérez votre liste personnelle de tâches enregistrée localement.", ", and manage your personal task list saved locally."],
    "إعادة ترتيب الرغبات الأولية من طرف الأولياء": ["Réorganisation des vœux initiaux par les parents", "Reordering of initial choices by parents"],
    "إعلام الأولياء بنتائج تسجيل أبنائهم في الأولى ابتدائي": ["Notification aux parents des résultats d'inscription en 1re année primaire", "Parents notified of 1st grade enrollment results"],
    "إعلام الأولياء بنتائج دراسة طلبات التسجيل": ["Notification aux parents des résultats d'examen des inscriptions", "Parents notified of enrollment application results"],
    "إعلان نتائج شهادة البكالوريا": ["Annonce des résultats du Baccalauréat", "Baccalaureate exam results announcement"],
    "إنشاء حسابات الأساتذة العائدين إلى الميدان عبر فضاء الأستاذ": ["Création des comptes des enseignants réintégrés (Espace Enseignant)", "Account creation for returning teachers (Teacher Portal)"],
    "إيداع التصريح بالرغبة للمشاركة في الحركة التنقلية للأساتذة": ["Dépôt de la déclaration de souhait pour le mouvement des enseignants", "Submission of intent for teacher transfer movement"],
    "إيداع التصريح بالرغبة للمشاركة في الحركة التنقلية للإداريين": ["Dépôt de la déclaration de souhait pour le mouvement des administratifs", "Submission of intent for administrative transfer movement"],
    "إيداع التماسات إعادة إدماج التلاميذ عبر فضاء الأولياء": ["Dépôt des recours de réintégration des élèves (Espace Parents)", "Submission of student reintegration appeals (Parents Portal)"],
    "اختبارات الفصل الثالث 2025–2026": ["Examens du 3e trimestre 2025–2026", "3rd Term Exams 2025–2026"],
    "اختبارات الفصل الثالث 2026–2027": ["Examens du 3e trimestre 2026–2027", "3rd Term Exams 2026–2027"],
    "اختبارات الفصل الثالث للتعليم الابتدائي": ["Examens du 3e trimestre – Primaire", "3rd Term Exams – Primary School"],
    "اختبارات الفصل الثالث للسنة الثالثة ثانوي": ["Examens du 3e trimestre – 3e année secondaire", "3rd Term Exams – 3rd Year Secondary"],
    "اختبارات الفصل الثالث للسنة الرابعة متوسط": ["Examens du 3e trimestre – 4e année moyenne", "3rd Term Exams – 4th Year Middle School"],
    "اختبارات الفصل الثالث للطور الثانوي (1 و2 ثانوي)": ["Examens du 3e trimestre – Secondaire (1re et 2e)", "3rd Term Exams – Secondary (Years 1 & 2)"],
    "اختبارات الفصل الثالث للطور المتوسط (1 و2 و3 متوسط)": ["Examens du 3e trimestre – Moyen (1re, 2e et 3e)", "3rd Term Exams – Middle School (Years 1, 2 & 3)"],
    "اختبارات الفصل الثالث: الثالثة ثانوي": ["Examens du 3e trimestre : 3e secondaire", "3rd Term Exams: 3rd Year Secondary"],
    "اختبارات الفصل الثالث: الرابعة متوسط": ["Examens du 3e trimestre : 4e moyenne", "3rd Term Exams: 4th Year Middle"],
    "اختبارات الفصل الثاني 2025–2026": ["Examens du 2e trimestre 2025–2026", "2nd Term Exams 2025–2026"],
    "اختبارات الفصل الثاني 2026–2027 (الأيام 2،3،4،7،8)": ["Examens du 2e trimestre 2026–2027 (jours 2, 3, 4, 7, 8)", "2nd Term Exams 2026–2027 (days 2, 3, 4, 7, 8)"],
    "اختيار المؤسسات والاطلاع على نتائج معالجة طلبات النقل": ["Choix des établissements et consultation des résultats de mutation", "School selection and review of transfer results"],
    "اطلاع الأولياء على نتائج التوجيه المسبق": ["Consultation par les parents des résultats de pré-orientation", "Parents review pre-orientation results"],
    "الاختبارات الاستدراكية 2025–2026": ["Examens de rattrapage 2025–2026", "Makeup Exams 2025–2026"],
    "الامتحانات الاستدراكية: ابتدائي (2 و3 و4)": ["Examens de rattrapage : Primaire (2e, 3e et 4e)", "Makeup Exams: Primary (Years 2, 3 & 4)"],
    "الامتحانات الاستدراكية: ثانوي (1 و2)": ["Examens de rattrapage : Secondaire (1re et 2e)", "Makeup Exams: Secondary (Years 1 & 2)"],
    "الامتحانات الاستدراكية: متوسط (1 و2 و3)": ["Examens de rattrapage : Moyen (1re, 2e et 3e)", "Makeup Exams: Middle (Years 1, 2 & 3)"],
    "التحاق التلاميذ المقبولة التماساتهم": ["Reprise des élèves dont les recours sont acceptés", "Enrollment of students with approved appeals"],
    "التسجيل في السنة الأولى ابتدائي عبر فضاء الأولياء": ["Inscription en 1re année primaire via Espace Parents", "1st Grade Enrollment via Parents Portal"],
    "التماسات إعادة التوجيه عبر فضاء الأولياء": ["Recours de réorientation via Espace Parents", "Reorientation appeals via Parents Portal"],
    "الحركة التنقلية للإداريين: النتائج النهائية": ["Mouvement des administratifs : Résultats définitifs", "Administrative Transfer Movement: Final Results"],
    "الحركة التنقلية للمديرين: اختيار المؤسسات وإدخال المعلومات ورفع الوثائق": ["Mouvement des directeurs : Choix, saisie et téléversement des documents", "Principals' Transfer Movement: Selection & Document Upload"],
    "الحركة التنقلية: اختيار المؤسسات المرغوبة وتأكيدها": ["Mouvement de mutation : Choix et confirmation des établissements", "Transfer Movement: Select and Confirm Schools"],
    "الحركة التنقلية: اختيار المؤسسات والاطلاع على المناصب الشاغرة": ["Mouvement de mutation : Choix des établissements et postes vacants", "Transfer Movement: Schools & Vacant Positions"],
    "الحركة التنقلية: الاطلاع على النتائج النهائية": ["Mouvement de mutation : Consultation des résultats définitifs", "Transfer Movement: View Final Results"],
    "الحركة التنقلية: الاطلاع على سلم التنقيط": ["Mouvement de mutation : Consultation du barème de notation", "Transfer Movement: View Scoring Scale"],
    "الحركة التنقلية: الاطلاع على قائمة المعنيين، التراجع، إدخال المعلومات ورفع الوثائق": ["Mouvement de mutation : Liste, désistement, saisie et justificatifs", "Transfer Movement: List, Withdrawal, Data & Documents"],
    "الحركة التنقلية: النتائج النهائية": ["Mouvement de mutation : Résultats définitifs", "Transfer Movement: Final Results"],
    "الحركة التنقلية: حجز المعلومات والشهادات ورفع الوثائق": ["Mouvement de mutation : Saisie des données, diplômes et documents", "Transfer Movement: Enter Info, Degrees & Documents"],
    "الحركة التنقلية: قائمة المعنيين، التراجع الإلكتروني، تحديث المعلومات والوثائق": ["Mouvement de mutation : Liste, désistement en ligne et mise à jour", "Transfer Movement: List, Online Withdrawal & Updates"],
    "الدخول المدرسي للأساتذة 2025–2026": ["Rentrée des enseignants 2025–2026", "Teachers' Return to School 2025–2026"],
    "الدخول المدرسي للأساتذة 2026–2027": ["Rentrée des enseignants 2026–2027", "Teachers' Return to School 2026–2027"],
    "الدخول المدرسي للتلاميذ 2025–2026": ["Rentrée scolaire des élèves 2025–2026", "Students' Return to School 2025–2026"],
    "الدخول المدرسي للتلاميذ 2026–2027": ["Rentrée scolaire des élèves 2026–2027", "Students' Return to School 2026–2027"],
    "الدخول المدرسي للموظفين الإداريين 2025–2026": ["Rentrée du personnel administratif 2025–2026", "Administrative Staff Return 2025–2026"],
    "الدخول المدرسي للموظفين الإداريين 2026–2027": ["Rentrée du personnel administratif 2026–2027", "Administrative Staff Return 2026–2027"],
    "اليوم الدولي للأسر": ["Journée internationale des familles", "International Day of Families"],
    "اليوم الدولي للتنوع البيولوجي": ["Journée internationale de la biodiversité", "International Day for Biological Diversity"],
    "اليوم الدولي للسعادة": ["Journée internationale du bonheur", "International Day of Happiness"],
    "اليوم الدولي للسلام": ["Journée internationale de la paix", "International Day of Peace"],
    "اليوم الدولي للشباب": ["Journée internationale de la jeunesse", "International Youth Day"],
    "اليوم الدولي للصداقة": ["Journée internationale de l'amitié", "International Day of Friendship"],
    "اليوم الدولي للغابات": ["Journée internationale des forêts", "International Day of Forests"],
    "اليوم الدولي للغة الأم": ["Journée internationale de la langue maternelle", "International Mother Language Day"],
    "اليوم الدولي للقضاء على العنف ضد المرأة": ["Journée internationale pour l'élimination de la violence à l'égard des femmes", "International Day for the Elimination of Violence against Women"],
    "اليوم الدولي للمرأة": ["Journée internationale des femmes", "International Women's Day"],
    "اليوم الدولي لمحو الأمية": ["Journée internationale de l'alphabétisation", "International Literacy Day"],
    "اليوم العالمي لحرية الصحافة": ["Journée mondiale de la liberté de la presse", "World Press Freedom Day"],
    "اليوم العالمي للأغذية": ["Journée mondiale de l'alimentation", "World Food Day"],
    "اليوم العالمي للاجئين": ["Journée mondiale des réfugiés", "World Refugee Day"],
    "اليوم العالمي للبيئة": ["Journée mondiale de l'environnement", "World Environment Day"],
    "اليوم العالمي للتوعية بالتوحد": ["Journée mondiale de sensibilisation à l'autisme", "World Autism Awareness Day"],
    "اليوم العالمي للسكان": ["Journée mondiale de la population", "World Population Day"],
    "اليوم العالمي للسياحة": ["Journée mondiale du tourisme", "World Tourism Day"],
    "اليوم العالمي للصحة النفسية": ["Journée mondiale de la santé mentale", "World Mental Health Day"],
    "اليوم العالمي للطفل": ["Journée mondiale de l'enfance", "World Children's Day"],
    "اليوم العالمي للعلوم من أجل السلام والتنمية": ["Journée mondiale de la science au service de la paix et du développement", "World Science Day for Peace and Development"],
    "اليوم العالمي للعمل الإنساني": ["Journée mondiale de l'aide humanitaire", "World Humanitarian Day"],
    "اليوم العالمي للكتاب وحقوق المؤلف": ["Journée mondiale du livre et du droit d'auteur", "World Book and Copyright Day"],
    "اليوم العالمي للمحيطات": ["Journée mondiale de l'océan", "World Oceans Day"],
    "اليوم العالمي للمرأة": ["Journée internationale des femmes", "International Women's Day"],
    "اليوم العالمي للمعلمين": ["Journée mondiale des enseignants", "World Teachers' Day"],
    "اليوم العالمي للمياه": ["Journée mondiale de l'eau", "World Water Day"],
    "اليوم الوطني للطالب": ["Journée nationale de l'étudiant", "National Student's Day"],
    "اليوم الوطني للمجاهد": ["Journée nationale du Moudjahid", "National Moudjahid Day"],
    "اليوم الوطني للهجرة": ["Journée nationale de l'émigration", "National Emigration Day"],
    "امتحان شهادة البكالوريا BAC": ["Examen du Baccalauréat (BAC)", "Baccalaureate Exam (BAC)"],
    "امتحان شهادة التعليم المتوسط BEM": ["Examen du BEM", "Middle School Certificate Exam (BEM)"],
    "بداية عطلة الصيف للأساتذة": ["Début des vacances d'été des enseignants", "Start of Summer Break for Teachers"],
    "بداية عطلة الصيف للأساتذة (حسب الرزنامة المنشورة)": ["Début des vacances d'été des enseignants (selon calendrier officiel)", "Start of Teachers' Summer Break (per official calendar)"],
    "بداية عطلة الصيف للإداريين — المنطقة 3": ["Début des vacances d'été des administratifs — Zone 3", "Start of Admin Staff Summer Break — Zone 3"],
    "بداية عطلة الصيف للإداريين — المنطقتان 1 و2": ["Début des vacances d'été des administratifs — Zones 1 et 2", "Start of Admin Staff Summer Break — Zones 1 & 2"],
    "بلاغ تعديل رزنامة اختبارات الفصل الثالث": ["Communiqué de modification du calendrier des examens du 3e trimestre", "Notice revising 3rd term exam calendar"],
    "بلاغ رزنامة الاختبارات الفصلية والعطل 2026–2027": ["Communiqué du calendrier des examens et vacances 2026–2027", "Official 2026–2027 exams & holidays calendar notice"],
    "بيان تعديل رزنامة السنة الدراسية 2025–2026": ["Communiqué modifiant le calendrier scolaire 2025–2026", "Statement amending 2025–2026 school calendar"],
    "بيان رزنامة الامتحانات المدرسية": ["Communiqué du calendrier des examens scolaires", "School exams calendar statement"],
    "تأكيد أو تعديل الرغبات الأولية": ["Confirmation ou modification des vœux initiaux", "Confirm or edit initial choices"],
    "تثبيت الرغبات النهائية من طرف الأولياء": ["Validation des vœux définitifs par les parents", "Final confirmation of choices by parents"],
    "تعديل أو تأكيد الرغبات الأولية عبر فضاء الأولياء": ["Modification ou confirmation des vœux via Espace Parents", "Edit or confirm initial choices via Parents Portal"],
    "تقييم المكتسبات في مرحلة التعليم الابتدائي": ["Évaluation des acquis du cycle primaire", "Assessment of primary cycle learning outcomes"],
    "تقييم المكتسبات في نهاية الطورين الأول والثاني ابتدائي": ["Évaluation des acquis (fin des 1er et 2e paliers du primaire)", "Learning assessment (end of primary stages 1 & 2)"],
    "حجز الرغبات الأولية عبر فضاء الأولياء": ["Saisie des vœux initiaux via Espace Parents", "Enter initial choices via Parents Portal"],
    "ذكرى اندلاع الثورة التحريرية": ["Anniversaire du déclenchement de la Révolution", "Anniversary of the Revolution"],
    "ذكرى تأميم المحروقات": ["Anniversaire de la nationalisation des hydrocarbures", "Nationalization of Hydrocarbons Anniversary"],
    "ذكرى مجازر 8 ماي 1945": ["Commémoration des massacres du 8 mai 1945", "May 8, 1945 Massacres Commemoration"],
    "رفع التحفظات الخاصة بتسجيلات الأولى ابتدائي": ["Levée des réserves — Inscriptions 1re année primaire", "Resolve reservations — 1st grade enrollment"],
    "رفع التحفظات وتصحيحها لتسجيلات الأولى ابتدائي": ["Levée et correction des réserves — 1re année primaire", "Resolve & correct reservations — 1st grade enrollment"],
    "طعون قرارات مجلس القبول والتوجيه عبر فضاء الأولياء": ["Recours des conseils d'admission et d'orientation (Espace Parents)", "Appeals on admission & orientation decisions (Parents Portal)"],
    "طلبات التسجيل الاستثنائي في السنة الأولى ابتدائي": ["Demandes d'inscription exceptionnelle en 1re année primaire", "Exceptional 1st grade enrollment requests"],
    "طلبات التسجيل في أقسام التربية التحضيرية عبر فضاء الأولياء": ["Inscriptions en classe préparatoire (Espace Parents)", "Preparatory class enrollment requests (Parents Portal)"],
    "طلبات النقل خارج الإدارة: الطلب والوثائق والتحقق من المعلومات": ["Mutation hors administration : Demande, pièces et vérification", "External transfer requests: application, docs & verification"],
    "طلبات النقل خارج الإدارة: تقديم الطلب والوثائق والتأكيد والتحقق": ["Mutation hors administration : Dépôt, confirmation et vérification", "External transfer requests: submit, confirm & verify"],
    "عطلة الخريف 2025–2026": ["Vacances d'automne 2025–2026", "Autumn Break 2025–2026"],
    "عطلة الخريف 2026–2027": ["Vacances d'automne 2026–2027", "Autumn Break 2026–2027"],
    "عطلة الربيع (التاريخ المدرج في رزنامة الوزارة)": ["Vacances de printemps (date officielle du ministère)", "Spring Break (date listed by Ministry)"],
    "عيد الأضحى (تقريبي)": ["Aïd al-Adha (estimé)", "Eid al-Adha (estimated)"],
    "عيد الفطر (تقريبي)": ["Aïd al-Fitr (estimé)", "Eid al-Fitr (estimated)"],
    "مراجعة الأساتذة طالبي النقل للمعلومات والتحقق منها": ["Vérification des informations par les enseignants demandant une mutation", "Data verification by teachers requesting transfer"],
    "مراجعة المعلومات والتحقق منها من طرف الموظفين": ["Vérification des informations par les employés", "Data verification by staff"],
    "نتائج التسجيل الاستثنائي في السنة الأولى ابتدائي": ["Résultats d'inscription exceptionnelle en 1re année primaire", "Exceptional 1st grade enrollment results"],
    "نتائج التسجيل في التربية التحضيرية": ["Résultats d'inscription en éducation préparatoire", "Preparatory education enrollment results"],
    "نتائج دراسة التماسات إعادة الإدماج": ["Résultats d'examen des recours de réintégration", "Results of reintegration appeal reviews"],
    "نشر قوائم المقبولين في السنة الأولى ابتدائي": ["Publication des listes des admis en 1re année primaire", "Publication of admitted 1st grade student lists"],
    "نشر نتائج المعالجة الآلية للاختيارات": ["Publication des résultats du traitement automatique des choix", "Publication of automated selection results"],
    "نشر نتائج المعالجة الآلية للاختيارات عبر فضاء الأستاذ": ["Publication des résultats du traitement automatique (Espace Enseignant)", "Automated selection results (Teacher Portal)"],
    "يناير / رأس السنة الأمازيغية": ["Yennayer / Nouvel An amazigh", "Yennayer / Amazigh New Year"],
    "يوم الأمم المتحدة": ["Journée des Nations Unies", "United Nations Day"],
    "يوم الصحة العالمي": ["Journée mondiale de la santé", "World Health Day"],
    "يوم العلم في الجزائر": ["Joum El Ilm — Journée du Savoir en Algérie", "Knowledge Day (Youm El Ilm) in Algeria"],
    "يوم المدير – مناسبة تربوية متداولة": ["Journée du Directeur — occasion éducative", "Principal's Day — educational observance"],
    "نسخ احتياطي شخصي (JSON)": ["Sauvegarde personnelle (JSON)", "Personal Backup (JSON)"],
    "ابحث عن أي ولاية لإضافة أو عرض ملاحظاتك ومناسباتها المحلية.": ["Recherchez une wilaya pour ajouter ou consulter vos notes et événements locaux.", "Search any wilaya to add or view its local notes and events."],
    "اضغط لإضافة ملاحظة محلية": ["Appuyez pour ajouter une note locale", "Tap to add a local note"],
    "اضغط لإضافة موعد": ["Appuyez pour ajouter un événement", "Tap to add an event"],
    "التعليم الابتدائي": ["Cycle primaire", "Primary Education"],
    "التعليم المتوسط": ["Cycle moyen", "Middle School"],
    "التعليم الثانوي": ["Cycle secondaire", "Secondary Education"],
    "التعليم التحضيري": ["Éducation préparatoire", "Preparatory Education"],
    "جدول المراجعة الشخصي": ["Planning de révision personnel", "Personal Study Schedule"],
    "المادة / الدرس...": ["Matière / Leçon...", "Subject / Lesson..."],
    "لا توجد حصص مراجعة بعد.": ["Aucune séance de révision pour le moment.", "No study sessions yet."],
    "رزنامة الجامعات والمنح الرسمية تختلف حسب كل جامعة وموسم، ولا تُدرج دون بلاغات رسمية معتمدة.": ["Le calendrier universitaire et les bourses varient selon chaque université et ne sont ajoutés qu'avec des communiqués officiels.", "University and scholarship calendars vary by institution and are only listed with official notices."],
    "الحياة اليومية، الذاكرة الوطنية المرتبطة بالتقويم، الطقس والفصول الفلكية، التقويم المهني، التقارير، الذكاء المحلي، إدارة المحتوى، والتطوير التقني": ["Vie quotidienne, mémoire nationale, météo et saisons, calendrier pro, rapports, IA locale, contenu et développement.", "Daily life, national memory, weather & seasons, pro calendar, reports, local AI, content & development."],
    "متصل": ["En ligne", "Online"],
    "حالة الاتصال": ["État de connexion", "Connection Status"],
    "غير مدعوم": ["Non pris en charge", "Not Supported"],
    "تخزين محلي": ["Stockage local", "Local Storage"],
    "أحداث DATA": ["Événements DATA", "DATA Events"],
    "مثال: 2026-12 أو 2026-12-25 أو 16": ["Ex. : 2026-12 ou 2026-12-25 ou 16", "e.g. 2026-12 or 2026-12-25 or 16"],
    "ابحث عن ولاية أو رقم...": ["Rechercher une wilaya ou un numéro...", "Search wilaya or code..."],
    "أحداث / مواعيد": ["Événements", "Events"],
    "حدث / موعد": ["événement", "event"],
    "الروابط داخل تفاصيل الحدث تفتح صفحة الإعلان أو الجهة الناشرة التي تم التحقق منها. إذا لم نعثر على مصدر مباشر، ستظهر حالة «بانتظار التوثيق» بدل اختلاق أي رابط.": ["Les liens ouvrent le communiqué officiel vérifié. Sans source directe, le statut « En attente de vérification » s'affiche.", "Links open the verified official notice. Without a direct source, \"Pending verification\" is displayed."],
    "إدارة الحسابات متعددة المستخدمين، الصلاحيات الحقيقية، والنشر المركزي للزوار تتطلب خادماً خلفياً وقاعدة بيانات ومصادقة (Auth). تعمل الأدوات هنا محلياً فقط.": ["La gestion multi-utilisateurs et la publication centrale nécessitent un serveur backend et Auth. Ces outils fonctionnent localement.", "Multi-user accounts and central publishing require a backend with Auth. Tools here operate locally only."],
    "الإعدادات والتخصيص": ["Paramètres et personnalisation", "Settings & Customization"],
    "اسحب نحو اليمين للإغلاق أو من حافة الشاشة اليمنى للفتح": ["Glissez vers la droite pour fermer ou depuis le bord droit pour ouvrir", "Swipe right to close or from the right edge to open"],
    "الوضع الليلي": ["Mode sombre", "Dark Mode"],
    "تبديل ألوان الموقع إلى مظهر داكن مريح": ["Passer à une apparence sombre confortable", "Switch site colors to a comfortable dark theme"],
    "حجم الخط": ["Taille du texte", "Font Size"],
    "تكبير أو تصغير النصوص في الرزنامة": ["Agrandir ou réduire les textes du calendrier", "Increase or decrease text size in the calendar"],
    "كثافة عرض الأحداث": ["Densité d'affichage", "Event Display Density"],
    "اختر المسافة وحجم بطاقات الأحداث داخل الأيام": ["Choisissez l'espacement et la taille des événements", "Choose spacing and card size inside day cells"],
    "مريح": ["Confortable", "Comfortable"],
    "مضغوط": ["Compact", "Compact"],
    "ألوان التصنيفات": ["Couleurs des catégories", "Category Colors"],
    "غيّر لون أي تصنيف، وسيُطبّق على مفتاح الألوان وأحداثه في التقويم.": ["Modifiez la couleur d'une catégorie ; elle s'applique à la légende et au calendrier.", "Change any category color; it applies to the legend and calendar events."],
    "موقفة": ["Désactivées", "Disabled"],
    "مفعّلة": ["Activées", "Enabled"],
    "نطاق التنبيه": ["Portée des alertes", "Alert Scope"],
    "العطل والامتحانات والمناسبات الوطنية": ["Vacances, examens et fêtes nationales", "Holidays, exams & national occasions"],
    "العطل والامتحانات المدرسية": ["Vacances et examens scolaires", "School holidays & exams"],
    "الأعياد والعطل الرسمية فقط": ["Jours fériés officiels uniquement", "Official holidays only"],
    "الامتحانات الوطنية والاختبارات فقط": ["Examens nationaux uniquement", "National exams only"],
    "التنبيه قبل الموعد": ["Rappel avant l'échéance", "Remind Before"],
    "في نفس اليوم": ["Le jour même", "On the same day"],
    "قبل يوم واحد": ["1 jour avant", "1 day before"],
    "قبل 3 أيام": ["3 jours avant", "3 days before"],
    "قبل 7 أيام": ["7 jours avant", "7 days before"],
    "اختبار فوري": ["Test immédiat", "Instant Test"],
    "اختبار التنبيه": ["Tester l'alerte", "Test Alert"],
    "إظهار التاريخ الهجري": ["Afficher la date hégirienne", "Show Hijri Date"],
    "عرض التاريخ الهجري التقريبي بجانب التاريخ الميلادي": ["Afficher la date hégirienne approximative à côté du grégorien", "Display approximate Hijri date beside Gregorian date"],
    "التباين العالي (إمكانية الوصول)": ["Contraste élevé (Accessibilité)", "High Contrast (Accessibility)"],
    "وضع وضوح عالٍ لذوي ضعف البصر وقارئات الشاشة": ["Mode haute lisibilité pour malvoyants et lecteurs d'écran", "High-clarity mode for low vision and screen readers"],
    "استعادة الإعدادات الأصلية": ["Réinitialiser les paramètres", "Reset Default Settings"],
    "استعادة نسخة احتياطية": ["Restaurer une sauvegarde", "Restore Backup"],
    "تصدير نسخة احتياطية JSON": ["Exporter la sauvegarde (JSON)", "Export Backup (JSON)"],
    "العربية (RTL)": ["Arabe (RTL)", "Arabic (RTL)"],
    "تفعيل التنبيهات": ["Activer les alertes", "Enable Alerts"],
    "التنبيهات داخل المتصفح تعمل محلياً عند فتح التطبيق؛ أما الإشعارات الفورية في الخلفية (Push) فتتطلب خادماً وموافقة إذن الإشعارات من المتصفح.": ["Les alertes locales fonctionnent quand l'application est ouverte ; les notifications Push nécessitent un serveur et l'autorisation du navigateur.", "In-browser alerts work locally while open; background push notifications require a server and browser permission."],
    "تعمل التنبيهات داخل الصفحة تلقائياً، وتستخدم إشعارات المتصفح عند السماح بها من الجهاز.": ["Les alertes intégrées s'affichent automatiquement et utilisent les notifications si autorisées.", "In-page alerts trigger automatically and use browser notifications when permitted."],
    "الرزنامة الوطنية والتاريخية": ["Calendrier national et historique", "National & Historical Calendar"],
    "الأعياد والمناسبات الوطنية والتاريخية الجزائرية.": ["Fêtes et événements nationaux et historiques algériens.", "Algerian national and historical holidays and occasions."],
    "الرزنامة المدرسية والتعليمية": ["Calendrier scolaire et éducatif", "School & Educational Calendar"],
    "الدخول المدرسي، الاختبارات، العطل، والامتحانات الرسمية.": ["Rentrée scolaire, évaluations, vacances et examens officiels.", "School reopening, tests, holidays, and official exams."],
    "الأطوار التعليمية والجامعية": ["Cycles scolaires et universitaires", "School & University Stages"],
    "تنظيم حسب الطور وجداول المراجعة ومقارنة الرزنامات.": ["Organisation par cycle, plannings de révision et comparaisons.", "Organization by stage, study schedules, and calendar comparisons."],
    "الرزنامة الدينية والتقويم الهجري": ["Calendrier religieux et hégirien", "Religious & Hijri Calendar"],
    "رمضان والأعياد الدينية والمناسبات الهجرية (تقديرية للمستقبل).": ["Ramadan, fêtes religieuses et dates hégiriennes (estimées).", "Ramadan, religious holidays, and Hijri occasions (estimated)."],
    "التقويم المهني والعمل": ["Calendrier professionnel et emploi", "Professional & Work Calendar"],
    "مساحات للمعلمين، الطلبة، الموظفين، الباحثين والجمعيات.": ["Espaces pour enseignants, étudiants, employés, chercheurs et associations.", "Spaces for teachers, students, employees, researchers, and associations."],
    "الأيام العالمية والبيئية والصحية": ["Journées mondiales, environnementales et de santé", "World, Environmental & Health Days"],
    "الرزنامة الولائية (69 ولاية)": ["Calendrier des wilayas (69)", "Wilaya Calendar (69)"],
    "تصفية وملاحظات محلية حسب كل ولاية جزائرية.": ["Filtrage et notes locales pour chacune des 69 wilayas algériennes.", "Local filtering and notes for each of the 69 Algerian wilayas."],
    "أقسام المنصة الجزائرية الشاملة": ["Sections de la plateforme algérienne", "Algerian Platform Sections"],
    "المنصة الوطنية الشاملة": ["Plateforme nationale complète", "Comprehensive National Platform"],
    "مركز المعرفة والخدمات الذكية": ["Centre de connaissances et services intelligents", "Knowledge & Smart Services Center"],
    "الخدمات الذكية والتكامل الوطني": ["Services intelligents et intégration nationale", "Smart Services & National Integration"],
    "مركز المعرفة": ["Centre de connaissances", "Knowledge Center"],
    "مركز الفعاليات": ["Centre des événements", "Events Center"],
    "مركز الأخبار الرسمية": ["Centre des actualités officielles", "Official News Center"],
    "مركز الأخبار والبلاغات الرسمية": ["Centre des actualités et communiqués officiels", "Official News & Releases Center"],
    "مركز التحميل والتصدير": ["Centre de téléchargement et d'export", "Download & Export Center"],
    "مركز المصادر والتوثيق": ["Centre des sources et de vérification", "Sources & Documentation Center"],
    "مركز الإشعارات والتنبيهات": ["Centre des notifications et alertes", "Notifications & Alerts Center"],
    "حالة توثيق المصادر": ["État de vérification des sources", "Source Verification Status"],
    "موسوعة تاريخ الجزائر (خط زمني)": ["Encyclopédie d'histoire d'Algérie (frise)", "Algerian History Encyclopedia (Timeline)"],
    "الرزنامة الموسوعية المدرسية الجزائرية · نسخة تفاعلية": ["Calendrier encyclopédique scolaire algérien · Version interactive", "Algerian School Encyclopedic Calendar · Interactive Edition"],
    "الرزنامة المدرسية الجزائرية التفاعلية 2025–2035 · المرحلة الخامسة · الوضع الليلي والتخصيص": ["Calendrier scolaire algérien interactif 2025–2035 · Phase 5 · Mode sombre et personnalisation", "Interactive Algerian School Calendar 2025–2035 · Phase 5 · Dark Mode & Customization"],
    "بحث متقدم ▾": ["Recherche avancée ▾", "Advanced search ▾"],
    "التواريخ الهجرية والدينية المستقبلية المعروضة حسابية وتقديرية، وقد تختلف بحسب ثبوت الهلال والإعلان الرسمي.": ["Les dates hégiriennes et religieuses futures sont calculées et estimées ; elles peuvent varier selon l'observation du croissant et l'annonce officielle.", "Future Hijri and religious dates are calculated estimates and may vary depending on moon sighting and official announcements."],
    "تواريخ المناسبات الدينية تقديرية وغير نهائية، وقد تختلف بحسب ثبوت الهلال والإعلان الرسمي. يرجى مراجعة البلاغات الرسمية.": ["Les dates religieuses sont estimées et non définitives ; elles peuvent varier selon l'annonce officielle. Veuillez consulter les communiqués officiels.", "Religious dates are estimated and non-final; they may vary by moon sighting and official announcement. Please check official notices."],
    "جاري تحميل الوقت المحلي...": ["Chargement de l'heure locale...", "Loading local time..."],
    "أحداث اليوم": ["Événements du jour", "Today's Events"],
    "مرتبة ضمن الرزنامة حتى 2035": ["Classés dans le calendrier jusqu'en 2035", "Ordered in the calendar through 2035"],
    "سجل قادم": ["événements à venir", "upcoming events"],
    "موعد": ["événement", "event"],
    "(تقديري)": ["(estimé)", "(est.)"],
    "تقديري فلكياً": ["Estimé astronomiquement", "Astronomically estimated"],
    "تقديري / موسمي": ["Estimé / saisonnier", "Estimated / seasonal"],
    "بانتظار التوثيق": ["En attente de vérification", "Pending verification"],
    "موثق بمصدر": ["Documenté avec source", "Verified with source"],
    "مناسبة قادمة": ["occasion à venir", "upcoming occasion"],
    "العودة إلى القائمة": ["Retour au menu", "Back to Menu"],
    "← العودة إلى القائمة": ["← Retour au menu", "← Back to Menu"],
    "أدوات التقويم المتقدم": ["Outils avancés du calendrier", "Advanced Calendar Tools"],
    "أرشيف السنوات": ["Archives des années", "Year Archive"],
    "مقارنة السنوات وأرشيف 2025–2035": ["Comparaison et archives 2025–2035", "Year Comparison & Archive 2025–2035"],
    "قارن بين أي سنتين أو انتقل مباشرةً إلى أرشيف سنة محددة": ["Comparez deux années ou accédez directement aux archives d'une année", "Compare any two years or jump straight to a specific year archive"],
    "السنة:": ["Année :", "Year:"],
    "السنة": ["Année", "Year"],
    "السنة الأولى:": ["Première année :", "First year:"],
    "السنة الثانية:": ["Deuxième année :", "Second year:"],
    "الموسم الأول:": ["Première saison :", "First season:"],
    "الموسم الثاني:": ["Deuxième saison :", "Second season:"],
    "التاريخ": ["Date", "Date"],
    "التصنيف": ["Catégorie", "Category"],
    "الحالة": ["Statut", "Status"],
    "الحدث": ["Événement", "Event"],
    "من تاريخ": ["À partir du", "From date"],
    "إلى تاريخ": ["Jusqu'au", "To date"],
    "الوسط": ["Centre", "Central"],
    "الشرق": ["Est", "East"],
    "الغرب": ["Ouest", "West"],
    "الأمم المتحدة": ["Nations Unies", "United Nations"],
    "اليونسكو": ["UNESCO", "UNESCO"],
    "وزارة التربية الوطنية": ["Ministère de l'Éducation nationale", "Ministry of National Education"],
    "وكالة الأنباء الجزائرية": ["Algérie Presse Service (APS)", "Algeria Press Service (APS)"],
    "مصادر المعلومات والتوثيق": ["Sources et documentation", "Sources & Documentation"],
    "التصميم والهوية البصرية": ["Design et identité visuelle", "Design & Visual Identity"],
    "تنبيه المناسبات الدينية": ["Avis sur les dates religieuses", "Religious Dates Notice"],
    "ألوان مميزة لكل تصنيف.": ["Couleurs distinctes pour chaque catégorie.", "Distinct colors for each category."],
    "اتجاه العرض عربي من اليمين إلى اليسار.": ["Direction d'affichage adaptée à la langue.", "Display direction adapts to language."],
    "الخط العربي مضبوط ليكون قريبًا من الخط المرجعي مع دعم الخطوط البديلة.": ["Typographie optimisée avec polices de secours.", "Typography tuned with clean fallback fonts."],
    "ألوان التصنيفات مستوحاة من درجات الألوان الظاهرة في موقع وزارة التربية.": ["Couleurs inspirées de la palette du ministère de l'Éducation.", "Category colors inspired by the Ministry of Education palette."],
    "الإحصائيات الوطنية": ["Statistiques nationales", "National Statistics"],
    "العد التنازلي للعطل والمناسبات القادمة": ["Compte à rebours des prochains congés", "Countdown to Upcoming Holidays"],
    "الأعياد والعطل": ["Fêtes et congés", "Holidays & Breaks"],
    "الامتحانات": ["Examens", "Exams"],
    "الدينية والهجري": ["Religieux et hégirien", "Religious & Hijri"],
    "العالمية والبيئية والصحية": ["Mondial, environnement et santé", "World, Environment & Health"],
    "الوطنية والتاريخية والثقافية": ["National, historique et culturel", "National, Historical & Cultural"],
    "جميع الأحداث": ["Tous les événements", "All events"],
    "جميع التصنيفات": ["Toutes les catégories", "All categories"],
    "جميع أيام الشهر": ["Tous les jours du mois", "All days of the month"],
    "جميع الأيام الوطنية والتوعوية": ["Toutes les journées nationales et de sensibilisation", "All national & awareness days"],
    "جميع العطل والأعياد والمناسبات القادمة": ["Tous les congés et fêtes à venir", "All upcoming holidays & occasions"],
    "أحداث الشهر المحدد فقط": ["Événements du mois sélectionné uniquement", "Selected month events only"],
    "تقويم الشهر الحالي": ["Calendrier du mois en cours", "Current month calendar"],
    "الأسبوع الحالي": ["Semaine en cours", "Current week"],
    "فترة مخصصة": ["Période personnalisée", "Custom range"],
    "سنوي": ["Annuel", "Yearly"],
    "شهري": ["Mensuel", "Monthly"],
    "محلي": ["Local", "Local"],
    "وطنية": ["Nationale", "National"],
    "دينية": ["Religieuse", "Religious"],
    "ثقافية": ["Culturelle", "Cultural"],
    "بيئية": ["Environnementale", "Environmental"],
    "تعليمية": ["Éducative", "Educational"],
    "علمية": ["Scientifique", "Scientific"],
    "رياضية": ["Sportive", "Sports"],
    "شخصي": ["Personnel", "Personal"],
    "عائلي": ["Familial", "Family"],
    "عمل": ["Travail", "Work"],
    "دراسة": ["Études", "Study"],
    "عطل رسمية": ["Jours fériés", "Official holidays"],
    "مسودة": ["Brouillon", "Draft"],
    "منشور محلياً": ["Publié localement", "Published locally"],
    "مجدول للنشر": ["Planifié", "Scheduled"],
    "متغيرة (تُحدّث سنوياً)": ["Variable (mise à jour annuelle)", "Variable (updated annually)"],
    "مصدر رسمي": ["Source officielle", "Official source"],
    "مصدر إعلامي": ["Source médiatique", "Media source"],
    "مصدر ديني": ["Source religieuse", "Religious source"],
    "مصدر ثقافي": ["Source culturelle", "Cultural source"],
    "مصدر أكاديمي": ["Source académique", "Academic source"],
    "كل أنواع المصادر": ["Tous les types de sources", "All source types"],
    "كل حالات المعلومة": ["Tous les statuts", "All information statuses"],
    "المصادر:": ["Sources :", "Sources:"],
    "تاريخ الربط:": ["Date de liaison :", "Linked on:"],
    "أحداث ذات صلة": ["Événements associés", "Related events"],
    "أصحاب المؤسسات": ["Chefs d'entreprise", "Business owners"],
    "الباحثون": ["Chercheurs", "Researchers"],
    "الجمعيات": ["Associations", "Associations"],
    "الطلبة": ["Étudiants", "Students"],
    "المعلمون": ["Enseignants", "Teachers"],
    "الموظفون": ["Employés", "Employees"],
    "زائر": ["Visiteur", "Visitor"],
    "محرر محتوى": ["Éditeur de contenu", "Content editor"],
    "مراجع مصادر": ["Réviseur des sources", "Source reviewer"],
    "مشرف عام": ["Administrateur", "Administrator"],
    "حفظ الملاحظة": ["Enregistrer la note", "Save note"],
    "حفظ الحدث المحلي": ["Enregistrer l'événement local", "Save local event"],
    "حفظ في سجل التدقيق": ["Enregistrer dans le journal d'audit", "Save to audit log"],
    "حفظ وإغلاق": ["Enregistrer et fermer", "Save & close"],
    "تفريغ": ["Vider", "Clear"],
    "مسح القائمة المحلية": ["Effacer la liste locale", "Clear local list"],
    "ملاحظاتي الشخصية (محفوظة على جهازك)": ["Mes notes personnelles (enregistrées localement)", "My Personal Notes (saved on your device)"],
    "اترك التاريخ فارغاً لملاحظة عامة": ["Laissez la date vide pour une note générale", "Leave date empty for a general note"],
    "تصدير JSON كامل": ["Exporter JSON complet", "Export full JSON"],
    "تصدير CSV (Excel)": ["Exporter CSV (Excel)", "Export CSV (Excel)"],
    "تصدير ICS (تقويم)": ["Exporter ICS (Calendrier)", "Export ICS (Calendar)"],
    "تصدير ملف ICS": ["Exporter fichier ICS", "Export ICS file"],
    "تصدير إلى Apple / Google Calendar (ICS)": ["Exporter vers Apple / Google Calendar (ICS)", "Export to Apple / Google Calendar (ICS)"],
    "تصدير الاقتراحات (JSON)": ["Exporter les suggestions (JSON)", "Export suggestions (JSON)"],
    "تصدير تقرير HTML للطباعة": ["Exporter rapport HTML imprimable", "Export printable HTML report"],
    "استيراد JSON": ["Importer JSON", "Import JSON"],
    "اختيار ملف .ics": ["Choisir un fichier .ics", "Choose .ics file"],
    "تحميل عينة اختبار ICS": ["Télécharger un exemple ICS", "Download ICS sample"],
    "تحميل ملف HTML": ["Télécharger fichier HTML", "Download HTML file"],
    "تحميل نسخة HTML مستقلة": ["Télécharger version HTML autonome", "Download standalone HTML"],
    "تثبيت التطبيق (PWA)": ["Installer l'application (PWA)", "Install App (PWA)"],
    "الطباعة والتصدير": ["Impression et export", "Print & Export"],
    "نظام الطباعة": ["Système d'impression", "Print System"],
    "إعدادات الطباعة": ["Paramètres d'impression", "Print Settings"],
    "معاينة الطباعة": ["Aperçu avant impression", "Print Preview"],
    "طباعة / تصدير PDF": ["Imprimer / Exporter PDF", "Print / Export PDF"],
    "طباعة / حفظ PDF": ["Imprimer / Enregistrer PDF", "Print / Save PDF"],
    "طباعة إحصائيات السنة": ["Imprimer les statistiques", "Print year statistics"],
    "طباعة تفاصيل الأحداث": ["Imprimer les détails des événements", "Print event details"],
    "طباعة مفتاح الألوان": ["Imprimer la légende des couleurs", "Print color legend"],
    "فتح إعدادات الطباعة / PDF": ["Ouvrir les paramètres d'impression / PDF", "Open Print / PDF Settings"],
    "نطاق الطباعة": ["Portée d'impression", "Print Range"],
    "حجم الورق": ["Format de papier", "Paper Size"],
    "الاتجاه": ["Orientation", "Orientation"],
    "عمودي": ["Portrait", "Portrait"],
    "أفقي": ["Paysage", "Landscape"],
    "الهوامش": ["Marges", "Margins"],
    "ضيقة (5 مم)": ["Étroites (5 mm)", "Narrow (5 mm)"],
    "عادية (10 مم)": ["Normales (10 mm)", "Normal (10 mm)"],
    "واسعة (18 مم)": ["Larges (18 mm)", "Wide (18 mm)"],
    "مقاس مخصص": ["Format personnalisé", "Custom size"],
    "العرض (mm)": ["Largeur (mm)", "Width (mm)"],
    "الارتفاع (mm)": ["Hauteur (mm)", "Height (mm)"],
    "الهامش (mm)": ["Marge (mm)", "Margin (mm)"],
    "المقياس": ["Échelle", "Scale"],
    "ملاءمة تلقائية": ["Ajustement automatique", "Auto fit"],
    "نسبة مخصصة": ["Échelle personnalisée", "Custom scale"],
    "النسبة (%)": ["Pourcentage (%)", "Percentage (%)"],
    "الحياة الشخصية": ["Vie personnelle", "Personal life"],
    "الحياة اليومية": ["Vie quotidienne", "Daily life"],
    "الخدمات الحكومية": ["Services publics", "Government services"],
    "العمل والوظائف": ["Travail et emploi", "Work & jobs"],
    "السفر والسياحة": ["Voyages et tourisme", "Travel & tourism"],
    "التعليم والأطوار": ["Éducation et cycles", "Education & stages"],
    "التعليم والمدارس": ["Éducation et écoles", "Education & schools"],
    "الطقس والفصول": ["Météo et saisons", "Weather & seasons"],
    "الفصول والمواسم": ["Saisons", "Seasons"],
    "الفصول والاعتدالات والطقس": ["Saisons, équinoxes et météo", "Seasons, equinoxes & weather"],
    "التاريخ والذاكرة": ["Histoire et mémoire", "History & memory"],
    "التخطيط والمهام": ["Planification et tâches", "Planning & tasks"],
    "الذكاء المحلي": ["Intelligence locale", "Local intelligence"],
    "التطوير التقني": ["Développement technique", "Technical development"],
    "التطوير التقني والاختبار التلقائي": ["Développement et autotest", "Development & self-test"],
    "تشغيل الاختبار التلقائي": ["Lancer l'autotest", "Run self-test"],
    "اختبار تلقائي للوظائف الأساسية (Self-Test)": ["Test automatique des fonctions de base", "Core functions self-test"],
    "الحساب والخصوصية": ["Compte et confidentialité", "Account & privacy"],
    "التقارير والأسئلة الشائعة": ["Rapports et FAQ", "Reports & FAQ"],
    "التقارير والوثائق": ["Rapports et documents", "Reports & documents"],
    "التقويم المهني": ["Calendrier professionnel", "Professional calendar"],
    "التنبيهات القابلة للتخصيص": ["Alertes personnalisables", "Customizable alerts"],
    "المتابعة وعدم الإزعاج": ["Suivi et ne pas déranger", "Tracking & Do Not Disturb"],
    "أوقات عدم الإزعاج وسجل التنبيهات والملخص": ["Heures silencieuses et journal des alertes", "Quiet hours & alert log"],
    "مراقبة جودة البيانات": ["Qualité des données", "Data quality monitoring"],
    "اكتمال البيانات": ["Complétude des données", "Data completeness"],
    "مؤشرات أولية": ["Indicateurs préliminaires", "Preliminary indicators"],
    "سجلات لها مصدر": ["Entrées avec source", "Entries with source"],
    "سجلات بانتظار مصدر": ["Entrées en attente de source", "Entries pending source"],
    "عناوين أحداث مختلفة": ["Titres d'événements distincts", "Distinct event titles"],
    "حاسبة العطل الطويلة": ["Calculateur de longs week-ends", "Long-weekend calculator"],
    "حاسبة العطل الطويلة (الجسور)": ["Calculateur de ponts", "Bridge-day calculator"],
    "مخطط الرحلات والمعالم": ["Planificateur de voyages et sites", "Trip & landmark planner"],
    "البحث باللغة الطبيعية": ["Recherche en langage naturel", "Natural language search"],
    "اقتراح فعاليات حسب اهتماماتك": ["Suggestions selon vos intérêts", "Event suggestions by interest"],
    "تحليل وإضافة للتقويم الشخصي": ["Analyser et ajouter à l'agenda", "Parse & add to personal calendar"],
    "كشف تعارض المواعيد": ["Détection de conflits d'horaires", "Schedule conflict detection"],
    "إدخال موعد شخصي من وصف نصي": ["Ajouter un rendez-vous depuis un texte", "Add appointment from text"],
    "إدخال موعد من وصف نصي وكشف التعارض": ["Saisie par texte et détection de conflits", "Text entry & conflict check"],
    "إضافة / جدولة حدث محلي": ["Ajouter / planifier un événement local", "Add / schedule local event"],
    "الأحداث المحلية المجدولة": ["Événements locaux planifiés", "Scheduled local events"],
    "القوالب المحفوظة محلياً": ["Modèles enregistrés localement", "Locally saved templates"],
    "الروابط المباشرة (Deep Links)": ["Liens directs (Deep Links)", "Deep Links"],
    "رابط شهر": ["Lien mois", "Month link"],
    "رابط يوم": ["Lien jour", "Day link"],
    "رابط ولاية": ["Lien wilaya", "Wilaya link"],
    "توليد ونسخ الرابط": ["Générer et copier le lien", "Generate & copy link"],
    "أخذ لقطة احتياطية الآن": ["Créer un instantané maintenant", "Take snapshot now"],
    "استعادة آخر لقطة": ["Restaurer le dernier instantané", "Restore latest snapshot"],
    "التراجع عن آخر استيراد": ["Annuler la dernière importation", "Undo last import"],
    "سجل التغييرات والاستعادة": ["Journal des modifications et restauration", "Change log & restore"],
    "سجل تعديلات الاستيراد المحلي": ["Journal d'importation locale", "Local import log"],
    "سجل تغييرات التدقيق المحلي": ["Journal d'audit local", "Local audit change log"],
    "تحديث سجل التدقيق المحلي للحدث": ["Mettre à jour le journal d'audit local", "Update local event audit log"],
    "أقرب المواعيد والأحداث خلال 30 يوماً": ["Événements des 30 prochains jours", "Upcoming events in the next 30 days"],
    "الأسواق والمعارض والصالونات والحملات التطوعية": ["Marchés, salons et campagnes bénévoles", "Markets, expos & volunteer campaigns"],
    "الأيام البيئية والمناخية في الرزنامة": ["Journées environnementales et climatiques", "Environmental & climate days"],
    "الأيام العالمية والتوعوية والبيئية": ["Journées mondiales et environnementales", "World, awareness & environmental days"],
    "الإعلانات الرسمية المؤرخة والمُتحقق منها داخل قاعدة البيانات": ["Communiqués officiels datés et vérifiés", "Dated & verified official notices"],
    "الجهات الرسمية والمواقع المعتمدة مع الروابط وتواريخ التحقق": ["Organismes officiels et liens vérifiés", "Official agencies & verified links"],
    "المراحل التاريخية الكبرى والمحطات الوطنية المرتبطة بمصادر رسمية": ["Grandes étapes historiques liées à des sources officielles", "Major historical milestones linked to official sources"],
    "المناسبات الدولية والتوعوية المسجّلة في الرزنامة.": ["Journées internationales enregistrées dans le calendrier.", "International & awareness days recorded in the calendar."],
    "المناسبات والمواعيد القادمة حسب إعدادات التنبيه وأجندتك الشخصية": ["Prochains événements selon vos alertes et votre agenda", "Upcoming events per your alerts & personal agenda"],
    "المواسم الزراعية والحساب الفلكي للاعتدالين والانقلابين.": ["Saisons agricoles et calcul astronomique des équinoxes et solstices.", "Agricultural seasons and astronomical equinox/solstice calculations."],
    "الوضع الليلي، الألوان، حجم الخط، وإعدادات عرض التقويم.": ["Mode sombre, couleurs, taille du texte et affichage.", "Dark mode, colors, font size, and display settings."],
    "الويدجت المصغّر": ["Mini-widget", "Mini Widget"],
    "الويدجت · الرزنامة الجزائرية": ["Widget · Calendrier algérien", "Widget · Algerian Calendar"],
    "إظهار/إخفاء الويدجت المصغّر": ["Afficher / masquer le mini-widget", "Show/hide mini widget"],
    "فتح مركز المصادر وتواريخ التحقق": ["Ouvrir le centre des sources", "Open sources center"],
    "فتح مركز التنبيهات وإعدادات الإشعارات": ["Ouvrir le centre des alertes", "Open alerts center"],
    "فتح عرض الولايات داخل الأقسام": ["Ouvrir la vue des wilayas", "Open wilayas view"],
    "فتح قائمة المراجعة الإدارية": ["Ouvrir la file de révision", "Open review queue"],
    "فتح موسوعة التاريخ": ["Ouvrir l'encyclopédie d'histoire", "Open history encyclopedia"],
    "فتح الديوان الوطني للأرصاد الجوية (meteo.dz)": ["Ouvrir l'Office National de la Météorologie (meteo.dz)", "Open National Meteorology Office (meteo.dz)"],
    "مصدر الطقس الرسمي للولايات": ["Source météo officielle des wilayas", "Official weather source for wilayas"],
    "مقارنة الرزنامات التعليمية": ["Comparaison des calendriers scolaires", "School calendar comparison"],
    "مقارنة تواريخ الدخول والعطل والاختبارات والامتحانات بين موسمين دراسيين": ["Comparez les dates de rentrée, vacances et examens entre deux saisons", "Compare reopening, holidays, and exam dates across two school seasons"],
    "مهام المساحة المهنية": ["Tâches de l'espace professionnel", "Workspace tasks"],
    "سوق موسمي": ["Marché saisonnier", "Seasonal market"],
    "معرض / صالون": ["Exposition / Salon", "Expo / Trade fair"],
    "فعالية ثقافية / عائلية": ["Événement culturel / familial", "Cultural / family event"],
    "فعالية مهنية": ["Événement professionnel", "Professional event"],
    "حملة وطنية / تطوعية": ["Campagne nationale / bénévole", "National / volunteer campaign"],
    "شبابية / تطوعية": ["Jeunesse / bénévolat", "Youth / volunteering"],
    "تقويم المواسم العامة في الجزائر": ["Calendrier des saisons générales en Algérie", "General seasons calendar in Algeria"],
    "عرض الاعتدالين والانقلابين": ["Afficher équinoxes et solstices", "Show equinoxes & solstices"],
    "إدخال محلي": ["Saisie locale", "Local entry"],
    "مخصصة": ["Personnalisé", "Custom"],
    "حصراً": ["uniquement", "only"],
    "و": ["et", "and"],
    "يتطلب خادماً للإنتاج": ["Nécessite un serveur en production", "Requires a server in production"],
    "محلية آمنة": ["Locale et sécurisée", "Safe & local"],
    "الحفاظ على ألوان الوزارة": ["Conserver les couleurs du ministère", "Keep ministry colors"],
    "قائمة المراجعة الإدارية (محلية)": ["File de révision administrative (locale)", "Admin review queue (local)"],
    "هيكل الأدوار والصلاحيات (مرجعي)": ["Structure des rôles et permissions (référence)", "Roles & permissions structure (reference)"],
    "تقرير الجودة الأولي (حالة التوثيق وأنواع المصادر)": ["Rapport qualité préliminaire (sources et statuts)", "Preliminary quality report (sources & status)"],
    "ملاحظة حول اكتمال البيانات": ["Note sur la complétude des données", "Data completeness note"],
    "يدعم العرض الشهري والأسبوعي والسنوي.": ["Prend en charge les vues mois, semaine et année.", "Supports month, week, and year views."],
    "ملف واحد يعمل دون إنترنت مع كامل البيانات والأحداث والميزات الحالية.": ["Un fichier unique hors ligne contenant toutes les données et fonctionnalités.", "A single offline file containing all data, events, and features."],
    "يمكن طباعة التقويم أو تصدير الأحداث إلى Apple Calendar بصيغة ICS.": ["Vous pouvez imprimer le calendrier ou exporter les événements au format ICS.", "You can print the calendar or export events to Apple Calendar as ICS."],
    "إعداد وطباعة الرزنامة أو حفظها بصيغة PDF.": ["Préparer, imprimer ou enregistrer le calendrier en PDF.", "Prepare, print, or save the calendar as PDF."],
    "صدّر الرزنامة أو احتفظ بنسخة احتياطية من بياناتك الشخصية": ["Exportez le calendrier ou sauvegardez vos données personnelles", "Export the calendar or back up your personal data"],
    "تصدير واستعادة الملاحظات والإعدادات وملفات HTML وICS.": ["Exporter et restaurer notes, paramètres, HTML et ICS.", "Export and restore notes, settings, HTML, and ICS files."],
    "استيراد وتصدير قاعدة البيانات المحلية": ["Import et export de la base locale", "Import & export local database"],
    "استيراد/تصدير JSON، الروابط المباشرة، وواجهة API المحلية.": ["Import/export JSON, liens directs et API locale.", "JSON import/export, deep links, and local API."],
    "استيراد ملف ICS مع معاينة إلزامية وكشف المكررات": ["Importer un fichier ICS avec aperçu et détection de doublons", "Import ICS file with required preview & duplicate detection"],
    "اعتماد وإضافة غير المكرر للأجندة المحلية": ["Valider et ajouter les éléments uniques à l'agenda", "Approve & add non-duplicates to local agenda"],
    "تحليل العطل الرسمية مع عطلة نهاية الأسبوع الجزائرية (الجمعة والسبت)": ["Analyser les jours fériés avec le week-end algérien (ven–sam)", "Analyze official holidays with the Algerian weekend (Fri–Sat)"],
    "أيام عمل رسمية فعلية وليست عطلة": ["jours ouvrables et non des congés", "working days, not holidays"],
    "الأرشيف الزمني، استيراد/تصدير JSON/CSV/ICS، الحاسبة، المساعد، الخريطة، مولّد الجداول والبطاقات اليومية.": ["Archives chronologiques, import/export JSON/CSV/ICS, calculateur, assistant, carte et générateur de plannings.", "Chronological archive, JSON/CSV/ICS import/export, calculator, assistant, map, schedule & daily card generators."],
    "القطاعات الوطنية، أطوار القمر، الوثائق والنشرات، الجمعيات، تذكير المواسم، مختبر التقويمات، وشاشة العرض العام.": ["Secteurs nationaux, phases lunaires, documents, associations, rappels saisonniers, laboratoire et affichage public.", "National sectors, moon phases, documents, associations, season reminders, calendar lab & kiosk display."],
    "احفظ إعداداتك وملاحظاتك الشخصية ومواعيد الأجندة والولايات لاستعادتها لاحقاً.": ["Enregistrez vos paramètres, notes, agenda et notes de wilayas pour les restaurer plus tard.", "Save your settings, personal notes, agenda, and wilaya notes to restore later."],
    "اختر الشهر أو الأسبوع أو السنة أو الأحداث القادمة مع الحفاظ على ألوان التصنيفات والتاريخ الهجري.": ["Choisissez le mois, la semaine, l'année ou les événements à venir avec couleurs et date hégirienne.", "Choose month, week, year, or upcoming events while keeping category colors and Hijri dates."],
    "اختر تاريخين واضغط «احسب الفرق واليوم».": ["Choisissez deux dates et cliquez sur « Calculer la différence ».", "Choose two dates and click \"Calculate difference\"."],
    "اختيار طباعة تقويم الشهر أو أحداث الشهر المحدد فقط أو الأسبوع أو السنة أو فترة مخصصة.": ["Choisissez d'imprimer le mois, les événements du mois, la semaine, l'année ou une période personnalisée.", "Choose to print the month calendar, month events only, week, year, or a custom range."],
    "اتجاه عمودي أو أفقي، وهوامش قابلة للتعديل، ومقياس طباعة قابل للتخصيص.": ["Orientation portrait ou paysage, marges réglables et échelle personnalisable.", "Portrait or landscape orientation, adjustable margins, and custom print scale."],
    "مقاسات ورق قياسية ومقاس مخصص بإدخال العرض والارتفاع بالميليمتر.": ["Formats standard et format personnalisé en millimètres.", "Standard paper sizes and custom dimensions in millimeters."],
    "خيارات طباعة مفتاح الألوان وتفاصيل الأحداث، مع ترقيم الصفحات.": ["Options d'impression de la légende et des détails avec pagination.", "Options to print the color legend and event details with page numbers."],
    "تُفتح نافذة الطباعة بعد تجهيز صفحات مستقلة. اختر «طباعة الخلفيات» من إعدادات المتصفح للحصول على أقرب نتيجة للألوان الظاهرة على الشاشة.": ["La fenêtre d'impression s'ouvre après préparation. Activez « Graphiques d'arrière-plan » pour conserver les couleurs.", "Print preview opens after preparing pages. Enable \"Background graphics\" in browser settings to keep colors."],
    "للحفاظ على الألوان، فعّل خيار طباعة رسومات الخلفية في إعدادات المتصفح.": ["Pour conserver les couleurs, activez l'impression des arrière-plans dans votre navigateur.", "To preserve colors, enable background graphics printing in your browser."],
    "ملاحظة: تصدير PDF يتم عبر محرك الطباعة الرسمي للمتصفح (اختر «حفظ بتنسيق PDF») للحفاظ على الخطوط العربية واتجاه RTL دون مكتبات ثقيلة.": ["Note : l'export PDF utilise le moteur d'impression du navigateur (choisissez « Enregistrer au format PDF »).", "Note: PDF export uses the browser's print engine (choose \"Save as PDF\") with no heavy libraries."],
    "ملاحظة: التاريخ الهجري المستقبلي محسوب فلكياً/تقويمياً داخل المتصفح وقد يختلف بيوم حسب الرؤية والإعلان الرسمي.": ["Note : la date hégirienne future est calculée localement et peut varier d'un jour selon l'annonce officielle.", "Note: future Hijri dates are calculated locally and may vary by a day pending official announcement."],
    "حسابات فلكية تقريبية داخل المتصفح (دقة ±1 يوم حسب المنطقة الزمنية).": ["Calculs astronomiques approximatifs dans le navigateur (précision ±1 jour).", "Approximate in-browser astronomical calculations (±1 day depending on timezone)."],
    "المناسبات الوطنية ليست بالضرورة أيام عطلة مدرسية. ينبغي مراجعة البلاغ الرسمي عند أي تعديل.": ["Les fêtes nationales ne sont pas toujours des vacances scolaires. Consultez le communiqué officiel.", "National occasions are not necessarily school holidays. Always check official notices."],
    "وجود حدث في الرزنامة لا يعني بالضرورة أنه إعلان وزاري نهائي. يجب التحقق من مصدر الحدث وحالته قبل الاعتماد عليه في المواعيد الرسمية.": ["La présence d'un événement ne garantit pas qu'il soit un communiqué ministériel définitif. Vérifiez sa source et son statut.", "Listing an event does not necessarily mean it is a final ministerial notice. Verify its source and status first."],
    "وجود حدث في الرزنامة لا يعني بالضرورة أنه إعلان وزاري نهائي. يرجى مراجعة مصدر الحدث وحالته قبل الاعتماد عليه في المواعيد الرسمية.": ["La présence d'un événement ne garantit pas qu'il soit un communiqué ministériel définitif. Veuillez vérifier sa source et son statut.", "Listing an event does not necessarily mean it is a final ministerial notice. Please verify its source and status."],
    "تُربط الأحداث بالمصادر التي أمكن التحقق منها. الأحداث التي لا يتوفر لها مصدر مباشر تظهر بحالة «بانتظار التوثيق».": ["Les événements sont liés aux sources vérifiées. Ceux sans source directe affichent « En attente de vérification ».", "Events link to verified sources. Events without a direct source show \"Pending verification\"."],
    "تُربط الأحداث بمقالات أو بيانات الجهات الناشرة التي أمكن التحقق منها. لكل رابط دور واضح: إعلان الحدث أو تأكيد التاريخ أو تقديم التفاصيل. لا يتم إنشاء روابط تخمينية أو غير موثوقة.": ["Les événements sont liés aux communiqués vérifiés. Aucun lien fictif ou spéculatif n'est créé.", "Events link to verified publisher notices with clear roles. No speculative or fake links are created."],
    "سجل التوضيحات والتنبيهات والتعديلات المعتمدة في الرزنامة": ["Journal des clarifications, avis et modifications approuvées", "Log of approved clarifications, notices & updates"],
    "الاقتراحات المرسلة لتصحيح أو تحديث الأحداث قبل اعتمادها": ["Suggestions envoyées pour corriger ou mettre à jour des événements", "Submitted suggestions to correct or update events before approval"],
    "ملف تقويم قياسي يتضمن جميع الأحداث المدرجة للاستيراد في تطبيقات التقويم.": ["Fichier calendrier standard incluant tous les événements à importer.", "Standard calendar file including all listed events for calendar apps."],
    "ويدجت داخل الصفحة؛ ويدجت الشاشة الرئيسية للنظام يحتاج تطبيقاً أصلياً.": ["Widget intégré à la page ; un widget d'écran d'accueil nécessite une application native.", "In-page widget; a system home-screen widget requires a native app."],
    "يعمل البحث باللغة الطبيعية واقتراح الفعاليات وتحليل النص وكشف التعارض محلياً بالكامل داخل المتصفح دون إرسال بياناتك لأي خادم خارجي.": ["La recherche, les suggestions, l'analyse et la détection de conflits fonctionnent 100 % localement.", "Natural search, suggestions, text parsing, and conflict detection run 100% locally in your browser."],
    "فعّل التذكير المحلي قبل بداية أي موسم (السياحة، الثقافة، المعارض، الزراعة، الحملات الوطنية). تُحفظ التفضيلات محلياً في المتصفح.": ["Activez un rappel local avant le début de chaque saison. Les préférences sont enregistrées localement.", "Enable local reminders before each season starts. Preferences are saved locally in your browser."],
    "خريطة مناطق تخطيطية مبسّطة (ليست حدود GIS رسمية). اضغط على أي إقليم لتصفية الولايات المرتبطة به والاطلاع على ملاحظاتك المحلية وربطها بالفعاليات.": ["Carte régionale schématique simplifiée. Cliquez sur une région pour filtrer les wilayas associées.", "Simplified regional planning map. Click any region to filter its wilayas and local notes."],
    "يعرض هذا القسم الأيام الوطنية والتوعوية المستخلصة فعلياً من بيانات الرزنامة الرسمية، إضافة إلى مساحة محلية لإدارة المعارض والصالونات والحملات التطوعية.": ["Affiche les journées nationales extraites du calendrier officiel et un espace local pour les expositions et campagnes.", "Shows national & awareness days extracted from official data plus a local space for expos and campaigns."],
    "يعرض هذا المركز البلاغات الرسمية الموثقة فقط دون اختلاق أخبار. أما جلب الأخبار الحية تلقائياً من المواقع الخارجية فيتطلب خادماً وسيطاً (API/RSS).": ["Affiche uniquement les communiqués officiels vérifiés. La récupération automatique d'actualités en direct nécessite un serveur API/RSS.", "Shows verified official notices only. Live news fetching from external sites requires a backend API/RSS proxy."],
    "توضيح منهجي: لا تُخترَع معارك أو سير شخصيات غير موثقة داخل الملف. لإرفاق صور ووثائق تاريخية ممسوحة عالية الدقة، يلزم ربط مكتبة وسائط خارجية أو خادم أرشيف.": ["Note méthodologique : aucune information historique non vérifiée n'est inventée. Les médias haute résolution nécessitent un serveur d'archives.", "Methodology note: no unverified historical facts are invented. High-res scans require an external archive server."],
    "دليل الخدمات الرسمية، التخطيط والمهام، مركز الفعاليات، المقارنات المتقدمة، الإحصائيات وإدارة البيانات": ["Services officiels, planification, événements, comparaisons, statistiques et données", "Official services, planning, events, comparisons, statistics & data"],
    "المعرفة الثقافية، المتابعة وعدم الإزعاج، السفر والسياحة، التعليم حسب الأطوار، مراقبة جودة البيانات، التقارير والأسئلة الشائعة": ["Culture, suivi, voyages, éducation par cycle, qualité des données, rapports et FAQ", "Culture, tracking, travel, education by stage, data quality, reports & FAQ"],
    "الحياة اليومية، الذاكرة الوطنية المرتبطة بالتقويم، الطقس والفصول الفلكية، التقويم المهني، التقارير، الذكاء المحلي، إدارة المحتوى، والتطوير التقني.": ["Vie quotidienne, mémoire nationale, météo et saisons, calendrier pro, rapports, IA locale, contenu et dev.", "Daily life, national memory, weather & seasons, pro calendar, reports, local AI, content & dev tools."],
    "إدارة الحسابات متعددة المستخدمين، الصلاحيات الحقيقية، والنشر المركزي للزوار تتطلب خادماً خلفياً وقاعدة بيانات ومصادقة (Auth). تعمل الأدوات هنا كمسودة محلية آمنة.": ["La gestion multi-utilisateurs et la publication centrale nécessitent un serveur backend et Auth. Ces outils fonctionnent en brouillon local.", "Multi-user accounts, real permissions, and central publishing require a backend with Auth. Tools run as local drafts."],
    "تواريخ المناسبات الدينية المدرجة في الرزنامة تقديرية وغير نهائية، وقد تختلف بحسب ثبوت الهلال والإعلان الرسمي. لا يُعتمد عليها وحدها لتحديد مواعيد العطل أو الشعائر.": ["Les dates religieuses affichées sont estimées et non définitives ; ne vous y fiez pas uniquement sans annonce officielle.", "Listed religious dates are estimated and non-final; do not rely on them alone without official confirmation."],
    "الفصل بين الرسمي والتقديري: مواعيد الاعتدالات والانقلابات الفلكية محسوبة خوارزمياً محلياً": ["Distinction officiel / estimé : les équinoxes et solstices sont calculés localement", "Official vs estimated: equinoxes and solstices are calculated locally"],
    "لا تُعدّل الاقتراحات الأحداث الرسمية تلقائياً؛ تُحفظ محلياً في قائمة مراجعة بحالة «قيد المراجعة». اعتمادها ونشرها لجميع المستخدمين يتطلب خادماً خلفياً.": ["Les suggestions ne modifient pas automatiquement les événements officiels ; elles restent en file locale « En révision ».", "Suggestions never auto-edit official events; they save locally as \"Pending review\"."],
    "لا يُضاف أي حدث خارجي مباشرةً؛ تظهر المعاينة أولاً مع تمييز الأحداث المتشابهة أو المكررة مقارنةً بـ": ["Aucun événement externe n'est ajouté directement ; un aperçu détecte d'abord les doublons par rapport à", "No external event is added directly; a preview first flags similar or duplicate entries compared to"],
    "التصدير يتم محلياً من": ["L'export est effectué localement depuis", "Export runs locally from"],
    "اعتماداً على بيانات": ["Basé sur les données de", "Based on data from"],
    "اختر فئتك المهنية لعرض الأحداث ذات الصلة من": ["Choisissez votre profil pour afficher les événements associés de", "Choose your profession to show related events from"],
    "من DATA": ["de DATA", "from DATA"],
    "حسب الولايات (69)": ["Par wilaya (69)", "By Wilaya (69)"],
    "الرزنامة الولائية": ["Calendrier des wilayas", "Wilaya Calendar"],
    "جميع الأرقام والنسب أدناه هي": ["Tous les chiffres et pourcentages ci-dessous sont", "All figures and percentages below are"],
    "محسوبة مباشرةً من بيانات الملف المحلية (": ["calculés directement depuis les données locales (", "computed directly from local file data ("],
    "داخل الملف دون اختلاق أي معلومات خارجية.": ["dans le fichier sans inventer de données externes.", "inside the file without inventing external data."],
    "لبداية الشهور الهجرية.": ["pour le début des mois hégiriens.", "for the start of Hijri months."],
    "لا تغني عن الرؤية الشرعية والإعلان الرسمي": ["Ne remplace pas l'observation lunaire et l'annonce officielle", "Does not replace moon sighting and official announcements"],
    "لا تعدّل": ["Ne modifiez pas", "Do not modify"],
    "الرسمي دون تعديل البيانات الأصلية.": ["officiel sans modifier les données d'origine.", "official without changing original data."],
    "الرسمي.": ["officiel.", "official."],
    "الأيام المحسوبة كأيام «جسر مقترح» هي": ["Les jours indiqués comme « ponts suggérés » sont", "Days marked as \"suggested bridge days\" are"],
    "وإنما يُوضّح أثر أخذها كإجازة سنوية للاستفادة من عطلة ممتدة.": ["mais montrent l'effet d'un jour de congé pour prolonger le repos.", "but show the effect of taking leave for a longer break."],
    "مع مصادرها، دون تكرار موسوعة التاريخ الموجودة في النسخة السابقة.": ["avec leurs sources, sans dupliquer l'encyclopédie d'histoire existante.", "with their sources, without duplicating the existing history encyclopedia."],
    "فقط. لا تُنشر أي وثائق خاصة أو محمية أو روابط وهمية.": ["uniquement. Aucun document privé ou lien fictif n'est publié.", "only. No private documents or fake links are published."],
    "يفهرس هذا القسم البلاغات والقرارات والمصادر العامة الموجودة فعلياً في": ["Cette section indexe les communiqués et sources présents dans", "This section indexes notices and sources actually present in"],
    "يربط هذا القسم أيام التقويم بأحداث الذاكرة الوطنية الموجودة فعلياً في": ["Cette section relie le calendrier aux événements historiques présents dans", "This section links calendar days to historical events in"],
    "مساحة محلية لتسجيل الجمعيات والنوادي والأنشطة المعلنة بعد التحقق منها (تُحفظ في": ["Espace local pour enregistrer les associations et activités vérifiées (stocké dans", "Local space for verified associations and activities (stored in"],
    "ولا تُخترع أرقام هواتف أو عناوين وهمية).": ["sans inventer de numéros ou d'adresses).", "without inventing phone numbers or addresses)."],
    "يشمل بياناتك المحلية فقط (الملاحظات، الأجندة، المعارض، المهام المهنية، CMS المحلي وسجل التغييرات) ولا يستبدل": ["Inclut uniquement vos données locales et ne remplace pas", "Includes only your local data and does not replace"],
    "يجيب هذا المساعد": ["Cet assistant répond", "This assistant answers"],
    "وقد تختلف بيوم حسب التوقيت المحلي والرصد الفلكي. بيانات الطقس الحية تتطلب API خارجي موثوق ولا تُختلق أرقام طقس وهمية.": ["et peut varier d'un jour. La météo en direct nécessite une API externe fiable.", "and may vary by a day. Live weather requires a reliable external API."],
    "ومواعيدك الشخصية.": ["et vos rendez-vous personnels.", "and your personal appointments."],
    "وإدارة قائمة مهام والتزامات خاصة بك محفوظة محلياً.": ["et gérez votre liste de tâches enregistrée localement.", "and manage your locally saved task list."],
    "يُحفظ هذا التدقيق في المتصفح (": ["Cet audit est enregistré dans le navigateur (", "This audit is saved in the browser ("],
    "وسجل التدقيق المحلي) وليست نسبة توثيق نهائية؛ ففحص حالة الروابط الحية (HTTP) وإدارة المراجعة متعددة المستخدمين يتطلبان خادماً خلفياً.": ["et le journal local) et n'est pas un taux définitif ; la vérification HTTP et la révision multi-utilisateurs nécessitent un serveur.", "and the local log) and is not a final rate; live HTTP checks and multi-user review require a server."],
    "واجهة API المحلية الموثقة (": ["API locale documentée (", "Documented local API ("],
    ") ولا يعدّل": [") et ne modifie pas", ") and does not modify"],
    ": إدارة الحسابات والإعدادات والنشر النهائي.": [": gestion des comptes, paramètres et publication finale.", ": manage accounts, settings, and final publishing."],
    ": إنشاء وتعديل المسودات والجدولة.": [": création, édition des brouillons et planification.", ": create, edit drafts, and schedule."],
    ": التحقق من الروابط والتواريخ الرسمية.": [": vérification des liens et dates officielles.", ": verify official links and dates."],
    ": تصفح وإرسال اقتراحات تعديل فقط.": [": consultation et envoi de suggestions uniquement.", ": browse and submit edit suggestions only."],
    // --- Header & Primary Hubs ---
    "الجزائرية": ["algérienne", "Algerian"],
    "الوطنية": ["nationale", "national"],
    "التقويم الشهري والأسبوعي والسنوي والتنقل بين 2025 و2035.": ["Vues mensuelle, hebdomadaire et annuelle (2025–2035).", "Monthly, weekly, and full-year views (2025–2035)."],
    "الرزنامة الوطنية والمدرسية والجامعية والدينية والولائية والمهنية.": ["National, scolaire, universitaire, religieux, wilayas et pro.", "National, school, university, religious, wilayas & work."],
    "المواعيد الشخصية والعائلية والملاحظات والمهام وكشف التعارض.": ["Agenda personnel/familial, notes, tâches et détection de conflits.", "Personal/family agenda, notes, tasks & conflict detection."],
    "مؤكدة، قيد المراجعة، وتقديرية مع روابط المصادر وآخر تحقق.": ["Confirmé, à vérifier et estimé avec liens officiels.", "Confirmed, under review & estimated with source links."],
    "الوقت المتبقي لأقرب العطل والأعياد والمناسبات القادمة.": ["Temps restant avant les prochains jours fériés et fêtes.", "Time remaining until upcoming holidays and events."],
    "توزيع الأحداث والعطل حسب الشهر والتصنيف مع رسوم بيانية ومقارنات.": ["Répartition par mois et catégorie avec graphiques et comparaisons.", "Breakdown by month & category with charts and comparisons."],
    "إدارة تنبيهات الأحداث والمواعيد وساعات عدم الإزعاج.": ["Gérer les rappels d'événements et le mode Ne pas déranger.", "Manage event alerts and Do Not Disturb hours."],
    "الوضع الليلي والألوان وطريقة العرض والتصدير والنسخ الاحتياطي.": ["Mode sombre, couleurs, affichage, export et sauvegarde.", "Dark mode, colors, display, export & backup."],
    "المراحل التاريخية والأحداث الوطنية والذاكرة المرتبطة بالتقويم.": ["Étapes historiques et mémoire nationale liée au calendrier.", "Historical eras and national memory linked to the calendar."],
    "دليل الولايات الـ 69 ومناسباتها المحلية وملاحظاتك الخاصة بكل ولاية.": ["Répertoire des 69 wilayas et vos notes locales.", "Directory of all 69 wilayas and your local notes."],
    "الشخصيات، الأكلات والحرف التقليدية، التنوع الثقافي، والتراث.": ["Personnalités, gastronomie, artisanat et patrimoine.", "Figures, cuisine, crafts, diversity & heritage."],
    "المعالم الأثرية والوجهات السياحية ومخطط الرحلات.": ["Sites archéologiques, destinations et planificateur de voyages.", "Archaeological sites, destinations & trip planner."],
    "الإعلانات والمستجدات الرسمية مع روابط مصادرها الأصلية.": ["Communiqués et annonces officielles avec sources.", "Official announcements and updates with source links."],
    "الأيام الوطنية والتوعوية، المواسم، الأسواق، والمعارض والحملات.": ["Journées nationales, saisons, salons et campagnes.", "National days, seasons, fairs & campaigns."],
    "القطاعات الوطنية، أطوار القمر، الوثائق، الجمعيات، ومختبر التقويمات.": ["Secteurs, phases lunaires, documents, associations et lab.", "Sectors, moon phases, docs, NGOs & calendar lab."],
    "الأرشيف الزمني، استيراد/تصدير ICS، المساعد الذكي، الحاسبة، والخريطة.": ["Archive, import/export ICS, assistant, calculateur et carte.", "Archive, ICS import/export, assistant, calculator & map."],
    "الوزارات ومديريات التربية والجامعات والإدارات والخدمات الرسمية.": ["Ministères, directions de l'éducation, universités et services.", "Ministries, education offices, universities & services."],
    "خصّص الأقسام الظاهرة حتى تبقى الواجهة خفيفة ومنظمة حسب حاجتك.": ["Personnalisez les sections affichées pour garder une interface claire.", "Customize visible sections to keep the interface clean."],
    "احتفظ بنسخة JSON من إعداداتك الشخصية وملاحظاتك المرتبطة بالتواريخ، أو استعدها في أي وقت.": ["Sauvegardez ou restaurez vos paramètres et notes en JSON.", "Back up or restore your settings and notes as JSON."],
    "تبديل لغة القوائم واتجاه العرض مع حفظ النصوص الرسمية": ["Changer la langue et la direction sans modifier les données", "Switch interface language & direction without altering data"],
    "فتح الملاحظات الشخصية": ["Ouvrir les notes personnelles", "Open personal notes"],
    "إضافة موعد": ["Ajouter un rendez-vous", "Add appointment"],
    "فتح مركز المصادر الكامل": ["Ouvrir le centre des sources", "Open full sources center"],
    "العرض الشهري والأسبوعي والسنوي وجدول الأحداث القادمة (2025–2035).": ["Vues mensuelle, hebdomadaire, annuelle et à venir (2025–2035).", "Monthly, weekly, yearly & upcoming views (2025–2035)."],
    "الأعياد والعطل الرسمية": ["Jours fériés officiels", "Official Holidays"],
    "الوطنية والتاريخية": ["National & Historique", "National & Historical"],
    "العطل والاختبارات المدرسية": ["Vacances & examens scolaires", "School Breaks & Exams"],
    "مقارنة السنوات (2025–2035)": ["Comparer les années (2025–2035)", "Compare Years (2025–2035)"],
    "التقارير والتصدير (CSV/ICS/HTML/PDF)": ["Rapports & Export (CSV/ICS/HTML/PDF)", "Reports & Export (CSV/ICS/HTML/PDF)"],
    "فتح لوحة الإعدادات والتخصيص الجانبية": ["Ouvrir le panneau de paramètres", "Open settings drawer"],
    "النسخ الاحتياطي ومركز التصدير": ["Sauvegarde & centre d'export", "Backup & export center"],
    "الطباعة المحسّنة": ["Impression améliorée", "Enhanced print"],
    "إدارة ملاحظات الولايات": ["Gérer les notes des wilayas", "Manage wilaya notes"],
    "توليد المعاينة": ["Générer l'aperçu", "Build preview"],
    "طباعة الجدول": ["Imprimer le tableau", "Print table"],
    "معاينة التقويم": ["Aperçu du calendrier", "Preview calendar"],
    "حفظ كقالب محلي": ["Enregistrer comme modèle", "Save as template"],
    "إجابة من بيانات الرزنامة": ["Répondre depuis le calendrier", "Answer from calendar data"],
    "احسب الفرق واليوم": ["Calculer l'écart et le jour", "Calculate difference & weekday"],
    "حساب الفرق بين تاريخين ويوم الأسبوع": ["Écart entre deux dates & jour", "Date difference & weekday"],
    "الفرق بين تاريخين ويوم الأسبوع": ["Écart entre deux dates & jour", "Date difference & weekday"],
    "تحويل التاريخ الميلادي إلى الهجري": ["Convertir grégorien en hégirien", "Convert Gregorian to Hijri"],
    "تصدير بيانات الأرشيف الرسمية": ["Exporter l'archive officielle", "Export official archive"],
    "ملاحظة منهجية:": ["Note méthodologique :", "Methodological note:"],
    "اختر السنة:": ["Année :", "Year:"],
    "اختر إقليماً من الخريطة": ["Choisissez une région sur la carte", "Select a region on the map"],
    "من:": ["Du :", "From:"],
    "إلى:": ["Au :", "To:"],
    "بحث متقدم": ["Recherche avancée", "Advanced search"],
    "الشمال الغربي": ["Nord-Ouest", "Northwest"],
    "الشمال الأوسط": ["Nord-Centre", "North-Center"],
    "الشمال الشرقي": ["Nord-Est", "Northeast"],
    "الهضاب العليا": ["Hauts-Plateaux", "High Plateaus"],
    "الجنوب والصحراء": ["Sud & Sahara", "South & Sahara"],
    "المواعيد الشخصية والعائلية والمهام وكشف التعارض (محفوظة محلياً).": ["Agenda personnel/familial, tâches et détection de conflits.", "Personal/family agenda, tasks & conflict detection."],
    "الوقت المتبقي لأقرب العطل والأعياد والمناسبات القادمة.": ["Temps restant avant les prochains jours fériés et fêtes.", "Time remaining until upcoming holidays and occasions."],
    "إحصائيات ورسوم بيانية حقيقية مستخرجة مباشرة من DATA.": ["Statistiques et graphiques issus directement de DATA.", "Real stats & charts computed directly from DATA."],
    "متابعة المواعيد والأحداث القريبة وإدارة التنبيهات.": ["Suivi des événements proches et gestion des alertes.", "Track upcoming events and manage alerts."],
    "المظهر، الألوان، النسخ الاحتياطي، التصدير، والطباعة.": ["Thème, couleurs, sauvegarde, export et impression.", "Theme, colors, backup, export & print."],
    "الفعاليات والمهرجانات": ["Événements et festivals", "Events & Festivals"],
    "الجمهورية الجزائرية الديمقراطية الشعبية · وزارة التربية الوطنية": ["République algérienne démocratique et populaire · Ministère de l'Éducation nationale", "People's Democratic Republic of Algeria · Ministry of National Education"],
    "الرزنامة الموسوعية المدرسية الجزائرية": ["Calendrier Scolaire et National Algérien", "Algerian Interactive School & National Calendar"],
    "تقويم تفاعلي للأحداث المدرسية والوطنية والقرارات · 2025–2035": ["Calendrier interactif des événements scolaires, nationaux et officiels · 2025–2035", "Interactive calendar for school, national, and official events · 2025–2035"],
    "انتقل إلى المحتوى الرئيسي": ["Aller au contenu principal", "Skip to main content"],
    "الرزنامة": ["Calendrier", "Calendar"],
    "كل ما يتعلق بالتواريخ والمواعيد": ["Dates, rendez-vous et échéances", "Dates, schedules & reminders"],
    "اكتشف الجزائر": ["Découvrir l'Algérie", "Discover Algeria"],
    "المعلومات والأحداث الجزائرية": ["Histoire, patrimoine et institutions", "History, heritage & institutions"],
    "قوائم الرزنامة المستقلة": ["Menus indépendants du calendrier", "Calendar Sections"],
    "قوائم اكتشف الجزائر المستقلة": ["Menus Découvrir l'Algérie", "Discover Algeria Sections"],
    "اختر قسماً لفتحه في واجهة مستقلة": ["Choisissez une section à ouvrir dans une vue dédiée", "Select a section to open in its own view"],
    "محتوى معرفي ووطني مستقل عن التقويم": ["Contenu culturel et national indépendant du calendrier", "Knowledge & national content separate from the calendar"],
    "→ العودة إلى قائمة الرزنامة": ["← Retour au menu Calendrier", "← Back to Calendar menu"],
    "→ العودة إلى اكتشف الجزائر": ["← Retour à Découvrir l'Algérie", "← Back to Discover Algeria"],
    "→ العودة إلى القائمة": ["← Retour au menu", "← Back to menu"],
    "مفتاح الألوان والتصنيفات": ["Légende des couleurs et catégories", "Color Legend & Categories"],

    // --- 24 DATA Categories ---
    "إعادة الإدماج": ["Réintégration scolaire", "School Reintegration"],
    "الأعياد والعطل الرسمية": ["Jours fériés et fêtes officielles", "Official Holidays & Festivals"],
    "الأيام العالمية": ["Journées internationales", "International Days"],
    "الإعلانات والنتائج": ["Annonces et résultats", "Announcements & Results"],
    "الاختبارات والفروض": ["Examens et devoirs", "Tests & Assessments"],
    "الامتحانات الوطنية": ["Examens nationaux", "National Exams"],
    "التربية التحضيرية": ["Éducation préparatoire", "Preparatory Education"],
    "التسجيل الاستثنائي": ["Inscription exceptionnelle", "Exceptional Enrollment"],
    "التوجيه": ["Orientation scolaire", "Academic Guidance"],
    "الحركة التنقلية للأساتذة": ["Mouvement des enseignants", "Teacher Transfers"],
    "الحركة التنقلية للإداريين": ["Mouvement des administratifs", "Staff Transfers"],
    "الدخول المدرسي": ["Rentrée scolaire", "Back to School"],
    "العطل المدرسية": ["Vacances scolaires", "School Holidays"],
    "المناسبات الدينية التقديرية": ["Fêtes religieuses (estimées)", "Religious Occasions (Estimated)"],
    "المناسبات الوطنية والتاريخية": ["Fêtes nationales et historiques", "National & Historical Days"],
    "المناسبات الوطنية والثقافية": ["Événements nationaux et culturels", "National & Cultural Events"],
    "المناسبات غير الرسمية": ["Occasions non officielles", "Unofficial Occasions"],
    "النقل الولائي للأساتذة": ["Mutation inter-wilayas (enseignants)", "Inter-Wilaya Teacher Transfers"],
    "النقل الولائي للإداريين": ["Mutation inter-wilayas (administratifs)", "Inter-Wilaya Staff Transfers"],
    "تسجيل الأولى ابتدائي": ["Inscription 1re année primaire", "1st Grade Enrollment"],
    "تقييم المكتسبات": ["Évaluation des acquis", "Skills Assessment"],
    "قرارات وتعديلات وزارية": ["Décisions et modifications ministérielles", "Ministerial Decisions & Updates"],
    "مناسبات تربوية": ["Événements éducatifs", "Educational Occasions"],
    "مناسبات تربوية متداولة": ["Occasions éducatives courantes", "Common Educational Occasions"],

    // --- Toolbar, Modes, Controls ---
    "اليوم": ["Aujourd'hui", "Today"],
    "‹ السابق": ["‹ Précédent", "‹ Previous"],
    "التالي ›": ["Suivant ›", "Next ›"],
    "الشهر": ["Mois", "Month"],
    "الأسبوع": ["Semaine", "Week"],
    "السنة كاملة": ["Année complète", "Full Year"],
    "الأحداث القادمة": ["À venir", "Upcoming"],
    "الملاحظات": ["Notes", "Notes"],
    "مركز المصادر": ["Sources", "Sources Center"],
    "طباعة": ["Imprimer", "Print"],
    "تحميل HTML": ["Télécharger HTML", "Download HTML"],
    "تصدير Apple Calendar (ICS)": ["Exporter ICS (Calendrier)", "Export ICS (Calendar)"],
    "الإعدادات والتخصيص ☰": ["Paramètres & Personnalisation ☰", "Settings & Customization ☰"],
    "التنبيهات": ["Alertes", "Alerts"],
    "مقارنة السنوات": ["Comparer les années", "Compare Years"],
    "مركز التصدير": ["Centre d'export", "Export Center"],
    "إعادة ضبط": ["Réinitialiser", "Reset"],
    "كل التصنيفات": ["Toutes catégories", "All categories"],
    "بحث متقدم": ["Recherche avancée", "Advanced search"],
    "الكل": ["Tout", "All"],
    "إغلاق": ["Fermer", "Close"],
    "حذف": ["Supprimer", "Delete"],
    "حفظ": ["Enregistrer", "Save"],
    "إلغاء": ["Annuler", "Cancel"],
    "إضافة": ["Ajouter", "Add"],
    "التفاصيل": ["Détails", "Details"],
    "تدقيق": ["Auditer", "Audit"],
    "تحويل": ["Convertir", "Convert"],
    "بحث ذكي": ["Recherche intelligente", "Smart search"],
    "تحديث الاقتراحات": ["Actualiser les suggestions", "Refresh suggestions"],
    "تصدير JSON": ["Exporter JSON", "Export JSON"],
    "تصدير CSV (UTF-8)": ["Exporter CSV (UTF-8)", "Export CSV (UTF-8)"],
    "تصدير ICS للتقويمات": ["Exporter ICS", "Export ICS"],
    "تصدير HTML": ["Exporter HTML", "Export HTML"],
    "تصدير ICS": ["Exporter ICS", "Export ICS"],
    "تصدير CSV": ["Exporter CSV", "Export CSV"],
    "تشغيل ملء الشاشة": ["Plein écran", "Fullscreen"],
    "الحدث التالي ‹": ["Événement suivant ›", "Next event ›"],
    "أحداث الشهر المحدد": ["Événements du mois sélectionné", "Selected Month Events"],
    "إظهار وإخفاء أقسام الصفحة": ["Afficher / masquer les sections", "Show / Hide Page Sections"],
    "لوحة اليوم الرئيسية": ["Tableau du jour", "Today Dashboard"],
    "الإحصائيات": ["Statistiques", "Statistics"],
    "العد التنازلي": ["Compte à rebours", "Countdown"],
    "حالة التوثيق": ["État de vérification", "Verification Status"],
    "النسخ الاحتياطي والاستعادة": ["Sauvegarde et restauration", "Backup & Restore"],
    "تصدير نسخة احتياطية (JSON)": ["Exporter la sauvegarde (JSON)", "Export Backup (JSON)"],
    "استيراد نسخة احتياطية (JSON)": ["Importer une sauvegarde (JSON)", "Import Backup (JSON)"],
    "لغة الواجهة / Language": ["Langue de l'interface / Language", "Interface Language"],

    // --- Hub Card Titles & Menu Pages ---
    "التقويم": ["Calendrier", "Calendar"],
    "أقسام الرزنامة": ["Catégories du calendrier", "Calendar Sections"],
    "المواعيد": ["Rendez-vous", "Appointments"],
    "حالة التوثيق والمصادر": ["Sources & Vérification", "Sources & Verification"],
    "إحصائيات السنة": ["Statistiques de l'année", "Year Statistics"],
    "التنبيهات والإشعارات": ["Alertes et notifications", "Alerts & Notifications"],
    "التخصيص والإعدادات": ["Paramètres et thème", "Settings & Theme"],
    "موسوعة تاريخ الجزائر": ["Encyclopédie d'histoire d'Algérie", "History of Algeria"],
    "الولايات الجزائرية": ["Wilayas d'Algérie (69)", "Algerian Wilayas (69)"],
    "الثقافة والتراث": ["Culture et patrimoine", "Culture & Heritage"],
    "المعالم التاريخية والسياحية": ["Monuments et tourisme", "Landmarks & Tourism"],
    "الأخبار والإعلانات الرسمية": ["Actualités officielles", "Official News"],
    "الفعاليات والمهرجانات": ["Événements et festivals", "Events & Festivals"],
    "الخدمات الوطنية والعرض العام": ["Services nationaux & Affichage public", "Public Services & Display"],
    "مركز البيانات والأرشيف الوطني": ["Archives & Données nationales", "National Data Archive"],
    "دليل المؤسسات والهيئات": ["Annuaire des institutions", "Institutions Directory"],
    "قائمة المراجعة الإدارية": ["File de révision administrative", "Admin Review Queue"],
    "إدارة المحتوى": ["Gestion du contenu", "Content Management"],
    "التطوير التقني وAPI": ["Développement & API", "Tech & API"],
    "الذاكرة المرتبطة بالتقويم": ["Mémoire liée au calendrier", "Calendar-linked Memory"],

    // --- Archive, Suite, Sources, Stats Tabs ---
    "الأرشيف الزمني": ["Archive chronologique", "Timeline Archive"],
    "استيراد / تصدير": ["Import / Export", "Import / Export"],
    "مساعد الرزنامة الذكي": ["Assistant intelligent", "Smart Calendar Assistant"],
    "حاسبة التواريخ والهجري": ["Calculateur de dates & Hégire", "Date & Hijri Calculator"],
    "خريطة المناطق والولايات": ["Carte des régions et wilayas", "Regions & Wilayas Map"],
    "بطاقات اليوم": ["Cartes du jour", "Daily Cards"],
    "مولّد الجداول الزمنية": ["Générateur de chronologie", "Timeline Generator"],
    "المناسبات حسب القطاعات": ["Occasions par secteur", "Occasions by Sector"],
    "أطوار القمر والفلك": ["Phases lunaires & Astronomie", "Moon Phases & Astronomy"],
    "الوثائق والنشرات": ["Documents & Bulletins", "Documents & Bulletins"],
    "دليل الجمعيات والنوادي": ["Annuaire des associations", "Associations & Clubs"],
    "التذكير بالمواسم": ["Rappels saisonniers", "Season Reminders"],
    "مختبر إنشاء التقويمات": ["Laboratoire de calendriers", "Calendar Builder Lab"],
    "واجهة العرض العام": ["Affichage public (Kiosque)", "Public Display (Kiosk)"],
    "كل الفترات": ["Toutes périodes", "All periods"],
    "أحداث سابقة": ["Événements passés", "Past events"],
    "أحداث الشهر الحالي": ["Événements du mois", "Current month events"],
    "أحداث قادمة": ["Événements à venir", "Upcoming events"],
    "كل السنوات": ["Toutes années", "All years"],
    "كل الأشهر": ["Tous mois", "All months"],
    "كل القطاعات": ["Tous secteurs", "All sectors"],
    "الدولة والمؤسسات": ["État & Institutions", "State & Institutions"],
    "الثقافية": ["Culturel", "Cultural"],
    "العلمية والتعليمية": ["Scientifique & Éducatif", "Science & Education"],
    "الرياضية": ["Sportif", "Sports"],
    "البيئية": ["Environnemental", "Environmental"],
    "الاجتماعية": ["Social", "Social"],
    "مؤكدة": ["Confirmé", "Confirmed"],
    "قيد التحقق": ["À vérifier", "Verifying"],
    "تقديرية": ["Estimé", "Estimated"],
    "متغيرة": ["Variable", "Variable"],
    "ملغاة": ["Annulé", "Cancelled"],
    "رسمي": ["Officiel", "Official"],
    "إعلامي": ["Média", "Media"],
    "ديني": ["Religieux", "Religious"],
    "ثقافي": ["Culturel", "Cultural"],
    "أكاديمي": ["Académique", "Academic"],
    "بدون مصدر مباشر": ["Sans source directe", "No direct source"],
    "فحص الروابط واختلاف التواريخ": ["Vérifier liens & écarts de dates", "Scan Links & Date Conflicts"],
    "تصدير تقرير الجودة CSV": ["Exporter le rapport qualité CSV", "Export Quality Report CSV"],
    "مركز المصادر المرجعية": ["Sources de référence", "Reference Sources"],
    "توزيع حالة التوثيق (أولي)": ["Répartition de vérification (prélim.)", "Verification Breakdown (prelim.)"],
    "توزيع أنواع المصادر": ["Types de sources", "Source Types"],
    "توزيع الأحداث حسب الأشهر": ["Répartition mensuelle", "Monthly Distribution"],
    "توزيع الأحداث حسب التصنيف": ["Répartition par catégorie", "Category Distribution"],
    "تطور عدد الأحداث بين السنوات (2025–2035)": ["Évolution annuelle (2025–2035)", "Year-over-Year Trend (2025–2035)"],

    // --- Top Algerian Events & Recurring DATA Titles ---
    "رأس السنة الميلادية": ["Jour de l'An", "New Year's Day"],
    "يناير — رأس السنة الأمازيغية": ["Yennayer — Nouvel An amazigh", "Yennayer — Amazigh New Year"],
    "عيد العمال": ["Fête du Travail", "Labour Day"],
    "عيد الاستقلال والشباب": ["Fête de l'Indépendance et de la Jeunesse", "Independence & Youth Day"],
    "اندلاع الثورة التحريرية": ["Déclenchement de la Révolution", "Revolution Day (Nov 1)"],
    "عيد الثورة": ["Fête de la Révolution", "Revolution Day"],
    "ذكرى مظاهرات 11 ديسمبر 1960": ["Manifestations du 11 décembre 1960", "December 11, 1960 Demonstrations"],
    "اليوم الوطني للشهيد": ["Journée nationale du Chahid", "National Martyrs' Day"],
    "عيد النصر": ["Fête de la Victoire (19 mars)", "Victory Day (March 19)"],
    "يوم العلم": ["Journée du Savoir (16 avril)", "Knowledge Day (April 16)"],
    "اليوم الوطني للطالب الجزائري": ["Journée nationale de l'étudiant", "National Student Day"],
    "اليوم العالمي للمعلمين (يوم المعلم)": ["Journée mondiale des enseignants", "World Teachers' Day"],
    "اليوم العالمي لبرايل": ["Journée mondiale du braille", "World Braille Day"],
    "اليوم العالمي للغة العربية": ["Journée mondiale de la langue arabe", "World Arabic Language Day"],
    "اليوم الدولي للتعليم": ["Journée internationale de l'éducation", "International Day of Education"],
    "اليوم العالمي للأراضي الرطبة": ["Journée mondiale des zones humides", "World Wetlands Day"],
    "اليوم الدولي للأخوة الإنسانية": ["Journée internationale de la fraternité humaine", "International Day of Human Fraternity"],
    "اليوم الدولي للأشخاص ذوي الإعاقة": ["Journée internationale des personnes handicapées", "International Day of Persons with Disabilities"],
    "يوم حقوق الإنسان": ["Journée des droits de l'homme", "Human Rights Day"],
    "اليوم الدولي لإحياء ذكرى ضحايا الهولوكوست": ["Journée de commémoration de l'Holocauste", "Holocaust Remembrance Day"],
    "اليوم الدولي لأمنا الأرض": ["Journée internationale de la Terre nourricière", "International Mother Earth Day"],
    "عيد الفطر (تقريبي؛ تحقق من الإعلان الرسمي)": ["Aïd el-Fitr (estimé ; vérifier l'annonce officielle)", "Eid al-Fitr (estimated; check official notice)"],
    "عيد الأضحى (تقريبي؛ تحقق من الإعلان الرسمي)": ["Aïd el-Adha (estimé ; vérifier l'annonce officielle)", "Eid al-Adha (estimated; check official notice)"],
    "المولد النبوي الشريف (تقريبي؛ تحقق من الإعلان الرسمي)": ["Mawlid Ennabaoui (estimé ; vérifier l'annonce officielle)", "Mawlid al-Nabi (estimated; check official notice)"],
    "أول محرم — رأس السنة الهجرية (تقريبي؛ تحقق من الإعلان الرسمي)": ["1er Mouharram — Nouvel An hégirien (est.)", "1st Muharram — Islamic New Year (est.)"],
    "عاشوراء (تقريبي؛ تحقق من الإعلان الرسمي)": ["Achoura (estimé ; vérifier l'annonce officielle)", "Ashura (estimated; check official notice)"],
    "بداية شهر رمضان (تقريبي؛ تحقق من الإعلان الرسمي)": ["Début du Ramadan (estimé ; vérifier l'annonce officielle)", "Start of Ramadan (estimated; check official notice)"],
    "عطلة الشتاء 2025–2026": ["Vacances d'hiver 2025–2026", "Winter Holiday 2025–2026"],
    "عطلة الربيع 2025–2026": ["Vacances de printemps 2025–2026", "Spring Holiday 2025–2026"],
    "عطلة الشتاء 2026–2027": ["Vacances d'hiver 2026–2027", "Winter Holiday 2026–2027"],
    "عطلة الربيع 2026–2027": ["Vacances de printemps 2026–2027", "Spring Holiday 2026–2027"],
    "اختبارات الفصل الأول 2026–2027": ["Examens du 1er trimestre 2026–2027", "1st Term Exams 2026–2027"],
    "اختبارات الفصل الأول 2025–2026": ["Examens du 1er trimestre 2025–2026", "1st Term Exams 2025–2026"],

    // --- Months & Weekdays ---
    "جانفي": ["Janvier", "January"], "يناير": ["Janvier", "January"],
    "فيفري": ["Février", "February"], "فبراير": ["Février", "February"],
    "مارس": ["Mars", "March"],
    "أفريل": ["Avril", "April"], "أبريل": ["Avril", "April"],
    "ماي": ["Mai", "May"], "مايو": ["Mai", "May"],
    "جوان": ["Juin", "June"], "يونيو": ["Juin", "June"],
    "جويلية": ["Juillet", "July"], "يوليو": ["Juillet", "July"],
    "أوت": ["Août", "August"], "أغسطس": ["Août", "August"],
    "سبتمبر": ["Septembre", "September"],
    "أكتوبر": ["Octobre", "October"],
    "نوفمبر": ["Novembre", "November"],
    "ديسمبر": ["Décembre", "December"],
    "الأحد": ["Dimanche", "Sunday"],
    "الإثنين": ["Lundi", "Monday"], "الاثنين": ["Lundi", "Monday"],
    "الثلاثاء": ["Mardi", "Tuesday"],
    "الأربعاء": ["Mercredi", "Wednesday"],
    "الخميس": ["Jeudi", "Thursday"],
    "الجمعة": ["Vendredi", "Friday"],
    "السبت": ["Samedi", "Saturday"],

    // --- Placeholders ---
    "ابحث عن مناسبة أو عطلة أو حدث...": ["Rechercher un événement ou jour férié...", "Search event, holiday or occasion..."],
    "ابحث باسم الولاية أو رقمها (مثال: الجزائر أو 16)...": ["Rechercher une wilaya ou un code (ex: Alger ou 16)...", "Search wilaya name or code (e.g. Algiers or 16)..."],
    "ابحث في الأرشيف...": ["Rechercher dans l'archive...", "Search archive..."],
    "بحث في الأحداث أو المصادر أو سبب عدم التأكد...": ["Rechercher événements, sources ou raison...", "Search events, sources or reason..."],
    "عنوان الموعد الشخصي أو العائلي...": ["Titre du rendez-vous personnel ou familial...", "Personal or family appointment title..."],
    "اسأل: متى عيد الفطر 2026؟ أو عطل 2027؟ أو الدخول المدرسي؟": ["Demandez : Aïd 2026 ? Vacances 2027 ? Rentrée ?", "Ask: Eid 2026? Holidays 2027? School start?"],
    "عنوان التقويم المخصّص (مثال: رزنامة الأنشطة البيئية)": ["Titre du calendrier personnalisé...", "Custom calendar title..."],
    "اسم الجمعية أو النادي": ["Nom de l'association ou du club", "Association or club name"],
    "بحث باسم الوثيقة أو الجهة أو التاريخ...": ["Rechercher document, éditeur ou date...", "Search document, publisher or date..."],

    // --- 69 Wilayas (standard Latin names) ---
    "أدرار": ["Adrar", "Adrar"], "الشلف": ["Chlef", "Chlef"], "الأغواط": ["Laghouat", "Laghouat"],
    "أم البواقي": ["Oum El Bouaghi", "Oum El Bouaghi"], "باتنة": ["Batna", "Batna"], "بجاية": ["Béjaïa", "Bejaia"],
    "بسكرة": ["Biskra", "Biskra"], "بشار": ["Béchar", "Bechar"], "البليدة": ["Blida", "Blida"],
    "البويرة": ["Bouira", "Bouira"], "تمنراست": ["Tamanrasset", "Tamanrasset"], "تبسة": ["Tébessa", "Tebessa"],
    "تلمسان": ["Tlemcen", "Tlemcen"], "تيارت": ["Tiaret", "Tiaret"], "تيزي وزو": ["Tizi Ouzou", "Tizi Ouzou"],
    "الجزائر": ["Alger", "Algiers"], "الجلفة": ["Djelfa", "Djelfa"], "جيجل": ["Jijel", "Jijel"],
    "سطيف": ["Sétif", "Setif"], "سعيدة": ["Saïda", "Saida"], "سكيكدة": ["Skikda", "Skikda"],
    "سيدي بلعباس": ["Sidi Bel Abbès", "Sidi Bel Abbes"], "عنابة": ["Annaba", "Annaba"], "قالمة": ["Guelma", "Guelma"],
    "قسنطينة": ["Constantine", "Constantine"], "المدية": ["Médéa", "Medea"], "مستغانم": ["Mostaganem", "Mostaganem"],
    "المسيلة": ["M'Sila", "M'Sila"], "معسكر": ["Mascara", "Mascara"], "ورقلة": ["Ouargla", "Ouargla"],
    "وهران": ["Oran", "Oran"], "البيض": ["El Bayadh", "El Bayadh"], "إليزي": ["Illizi", "Illizi"],
    "برج بوعريريج": ["Bordj Bou Arréridj", "Bordj Bou Arreridj"], "بومرداس": ["Boumerdès", "Boumerdes"],
    "الطارف": ["El Tarf", "El Tarf"], "تندوف": ["Tindouf", "Tindouf"], "تيسمسيلت": ["Tissemsilt", "Tissemsilt"],
    "الوادي": ["El Oued", "El Oued"], "خنشلة": ["Khenchela", "Khenchela"], "سوق أهراس": ["Souk Ahras", "Souk Ahras"],
    "تيبازة": ["Tipaza", "Tipaza"], "ميلة": ["Mila", "Mila"], "عين الدفلى": ["Aïn Defla", "Ain Defla"],
    "النعامة": ["Naâma", "Naama"], "عين تموشنت": ["Aïn Témouchent", "Ain Temouchent"], "غرداية": ["Ghardaïa", "Ghardaia"],
    "غليزان": ["Relizane", "Relizane"], "تيميمون": ["Timimoun", "Timimoun"], "برج باجي مختار": ["Bordj Badji Mokhtar", "Bordj Badji Mokhtar"],
    "أولاد جلال": ["Ouled Djellal", "Ouled Djellal"], "بني عباس": ["Béni Abbès", "Beni Abbes"], "إن صالح": ["In Salah", "In Salah"],
    "إن قزام": ["In Guezzam", "In Guezzam"],
    "عين صالح": ["In Salah", "In Salah"],
    "عين قزام": ["In Guezzam", "In Guezzam"], "تقرت": ["Touggourt", "Touggourt"], "توقرت": ["Touggourt", "Touggourt"],
    "جانت": ["Djanet", "Djanet"], "المغير": ["El M'Ghair", "El M'Ghair"], "المنيعة": ["El Meniaa", "El Meniaa"],
    "أفلو": ["Aflou", "Aflou"], "بريكة": ["Barika", "Barika"], "القنطرة": ["El Kantara", "El Kantara"],
    "بئر العاتر": ["Bir El Ater", "Bir El Ater"], "العريشة": ["El Aricha", "El Aricha"], "قصر الشلالة": ["Ksar Chellala", "Ksar Chellala"],
    "عين وسارة": ["Aïn Oussera", "Ain Oussera"], "مسعد": ["Messaad", "Messaad"], "قصر البخاري": ["Ksar El Boukhari", "Ksar El Boukhari"],
    "بوسعادة": ["Bou Saâda", "Bou Saada"], "الأبيض سيدي الشيخ": ["El Abiodh Sidi Cheikh", "El Abiodh Sidi Cheikh"],
    "يعرض هذا القسم الأيام الوطنية والتوعوية المستخلصة فعلياً من بيانات الرزنامة الرسمية، إضافة إلى مساحة محلية لإدارة المعارض والصالونات والحملات التطوعية دون اختلاق مواعيد غير موثقة.": ["Cette section présente les journées nationales et de sensibilisation extraites directement des données du calendrier officiel, ainsi qu'un espace local pour gérer les expositions, salons et campagnes bénévoles sans inventer de dates non documentées.", "This section displays the national and awareness days extracted directly from the official calendar data, along with a local workspace to manage exhibitions, trade fairs, and volunteer campaigns without fabricating undocumented dates."],
    "موسم الأمطار والغراسة الشتوية، التخطيط للسنة الدراسية الجديدة وبداية التحضيرات للأنشطة الثقافية والصحراوية السياحية.": ["Saison des pluies et des plantations d'hiver, planification de la nouvelle année scolaire et début des préparatifs pour les activités culturelles et le tourisme saharien.", "Rainy and winter planting season, planning for the new school year, and early preparations for cultural activities and Saharan tourism."],
    "ذروة الرحلات الداخلية، المهرجانات الربيعية، حملات التشجير والبيئة، والتحضيرات للامتحانات الفصلية والرسمية.": ["Pic des voyages intérieurs, festivals de printemps, campagnes de reboisement et d'environnement, et préparatifs aux examens trimestriels et officiels.", "Peak domestic travel, spring festivals, reforestation and environmental campaigns, and preparations for term and official exams."],
    "العطلة الصيفية، الموسم السياحي الساحلي، الحصاد الزراعي، وموسم الأعراس والمعارض الصيفية.": ["Vacances d'été, saison touristique côtière, récoltes agricoles, et saison des mariages et expositions estivales.", "Summer holidays, coastal tourist season, agricultural harvest, and summer wedding and exhibition season."],
    "الدخول المدرسي والجامعي، موسم جني التمور والزيتون، استئناف النشاط الجمعوي والمهني، والصالونات الوطنية.": ["Rentrée scolaire et universitaire, saison de récolte des dattes et des olives, reprise des activités associatives et professionnelles, et salons nationaux.", "School and university return, date and olive harvest season, resumption of associative and professional activities, and national fairs."],
    "اسم المعرض أو الحملة أو الفعالية": ["Nom de l'exposition, de la campagne ou de l'événement", "Name of exhibition, campaign, or event"],
    "لا توجد معارض أو حملات مضافة محلياً بعد. أضف فعاليتك أعلاه لتُحفظ على جهازك.": ["Aucune exposition ou campagne ajoutée localement pour le moment. Ajoutez votre événement ci-dessus pour l'enregistrer sur votre appareil.", "No exhibitions or campaigns added locally yet. Add your event above to save it on your device."],
    "المناسبات حسب القطاعات، الفلك وأطوار القمر، الوثائق والنشرات، الجمعيات، تذكير المواسم، مختبر التقويمات، وشاشة العرض العام.": ["Événements par secteur, astronomie et phases lunaires, documents et bulletins, associations, rappels saisonniers, laboratoire des calendriers et écran d'affichage public.", "Events by sector, astronomy and moon phases, documents and bulletins, associations, seasonal reminders, calendar lab, and public display screen."],
    "عنوان الحدث": ["Titre de l'événement", "Event title"],
    "رابط أو اسم المصدر (اختياري)": ["Lien ou nom de la source (facultatif)", "Source link or name (optional)"],
    "لا توجد أحداث محلية مجدولة بعد.": ["Aucun événement local planifié pour le moment.", "No local events scheduled yet."],
    "لا توجد تغييرات مسجلة بعد.": ["Aucune modification enregistrée pour le moment.", "No changes recorded yet."],
    "إدارة الحسابات متعددة المستخدمين، الصلاحيات الحقيقية، والنشر المركزي للزوار تتطلب خادماً خلفياً وقاعدة بيانات ومصادقة (Auth). تعمل الأدوات هنا كلوحة تحرير": ["La gestion des comptes multi-utilisateurs, les autorisations réelles et la publication centralisée pour les visiteurs nécessitent un serveur backend, une base de données et une authentification (Auth). Ces outils fonctionnent ici comme un panneau d'édition", "Multi-user account management, real permissions, and centralized publishing for visitors require a backend server, database, and authentication (Auth). These tools operate here as an editing panel that is"],
    "لا توجد اقتراحات تصحيح قيد المراجعة حالياً. يمكنك إرسال اقتراح من داخل نافذة تفاصيل أي حدث.": ["Aucune suggestion de correction en cours de révision actuellement. Vous pouvez envoyer une suggestion depuis la fenêtre de détails de n'importe quel événement.", "No correction suggestions currently under review. You can submit a suggestion from any event's details modal."],
    "لا تُعدّل الاقتراحات الأحداث الرسمية تلقائياً؛ تُحفظ محلياً في قائمة مراجعة بحالة «قيد المراجعة». اعتمادها ونشرها لجميع المستخدمين يتطلب خادماً وقاعدة بيانات وصلاحيات إدارية.": ["Les suggestions ne modifient pas automatiquement les événements officiels ; elles sont enregistrées localement dans une file de révision avec le statut « En cours de révision ». Leur validation et leur publication pour tous les utilisateurs nécessitent un serveur, une base de données et des droits d'administration.", "Suggestions do not automatically modify official events; they are saved locally in a review queue with the status \"Under Review\". Approving and publishing them for all users requires a server, a database, and administrative permissions."],
    "تصفية (ثورة، استقلال، معركة، معلم...)": ["Filtrer (révolution, indépendance, bataille, repère...)", "Filter (revolution, independence, battle, landmark...)"],
    "توضيح منهجي: لا تُخترَع معارك أو سير شخصيات غير موثقة داخل الملف. لإرفاق صور ووثائق تاريخية ممسوحة عالية الدقة، يلزم ربط مكتبة وسائط خارجية (CMS/CDN).": ["Précision méthodologique : aucune bataille ni biographie non documentée n'est inventée dans le fichier. Pour joindre des photos et documents historiques numérisés en haute résolution, il est nécessaire de connecter une médiathèque externe (CMS/CDN).", "Methodological note: no undocumented battles or biographies are fabricated inside the file. To attach high-resolution scanned historical photos and documents, an external media library (CMS/CDN) must be connected."],
    "لا توجد مواعيد محفوظة بعد. أضف أول موعد شخصي أو عائلي من النموذج أعلاه.": ["Aucun rendez-vous enregistré pour le moment. Ajoutez votre premier rendez-vous personnel ou familial à l'aide du formulaire ci-dessus.", "No appointments saved yet. Add your first personal or family appointment using the form above."],
    "لا توجد أحداث مسجلة لهذا الشهر حاليًا.": ["Aucun événement enregistré pour ce mois actuellement.", "No events recorded for this month currently."],
    "لا توجد أحداث مسجلة لهذا الشهر حالياً.": ["Aucun événement enregistré pour ce mois actuellement.", "No events recorded for this month currently."],
    "لا توجد أحداث مسجلة لهذا الشهر.": ["Aucun événement enregistré pour ce mois.", "No events recorded for this month."],
    "الأيام الوطنية والتوعوية، المواسم، الأسواق، والمعارض.": ["Journées nationales et de sensibilisation, saisons, marchés et expositions.", "National and awareness days, seasons, markets, and exhibitions."],
    "الأرشيف الزمني، استيراد/تصدير ICS، المساعد الذكي، الحاسبة، الخريطة، بطاقات اليوم ومولّد الجداول.": ["Archive chronologique, import/export ICS, assistant intelligent, calculatrice, carte, cartes du jour et générateur de plannings.", "Chronological archive, ICS import/export, smart assistant, calculator, map, today's cards, and schedule generator."],
    "اليوم (مثلاً الأحد)": ["Jour (ex. Dim)", "Day (e.g., Sun)"],
    "AlgeriaCalendarAPI.version              // \"5.0\"\nAlgeriaCalendarAPI.getEvents(year?)     // قائمة الأحداث الرسمية من DATA\nAlgeriaCalendarAPI.search(query)        // بحث نصي أو باللغة الطبيعية\nAlgeriaCalendarAPI.getByDate(\"YYYY-MM-DD\")\nAlgeriaCalendarAPI.getStats(year?)      // إحصائيات سريعة\nAlgeriaCalendarAPI.getSources()         // VERIFIED_SOURCE_LINKS\nAlgeriaCalendarAPI.getAstroSeasons(year)// الاعتدالات والانقلابات الفلكية\nAlgeriaCalendarAPI.detectConflicts()    // كشف تعارض المواعيد الشخصية\nAlgeriaCalendarAPI.exportDB()           // نسخة JSON للبيانات المحلية": ["AlgeriaCalendarAPI.version              // \"5.0\"\nAlgeriaCalendarAPI.getEvents(year?)     // Liste des événements officiels de DATA\nAlgeriaCalendarAPI.search(query)        // Recherche texte ou langage naturel\nAlgeriaCalendarAPI.getByDate(\"YYYY-MM-DD\")\nAlgeriaCalendarAPI.getStats(year?)      // Statistiques rapides\nAlgeriaCalendarAPI.getSources()         // VERIFIED_SOURCE_LINKS\nAlgeriaCalendarAPI.getAstroSeasons(year)// Équinoxes et solstices astronomiques\nAlgeriaCalendarAPI.detectConflicts()    // Détection de conflits de rendez-vous\nAlgeriaCalendarAPI.exportDB()           // Export JSON des données locales", "AlgeriaCalendarAPI.version              // \"5.0\"\nAlgeriaCalendarAPI.getEvents(year?)     // Official event list from DATA\nAlgeriaCalendarAPI.search(query)        // Text or natural-language search\nAlgeriaCalendarAPI.getByDate(\"YYYY-MM-DD\")\nAlgeriaCalendarAPI.getStats(year?)      // Quick statistics\nAlgeriaCalendarAPI.getSources()         // VERIFIED_SOURCE_LINKS\nAlgeriaCalendarAPI.getAstroSeasons(year)// Astronomical equinoxes and solstices\nAlgeriaCalendarAPI.detectConflicts()    // Personal appointment conflict detection\nAlgeriaCalendarAPI.exportDB()           // JSON export of local data"],
    "، وإنما يُوضّح أثر أخذها كإجازة سنوية للاستفادة من عطلة ممتدة.": [", mais illustre simplement l'impact de les poser en congé annuel pour profiter d'un repos prolongé.", ", and simply illustrates the impact of taking them as annual leave to enjoy an extended break."],
    "الروابط داخل تفاصيل الحدث تفتح صفحة الإعلان أو الجهة الناشرة التي تم التحقق منها. إذا لم نعثر على مصدر مباشر، ستظهر حالة «بانتظار التوثيق» بدل وضع رابط عام.": ["Les liens dans les détails de l'événement ouvrent la page de l'annonce ou de l'éditeur vérifié. Si aucune source directe n'est trouvée, le statut « En attente de vérification » s'affiche au lieu d'un lien générique.", "Links inside event details open the verified announcement or publisher page. If no direct source is found, the status \"Pending verification\" is shown instead of a generic link."],
    "تواريخ المناسبات الدينية المدرجة في الرزنامة تقديرية وغير نهائية، وقد تختلف بحسب ثبوت الهلال والإعلان الرسمي. لا يُعتمد عليها وحدها لتحديد موعد المناسبة أو العطلة، ويجب الرجوع إلى البلاغات الرسمية للجهات المختصة.": ["Les dates des fêtes religieuses indiquées dans le calendrier sont estimatives et non définitives ; elles peuvent varier selon l'observation du croissant lunaire et l'annonce officielle. Elles ne suffisent pas à elles seules à fixer un congé et il convient de se référer aux communiqués officiels des autorités compétentes.", "Religious holiday dates listed in the calendar are estimated and non-final; they may vary depending on crescent sighting and official announcements. They should not be relied upon alone to determine a holiday date, and official statements from the relevant authorities must be consulted."],
    "تُربط الأحداث بمقالات أو بيانات الجهات الناشرة التي أمكن التحقق منها. لكل رابط دور واضح: إعلان الحدث أو تأكيد التاريخ أو تقديم التفاصيل. لا يُستخدم رابط الصفحة الرئيسية بدل الخبر الأصلي، ولا تُنسب المعلومة إلى جهة لم تنشرها. الأحداث التي لم يُعثر لها على رابط مباشر تظهر بحالة «بانتظار التوثيق».": ["Les événements sont liés aux articles ou communiqués vérifiés des éditeurs concernés. Chaque lien a un rôle clair : annoncer l'événement, confirmer la date ou fournir des détails. Le lien de la page d'accueil n'est pas utilisé à la place de l'article original, et aucune information n'est attribuée à un éditeur qui ne l'a pas publiée. Les événements sans lien direct portent le statut « En attente de vérification ».", "Events are linked to verified articles or statements from the relevant publishers. Each link has a clear role: announcing the event, confirming the date, or providing details. Homepage links are not used in place of original articles, and information is never attributed to a publisher that did not publish it. Events without a direct link display the status \"Pending verification\"."],
    "اكتب ملاحظتك أو تذكيرك الشخصي هنا...": ["Écrivez votre note ou rappel personnel ici...", "Write your personal note or reminder here..."],
    "سبب عدم التأكد أو ملاحظة المراجعة (مثال: بانتظار بيان وزارة التربية)...": ["Raison de l'incertitude ou note de révision (ex. : en attente du communiqué du ministère de l'Éducation)...", "Reason for uncertainty or review note (e.g., awaiting Ministry of Education announcement)..."],
    "مثال: 2026-12-25 اجتماع فريق العمل 10:30": ["Ex. : 2026-12-25 réunion d'équipe 10:30", "e.g. 2026-12-25 team meeting 10:30"],
    "مثال: عطل 2026، رمضان 2027، امتحانات جوان، يناير 2026": ["Ex. : vacances 2026, Ramadan 2027, examens juin, janvier 2026", "e.g. 2026 holidays, Ramadan 2027, June exams, January 2026"],
    "وسيلة اتصال عامة موثّقة (اختياري)": ["Coordonnées publiques vérifiées (facultatif)", "Verified public contact info (optional)"],
    "أقسام المنصة": ["Sections de la plateforme", "Platform sections"],
    "الأقسام الرئيسية": ["Sections principales", "Main sections"],
    "البحث في الأحداث": ["Rechercher dans les événements", "Search events"],
    "البحث وتصفية الأحداث": ["Rechercher et filtrer les événements", "Search and filter events"],
    "التنقل الرئيسي": ["Navigation principale", "Main navigation"],
    "الملاحظات الشخصية": ["Notes personnelles", "Personal notes"],
    "الوحدات الإضافية": ["Modules supplémentaires", "Additional modules"],
    "الويدجت المصغر": ["Mini-widget", "Mini-widget"],
    "تاريخ الملاحظة": ["Date de la note", "Note date"],
    "تصفية حسب التصنيف": ["Filtrer par catégorie", "Filter by category"],
    "تصفية حسب السنة": ["Filtrer par année", "Filter by year"],
    "تصفية حسب حالة التوثيق": ["Filtrer par statut de vérification", "Filter by verification status"],
    "تصفية سريعة": ["Filtre rapide", "Quick filter"],
    "خريطة مناطق الجزائر التخطيطية": ["Carte schématique des régions d'Algérie", "Schematic map of Algeria's regions"],
    "لوحة إحصائيات السنة والشهر": ["Tableau des statistiques annuelles et mensuelles", "Annual and monthly statistics panel"],
    "لوحة اليوم والأحداث القادمة": ["Tableau du jour et des prochains événements", "Today and upcoming events panel"],
    "ملاحظات الرزنامة": ["Notes du calendrier", "Calendar notes"],
    "نطاق الإحصائيات": ["Portée des statistiques", "Statistics scope"],
    "الرزنامة الشاملة (الكل)": ["Calendrier complet (Tout)", "Complete Calendar (All)"],
    "جميع الأحداث والمناسبات الوطنية والمدرسية والدينية والعالمية والشخصية في مكان واحد (2025–2035).": ["Tous les événements et occasions nationaux, scolaires, religieux, internationaux et personnels réunis au même endroit (2025–2035).", "All national, school, religious, international, and personal events and occasions in one place (2025–2035)."],
    "الإسراء والمعراج": ["Isra et Mi'raj", "Isra and Mi'raj"],
    "ليلة البراءة": ["Nuit du pardon (Mi-Chaabane)", "Laylat al-Bara'ah (Mid-Sha'ban)"],
    "أولى ليالي رمضان": ["Première nuit du Ramadan", "First Night of Ramadan"],
    "قرقيعان": ["Qarqi'an (mi-Ramadan)", "Qarqi'an (mid-Ramadan)"],
    "ليلة القدر": ["Nuit du Destin (Laylat al-Qadr)", "Night of Power (Laylat al-Qadr)"],
    "يوم التروية": ["Jour de Tarwiyah", "Day of Tarwiyah"],
    "موسم الحج": ["Saison du Hadj", "Hajj Season"],
    "يوم عرفة": ["Jour d'Arafat", "Day of Arafah"],
    "رأس السنة الهجرية": ["Nouvel An hégirien", "Islamic New Year"],
    "رأس السنة الهجريّة": ["Nouvel An hégirien", "Islamic New Year"],
    "يوم عاشوراء": ["Jour d'Achoura", "Day of Ashura"],
    "المولد النبوي الشريف": ["Mawlid Ennabaoui (Naissance du Prophète)", "Mawlid al-Nabawi (Prophet's Birthday)"],
    "مولد النبوي الشريف": ["Mawlid Ennabaoui (Naissance du Prophète)", "Mawlid al-Nabawi (Prophet's Birthday)"],
    "المناسبة الدينية في 27 رجب (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["Occasion religieuse du 27 Rajab (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "Religious observance on 27 Rajab (estimated date, subject to crescent sighting and official announcement)."],
    "ليلة النصف من شعبان (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["Nuit de la mi-Chaabane (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "Night of mid-Sha'ban (estimated date, subject to crescent sighting and official announcement)."],
    "بداية شهر رمضان المبارك (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["Début du mois sacré de Ramadan (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "Beginning of the holy month of Ramadan (estimated date, subject to crescent sighting and official announcement)."],
    "مناسبة شعبية تقليدية منتصف شهر رمضان (تاريخ تقديري يخضع لثبوت الهلال).": ["Tradition populaire célébrée à la mi-Ramadan (date estimée, soumise à l'observation lunaire).", "Traditional cultural celebration held in mid-Ramadan (estimated date, subject to crescent sighting)."],
    "تُتحرّى في الوتر من العشر الأواخر من رمضان، والمشهور ليلة 27 (تاريخ تقديري).": ["Recherchée lors des nuits impaires des dix derniers jours du Ramadan, traditionnellement le 27 (date estimée).", "Sought on the odd nights of the last ten days of Ramadan, traditionally observed on the 27th night (estimated date)."],
    "اليوم الثامن من ذي الحجة (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["8e jour de Dhou al-Hijjah (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "8th day of Dhu al-Hijjah (estimated date, subject to crescent sighting and official announcement)."],
    "بداية مناسك الحج من 8 إلى 13 ذي الحجة (تاريخ تقديري يخضع لثبوت الهلال).": ["Début des rites du Hadj du 8 au 13 Dhou al-Hijjah (date estimée, soumise à l'observation lunaire).", "Start of the Hajj rituals from 8 to 13 Dhu al-Hijjah (estimated date, subject to crescent sighting)."],
    "اليوم التاسع من ذي الحجة والوقوف بعرفة (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["9e jour de Dhou al-Hijjah, rassemblement sur le mont Arafat (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "9th day of Dhu al-Hijjah, standing at Arafah (estimated date, subject to crescent sighting and official announcement)."],
    "فاتح شهر محرم وبداية السنة الهجرية الجديدة (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["1er Mouharram, début de la nouvelle année hégirienne (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "1st Muharram, start of the new Islamic Hijri year (estimated date, subject to crescent sighting and official announcement)."],
    "العاشر من شهر محرم (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["10e jour de Mouharram (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "10th day of Muharram (estimated date, subject to crescent sighting and official announcement)."],
    "ذكرى المولد النبوي الشريف في 12 ربيع الأول (تاريخ تقديري يخضع لثبوت الهلال والإعلان الرسمي).": ["Commémoration de la naissance du Prophète le 12 Rabie al-Awwal (date estimée, soumise à l'observation lunaire et à l'annonce officielle).", "Commemoration of the Prophet's Birthday on 12 Rabi' al-Awwal (estimated date, subject to crescent sighting and official announcement)."],
    "تخصيص الخلفية والمظهر": ["Personnalisation du fond et du thème", "Background & Theme Customization"],
    "اختر الجو اللوني المناسب للرزنامة، ويُحفظ اختيارك تلقائياً على جهازك.": ["Choisissez l'ambiance visuelle du calendrier ; votre choix est enregistré localement.", "Choose the calendar's visual theme; your choice is saved locally on your device."],
    "أبيض نقي": ["Blanc pur", "Pure White"],
    "داكن": ["Sombre", "Dark"],
    "ليلي عميق": ["Nuit profonde", "Midnight"],
    "صحراوي": ["Saharien", "Desert"],
    "ملكي": ["Royal", "Royal"],
    "أثري": ["Patrimoine", "Heritage"],
    "فرعوني": ["Pharaonique", "Pharaonic"],
    "بحري": ["Marin", "Sea"],
    "إعدادات الزجاج السائل (Liquid Glass)": ["Paramètres Liquid Glass", "Liquid Glass Settings"],
    "تفعيل تأثير الزجاج السائل": ["Activer l'effet Liquid Glass", "Enable Liquid Glass effect"],
    "شدة الضبابية:": ["Intensité du flou :", "Blur strength:"],
    "شفافية الزجاج:": ["Opacité du verre :", "Glass opacity:"],
    "إضاءة الحواف:": ["Éclat des bordures :", "Border glow:"],
    "انحناء الزوايا:": ["Arrondi des coins :", "Corner radius:"],
    "إعادة ضبط المظهر والزجاج": ["Réinitialiser thème et verre", "Reset theme & glass"],
    "كل المناطق": ["Toutes les régions", "All regions"],
    "الجنوب": ["Sud", "South"],
    "أقصى الجنوب": ["Grand Sud", "Far South"],
    "اضغط لاستكشاف الولاية": ["Cliquez pour explorer la wilaya", "Click to explore wilaya"],
    "صورة مرفقة محلياً على جهازك.": ["Photo enregistrée localement sur votre appareil.", "Photo saved locally on your device."],
    "بطاقة تعريفية تخطيطية (لتصفّح الصور الحقيقية والدوائر والبلديات والشوارع، استخدم الروابط الموثوقة أدناه أو أضف صورة من جهازك).": ["Carte schématique (pour consulter des photos réelles, daïras, communes et rues, utilisez les liens fiables ci-dessous ou ajoutez une photo locale).", "Schematic card (to browse real photos, districts, municipalities, and streets, use the verified links below or upload a local photo)."],
    "ويكيبيديا": ["Wikipédia", "Wikipedia"],
    "صور حقيقية (Wikimedia)": ["Photos réelles (Wikimedia)", "Real photos (Wikimedia)"],
    "الخريطة والشوارع": ["Carte et rues", "Map & streets"],
    "رفع صورة للولاية": ["Ajouter une photo", "Upload wilaya photo"],
    "الدوائر والبلديات والمناطق والشوارع (إضافة محلية)": ["Daïras, communes, quartiers et rues (ajout local)", "Districts, municipalities, areas & streets (local)"],
    "دائرة": ["Daïra", "District"],
    "بلدية": ["Commune", "Municipality"],
    "منطقة / حي": ["Quartier / Zone", "Neighborhood / Area"],
    "شارع": ["Rue", "Street"],
    "اسم الدائرة أو البلدية أو الشارع...": ["Nom de la daïra, commune ou rue...", "District, municipality, or street name..."],
    "رابط صورة (اختياري)": ["URL de photo (facultatif)", "Image URL (optional)"],
    "إضافة المكان": ["Ajouter le lieu", "Add place"],
    "عرض على الخريطة": ["Voir sur la carte", "View on map"],
    "لم تُضَف دوائر أو بلديات أو شوارع محلية لهذه الولاية بعد.": ["Aucune daïra, commune ou rue ajoutée localement pour cette wilaya.", "No local districts, municipalities, or streets added for this wilaya yet."],
    "ملاحظاتك الخاصة بهذه الولاية": ["Vos notes pour cette wilaya", "Your notes for this wilaya"],
    "اكتشف ولايات الجزائر الـ 69": ["Découvrez les 69 wilayas d'Algérie", "Explore Algeria's 69 Wilayas"],
    "صورة تعبيرية عامة للجزائر العاصمة · اختر أي ولاية بالأسفل لعرض منطقتها وروابطها وملاحظاتك المحلية.": ["Illustration panoramique d'Alger · Sélectionnez une wilaya ci-dessous pour afficher sa région, ses liens et vos notes locales.", "Panoramic illustration of Algiers · Select any wilaya below to view its region, links, and local notes."]
  };

  // 2. Ordered phrase/word replacements for composite dynamic strings (longest first)
  const PHRASES = [
    ["تاريخ هجري أو مستقبلي يعتمد على رؤية الهلال والإعلان الرسمي لاحقاً.", "Date hégirienne ou future soumise à l'observation du croissant et à l'annonce officielle.", "Hijri or future date subject to moon sighting and official announcement."],
    ["تنظيمي أو موسمي قابل للتعديل بقرارات أو بيانات وزارية سنوية.", "organisationnel ou saisonnier modifiable par décisions ministérielles annuelles.", "organizational or seasonal, subject to annual ministerial notices."],
    ["حدث تنظيمي أو موسمي", "Événement organisationnel ou saisonnier", "Organizational or seasonal event"],
    ["قائمة الأحداث الرسمية من DATA", "Liste des événements officiels (DATA)", "List of official events (DATA)"],
    ["بحث نصي أو باللغة الطبيعية", "Recherche texte ou langage naturel", "Text or natural-language search"],
    ["إحصائيات سريعة", "Statistiques rapides", "Quick statistics"],
    ["من أعلام الفكر والعلم المرتبطين بتاريخ الجزائر:", "Grandes figures liées à l'Algérie :", "Notable figures linked to Algeria:"],
    ["يوم العلم في الجزائر", "Joum El Ilm — Journée du Savoir en Algérie", "Knowledge Day (Youm El Ilm) in Algeria"],
    ["العهد القديم والممالك النوميدية", "Antiquité et royaumes numides", "Antiquity & Numidian Kingdoms"],
    ["العهد الإسلامي والدول المغاربية", "Époque islamique et dynasties maghrébines", "Islamic Era & Maghrebi Dynasties"],
    ["العهد العثماني والإيالة الجزائرية", "Époque ottomane et Régence d'Alger", "Ottoman Era & Regency of Algiers"],
    ["المقاومة الشعبية والحركة الوطنية", "Résistance populaire et mouvement national", "Popular Resistance & National Movement"],
    ["ثورة التحرير الكبرى", "Guerre de Libération nationale", "War of National Liberation"],
    ["الاستقلال وبناء الدولة الوطنية", "Indépendance et construction de l'État", "Independence & State Building"],
    ["الحاضر", "Présent", "Present"],
    ["قبل الميلاد", "av. J.-C.", "BCE"],
    ["أرشيف الإعلانات والقرارات الوزارية", "Archives des annonces et décisions ministérielles", "Archive of Ministerial Notices & Decisions"],
    ["الولايات الجزائرية (69 ولاية)", "Wilayas d'Algérie (69)", "Algerian Wilayas (69)"],
    ["لا توجد أحداث محفوظة بعد.", "Aucun événement enregistré.", "No saved events yet."],
    ["أضف أول حدث شخصي أو عائلي من النموذج أعلاه.", "Ajoutez votre premier événement personnel ou familial ci-dessus.", "Add your first personal or family event above."],
    ["عيد الأضحى", "Aïd al-Adha", "Eid al-Adha"],
    ["عيد الفطر المبارك", "Aïd al-Fitr", "Eid al-Fitr"],
    ["عيد الفطر", "Aïd al-Fitr", "Eid al-Fitr"],
    ["بيان حول رزنامة الامتحانات المدرسية", "Communiqué sur le calendrier des examens scolaires", "Statement on the school exams calendar"],
    ["بلاغ تعديل رزنامة اختبارات الفصل الثالث", "Communiqué modifiant les examens du 3e trimestre", "Notice revising 3rd term exams"],
    ["إعادة الإدماج", "Réintégration scolaire", "School Reintegration"],
    ["التسجيل الاستثنائي", "Inscription exceptionnelle", "Exceptional Enrollment"],
    ["التوجيه", "Orientation", "Guidance & Orientation"],
    ["الحركة التنقلية للأساتذة", "Mouvement des enseignants", "Teacher Transfer Movement"],
    ["الحركة التنقلية للإداريين", "Mouvement des administratifs", "Admin Transfer Movement"],
    ["المناسبات غير الرسمية", "Occasions non officielles", "Unofficial Occasions"],
    ["النقل الولائي للأساتذة", "Mutation inter-wilaya (enseignants)", "Inter-Wilaya Teacher Transfer"],
    ["النقل الولائي للإداريين", "Mutation inter-wilaya (administratifs)", "Inter-Wilaya Admin Transfer"],
    ["تسجيل الأولى ابتدائي", "Inscription 1re année primaire", "1st Grade Enrollment"],
    ["تقييم المكتسبات", "Évaluation des acquis", "Learning Assessment"],
    ["قرارات وتعديلات وزارية", "Décisions ministérielles", "Ministerial Decisions"],
    ["مناسبات تربوية متداولة", "Occasions éducatives courantes", "Common Educational Occasions"],
    ["مناسبات تربوية", "Événements éducatifs", "Educational Events"],
    ["اختر نوع الرزنامة لعرضها بشكل مستقل ومنظّم.", "Choisissez un type de calendrier pour l'afficher séparément.", "Choose a calendar type to display it separately."],
    ["لا يتضمن الحدث رابط مصدر مباشر داخل DATA؛ يحتاج إلى إرفاق مصدر ومراجعة بشرية.", "Cet événement n'inclut pas de lien source direct dans DATA ; une vérification humaine est requise.", "No direct source link in DATA; a source attachment and human review are required."],
    ["لا يتضمن الحدث رابط مصدر مباشر داخل DATA", "Aucun lien source direct dans DATA", "No direct source link in DATA"],
    ["يحتاج إلى إرفاق مصدر ومراجعة بشرية.", "nécessite une source et une révision humaine.", "requires a source and human review."],
    ["أبرز المواقع الجزائرية المصنفة ضمن التراث العالمي لليونسكو", "Principaux sites algériens classés au patrimoine mondial de l'UNESCO", "Major Algerian UNESCO World Heritage sites"],
    ["وزارة التربية تعلن رزنامة الاختبارات الفصلية والعطل", "Le ministère annonce le calendrier des examens et vacances", "Ministry announces term exams & holidays calendar"],
    ["بلاغ بخصوص الحركة التنقلية للأساتذة", "Communiqué relatif au mouvement des enseignants", "Notice regarding teachers' transfer movement"],
    ["تغطية لوكالة الأنباء لبيان وزارة التربية الخاص باختبارات وعطل السنة الدراسية", "Couverture APS du communiqué du ministère sur les examens et vacances", "APS coverage of Ministry exams & holidays statement"],
    ["بلاغ الوزارة الخاص بالحركة التنقلية للأساتذة للسنة الدراسية", "Communiqué du ministère sur la mutation des enseignants", "Ministry notice on teacher transfers for school year"],
    ["نقل إعلان الوزارة بشأن غرة ذي الحجة وموعد عيد الأضحى لعام", "Annonce du ministère sur Dhou al-Hijja et Aïd al-Adha", "Ministry notice on Dhu al-Hijjah & Eid al-Adha"],
    ["إعلان خاص بعطلة عيد العمال لسنة", "Annonce officielle de la fête du Travail", "Official Labour Day holiday announcement"],
    ["عطلة مدفوعة الأجر", "Congé payé", "Paid holiday"],
    ["الجهة الناشرة:", "Éditeur :", "Publisher:"],
    ["تاريخ النشر:", "Date de publication :", "Published:"],
    ["قراءة البلاغ الرسمي الأصلي", "Lire le communiqué officiel", "Read official notice"],
    ["زيارة الخدمة / المصدر الرسمي", "Visiter le service / source officielle", "Visit official service / source"],
    ["ذكرى اندلاع الثورة التحريرية", "Anniversaire de la Révolution", "Revolution Anniversary"],
    ["ذكرى تأميم المحروقات", "Nationalisation des hydrocarbures", "Hydrocarbon Nationalization"],
    ["ذكرى مظاهرات 11 ديسمبر 1960", "Manifestations du 11 déc. 1960", "Dec 11, 1960 Demonstrations"],
    ["ذكرى مجازر 8 ماي 1945", "Massacres du 8 mai 1945", "May 8, 1945 Massacres"],
    ["عيد الاستقلال والشباب", "Fête de l'Indépendance et de la Jeunesse", "Independence & Youth Day"],
    ["عيد النصر", "Fête de la Victoire", "Victory Day"],
    ["رأس السنة الأمازيغية", "Nouvel An amazigh", "Amazigh New Year"],
    ["كل السنوات", "Toutes les années", "All years"],
    ["في أيام الحياة اليومية", "dans la vie quotidienne", "in daily life"],
    ["الأمير عبد القادر", "Émir Abdelkader", "Emir Abdelkader"],
    ["أحداث ماضية", "Événements passés", "Past events"],
    ["حالية وقادمة", "En cours et à venir", "Current & upcoming"],
    ["إجمالي الأرشيف", "Total des archives", "Total archive"],
    ["حجم بيانات JSON", "Taille JSON", "JSON size"],
    ["للشهيد", "du Chahid", "of the Martyr"],
    ["للطالب", "de l'étudiant", "of the Student"],
    ["للمجاهد", "du Moudjahid", "of the Moudjahid"],
    ["للهجرة", "de l'émigration", "of Emigration"],
    ["سيكون يوم", "aura lieu le", "will be on"],
    ["سيكون حصرياً عبر", "se fera exclusivement via", "will be exclusively via"],
    ["بيان تعديل رزنامة", "Communiqué modifiant le calendrier", "Statement amending calendar"],
    ["والاختبارات والعطل", "examens et vacances", "exams and holidays"],
    ["نقلًا عن", "D'après", "According to"],
    ["نقلاً عن", "D'après", "According to"],
    ["وزارة الشؤون الدينية والأوقاف", "Ministère des Affaires religieuses", "Ministry of Religious Affairs"],
    ["وزارة العمل والوظيفة العمومية", "Ministère du Travail", "Ministry of Labour"],
    ["الولايات", "wilayas", "wilayas"],
    ["قيد المراجعة الإدارية", "En révision administrative", "Pending admin review"],
    ["أيام عمل رسمية", "jours ouvrables", "working days"],
    ["مدة متصلة:", "Durée continue :", "Consecutive duration:"],
    ["أيام", "jours", "days"],
    ["دون أيام إجازة إضافية", "sans jour de congé supplémentaire", "no extra leave needed"],
    ["(أبرز", "(top", "(top"],
    ["إجمالي أحداث", "Total des événements", "Total events"],
    ["الوقت الحالي:", "Heure actuelle :", "Current time:"],
    ["الوقت الحالي", "Heure actuelle", "Current time"],
    ["أحداث ذات صلة:", "Événements associés :", "Related events:"],
    ["لا توجد مهام مضافة لفئة", "Aucune tâche ajoutée pour la catégorie", "No tasks added for category"],
    ["لا يتضمن الحدث رابط مصدر مباشر", "Aucun lien source direct", "No direct source link"],
    ["بمصدر مباشر", "Avec source directe", "With direct source"],
    ["مرجع", "référence(s)", "reference(s)"],
    ["مؤكدة", "Confirmé", "Confirmed"],
    ["قيد التحقق", "À vérifier", "Pending verification"],
    ["تقديرية", "Estimé", "Estimated"],
    ["متغيرة", "Variable", "Variable"],
    ["ملغاة", "Annulé", "Cancelled"],
    ["مؤكد", "Confirmé", "Confirmed"],
    ["غير مسجل", "Non enregistré", "Not recorded"],
    ["بعد.", "pour le moment.", "yet."],
    ["الأعياد والعطل الرسمية", "Jours fériés et fêtes officielles", "Official holidays & feasts"],
    ["الأيام العالمية", "Journées mondiales", "World days"],
    ["المناسبات الوطنية والتاريخية", "Occasions nationales et historiques", "National & historical occasions"],
    ["المناسبات الوطنية والثقافية", "Occasions nationales et culturelles", "National & cultural occasions"],
    ["المناسبات الدينية التقديرية", "Fêtes religieuses (estimées)", "Religious occasions (estimated)"],
    ["العطل المدرسية", "Vacances scolaires", "School holidays"],
    ["الامتحانات الوطنية", "Examens nationaux", "National exams"],
    ["الاختبارات والفروض", "Examens et devoirs", "Tests & exams"],
    ["الإعلانات والنتائج", "Annonces et résultats", "Announcements & results"],
    ["المعلمون", "Enseignants", "Teachers"],
    ["الطلبة", "Étudiants", "Students"],
    ["الموظفون", "Employés", "Employees"],
    ["الباحثون", "Chercheurs", "Researchers"],
    ["الجمعيات", "Associations", "Associations"],
    ["أصحاب المؤسسات", "Chefs d'entreprise", "Business owners"],
    ["التعليم الابتدائي", "Cycle primaire", "Primary Education"],
    ["التعليم المتوسط", "Cycle moyen", "Middle School"],
    ["التعليم الثانوي", "Cycle secondaire", "Secondary Education"],
    ["التعليم التحضيري", "Éducation préparatoire", "Preparatory Education"],
    ["الأبيض سيدي الشيخ", "El Abiodh Sidi Cheikh", "El Abiodh Sidi Cheikh"],
    ["برج باجي مختار", "Bordj Badji Mokhtar", "Bordj Badji Mokhtar"],
    ["برج بوعريريج", "Bordj Bou Arréridj", "Bordj Bou Arréridj"],
    ["سيدي بلعباس", "Sidi Bel Abbès", "Sidi Bel Abbès"],
    ["قصر البخاري", "Ksar El Boukhari", "Ksar El Boukhari"],
    ["قصر الشلالة", "Ksar Chellala", "Ksar Chellala"],
    ["أم البواقي", "Oum El Bouaghi", "Oum El Bouaghi"],
    ["أولاد جلال", "Ouled Djellal", "Ouled Djellal"],
    ["بئر العاتر", "Bir El Ater", "Bir El Ater"],
    ["عين تموشنت", "Aïn Témouchent", "Aïn Témouchent"],
    ["عين الدفلى", "Aïn Defla", "Aïn Defla"],
    ["عين وسارة", "Aïn Ouessara", "Aïn Ouessara"],
    ["عين صالح", "In Salah", "In Salah"],
    ["إن صالح", "In Salah", "In Salah"],
    ["عين قزام", "In Guezzam", "In Guezzam"],
    ["إن قزام", "In Guezzam", "In Guezzam"],
    ["سوق أهراس", "Souk Ahras", "Souk Ahras"],
    ["بني عباس", "Béni Abbès", "Béni Abbès"],
    ["تيزي وزو", "Tizi Ouzou", "Tizi Ouzou"],
    ["تيسمسيلت", "Tissemsilt", "Tissemsilt"],
    ["تمنراست", "Tamanrasset", "Tamanrasset"],
    ["تيميمون", "Timimoun", "Timimoun"],
    ["قسنطينة", "Constantine", "Constantine"],
    ["مستغانم", "Mostaganem", "Mostaganem"],
    ["بومرداس", "Boumerdès", "Boumerdès"],
    ["العريشة", "El Aricha", "El Aricha"],
    ["القنطرة", "El Kantara", "El Kantara"],
    ["الأغواط", "Laghouat", "Laghouat"],
    ["البليدة", "Blida", "Blida"],
    ["البويرة", "Bouira", "Bouira"],
    ["الجلفة", "Djelfa", "Djelfa"],
    ["الطارف", "El Tarf", "El Tarf"],
    ["المدية", "Médéa", "Médéa"],
    ["المسيلة", "M'Sila", "M'Sila"],
    ["المغير", "El M'Ghair", "El M'Ghair"],
    ["المنيعة", "El Meniaa", "El Meniaa"],
    ["النعامة", "Naâma", "Naâma"],
    ["الوادي", "El Oued", "El Oued"],
    ["البيض", "El Bayadh", "El Bayadh"],
    ["تلمسان", "Tlemcen", "Tlemcen"],
    ["تيبازة", "Tipaza", "Tipaza"],
    ["بوسعادة", "Bou Saâda", "Bou Saâda"],
    ["غليزان", "Relizane", "Relizane"],
    ["غرداية", "Ghardaïa", "Ghardaïa"],
    ["سكيكدة", "Skikda", "Skikda"],
    ["سعيدة", "Saïda", "Saïda"],
    ["خنشلة", "Khenchela", "Khenchela"],
    ["تندوف", "Tindouf", "Tindouf"],
    ["إليزي", "Illizi", "Illizi"],
    ["أدرار", "Adrar", "Adrar"],
    ["الشلف", "Chlef", "Chlef"],
    ["باتنة", "Batna", "Batna"],
    ["بجاية", "Béjaïa", "Béjaïa"],
    ["بسكرة", "Biskra", "Biskra"],
    ["بشار", "Béchar", "Béchar"],
    ["بريكة", "Barika", "Barika"],
    ["أفلو", "Aflou", "Aflou"],
    ["تبسة", "Tébessa", "Tébessa"],
    ["تيارت", "Tiaret", "Tiaret"],
    ["تقرت", "Touggourt", "Touggourt"],
    ["جانت", "Djanet", "Djanet"],
    ["جيجل", "Jijel", "Jijel"],
    ["سطيف", "Sétif", "Sétif"],
    ["عنابة", "Annaba", "Annaba"],
    ["قالمة", "Guelma", "Guelma"],
    ["معسكر", "Mascara", "Mascara"],
    ["مسعد", "Messaad", "Messaad"],
    ["ميلة", "Mila", "Mila"],
    ["ورقلة", "Ouargla", "Ouargla"],
    ["وهران", "Oran", "Oran"],
    ["مثال:", "Ex. :", "e.g."],
    ["مثلاً", "ex.", "e.g."],
    ["ابحث عن أي", "Recherchez une", "Search any"],
    ["لإضافة أو عرض ملاحظاتها المحلية ومناسباتها.", "pour ajouter ou voir ses notes locales.", "to add or view its local notes."],
    ["لإضافة أو عرض ملاحظاتك ومناسباتها المحلية.", "pour ajouter ou voir vos notes locales.", "to add or view your local notes."],
    ["اضغط لإضافة ملاحظة محلية", "Appuyez pour ajouter une note locale", "Tap to add a local note"],
    ["اضغط لإضافة موعد", "Appuyez pour ajouter un événement", "Tap to add an event"],
    ["محرم", "Mouharram", "Muharram"],
    ["صفر", "Safar", "Safar"],
    ["ربيع الأول", "Rabi' al-Awwal", "Rabi' al-Awwal"],
    ["ربيع الآخر", "Rabi' al-Thani", "Rabi' al-Thani"],
    ["ربيع الثاني", "Rabi' al-Thani", "Rabi' al-Thani"],
    ["جمادى الأولى", "Joumada al-Oula", "Jumada al-Ula"],
    ["جمادى الآخرة", "Joumada al-Akhira", "Jumada al-Akhirah"],
    ["جمادى الثانية", "Joumada al-Thania", "Jumada al-Thani"],
    ["رجب", "Rajab", "Rajab"],
    ["شعبان", "Chaabane", "Sha'ban"],
    ["رمضان", "Ramadan", "Ramadan"],
    ["شوال", "Chawwal", "Shawwal"],
    ["ذو القعدة", "Dhou al-Qi'da", "Dhu al-Qi'dah"],
    ["ذو الحجة", "Dhou al-Hijja", "Dhu al-Hijjah"],
    ["هـ", "H", "AH"],
    ["التوقيت المحلي:", "Heure locale :", "Local time:"],
    ["التوقيت المحلي", "Heure locale", "Local time"],
    ["جاري تحميل الوقت المحلي...", "Chargement de l'heure locale...", "Loading local time..."],
    ["أحداث اليوم", "Événements du jour", "Today's Events"],
    ["سجل قادم", "événements à venir", "upcoming events"],
    ["سجلات قادمة", "événements à venir", "upcoming events"],
    ["مرتبة ضمن الرزنامة حتى", "Classés dans le calendrier jusqu'en", "Ordered in the calendar through"],
    ["بحث متقدم", "Recherche avancée", "Advanced search"],
    ["إخفاء البحث المتقدم", "Masquer la recherche avancée", "Hide advanced search"],
    ["العودة إلى القائمة", "Retour au menu", "Back to Menu"],
    ["تقديري", "estimé", "estimated"],
    ["موعد", "événement", "event"],
    ["مواعيد", "événements", "events"],
    ["قبل يوم واحد", "1 jour avant", "1 day before"],
    ["قبل 3 أيام", "3 jours avant", "3 days before"],
    ["قبل 7 أيام", "7 jours avant", "7 days before"],
    ["في نفس اليوم", "le jour même", "on the same day"],
    ["موقفة", "Désactivées", "Disabled"],
    ["مفعّلة", "Activées", "Enabled"],
    ["مريح", "Confortable", "Comfortable"],
    ["مضغوط", "Compact", "Compact"],
    ["متقدم", "avancé", "advanced"],
    ["عرض الشهر", "Vue mensuelle", "Month View"],
    ["عرض الأسبوع", "Vue hebdomadaire", "Week View"],
    ["عرض السنة كاملة", "Vue annuelle", "Full Year View"],
    ["إجمالي الأحداث", "Total des événements", "Total Events"],
    ["أحداث السنة", "Événements de l'année", "Year Events"],
    ["مناسبة وطنية", "Fête nationale", "National occasion"],
    ["عطلة رسمية", "Jour férié officiel", "Official holiday"],
    ["فضاء الأولياء", "Espace Parents", "Parents Portal"],
    ["الحركة التنقلية", "Mouvement de mutation", "Transfer movement"],
    ["التسجيل في السنة الأولى ابتدائي", "Inscription 1re année primaire", "1st Grade Enrollment"],
    ["رفع التحفظات", "Levée des réserves", "Resolve reservations"],
    ["التماسات إعادة التوجيه", "Recours de réorientation", "Reorientation appeals"],
    ["طعون قرارات مجلس القبول والتوجيه", "Recours du conseil d'orientation", "Orientation council appeals"],
    ["اختيار المؤسسات", "Choix des établissements", "School selection"],
    ["تأكيد أو تعديل الرغبات الأولية", "Confirmation/modification des vœux", "Confirm/edit initial choices"],
    ["تثبيت الرغبات النهائية", "Validation des vœux finaux", "Confirm final choices"],
    ["التربية التحضيرية", "Éducation préparatoire", "Preparatory education"],
    ["النتائج النهائية", "Résultats finaux", "Final results"],
    ["الأول التوجيه", "Orientation", "Guidance"],
    ["تقديري فلكياً", "Estimé astronomiquement", "Astronomical estimate"],
    ["تقديري / موسمي", "Estimé / saisonnier", "Estimated / seasonal"],
    ["إدخال محلي", "Saisie locale", "Local entry"],
    ["آخر مراجعة:", "Dernière révision :", "Last review:"],
    ["لم يُسجَّل بعد", "Non enregistré", "Not recorded yet"],
    ["سبب عدم التأكد:", "Raison de l'incertitude :", "Reason for uncertainty:"],
    ["فتح المصدر", "Ouvrir la source", "Open source"],
    ["بدون رابط مباشر", "Sans lien direct", "No direct link"],
    ["المصدر:", "Source :", "Source:"],
    ["التاريخ:", "Date :", "Date:"],
    ["التصنيف:", "Catégorie :", "Category:"],
    ["الولايات الـ 69", "69 wilayas", "69 wilayas"],
    ["69 ولاية", "69 wilayas", "69 wilayas"],
    ["ولاية", "Wilaya", "Wilaya"],
    ["اليوم العالمي", "Journée mondiale", "World Day"],
    ["اليوم الدولي", "Journée internationale", "International Day"],
    ["اليوم الوطني", "Journée nationale", "National Day"],
    ["يوم", "jour(s)", "day(s)"],
    ["ساعة", "heure(s)", "hour(s)"],
    ["أسبوع", "semaine(s)", "week(s)"],
    ["حدثاً", "événements", "events"],
    ["حدث", "événement", "event"],
    ["مصدر", "source(s)", "source(s)"],
    ["ملاحظات", "notes", "notes"],
    ["ملاحظة", "note", "note"],
    ["تعارض", "conflit", "conflict"],
    ["مكرر/متشابه", "Doublon/similaire", "Duplicate/similar"],
    ["جاهز للاستيراد", "Prêt à importer", "Ready to import"],
    ["حساب", "compte", "account"],
    ["إلغاء", "Annuler", "Cancel"],
    ["إغلاق", "Fermer", "Close"],
    ["حفظ", "Enregistrer", "Save"],
    ["حذف", "Supprimer", "Delete"],
    ["بحث", "Rechercher", "Search"],
    ["الكل", "Tout", "All"],
    ["الجزائر", "Algérie", "Algeria"],
    ["يناير", "Janvier", "January"], ["جانفي", "Janvier", "January"],
    ["فيفري", "Février", "February"], ["فبراير", "Février", "February"],
    ["مارس", "Mars", "March"], ["أفريل", "Avril", "April"], ["أبريل", "Avril", "April"],
    ["ماي", "Mai", "May"], ["مايو", "Mai", "May"], ["جوان", "Juin", "June"], ["يونيو", "Juin", "June"],
    ["جويلية", "Juillet", "July"], ["يوليو", "Juillet", "July"], ["أوت", "Août", "August"], ["أغسطس", "Août", "August"],
    ["سبتمبر", "Septembre", "September"], ["أكتوبر", "Octobre", "October"],
    ["نوفمبر", "Novembre", "November"], ["ديسمبر", "Décembre", "December"],
    ["الأحد", "Dim", "Sun"], ["الإثنين", "Lun", "Mon"], ["الاثنين", "Lun", "Mon"],
    ["الثلاثاء", "Mar", "Tue"], ["الأربعاء", "Mer", "Wed"], ["الخميس", "Jeu", "Thu"],
    ["الجمعة", "Ven", "Fri"], ["السبت", "Sam", "Sat"],
    ["عطلة الشتاء", "Vacances d'hiver", "Winter Holiday"],
    ["عطلة الربيع", "Vacances de printemps", "Spring Holiday"],
    ["عطلة الصيف", "Vacances d'été", "Summer Holiday"],
    ["عطلة الخريف", "Vacances d'automne", "Autumn Holiday"],
    ["اختبارات الفصل", "Examens trimestriels", "Term Exams"],
    ["الدخول المدرسي", "Rentrée scolaire", "Back to School"],
    ["وزارة التربية الوطنية", "Ministère de l'Éducation nationale", "Ministry of National Education"]
  ].sort((a, b) => b[0].length - a[0].length);

  function translateString(raw, lang){
    if (!raw || lang === "ar" || !/[\u0600-\u06FF]/.test(raw)) return raw;
    const idx = lang === "fr" ? 0 : 1;
    const leading = raw.match(/^\s*/)[0];
    const trailing = raw.match(/\s*$/)[0];
    const core = raw.trim();
    if (EXACT[core]) return leading + EXACT[core][idx] + trailing;
    if (core.includes(" — ")) {
      const segs = core.split(" — ");
      if (segs.length >= 2) {
        const tail = segs.slice(1).join(" — ").trim();
        if (EXACT[tail]) {
          return leading + translateString(segs[0], lang) + " — " + EXACT[tail][idx] + trailing;
        }
        if (segs.some(s => EXACT[s.trim()])) {
          return leading + segs.map(s => translateString(s, lang)).join(" — ") + trailing;
        }
      }
    }
    let out = core;
    out = out.replace(/\(أبرز\s+(\d+)\s+سجل(?:ات)?\)/g, lang === "fr" ? "(top $1 entrées)" : "(top $1 records)");
    out = out.replace(/(\d{1,2}:\d{2}:\d{2})\s+ص(?![\u0600-\u06FF])/g, lang === "fr" ? "$1" : "$1 AM");
    out = out.replace(/(\d{1,2}:\d{2}:\d{2})\s+م(?![\u0600-\u06FF])/g, lang === "fr" ? "$1" : "$1 PM");
    for (const row of PHRASES) {
      if (!out.includes(row[0])) continue;
      // Use safe Arabic word boundaries so short words never corrupt longer words (e.g. الجزائر inside الجزائرية)
      const escRx = row[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(`(?<![\u0600-\u06FF])${escRx}(?![\u0600-\u06FF])`, "g");
      out = out.replace(rx, row[idx + 1]);
    }
    out = out.replace(/(?<![\u0600-\u06FF])و(\d+)/g, lang === "fr" ? "et $1" : "and $1");
    out = out.replace(/(^|\s)و(?=\s)/g, lang === "fr" ? "$1et" : "$1and");
    out = out.replace(/؛/g, ";");
    out = out.replace(/،/g, ", ");
    return leading + out + trailing;
  }

  function processNode(node, lang){
    if (node.nodeType === 3) { // TEXT_NODE
      const p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(p.nodeName)) return;
      if (!origText.has(node)) {
        if (!/[\u0600-\u06FF]/.test(node.nodeValue || "")) return;
        origText.set(node, node.nodeValue);
      }
      const base = origText.get(node);
      const next = lang === "ar" ? base : translateString(base, lang);
      if (node.nodeValue !== next) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/i.test(node.nodeName)) return;
    const attrs = ["placeholder", "title", "aria-label"];
    attrs.forEach(a => {
      if (!node.hasAttribute || !node.hasAttribute(a)) return;
      let rec = origAttrs.get(node);
      if (!rec) { rec = {}; origAttrs.set(node, rec); }
      if (!(a in rec)) {
        const val = node.getAttribute(a);
        if (!/[\u0600-\u06FF]/.test(val || "")) return;
        rec[a] = val;
      }
      const next = lang === "ar" ? rec[a] : translateString(rec[a], lang);
      if (node.getAttribute(a) !== next) node.setAttribute(a, next);
    });
    for (let ch = node.firstChild; ch; ch = ch.nextSibling) processNode(ch, lang);
  }

  function translateDocument(lang){
    if (translating) return;
    translating = true;
    currentLang = (lang === "fr" || lang === "en") ? lang : "ar";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    processNode(document.body, currentLang);
    translating = false;
  }

  function ensureObserver(){
    if (observer) return;
    observer = new MutationObserver(muts => {
      if (translating || currentLang === "ar") return;
      translating = true;
      muts.forEach(m => {
        if (m.type === "characterData" && m.target) {
          // If app updated a node with fresh Arabic text, refresh its WeakMap base
          if (/[\u0600-\u06FF]/.test(m.target.nodeValue || "")) origText.set(m.target, m.target.nodeValue);
          processNode(m.target, currentLang);
        } else {
          m.addedNodes.forEach(n => processNode(n, currentLang));
        }
      });
      translating = false;
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  const sel = $("uiLangSelect");
  if (sel) {
    sel.addEventListener("change", e => {
      const l = e.target.value;
      try { localStorage.setItem(LANG_KEY, l); localStorage.setItem("algeria-calendar-lang", l); } catch (_) {}
      translateDocument(l);
      ensureObserver();
    });
    let saved = "ar";
    try { saved = localStorage.getItem(LANG_KEY) || localStorage.getItem("algeria-calendar-lang") || "ar"; } catch (_) {}
    if (saved === "fr" || saved === "en") {
      sel.value = saved;
      setTimeout(() => { translateDocument(saved); ensureObserver(); }, 80);
    } else {
      ensureObserver();
    }
  }
})();


/* ===== Sync Legend Highlights & Live Metadata (v3.4) ===== */
(function syncLegendAndMeta(){
  document.addEventListener("change",e=>{
    if(e.target&&e.target.id==="categoryFilter"){
      setTimeout(()=>{
        if(typeof renderLegend==="function")renderLegend();
        if(typeof dzApplyLegendHighlights==="function")dzApplyLegendHighlights();
        if(typeof dzTriggerCalendarPulse==="function")dzTriggerCalendarPulse();
      },15);
    }
  });
  document.addEventListener("click",e=>{
    if(e.target&&e.target.id==="resetFilters"){
      setTimeout(()=>{
        if(typeof renderLegend==="function")renderLegend();
        if(typeof dzApplyLegendHighlights==="function")dzApplyLegendHighlights();
      },15);
    }
    if(e.target&&(e.target.id==="prev"||e.target.id==="next"||e.target.id==="today"||e.target.id==="monthMode"||e.target.id==="weekMode"||e.target.id==="yearMode"||e.target.id==="upcomingMode")){
      setTimeout(()=>{
        if(typeof renderLegend==="function")renderLegend();
        if(typeof dzApplyLegendHighlights==="function")dzApplyLegendHighlights();
      },20);
    }
  });
  if(location.protocol==="http:"||location.protocol==="https:"){
    fetch("data/calendar.json",{cache:"no-store"})
      .then(r=>r.ok?r.json():null)
      .then(payload=>{if(payload&&payload.meta)window.DZ_CALENDAR_META=payload.meta;})
      .catch(()=>{});
  }
})();
