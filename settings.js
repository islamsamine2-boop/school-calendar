
/* ===== Block: script_2 ===== */

(function initThemeAndGlassStudio(){
  const THEME_KEY = "algeria-cal-bg-theme-v1";
  const LG_KEY = "algeria-cal-liquid-glass-v1";
  const DARK_THEMES = new Set(["dark", "midnight", "royal"]);
  const DEFAULTS = { enabled: true, anim: true, blur: 18, alpha: 55, border: 65, radius: 18, sat: 150 };

  function applyTheme(t){
    const theme = t || "light";
    document.body.setAttribute("data-theme", theme);
    document.body.classList.toggle("dark-mode", DARK_THEMES.has(theme));
    document.querySelectorAll("[data-set-theme]").forEach(b => b.classList.toggle("active", b.getAttribute("data-set-theme") === theme));
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  function applyGlass(cfg){
    const c = Object.assign({}, DEFAULTS, cfg || {});
    document.body.classList.toggle("no-liquid-glass", !c.enabled);
    document.body.classList.toggle("lg-no-anim", !c.anim);
    document.documentElement.style.setProperty("--lg-sat", (c.sat / 100).toFixed(2));
    const an = document.getElementById("lgAnimToggle"); if (an) an.checked = !!c.anim;
    const sr = document.getElementById("lgSatRange"); if (sr) sr.value = c.sat;
    const sv = document.getElementById("lgSatVal"); if (sv) sv.textContent = c.sat + "%";
    document.documentElement.style.setProperty("--lg-blur", c.blur + "px");
    document.documentElement.style.setProperty("--lg-alpha", (c.alpha / 100).toFixed(2));
    document.documentElement.style.setProperty("--lg-border-alpha", (c.border / 100).toFixed(2));
    document.documentElement.style.setProperty("--lg-radius", c.radius + "px");
    const en = document.getElementById("lgEnabledToggle"); if (en) en.checked = !!c.enabled;
    const br = document.getElementById("lgBlurRange"); if (br) br.value = c.blur;
    const bv = document.getElementById("lgBlurVal"); if (bv) bv.textContent = c.blur + "px";
    const ar = document.getElementById("lgAlphaRange"); if (ar) ar.value = c.alpha;
    const av = document.getElementById("lgAlphaVal"); if (av) av.textContent = c.alpha + "%";
    const bdr = document.getElementById("lgBorderRange"); if (bdr) bdr.value = c.border;
    const bdv = document.getElementById("lgBorderVal"); if (bdv) bdv.textContent = c.border + "%";
    const rr = document.getElementById("lgRadiusRange"); if (rr) rr.value = c.radius;
    const rv = document.getElementById("lgRadiusVal"); if (rv) rv.textContent = c.radius + "px";
    try { localStorage.setItem(LG_KEY, JSON.stringify(c)); } catch (_) {}
  }

  let savedTheme = "light";
  try { savedTheme = localStorage.getItem(THEME_KEY) || (document.body.classList.contains("dark-mode") ? "dark" : "light"); } catch (_) {}
  let savedGlass = DEFAULTS;
  try { savedGlass = Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(LG_KEY) || "{}")); } catch (_) {}

  applyTheme(savedTheme);
  applyGlass(savedGlass);

  document.querySelectorAll("[data-set-theme]").forEach(btn => btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-set-theme"))));
  const readGlass = () => ({
    enabled: (document.getElementById("lgEnabledToggle") || {}).checked !== false,
    anim: (document.getElementById("lgAnimToggle") || {}).checked !== false,
    sat: Number((document.getElementById("lgSatRange") || {}).value || 150),
    blur: Number((document.getElementById("lgBlurRange") || {}).value || 18),
    alpha: Number((document.getElementById("lgAlphaRange") || {}).value || 62),
    border: Number((document.getElementById("lgBorderRange") || {}).value || 55),
    radius: Number((document.getElementById("lgRadiusRange") || {}).value || 18),
  });
  ["lgEnabledToggle","lgAnimToggle","lgBlurRange","lgAlphaRange","lgBorderRange","lgRadiusRange","lgSatRange"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => applyGlass(readGlass()));
    if (el) el.addEventListener("change", () => applyGlass(readGlass()));
  });
  const rst = document.getElementById("lgResetBtn");
  if (rst) rst.addEventListener("click", () => { applyTheme("light"); applyGlass(DEFAULTS); });
})();


/* ===== Block: script_3 ===== */

(function(){
  "use strict";
  const PRO_A11Y_KEY = "dzcal-pro-a11y-v6";
  const PRO_LAYOUT_KEY = "dzcal-pro-layout-v6";
  const PRO_PRESETS_KEY = "dzcal-pro-presets-v6";
  const PRO_SNAP_KEY = "dzcal-pro-last-snapshot-v6";
  const BACKUP_KEYS = [
    "algeria-cal-settings","algeria-cal-notes","algeria-cal-agenda","algeria-cal-tasks",
    "algeria-cal-trips","algeria-cal-study","algeria-cal-pack","algeria-cal-wilaya-notes",
    "dzcal-theme","dzcal-liquid-glass","algeria-cal-lang",PRO_A11Y_KEY,PRO_LAYOUT_KEY,PRO_PRESETS_KEY
  ];
  const byId = id => document.getElementById(id);
  const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  /* --- Toast & Screen Reader Announcer --- */
  let toastTimer = null;
  function showToast(msg, type){
    const el = byId("proToast");
    if(el){
      el.textContent = msg;
      el.className = "show" + (type==="err"?" err":type==="info"?" info":"");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(()=>{ el.className = ""; }, 2900);
    }
    const ann = byId("a11yAnnouncer");
    if(ann){ ann.textContent = ""; setTimeout(()=>{ ann.textContent = msg; }, 40); }
  }

  /* --- Safe Double-Click Busy Guard --- */
  function withBusy(btn, fn){
    if(!btn || btn.dataset.busy==="1") return;
    btn.dataset.busy="1"; btn.disabled=true;
    try{ const r=fn(); if(r&&r.finally) r.finally(()=>{btn.dataset.busy="";btn.disabled=false;}); else setTimeout(()=>{btn.dataset.busy="";btn.disabled=false;},280); }
    catch(e){ btn.dataset.busy="";btn.disabled=false; showToast("حدث خطأ غير متوقع.","err"); }
  }

  /* --- Stable Event IDs --- */
  function hashStr(str){
    let h=5381; for(let i=0;i<str.length;i++){ h=((h<<5)+h)+str.charCodeAt(i); h|=0; }
    return (h>>>0).toString(36);
  }
  function getEventId(ev){ return "ev-" + (ev.date||"nd") + "-" + hashStr((ev.title||"")+"|"+(ev.category||"")); }
  function getAllEvents(){
    try{ return (typeof DATA!=="undefined" && Array.isArray(DATA)) ? DATA : []; }catch(_){ return []; }
  }
  function findEventById(id){
    const all = getAllEvents();
    for(let i=0;i<all.length;i++){ if(getEventId(all[i])===id) return all[i]; }
    return null;
  }
  function toHijri(dateStr){
    try{
      const d = new Date(dateStr+"T12:00:00");
      return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(d);
    }catch(_){ return ""; }
  }
  function getWeekday(dateStr){
    try{
      const d = new Date(dateStr+"T12:00:00");
      return new Intl.DateTimeFormat("ar-DZ",{weekday:"long"}).format(d);
    }catch(_){ return ""; }
  }
  function daysDiff(dateStr){
    const now = new Date(); now.setHours(0,0,0,0);
    const d = new Date(dateStr+"T00:00:00");
    return Math.round((d - now) / 86400000);
  }
  function matchSources(ev){
    const res = [];
    try{
      if(typeof VERIFIED_SOURCE_LINKS==="object" && VERIFIED_SOURCE_LINKS){
        const cat = (ev.category||"") + " " + (ev.title||"");
        Object.values(VERIFIED_SOURCE_LINKS).forEach(s=>{
          if(!s || !s.url) return;
          const hay = (s.publisher||"")+" "+(s.title||"")+" "+(s.supports||"");
          if(ev.category && ev.category.includes("المدرس") && /تربية|امتحان|بكالوريا|رزنامة/.test(hay)) res.push(s);
          else if(ev.category && ev.category.includes("الدين") && /ديني|أوقاف|إسلام|أعياد/.test(hay)) res.push(s);
          else if(ev.category && ev.category.includes("العالم") && /أمم|unesco|un\.org|دولي/i.test(hay)) res.push(s);
          else if(ev.category && ev.category.includes("الأعياد") && /رسمية|جريدة|أعياد|وطن/.test(hay)) res.push(s);
        });
        if(res.length===0){
          Object.values(VERIFIED_SOURCE_LINKS).slice(0,3).forEach(s=>{ if(s&&s.url) res.push(s); });
        }
      }
    }catch(_){}
    return res.slice(0,4);
  }
  function matchEventImage(ev){
    try{
      if(typeof WILAYA_PROFILES!=="object" || !WILAYA_PROFILES) return null;
      const t = (ev.title||"")+" "+(ev.details||"");
      const names = (typeof WILAYAS!=="undefined" && Array.isArray(WILAYAS)) ? WILAYAS : [];
      for(let i=0;i<names.length;i++){
        if(names[i] && names[i].length>=4 && t.includes(names[i])){
          const code = String(i+1).padStart(2,"0");
          const wp = WILAYA_PROFILES[code];
          if(wp && wp.hero) return {src:wp.hero, cap:wp.hero_cap||("صورة من ولاية "+names[i])};
        }
      }
    }catch(_){}
    return null;
  }

  /* --- 1. Independent Event Page --- */
  let currentProEvent = null;
  function openProEventPage(ev, pushHash){
    if(!ev) return;
    currentProEvent = ev;
    const id = getEventId(ev);
    if(pushHash!==false){
      try{ history.replaceState(null, "", "#event="+encodeURIComponent(id)); }catch(_){ location.hash="event="+encodeURIComponent(id); }
    }
    byId("proEventCat").textContent = ev.category || "مناسبة";
    byId("proEventTitle").textContent = ev.title || "مناسبة بدون عنوان";
    const diff = daysDiff(ev.date);
    const diffTxt = diff===0 ? "اليوم" : diff>0 ? ("بعد "+diff+" يوم") : ("مضى "+Math.abs(diff)+" يوم");
    byId("proEventSub").textContent = (getWeekday(ev.date)?getWeekday(ev.date)+" — ":"") + ev.date + " ("+diffTxt+")";

    const hijri = toHijri(ev.date);
    const all = getAllEvents();
    const sameCat = all.filter(x => x.category===ev.category && getEventId(x)!==id);
    const prev = sameCat.filter(x => x.date < ev.date).sort((a,b)=>b.date.localeCompare(a.date))[0];
    const next = sameCat.filter(x => x.date > ev.date).sort((a,b)=>a.date.localeCompare(b.date))[0];
    const kw = (ev.title||"").split(/[\s—–-]+/).filter(w=>w.length>=4)[0]||"";
    const related = sameCat.filter(x => kw && (x.title||"").includes(kw)).slice(0,4);
    const fallbackRel = related.length ? related : sameCat.filter(x=>x.date>=ev.date).slice(0,4);
    const sources = matchSources(ev);
    const img = matchEventImage(ev);

    let html = "";
    if(img){
      html += `<figure style="margin:0"><img class="pro-event-img" src="${img.src}" alt="${esc(img.cap)}"><figcaption style="font-size:.78rem;opacity:.75;margin-top:4px">${esc(img.cap)}</figcaption></figure>`;
    }
    html += `<div class="pro-meta-grid">
      <div class="pro-meta-box"><small>التاريخ الميلادي</small><strong>${esc(ev.date)}</strong></div>
      <div class="pro-meta-box"><small>التاريخ الهجري (تقريبي)</small><strong>${esc(hijri||"—")}</strong></div>
      <div class="pro-meta-box"><small>التصنيف</small><strong>${esc(ev.category||"—")}</strong></div>
      <div class="pro-meta-box"><small>الحالة الزمنية</small><strong>${esc(diffTxt)}</strong></div>
    </div>`;

    html += `<div class="pro-actions-row">
      <button type="button" class="pro-btn primary" id="proEvShareCard">بطاقة مشاركة مصوّرة</button>
      <button type="button" class="pro-btn" id="proEvCopyLink">نسخ الرابط المباشر</button>
      <button type="button" class="pro-btn" id="proEvShareNative">مشاركة التفاصيل</button>
      <button type="button" class="pro-btn" id="proEvOpenTl">عرض في الخط الزمني</button>
    </div>`;

    html += `<div class="pro-sec-box"><h3>القصة والأهمية والتفاصيل</h3><p style="margin:0;line-height:1.8">${esc(ev.details || "مناسبة مدرجة ضمن الرزنامة الجزائرية المعتمدة.")}</p></div>`;

    if(prev || next){
      html += `<div class="pro-sec-box"><h3>السابق والقادم في نفس التصنيف</h3><div class="pro-related-list">`;
      if(prev) html += `<button type="button" class="pro-rel-item" data-pro-ev="${esc(getEventId(prev))}"><small>← السابق (${esc(prev.date)})</small><strong>${esc(prev.title)}</strong></button>`;
      if(next) html += `<button type="button" class="pro-rel-item" data-pro-ev="${esc(getEventId(next))}"><small>القادم (${esc(next.date)}) →</small><strong>${esc(next.title)}</strong></button>`;
      html += `</div></div>`;
    }

    if(fallbackRel.length){
      html += `<div class="pro-sec-box"><h3>مناسبات مرتبطة أو مشابهة</h3><div class="pro-related-list">`;
      fallbackRel.forEach(r=>{
        html += `<button type="button" class="pro-rel-item" data-pro-ev="${esc(getEventId(r))}"><small>${esc(r.date)}</small><strong>${esc(r.title)}</strong></button>`;
      });
      html += `</div></div>`;
    }

    html += `<div class="pro-sec-box"><h3>المصادر الأصلية الموثّقة</h3>`;
    if(sources.length){
      sources.forEach(s=>{
        html += `<a class="pro-source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(s.title)} — ${esc(s.publisher)}</span><span>↗</span></a>`;
      });
    } else {
      html += `<p style="margin:0;font-size:.84rem;opacity:.75">تُعرض المصادر الموثّقة ضمن قسم «حالة التوثيق والمصادر» في الرزنامة.</p>`;
    }
    html += `</div>`;

    const body = byId("proEventBody");
    body.innerHTML = html;
    body.querySelectorAll("[data-pro-ev]").forEach(btn=>{
      btn.addEventListener("click",()=>{
        const target = findEventById(btn.getAttribute("data-pro-ev"));
        if(target) openProEventPage(target, true);
      });
    });
    byId("proEvCopyLink").addEventListener("click",()=>copyEventLink(ev));
    byId("proEvShareNative").addEventListener("click",()=>nativeShareEvent(ev));
    byId("proEvShareCard").addEventListener("click",()=>openShareCard(ev));
    byId("proEvOpenTl").addEventListener("click",()=>{ closeOverlay("proEventOverlay"); openTimeline((ev.date||"2025").slice(0,4)); });

    openOverlay("proEventOverlay");
    showToast("تم فتح صفحة المناسبة: " + ev.title, "info");
  }

  function eventDirectUrl(ev){
    const base = location.href.split("#")[0];
    return base + "#event=" + encodeURIComponent(getEventId(ev));
  }
  function copyEventLink(ev){
    const url = eventDirectUrl(ev);
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(()=>showToast("تم نسخ الرابط المباشر للمناسبة.")).catch(()=>showToast("تعذر النسخ التلقائي — الرابط في شريط العنوان.","info"));
    } else { showToast("انسخ الرابط من شريط العنوان.","info"); }
  }
  function nativeShareEvent(ev){
    const url = eventDirectUrl(ev);
    const text = ev.title + "\nالتاريخ: " + ev.date + "\n" + (ev.details||"");
    if(navigator.share){
      navigator.share({title: ev.title, text: text, url: url}).catch(()=>{});
    } else {
      copyEventLink(ev);
    }
  }

  /* --- Share Card Canvas Generator (1080x1080 PNG) --- */
  function openShareCard(ev){
    if(!ev) return;
    byId("proShareTitle").textContent = "بطاقة: " + ev.title;
    const cv = byId("proShareCanvas");
    const ctx = cv.getContext("2d");
    const W = 1080, H = 1080;
    const grad = ctx.createLinearGradient(0,0,W,H);
    grad.addColorStop(0,"#0E6B47"); grad.addColorStop(0.55,"#094930"); grad.addColorStop(1,"#0d2a47");
    ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);

    // Subtle glass frame
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    roundRect(ctx, 70, 70, W-140, H-140, 48); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 3;
    roundRect(ctx, 70, 70, W-140, H-140, 48); ctx.stroke();

    // Accent bar
    ctx.fillStyle = "#f59e0b";
    roundRect(ctx, W/2-110, 150, 220, 10, 5); ctx.fill();

    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(ev.category || "مناسبة جزائرية", W/2, 235);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 62px sans-serif";
    wrapCanvasText(ctx, ev.title || "", W/2, 390, 820, 84);

    ctx.fillStyle = "#fcd34d";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText(ev.date || "", W/2, 690);

    const hj = toHijri(ev.date);
    if(hj){
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "34px sans-serif";
      ctx.fillText(hj, W/2, 755);
    }

    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = "28px sans-serif";
    ctx.fillText("الرزنامة الموسوعية الجزائرية 2025–2035", W/2, 920);

    byId("proShareDownload").onclick = () => withBusy(byId("proShareDownload"), ()=>{
      const a = document.createElement("a");
      a.download = "event-" + (ev.date||"dz") + ".png";
      a.href = cv.toDataURL("image/png");
      a.click();
      showToast("تم تحميل بطاقة المشاركة بنجاح.");
    });
    byId("proShareNative").onclick = () => nativeShareEvent(ev);
    byId("proShareCopyLink").onclick = () => copyEventLink(ev);
    openOverlay("proShareOverlay");
  }
  function roundRect(ctx,x,y,w,h,r){
    ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
  }
  function wrapCanvasText(ctx, text, x, y, maxW, lh){
    const words = text.split(" "); let line="", yy=y;
    for(let i=0;i<words.length;i++){
      const test = line + words[i] + " ";
      if(ctx.measureText(test).width > maxW && i>0){ ctx.fillText(line.trim(), x, yy); line = words[i]+" "; yy += lh; }
      else line = test;
    }
    ctx.fillText(line.trim(), x, yy);
  }

  /* --- 2. Interactive Timeline (2025–2035) --- */
  let tlYear = "all";
  let tlInitialized = false;
  function initTimelineFilters(){
    if(tlInitialized) return;
    tlInitialized = true;
    const all = getAllEvents();
    const cats = [...new Set(all.map(e=>e.category).filter(Boolean))].sort();
    const catSel = byId("proTlCat");
    cats.forEach(c=>{ const o=document.createElement("option"); o.value=c; o.textContent=c; catSel.appendChild(o); });
    const wSel = byId("proTlWilaya");
    try{
      if(typeof WILAYAS!=="undefined" && Array.isArray(WILAYAS)){
        WILAYAS.forEach((w,i)=>{ const o=document.createElement("option"); o.value=w; o.textContent=String(i+1).padStart(2,"0")+" — "+w; wSel.appendChild(o); });
      }
    }catch(_){}

    const pills = byId("proYearPills");
    const years = ["all", ...Array.from({length:11},(_,i)=>String(2025+i))];
    years.forEach(y=>{
      const b = document.createElement("button");
      b.type="button"; b.className="pro-year-pill"+(y===tlYear?" active":"");
      b.dataset.yr = y; b.textContent = y==="all" ? "كل السنوات (2025–2035)" : y;
      b.addEventListener("click",()=>{
        tlYear = y;
        pills.querySelectorAll(".pro-year-pill").forEach(p=>p.classList.toggle("active", p.dataset.yr===y));
        renderTimeline();
      });
      pills.appendChild(b);
    });

    let deb = null;
    byId("proTlSearch").addEventListener("input",()=>{ clearTimeout(deb); deb=setTimeout(renderTimeline,180); });
    catSel.addEventListener("change", renderTimeline);
    wSel.addEventListener("change", renderTimeline);
    byId("proTlView").addEventListener("change", renderTimeline);
  }
  function openTimeline(startYear){
    initTimelineFilters();
    if(startYear && /^20[23]\d$/.test(startYear)){
      tlYear = startYear;
      byId("proYearPills").querySelectorAll(".pro-year-pill").forEach(p=>p.classList.toggle("active", p.dataset.yr===tlYear));
    }
    renderTimeline();
    openOverlay("proTimelineOverlay");
  }
  function renderTimeline(){
    const q = (byId("proTlSearch").value||"").trim().toLowerCase();
    const cat = byId("proTlCat").value;
    const wil = byId("proTlWilaya").value;
    const view = byId("proTlView").value;
    const all = getAllEvents().slice().sort((a,b)=>(a.date||"").localeCompare(b.date||""));
    const filtered = all.filter(ev=>{
      if(tlYear!=="all" && !(ev.date||"").startsWith(tlYear)) return false;
      if(cat && ev.category!==cat) return false;
      if(wil && !((ev.title||"")+" "+(ev.details||"")).includes(wil)) return false;
      if(q && !((ev.title||"")+" "+(ev.details||"")+" "+(ev.category||"")+" "+(ev.date||"")).toLowerCase().includes(q)) return false;
      return true;
    });
    byId("proTlCount").textContent = "عدد النتائج: " + filtered.length + " مناسبة";
    const list = byId("proTlList");
    list.className = "pro-tl-list" + (view==="grid"?" view-grid":"");
    if(!filtered.length){
      list.innerHTML = `<div class="pro-empty-state"><strong>لا توجد مناسبات مطابقة للبحث</strong><div style="font-size:.84rem;margin-top:6px">جرّب تغيير السنة أو إزالة التصفية.</div></div>`;
      return;
    }
    const maxShow = Math.min(filtered.length, 260);
    let lastYr = "", out = "";
    for(let i=0;i<maxShow;i++){
      const ev = filtered[i];
      const yr = (ev.date||"").slice(0,4);
      if(yr!==lastYr){ lastYr=yr; out += `<div class="pro-tl-year-hdr">${esc(yr)}</div>`; }
      out += `<button type="button" class="pro-tl-item" data-tl-ev="${esc(getEventId(ev))}">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:.76rem;opacity:.78;margin-bottom:3px">
          <span>${esc(ev.date)}</span><span>${esc(ev.category||"")}</span>
        </div>
        <strong style="font-size:.94rem">${esc(ev.title)}</strong>
      </button>`;
    }
    if(filtered.length > maxShow){
      out += `<div class="pro-empty-state" style="padding:12px">يتم عرض أول ${maxShow} نتيجة من أصل ${filtered.length} حفاظاً على السرعة — استخدم الفلاتر لتضييق البحث.</div>`;
    }
    list.innerHTML = out;
    list.querySelectorAll("[data-tl-ev]").forEach(b=>{
      b.addEventListener("click",()=>{
        const ev = findEventById(b.getAttribute("data-tl-ev"));
        if(ev){ closeOverlay("proTimelineOverlay"); openProEventPage(ev, true); }
      });
    });
  }

  /* --- 3. Accessibility, Layout & Presets inside #customBack Drawer --- */
  function readJSON(k, fb){ try{ const v=JSON.parse(localStorage.getItem(k)||"null"); return v||fb; }catch(_){ return fb; } }
  function saveJSON(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} }

  function applyA11y(st){
    document.body.classList.toggle("pro-reading-mode", !!st.reading);
    document.body.classList.toggle("pro-reduce-motion", !!st.reduceMotion);
    document.body.classList.toggle("pro-kb-focus", !!st.kbFocus);
    saveJSON(PRO_A11Y_KEY, st);
  }
  function applyLayout(st){
    document.body.classList.remove("pro-density-compact","pro-density-comfortable");
    if(st.density==="compact") document.body.classList.add("pro-density-compact");
    else if(st.density==="comfortable") document.body.classList.add("pro-density-comfortable");
    saveJSON(PRO_LAYOUT_KEY, st);
  }

  function injectHubAndDrawerUI(){
    // Add Timeline button inside #hubPanelDiscover .hub-cards-grid
    const dGrid = document.querySelector("#hubPanelDiscover .hub-cards-grid");
    if(false && dGrid && !byId("proOpenTimelineCard")){
      const btn = document.createElement("button");
      btn.type="button"; btn.id="proOpenTimelineCard"; btn.className="hub-card-btn";
      btn.innerHTML = `<span class="hub-card-ico"><svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1.5"/><circle cx="4" cy="12" r="1.5"/><circle cx="4" cy="18" r="1.5"/></svg></span><span class="hub-card-body"><span class="hub-card-title">الخط الزمني التفاعلي</span><span class="hub-card-desc">استعرض الأحداث الجزائرية من 2025 إلى 2035 مع التصفية بالنوع والولاية.</span></span>`;
      btn.addEventListener("click",()=>openTimeline("all"));
      dGrid.appendChild(btn);
    }

    // Add A11y + Advanced Layout + Enhanced Backup Preview cards inside #customBack .custombody
    const cBody = document.querySelector("#customBack .custombody");
    if(!cBody || byId("proA11yCard")) return;

    const a11yState = readJSON(PRO_A11Y_KEY, {reading:false, reduceMotion:false, kbFocus:true});
    const layoutState = readJSON(PRO_LAYOUT_KEY, {density:"standard"});

    const a11yCard = document.createElement("div");
    a11yCard.id = "proA11yCard"; a11yCard.className = "pro-drawer-card";
    a11yCard.innerHTML = `
      <h4>مركز سهولة الوصول</h4>
      <label class="pro-row-toggle"><span>وضع قراءة مريح (دافئ ومنخفض التوهج)</span><input type="checkbox" id="proReadToggle" ${a11yState.reading?"checked":""}></label>
      <label class="pro-row-toggle"><span>تقليل الحركة والمؤثرات</span><input type="checkbox" id="proMotionToggle" ${a11yState.reduceMotion?"checked":""}></label>
      <label class="pro-row-toggle"><span>إبراز مؤشر لوحة المفاتيح (Focus)</span><input type="checkbox" id="proKbToggle" ${a11yState.kbFocus?"checked":""}></label>
      <div style="font-size:.75rem;opacity:.75;margin-top:6px">اختصارات: <code>Alt+T</code> الخط الزمني · <code>Alt+A</code> وضع القراءة · <code>Esc</code> إغلاق النوافذ</div>
    `;
    cBody.appendChild(a11yCard);

    const layoutCard = document.createElement("div");
    layoutCard.id = "proLayoutCard"; layoutCard.className = "pro-drawer-card";
    layoutCard.innerHTML = `
      <h4>تخصيص متقدم للواجهة والأنماط المحفوظة</h4>
      <label class="pro-row-toggle"><span>كثافة المعلومات</span>
        <select id="proDensitySel" style="min-height:36px;border-radius:8px;padding:4px 8px;font-family:inherit">
          <option value="standard" ${layoutState.density==="standard"?"selected":""}>قياسي</option>
          <option value="compact" ${layoutState.density==="compact"?"selected":""}>مضغوط</option>
          <option value="comfortable" ${layoutState.density==="comfortable"?"selected":""}>واسع مريح</option>
        </select>
      </label>
      <div style="display:flex;gap:6px;margin-top:8px">
        <input type="text" id="proPresetName" placeholder="اسم النمط (مثلاً: عمل)" style="flex:1;min-height:38px;border-radius:8px;border:1px solid rgba(14,107,71,.25);padding:4px 8px;font-family:inherit">
        <button type="button" class="pro-btn primary" id="proSavePresetBtn" style="min-height:38px">حفظ</button>
      </div>
      <div id="proPresetsList"></div>
      <button type="button" class="pro-btn" id="proRestoreLayoutBtn" style="width:100%;margin-top:8px;min-height:38px">استعادة التخطيط الافتراضي</button>
    `;
    cBody.appendChild(layoutCard);

    const bkCard = document.createElement("div");
    bkCard.id = "proBackupCard"; bkCard.className = "pro-drawer-card";
    bkCard.innerHTML = `
      <h4>النسخ الاحتياطي الشامل والاستعادة الآمنة</h4>
      <div class="pro-actions-row">
        <button type="button" class="pro-btn primary" id="proFullExportBtn" style="flex:1">تصدير نسخة كاملة JSON</button>
        <label class="pro-btn" style="flex:1;cursor:pointer">استيراد مع معاينة<input type="file" id="proFullImportInput" accept="application/json,.json" hidden></label>
      </div>
      <div class="pro-actions-row" style="margin-top:6px">
        <button type="button" class="pro-btn" id="proSaveSnapBtn" style="flex:1">لقطة محلية سريعة</button>
        <button type="button" class="pro-btn" id="proRestoreSnapBtn" style="flex:1">استعادة اللقطة</button>
      </div>
      <p style="font-size:.74rem;opacity:.78;margin:8px 0 0;line-height:1.55"><strong>محلي على جهازك:</strong> الملاحظات، المواعيد، المهام، الإعدادات، المظهر، الزجاج السائل، والأنماط المحفوظة.<br><strong>يحتاج إلى خادم (غير متصل حالياً):</strong> المزامنة السحابية بين عدة أجهزة والنسخ التلقائي على السحابة.</p>
    `;
    cBody.appendChild(bkCard);

    // Wire A11y toggles
    const syncA11y = () => applyA11y({reading:byId("proReadToggle").checked, reduceMotion:byId("proMotionToggle").checked, kbFocus:byId("proKbToggle").checked});
    ["proReadToggle","proMotionToggle","proKbToggle"].forEach(id=>byId(id).addEventListener("change", syncA11y));
    applyA11y(a11yState);

    // Wire Density & Presets
    byId("proDensitySel").addEventListener("change",()=>{
      applyLayout({density:byId("proDensitySel").value});
      showToast("تم تحديث كثافة المعلومات.");
    });
    applyLayout(layoutState);

    function renderPresets(){
      const list = readJSON(PRO_PRESETS_KEY, []);
      const wrap = byId("proPresetsList");
      if(!list.length){ wrap.innerHTML = `<div style="font-size:.76rem;opacity:.7;margin-top:6px">لا توجد أنماط محفوظة بعد.</div>`; return; }
      wrap.innerHTML = list.map((p,i)=>`<div class="pro-preset-row"><strong>${esc(p.name)}</strong><div style="display:flex;gap:4px"><button type="button" class="pro-btn" style="min-height:30px;padding:2px 8px;font-size:.75rem" data-apply-p="${i}">تطبيق</button><button type="button" class="pro-btn danger" style="min-height:30px;padding:2px 8px;font-size:.75rem" data-del-p="${i}">حذف</button></div></div>`).join("");
      wrap.querySelectorAll("[data-apply-p]").forEach(b=>b.addEventListener("click",()=>{
        const p = list[+b.dataset.applyP];
        if(!p) return;
        if(p.a11y){ applyA11y(p.a11y); byId("proReadToggle").checked=!!p.a11y.reading; byId("proMotionToggle").checked=!!p.a11y.reduceMotion; byId("proKbToggle").checked=!!p.a11y.kbFocus; }
        if(p.layout){ applyLayout(p.layout); byId("proDensitySel").value=p.layout.density||"standard"; }
        if(p.theme) try{ localStorage.setItem("dzcal-theme", p.theme); }catch(_){}
        showToast("تم تطبيق النمط: " + p.name);
      }));
      wrap.querySelectorAll("[data-del-p]").forEach(b=>b.addEventListener("click",()=>{
        list.splice(+b.dataset.delP,1); saveJSON(PRO_PRESETS_KEY, list); renderPresets(); showToast("تم حذف النمط.","info");
      }));
    }
    renderPresets();
    byId("proSavePresetBtn").addEventListener("click",()=>{
      const name = (byId("proPresetName").value||"").trim() || ("نمط " + (readJSON(PRO_PRESETS_KEY,[]).length+1));
      const list = readJSON(PRO_PRESETS_KEY, []);
      list.push({name, a11y:readJSON(PRO_A11Y_KEY,{}), layout:readJSON(PRO_LAYOUT_KEY,{}), theme:localStorage.getItem("dzcal-theme")||"light", savedAt:new Date().toISOString()});
      saveJSON(PRO_PRESETS_KEY, list); byId("proPresetName").value=""; renderPresets(); showToast("تم حفظ النمط: " + name);
    });
    byId("proRestoreLayoutBtn").addEventListener("click",()=>{
      applyA11y({reading:false, reduceMotion:false, kbFocus:true});
      applyLayout({density:"standard"});
      byId("proReadToggle").checked=false; byId("proMotionToggle").checked=false; byId("proKbToggle").checked=true; byId("proDensitySel").value="standard";
      showToast("تمت استعادة التخطيط الافتراضي.");
    });

    // Wire Full Backup Center
    function buildFullBackup(){
      const data = {};
      BACKUP_KEYS.forEach(k=>{ const v = localStorage.getItem(k); if(v!==null) data[k]=v; });
      return { app:"Algeria_Calendar_Platform_v6", version:6, exportedAt:new Date().toISOString(), keysCount:Object.keys(data).length, data };
    }
    byId("proFullExportBtn").addEventListener("click",()=>withBusy(byId("proFullExportBtn"),()=>{
      const payload = buildFullBackup();
      const blob = new Blob([JSON.stringify(payload,null,2)],{type:"application/json;charset=utf-8"});
      const a = document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="Algeria_Calendar_Full_Backup.json"; a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),1200);
      showToast("تم تصدير النسخة الاحتياطية الكاملة ("+payload.keysCount+" عنصر).");
    }));
    byId("proSaveSnapBtn").addEventListener("click",()=>{
      const payload = buildFullBackup();
      try{ localStorage.setItem(PRO_SNAP_KEY, JSON.stringify(payload)); showToast("تم حفظ لقطة محلية سريعة بنجاح."); }
      catch(_){ showToast("المساحة المحلية ممتلئة — استخدم التصدير لملف.","err"); }
    });
    byId("proRestoreSnapBtn").addEventListener("click",()=>{
      const raw = localStorage.getItem(PRO_SNAP_KEY);
      if(!raw){ showToast("لا توجد لقطة محلية محفوظة بعد.","info"); return; }
      previewBackupRestore(raw);
    });
    byId("proFullImportInput").addEventListener("change",e=>{
      const f = e.target.files && e.target.files[0]; if(!f) return;
      const r = new FileReader(); r.onload = () => previewBackupRestore(String(r.result||"")); r.readAsText(f);
      e.target.value = "";
    });
  }

  function previewBackupRestore(rawText){
    let parsed;
    try{ parsed = JSON.parse(rawText); }
    catch(_){ showToast("الملف غير صالح (ليس بصيغة JSON سليمة).","err"); return; }
    if(!parsed || typeof parsed!=="object" || (!parsed.data && !parsed.settings && !parsed.personalNotes)){
      showToast("بنية النسخة الاحتياطية غير معروفة أو تالفة.","err"); return;
    }
    const keys = parsed.data ? Object.keys(parsed.data).filter(k=>BACKUP_KEYS.includes(k)) : [];
    const when = parsed.exportedAt ? new Date(parsed.exportedAt).toLocaleString("ar-DZ") : "غير معروف";
    const body = byId("proBkBody");
    body.innerHTML = `
      <div class="pro-sec-box">
        <h3>ملخص التحقق من سلامة البيانات</h3>
        <div style="font-size:.86rem;line-height:1.8">
          <div>الحالة: <strong style="color:#0E6B47">ملف سليم وجاهز للاستعادة</strong></div>
          <div>تاريخ الإنشاء: <strong>${esc(when)}</strong></div>
          <div>عدد الحزم المعترف بها: <strong>${keys.length || (parsed.settings?1:0)+(parsed.personalNotes?1:0)}</strong></div>
        </div>
      </div>
      <div class="pro-sec-box" style="border-color:rgba(185,28,28,.3);background:rgba(185,28,28,.06)">
        <p style="margin:0;font-size:.85rem">تحذير: ستتم الكتابة فوق البيانات الحالية في المتصفح عند الموافقة. يمكنك تصدير نسخة احتياطية قبل المتابعة.</p>
      </div>
      <div class="pro-actions-row">
        <button type="button" class="pro-btn primary" id="proConfirmRestoreBtn">موافقة وتأكيد الاستعادة</button>
        <button type="button" class="pro-btn" id="proCancelRestoreBtn">إلغاء</button>
      </div>
    `;
    byId("proCancelRestoreBtn").addEventListener("click",()=>closeOverlay("proBackupOverlay"));
    byId("proConfirmRestoreBtn").addEventListener("click",()=>{
      try{
        if(parsed.data){
          keys.forEach(k=>{ if(typeof parsed.data[k]==="string") localStorage.setItem(k, parsed.data[k]); });
        } else {
          if(parsed.settings) localStorage.setItem("algeria-cal-settings", JSON.stringify(parsed.settings));
          if(Array.isArray(parsed.personalNotes)) localStorage.setItem("algeria-cal-notes", JSON.stringify(parsed.personalNotes));
        }
        closeOverlay("proBackupOverlay");
        showToast("تمت استعادة النسخة بنجاح — جارٍ تحديث الواجهة...");
        setTimeout(()=>location.reload(), 900);
      }catch(_){ showToast("فشلت الاستعادة بسبب قيود التخزين.","err"); }
    });
    openOverlay("proBackupOverlay");
  }

  /* --- Overlay Helpers & Keyboard Shortcuts --- */
  function openOverlay(id){ const el=byId(id); if(el){ el.classList.add("open"); el.setAttribute("aria-hidden","false"); } }
  function closeOverlay(id){ const el=byId(id); if(el){ el.classList.remove("open"); el.setAttribute("aria-hidden","true"); } }
  ["proEventOverlay","proTimelineOverlay","proShareOverlay","proBackupOverlay"].forEach(id=>{
    const el=byId(id); if(el) el.addEventListener("click",e=>{ if(e.target===el) closeOverlay(id); });
  });
  byId("proEventClose").addEventListener("click",()=>closeOverlay("proEventOverlay"));
  byId("proTlClose").addEventListener("click",()=>closeOverlay("proTimelineOverlay"));
  byId("proShareClose").addEventListener("click",()=>closeOverlay("proShareOverlay"));
  byId("proBkClose").addEventListener("click",()=>closeOverlay("proBackupOverlay"));

  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      ["proShareOverlay","proBackupOverlay","proEventOverlay","proTimelineOverlay"].forEach(id=>closeOverlay(id));
    } else if(e.altKey && (e.key==="t" || e.key==="T")){
      e.preventDefault(); openTimeline("all");
    } else if(e.altKey && (e.key==="a" || e.key==="A")){
      e.preventDefault(); const cb=byId("proReadToggle"); if(cb){ cb.checked=!cb.checked; cb.dispatchEvent(new Event("change")); showToast(cb.checked?"تم تفعيل وضع القراءة المريح":"تم إيقاف وضع القراءة المريح","info"); }
    }
  });

  /* --- Enhance existing modal (#modalbody) with "Open Full Event Page" button --- */
  const mBody = byId("modalbody");
  if(mBody && window.MutationObserver){
    const obs = new MutationObserver(()=>{
      if(mBody.querySelector(".pro-ev-launch")) return;
      const dateLbl = (byId("modaldate") && byId("modaldate").textContent || "").trim();
      const isoMatch = dateLbl.match(/\d{4}-\d{2}-\d{2}/);
      const iso = isoMatch ? isoMatch[0] : "";
      const dayEvs = iso ? getAllEvents().filter(e=>e.date===iso) : [];
      if(dayEvs.length){
        const bar = document.createElement("div");
        bar.className = "pro-ev-launch";
        bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:10px;border-top:1px dashed rgba(14,107,71,.22)";
        dayEvs.slice(0,4).forEach(ev=>{
          const b = document.createElement("button");
          b.type="button"; b.className="pro-btn"; b.style.cssText="min-height:36px;font-size:.8rem;padding:4px 10px";
          b.textContent = "صفحة: " + (ev.title||"مناسبة").slice(0,28);
          b.addEventListener("click",()=>openProEventPage(ev,true));
          bar.appendChild(b);
        });
        mBody.appendChild(bar);
      }
    });
    obs.observe(mBody, {childList:true});
  }

  /* --- Deep Link Handler (#event=<id>) --- */
  function checkHash(){
    const m = (location.hash||"").match(/#event=([^&]+)/);
    if(m){
      const id = decodeURIComponent(m[1]);
      const ev = findEventById(id);
      if(ev) openProEventPage(ev, false);
    }
  }
  window.addEventListener("hashchange", checkHash);

  /* --- Expose public helper safely --- */
  window.AlgeriaCalPro = { openEventPage: openProEventPage, openTimeline, openShareCard, showToast, getEventId };

  /* --- Init --- */
  injectHubAndDrawerUI();
  setTimeout(checkHash, 120);
})();


/* ===== Block: dzCustomWallpaperController ===== */

(function(){
  const WP_KEY = "dzcal-custom-wp-v1";
  const DIM_KEY = "dzcal-custom-wp-dim-v1";
  const RING_KEY = "dzcal-avatar-ring-v1";
  const WALLPAPERS = [{"id": "wp_school_desk", "label": "مكتب الدراسة والمصباح", "thumb": "assets/images/media_268.jpg", "src": "assets/images/media_269.jpg"}, {"id": "wp_blue_edu", "label": "تقنية وتعليم أزرق", "thumb": "assets/images/media_270.jpg", "src": "assets/images/media_271.jpg"}, {"id": "wp_books_wood", "label": "كتب على خشب", "thumb": "assets/images/media_272.jpg", "src": "assets/images/media_273.jpg"}, {"id": "wp_moon_sea", "label": "هلال فوق البحر", "thumb": "assets/images/media_274.jpg", "src": "assets/images/media_275.jpg"}, {"id": "wp_dont_grieve", "label": "لا تحزن إن الله معنا", "thumb": "assets/images/media_276.jpg", "src": "assets/images/media_277.jpg"}, {"id": "wp_quran_stars", "label": "ونحن أقرب إليه", "thumb": "assets/images/media_278.jpg", "src": "assets/images/media_279.jpg"}, {"id": "wp_allah_sea", "label": "لفظ الجلالة والبحر", "thumb": "assets/images/media_280.jpg", "src": "assets/images/media_281.jpg"}, {"id": "wp_clouds_art", "label": "غيوم فنية ملونة", "thumb": "assets/images/media_282.jpg", "src": "assets/images/media_283.jpg"}, {"id": "wp_dark_roses", "label": "ورود داكنة هادئة", "thumb": "assets/images/media_284.jpg", "src": "assets/images/media_285.jpg"}, {"id": "wp_mist_road", "label": "طريق الجبال والضباب", "thumb": "assets/images/media_286.jpg", "src": "assets/images/media_287.jpg"}, {"id": "wp_pink_moon", "label": "القمر الوردي والغيوم", "thumb": "assets/images/media_288.jpg", "src": "assets/images/media_289.jpg"}, {"id": "wp_space_ship", "label": "الفضاء والكواكب", "thumb": "assets/images/media_290.jpg", "src": "assets/images/media_291.jpg"}, {"id": "wp_quran_mat", "label": "والله يحب الصابرين", "thumb": "assets/images/media_292.jpg", "src": "assets/images/media_293.jpg"}];
  const RINGS = [{"id": "ring_edu_circle", "label": "حلقة أدوات المدرسة", "src": "assets/images/media_294.png"}, {"id": "ring_edu_frame", "label": "إطار الدفتر والأقلام", "src": "assets/images/media_295.png"}];
  const COLOR_RINGS = [
    { id:"ring_emerald", label:"حلقة زمردية", color:"#10b981", glow:"rgba(16,185,129,.55)" },
    { id:"ring_gold", label:"حلقة ذهبية", color:"#f59e0b", glow:"rgba(245,158,11,.55)" },
    { id:"ring_blue", label:"حلقة سماوية", color:"#3b82f6", glow:"rgba(59,130,246,.55)" }
  ];
  window.DZ_CUSTOM_WALLPAPERS = WALLPAPERS;
  window.DZ_CUSTOM_RINGS = RINGS;

  const layer = document.getElementById("dzCustomWpLayer");
  const scrim = document.getElementById("dzCustomWpScrim");
  // Dynamically inject Wallpapers + Avatar Rings studio inside Account -> Customize tab
  function mountStudioIfNeeded(){
    const authBody = document.getElementById("dzAuthBody");
    const activeTab = document.querySelector("#dzAuthTabs .dz-auth-tab.active");
    if (!authBody || !activeTab || activeTab.dataset.atab !== "customize") return;
    if (document.getElementById("dzWpStudio")) return;
    const card = document.createElement("div");
    card.id = "dzWpStudio";
    card.className = "dz-wp-studio";
    card.style.cssText = "margin-top:14px;padding:14px;border-radius:16px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)";
    card.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <h4 style="margin:0;font-size:.92rem;display:flex;align-items:center;gap:6px">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Z"/></svg>
            <span>معرض الخلفيات الفنية (${WALLPAPERS.length} خلفية)</span>
          </h4>
          <div style="font-size:.74rem;opacity:.75">اضغط على أي خلفية لتطبيقها خلف واجهة الزجاج السائل</div>
        </div>
        <button type="button" id="dzWpClearBtn" style="font:inherit;font-size:.74rem;font-weight:800;padding:5px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.4);background:rgba(255,255,255,.12);color:inherit;cursor:pointer">إزالة الخلفية</button>
      </div>
      <div class="dz-wp-grid" id="dzWpGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px"></div>
      <div style="margin-top:10px;display:flex;align-items:center;gap:10px;font-size:.78rem;font-weight:700">
        <span>تعتيم الخلفية:</span>
        <input type="range" id="dzWpDimRange" min="10" max="85" value="40" style="flex:1;min-width:0">
        <span id="dzWpDimVal">40%</span>
      </div>
      <div class="dz-ring-studio" id="dzRingStudio" style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,.25)">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <div>
            <h4 style="margin:0;font-size:.92rem;display:flex;align-items:center;gap:6px">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z"/></svg>
              <span>حلقات وإطارات صورة الحساب</span>
            </h4>
            <div style="font-size:.74rem;opacity:.75">تظهر حول صورة الحساب في الملف الشخصي</div>
          </div>
          <button type="button" id="dzRingClearBtn" style="font:inherit;font-size:.74rem;font-weight:800;padding:5px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.4);background:rgba(255,255,255,.12);color:inherit;cursor:pointer">بدون حلقة</button>
        </div>
        <div class="dz-ring-grid" id="dzRingGrid" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"></div>
      </div>`;
    authBody.appendChild(card);

    const g = document.getElementById("dzWpGrid");
    const cBtn = document.getElementById("dzWpClearBtn");
    const dRange = document.getElementById("dzWpDimRange");
    const dVal = document.getElementById("dzWpDimVal");
    const rGrid = document.getElementById("dzRingGrid");
    const rClear = document.getElementById("dzRingClearBtn");
    const curWp = safeGet(WP_KEY, "");
    const curRing = safeGet(RING_KEY, "");
    const curDim = safeGet(DIM_KEY, "40");

    if (g) {
      g.innerHTML = WALLPAPERS.map((w) =>
        `<button type="button" class="dz-wp-item${w.id === curWp ? ' active' : ''}" data-wp-id="${w.id}" title="${w.label}">
          <img src="${w.thumb}" alt="${w.label}" loading="lazy">
          <span>${w.label}</span>
        </button>`
      ).join("");
      g.addEventListener("click", (e) => {
        const b = e.target.closest(".dz-wp-item");
        if (b) applyWp(b.dataset.wpId);
      });
    }
    if (rGrid) {
      rGrid.innerHTML =
        RINGS.map((r) => `<button type="button" class="dz-ring-opt${r.id === curRing ? ' active' : ''}" data-ring-id="${r.id}" title="${r.label}"><img src="${r.src}" alt="${r.label}"></button>`).join("") +
        COLOR_RINGS.map((c) => `<button type="button" class="dz-ring-opt${c.id === curRing ? ' active' : ''}" data-ring-id="${c.id}" title="${c.label}" style="border:4px solid ${c.color};box-shadow:0 0 10px ${c.glow}"><span style="font-size:.6rem;font-weight:900">${c.label.split(" ")[1]}</span></button>`).join("");
      rGrid.addEventListener("click", (e) => {
        const b = e.target.closest(".dz-ring-opt");
        if (b) applyRing(b.dataset.ringId);
      });
    }
    if (dRange) { dRange.value = String(curDim); dRange.addEventListener("input", () => applyDim(dRange.value)); }
    if (dVal) dVal.textContent = curDim + "%";
    cBtn?.addEventListener("click", () => applyWp(""));
    rClear?.addEventListener("click", () => applyRing(""));
  }

  // Hook Account -> Customize tab & Settings shortcut button
  document.addEventListener("click", (e) => {
    if (e.target.closest?.("#dzJumpToAccountCustom")) {
      document.getElementById("customClose")?.click();
      setTimeout(() => {
        const openAuth = document.getElementById("dzOpenAuthBtn") || document.querySelector('[id*="AuthOpen"], #dzUserBadge');
        if (openAuth) openAuth.click();
        else {
          const m = document.getElementById("dzAuthModal");
          if (m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
        }
        setTimeout(() => {
          document.querySelector('#dzAuthTabs [data-atab="customize"]')?.click();
          setTimeout(mountStudioIfNeeded, 60);
        }, 80);
      }, 80);
    }
    if (e.target.closest?.('#dzAuthTabs [data-atab="customize"]')) {
      setTimeout(mountStudioIfNeeded, 40);
    }
  });
  const _authObs = new MutationObserver(() => {
    if (document.getElementById("dzAuthModal")?.classList.contains("open")) {
      mountStudioIfNeeded();
    }
  });
  const _authBodyEl = document.getElementById("dzAuthBody");
  if (_authBodyEl) _authObs.observe(_authBodyEl, { childList: true });

  const grid = document.getElementById("dzWpGrid");
  const clearBtn = document.getElementById("dzWpClearBtn");
  const dimRange = document.getElementById("dzWpDimRange");
  const dimVal = document.getElementById("dzWpDimVal");
  const ringGrid = document.getElementById("dzRingGrid");
  const ringClearBtn = document.getElementById("dzRingClearBtn");

  function safeGet(k, d){ try { const v = localStorage.getItem(k); return v !== null ? v : d; } catch(e){ return d; } }
  function safeSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }

  function applyDim(pct){
    const p = Math.max(10, Math.min(85, parseInt(pct, 10) || 40));
    if (dimRange) dimRange.value = String(p);
    if (dimVal) dimVal.textContent = p + "%";
    const isDark = document.body.classList.contains("dark-mode");
    if (scrim) scrim.style.background = isDark ? `rgba(2,6,23,${(p/100).toFixed(2)})` : `rgba(255,255,255,${(p/100).toFixed(2)})`;
    safeSet(DIM_KEY, String(p));
  }

  function applyWp(id){
    const found = WALLPAPERS.find((w) => w.id === id);
    if (found) {
      layer.style.backgroundImage = `url("${found.src}")`;
      document.body.classList.add("dz-has-custom-wp");
      safeSet(WP_KEY, found.id);
    } else {
      layer.style.backgroundImage = "";
      document.body.classList.remove("dz-has-custom-wp");
      safeSet(WP_KEY, "");
    }
    document.querySelectorAll(".dz-wp-item").forEach((b) => b.classList.toggle("active", b.dataset.wpId === (found ? found.id : "")));
  }

  function applyRing(id){
    document.body.classList.remove("dz-has-ring", "dz-has-ring-img");
    document.documentElement.style.removeProperty("--dz-ring-img");
    const imgR = RINGS.find((r) => r.id === id);
    const colR = COLOR_RINGS.find((r) => r.id === id);
    if (imgR) {
      document.documentElement.style.setProperty("--dz-ring-img", `url("${imgR.src}")`);
      document.body.classList.add("dz-has-ring-img");
      safeSet(RING_KEY, imgR.id);
    } else if (colR) {
      document.documentElement.style.setProperty("--dz-ring-color", colR.color);
      document.documentElement.style.setProperty("--dz-ring-glow", colR.glow);
      document.body.classList.add("dz-has-ring");
      safeSet(RING_KEY, colR.id);
    } else {
      safeSet(RING_KEY, "");
    }
    document.querySelectorAll(".dz-ring-opt").forEach((b) => b.classList.toggle("active", b.dataset.ringId === (id || "")));
  }

  if (grid) {
    grid.innerHTML = WALLPAPERS.map((w) =>
      `<button type="button" class="dz-wp-item" data-wp-id="${w.id}" title="${w.label}">
        <img src="${w.thumb}" alt="${w.label}" loading="lazy">
        <span>${w.label}</span>
      </button>`
    ).join("");
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".dz-wp-item");
      if (btn) applyWp(btn.dataset.wpId);
    });
  }
  if (ringGrid) {
    ringGrid.innerHTML =
      RINGS.map((r) => `<button type="button" class="dz-ring-opt" data-ring-id="${r.id}" title="${r.label}"><img src="${r.src}" alt="${r.label}"></button>`).join("") +
      COLOR_RINGS.map((c) => `<button type="button" class="dz-ring-opt" data-ring-id="${c.id}" title="${c.label}" style="border:4px solid ${c.color};box-shadow:0 0 10px ${c.glow}"><span style="font-size:.6rem;font-weight:900">${c.label.split(" ")[1]}</span></button>`).join("");
    ringGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".dz-ring-opt");
      if (btn) applyRing(btn.dataset.ringId);
    });
  }

  clearBtn?.addEventListener("click", () => applyWp(""));
  ringClearBtn?.addEventListener("click", () => applyRing(""));
  dimRange?.addEventListener("input", () => applyDim(dimRange.value));

  new MutationObserver(() => applyDim(safeGet(DIM_KEY, "40"))).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  applyDim(safeGet(DIM_KEY, "40"));
  const savedWp = safeGet(WP_KEY, "");
  if (savedWp) applyWp(savedWp);
  const savedRing = safeGet(RING_KEY, "");
  if (savedRing) applyRing(savedRing);
})();
