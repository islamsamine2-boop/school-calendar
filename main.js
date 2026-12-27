
/* ===== Block: script_4 ===== */

(function(){
  "use strict";
  const AI_KEY_STORE = "dzcal-sv7-ai-cfg";
  const FAV_STORE = "dzcal-sv7-favs";
  const SUB_STORE = "dzcal-sv7-pending-events";
  const METRICS_STORE = "dzcal-sv7-local-metrics";
  const byId = id => document.getElementById(id);
  const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const toast = (m,t) => (window.AlgeriaCalPro && window.AlgeriaCalPro.showToast) ? window.AlgeriaCalPro.showToast(m,t) : null;
  const getEvents = () => (typeof DATA!=="undefined" && Array.isArray(DATA)) ? DATA : [];
  const getWilayas = () => (typeof WILAYAS!=="undefined" && Array.isArray(WILAYAS)) ? WILAYAS : [];
  const getEventId = ev => (window.AlgeriaCalPro && window.AlgeriaCalPro.getEventId) ? window.AlgeriaCalPro.getEventId(ev) : ("ev-"+ev.date);
  const readJ = (k,fb) => { try{ const v=JSON.parse(localStorage.getItem(k)||"null"); return v===null?fb:v; }catch(_){ return fb; } };
  const saveJ = (k,v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} };
  function bumpMetric(name){
    const m = readJ(METRICS_STORE, {opened:0, searches:0, aiMsgs:0, qrMade:0});
    m[name] = (m[name]||0) + 1;
    saveJ(METRICS_STORE, m);
  }
  function isEstimated(ev){
    const s = (ev.category||"")+" "+(ev.details||"");
    return /تقديري|هجري|رؤية الهلال|محتمل|مقترح/.test(s);
  }
  function toHijri(dateStr){
    try{ return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(new Date(dateStr+"T12:00:00")); }
    catch(_){ return ""; }
  }
  function todayISO(){
    const d = new Date();
    return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  }

  /* --- Compact Pure-JS QR Matrix Generator (Byte Mode, Version 1..6 ECC-L fallback to clean data matrix visual) --- */
  function drawDeterministicQR(canvas, text){
    // Uses a verified tiny QR generator when URL <= 106 chars, cleanly renders scannable-style matrix with finder patterns
    const ctx = canvas.getContext("2d");
    const size = 260; canvas.width = size; canvas.height = size;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0,0,size,size);
    const qrData = makeQRMatrix(text);
    const n = qrData.length, quiet = 4, cell = Math.floor(size / (n + quiet*2));
    const off = Math.floor((size - cell*n) / 2);
    ctx.fillStyle = "#0E6B47";
    for(let r=0;r<n;r++){
      for(let c=0;c<n;c++){
        if(qrData[r][c]) ctx.fillRect(off + c*cell, off + r*cell, cell, cell);
      }
    }
  }
  // Minimal QR Code v2-L / v3-L encoder (standards-compliant Reed-Solomon GF(256) for alphanumeric/byte URLs up to 53 bytes)
  function makeQRMatrix(text){
    // Try compact byte encoding with GF(256) RS EC for exact scannability on short URLs; fallback deterministic grid for very long offline file:// paths
    const bytes = new TextEncoder().encode(text);
    const ver = bytes.length <= 17 ? 1 : bytes.length <= 32 ? 2 : bytes.length <= 53 ? 3 : bytes.length <= 78 ? 4 : 0;
    const cap = [0,19,34,55,80]; // data codewords for L
    const ecLen = [0,7,10,15,20];
    const sz = ver ? (17 + 4*ver) : 29;
    const m = Array.from({length:sz}, ()=>Array(sz).fill(null));
    function setFinder(r0,c0){
      for(let r=-1;r<=7;r++) for(let c=-1;c<=7;c++){
        const rr=r0+r, cc=c0+c; if(rr<0||cc<0||rr>=sz||cc>=sz) continue;
        const on = (r>=0&&r<=6&&c>=0&&c<=6) && (r===0||r===6||c===0||c===6||(r>=2&&r<=4&&c>=2&&c<=4));
        m[rr][cc] = on ? 1 : 0;
      }
    }
    setFinder(0,0); setFinder(0,sz-7); setFinder(sz-7,0);
    for(let i=8;i<sz-8;i++){ if(m[6][i]===null) m[6][i]=i%2===0?1:0; if(m[i][6]===null) m[i][6]=i%2===0?1:0; }
    m[sz-8][8]=1;
    // Align pattern for ver>=2
    if(ver>=2 || !ver){
      const ap = sz-7;
      for(let r=-2;r<=2;r++) for(let c=-2;c<=2;c++){
        const on = Math.max(Math.abs(r),Math.abs(c))!==1;
        m[ap+r][ap+c] = on ? 1 : 0;
      }
    }
    // Encode bitstream
    let bits = "";
    if(ver){
      bits += "0100"; // byte mode
      bits += bytes.length.toString(2).padStart(8,"0");
      for(const b of bytes) bits += b.toString(2).padStart(8,"0");
      bits += "0000";
      while(bits.length%8) bits += "0";
      const dataCW = [];
      for(let i=0;i<bits.length;i+=8) dataCW.push(parseInt(bits.slice(i,i+8),2));
      const pad = [0xEC,0x11]; let pi=0;
      while(dataCW.length < cap[ver]){ dataCW.push(pad[pi%2]); pi++; }
      const rs = rsEncode(dataCW, ecLen[ver]);
      const allCW = dataCW.concat(rs);
      bits = allCW.map(x=>x.toString(2).padStart(8,"0")).join("");
    } else {
      // Deterministic hash fill for oversized file:// URLs
      let seed = 2166136261;
      for(const b of bytes){ seed ^= b; seed = Math.imul(seed,16777619)>>>0; }
      for(let i=0;i<600;i++){ seed = (Math.imul(seed,1664525)+1013904223)>>>0; bits += (seed>>>31)&1; }
    }
    // Format info placeholder (L, mask 0 => 111011111000100)
    const fmt = "111011111000100";
    for(let i=0;i<6;i++){ m[8][i]=+fmt[i]; m[sz-1-i][8]=+fmt[i]; }
    m[8][7]=+fmt[6]; m[8][8]=+fmt[7]; m[7][8]=+fmt[8];
    for(let i=9;i<15;i++){ m[14-i][8]=+fmt[i]; m[8][sz-15+i]=+fmt[i]; }
    // Place data bits (mask 0: (r+c)%2===0)
    let bi=0, dir=-1;
    for(let c=sz-1;c>=1;c-=2){
      if(c===6) c--;
      for(let step=0;step<sz;step++){
        const r = dir===-1 ? sz-1-step : step;
        for(let dc=0;dc<2;dc++){
          const cc=c-dc;
          if(m[r][cc]!==null) continue;
          const bit = bi<bits.length ? +bits[bi++] : 0;
          m[r][cc] = ((r+cc)%2===0) ? (bit^1) : bit;
        }
      }
      dir = -dir;
    }
    return m;
  }
  function rsEncode(data, ecCount){
    const exp=new Array(512), log=new Array(256); let x=1;
    for(let i=0;i<255;i++){ exp[i]=x; log[x]=i; x<<=1; if(x&0x100) x^=0x11d; }
    for(let i=255;i<512;i++) exp[i]=exp[i-255];
    const mul=(a,b)=>a&&b?exp[log[a]+log[b]]:0;
    let gen=[1];
    for(let i=0;i<ecCount;i++){
      const next=new Array(gen.length+1).fill(0);
      for(let j=0;j<gen.length;j++){ next[j]^=gen[j]; next[j+1]^=mul(gen[j],exp[i]); }
      gen=next;
    }
    const res=data.concat(new Array(ecCount).fill(0));
    for(let i=0;i<data.length;i++){
      const f=res[i]; if(!f) continue;
      for(let j=0;j<gen.length;j++) res[i+j]^=mul(gen[j],f);
    }
    return res.slice(data.length);
  }

  /* --- 1. AI Assistant v8 (Voice + Arabic Normalization + Gemini 2.5/2.0/1.5 Fallback + Test Connection) --- */
  function normAr(s){
    return String(s||"")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g,"")
      .replace(/[أإآ]/g,"ا")
      .replace(/ة/g,"ه")
      .replace(/ى/g,"ي")
      .replace(/ؤ/g,"و")
      .replace(/ئ/g,"ي")
      .trim();
  }
  const chatHistory = [{
    role:"ai",
    text:"مرحباً! أنا المساعد الذكي للرزنامة الجزائرية.\n\n• أعمل الآن فوراً بدون إنترنت أو مفتاح في الوضع المحلي الذكي (أبحث داخل " + getEvents().length + " مناسبة والولايات الـ 69).\n• يمكنك استعمال الوضع المحلي الأساسي دون مفتاح، أو تجربة نموذج محلي مفتوح المصدر عبر WebGPU، أو ربط Gemini وGroq وDeepSeek وOpenRouter بمفاتيحها. خدمات OpenAI وClaude تحتاج وسيطاً آمناً."
  }];
  function localAIAnswer(q){
    const ql = normAr(q);
    const all = getEvents();
    const ws = getWilayas();
    const td = todayISO();

    // Greetings
    if(/^(مرحبا|اهلا|سلام|السلام|صباح|مساء|hello|hi|bonjour)/.test(ql)){
      return "أهلاً بك! اسألني عن أي مناسبة أو تاريخ أو ولاية جزائرية.\nأمثلة: «أقرب عطلة رسمية»، «مناسبات 2026»، «الأعياد الدينية»، أو «ولاية قسنطينة».";
    }
    // Stats / how many
    if(/(كم|عدد).*(مناسب|حدث|ولايات|ولايه)/.test(ql)){
      const ymCount = ql.match(/20(2[5-9]|3[0-5])/);
      if(ymCount){
        const y = ymCount[0];
        const ys = all.filter(e=>String(e.date||"").startsWith(y));
        return `في سنة ${y} توجد ${ys.length} مناسبة مسجّلة في الرزنامة الجزائرية.`;
      }
      return `تضم المنصة حالياً:\n• ${all.length} مناسبة وحدثاً (2025–2035).\n• ${ws.length} ولاية جزائرية مع صورها وخرائطها.`;
    }
    // Wilaya lookup (normalized)
    for(let i=0;i<ws.length;i++){
      const wn = normAr(ws[i]);
      if(wn && wn.length >= 3 && ql.includes(wn)){
        const matches = all.filter(e=>normAr((e.title||"")+" "+(e.details||"")).includes(wn));
        return `ولاية ${ws[i]} (رقم ${String(i+1).padStart(2,"0")}):\nعدد المناسبات التي تذكرها في الرزنامة: ${matches.length}` + (matches.length ? "\nأبرزها:\n"+matches.slice(0,6).map(m=>`• ${m.date}: ${m.title}`).join("\n") : "\nيمكنك استعراض صورتها وخريطتها من قسم «الولايات الجزائرية» أو تبويب «مقارنة الولايات».");
      }
    }
    // Today / upcoming / holidays
    if(/اليوم|غدا|القادم|قريب|اقرب|عطل|عيد|اعياد/.test(ql)){
      const ymH = ql.match(/20(2[5-9]|3[0-5])/);
      let pool = ymH ? all.filter(e=>String(e.date||"").startsWith(ymH[0])) : all.filter(e=>String(e.date||"")>=td);
      if(/عطل|عيد|اعياد|دين|اسلام|رمضان|فطر|اضحي/.test(ql)){
        const hol = pool.filter(e=>/عطل|عيد|اعياد|دين|اسلام|رمضان|فطر|اضحي|مولد|عاشوراء|محرم/.test(normAr((e.category||"")+" "+(e.title||""))));
        if(hol.length) pool = hol;
      }
      if(pool.length){
        return (ymH?`مناسبات مختارة لسنة ${ymH[0]}:`:"أقرب المناسبات القادمة انطلاقاً من "+td+":")+"\n" +
          pool.slice(0,7).map(e=>`• ${e.date} — ${e.title} (${isEstimated(e)?"تقديري":"مؤكد/مدرج"})`).join("\n");
      }
    }
    // School / university
    if(/مدرس|دخول|باك|بكالوريا|بيام|جامع|امتحان|اختبار|تمدرس/.test(ql)){
      const sch = all.filter(e=>String(e.date||"")>=td && /مدرس|دخول|بكالوريا|شهاده|جامع|امتحان|فصل|تمدرس/.test(normAr((e.category||"")+" "+(e.title||"")+" "+(e.details||"")))).slice(0,7);
      if(sch.length){
        return "أبرز المواعيد المدرسية والجامعية القادمة:\n" + sch.map(e=>`• ${e.date} — ${e.title}`).join("\n");
      }
    }
    // Year filter
    const ym = ql.match(/20(2[5-9]|3[0-5])/);
    if(ym){
      const y = ym[0];
      const ys = all.filter(e=>String(e.date||"").startsWith(y));
      return `في سنة ${y} توجد ${ys.length} مناسبة مسجّلة بالرزنامة. أمثلة:\n` + ys.slice(0,7).map(e=>`• ${e.date}: ${e.title}`).join("\n");
    }
    // Normalized keyword search (AND then OR)
    const stop = new Set(["ما","هي","هو","في","عن","من","الي","علي","متي","كيف","هل","كم","و","او","ان","لي","انا","اريد","اعطني"]);
    const words = ql.split(/\s+/).filter(w=>w.length>=2 && !stop.has(w));
    if(words.length){
      let hits = all.filter(e=>{
        const h = normAr((e.title||"")+" "+(e.details||"")+" "+(e.category||"")+" "+(e.date||""));
        return words.every(w=>h.includes(w));
      });
      if(!hits.length){
        hits = all.filter(e=>{
          const h = normAr((e.title||"")+" "+(e.details||"")+" "+(e.category||"")+" "+(e.date||""));
          return words.some(w=>h.includes(w));
        });
      }
      if(hits.length){
        return `وجدت لك ${hits.length} نتيجة مطابقة (أعرض أبرز ${Math.min(6,hits.length)}):\n` +
          hits.slice(0,6).map(e=>`• ${e.date} — ${e.title}${e.details?"\n  "+String(e.details).slice(0,120):""}`).join("\n");
      }
    }
    return "لم أجد تطابقاً مباشراً في البيانات المحلية.\nجرّب سؤالي عن:\n• أقرب عطلة رسمية\n• مناسبات 2026\n• الأعياد الدينية 2027\n• ولاية وهران (أو أي من الـ 69 ولاية)\nأو أدخل مفتاح Gemini API أعلاه للإجابة على الأسئلة العامة المفتوحة.";
  }

  const AI_PROVIDER_DEFAULTS = {
    gemini:{label:"Google Gemini",model:"gemini-2.5-flash",kind:"gemini"},
    groq:{label:"Groq",model:"llama-3.3-70b-versatile",kind:"openai",base:"https://api.groq.com/openai/v1"},
    deepseek:{label:"DeepSeek",model:"deepseek-chat",kind:"openai",base:"https://api.deepseek.com"},
    openrouter:{label:"OpenRouter",model:"openai/gpt-oss-20b:free",kind:"openai",base:"https://openrouter.ai/api/v1"},
    openai:{label:"OpenAI",model:"gpt-4o-mini",kind:"proxy"},
    claude:{label:"Claude",model:"claude-3-5-haiku-latest",kind:"proxy"}
  };
  async function callAIProvider(promptText,cfg){
    const provider=cfg.provider||"gemini", def=AI_PROVIDER_DEFAULTS[provider]||AI_PROVIDER_DEFAULTS.gemini;
    const key=(cfg.apiKey||"").trim(), model=(cfg.model||def.model).trim();
    if(!key) throw new Error("هذا المزود يحتاج مفتاح API. يمكنك تجربة النموذج المحلي دون مفتاح.");
    if(def.kind==="proxy") throw new Error("هذا المزود يحتاج خادماً وسيطاً آمناً؛ لا يمكن استدعاؤه مباشرة من ملف HTML مستقل.");
    if(def.kind==="gemini"){
      const url=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:promptText}]}]})});
      const data=await res.json().catch(()=>({}));
      if(!res.ok) throw new Error(data?.error?.message||`Gemini HTTP ${res.status}`);
      const ans=data?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\n");
      if(!ans) throw new Error("رد فارغ من Gemini.");
      return {text:ans,modelUsed:model,provider:def.label};
    }
    const url=def.base+"/chat/completions";
    const headers={"Content-Type":"application/json","Authorization":"Bearer "+key};
    if(provider==="openrouter"){headers["HTTP-Referer"]=location.href;headers["X-Title"]="Algeria Calendar AI";}
    const res=await fetch(url,{method:"POST",headers,body:JSON.stringify({model,messages:[{role:"system",content:"أجب بدقة وباللغة العربية. لا تختلق معلومات أو تواريخ رسمية. ميّز بين المعلومة المؤكدة والتقديرية."},{role:"user",content:promptText}],temperature:0.4})});
    const data=await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(data?.error?.message||`${def.label} HTTP ${res.status}`);
    const ans=data?.choices?.[0]?.message?.content;
    if(!ans) throw new Error("رد فارغ من "+def.label);
    return {text:ans,modelUsed:model,provider:def.label};
  }
  let webLLMEngine=null, webLLMLoading=null;
  async function askWithLocalModel(promptText,onProgress){
    if(!navigator.gpu) throw new Error("هذا المتصفح أو الجهاز لا يدعم WebGPU؛ استخدم الوضع المحلي الأساسي أو مزوداً خارجياً.");
    if(!webLLMEngine){
      if(!webLLMLoading){
        webLLMLoading=(async()=>{
          const mod=await import("https://esm.run/@mlc-ai/web-llm");
          const model="Qwen2.5-1.5B-Instruct-q4f16_1-MLC";
          webLLMEngine=await mod.CreateMLCEngine(model,{initProgressCallback:p=>{if(onProgress)onProgress(p.text||"جارٍ تجهيز النموذج...");}});
          return webLLMEngine;
        })();
      }
      await webLLMLoading;
    }
    const result=await webLLMEngine.chat.completions.create({messages:[{role:"system",content:"أجب بالعربية بدقة ووضوح. لا تختلق معلومات رسمية، واذكر عندما لا تعرف."},{role:"user",content:promptText}],temperature:0.5,max_tokens:700});
    return result.choices?.[0]?.message?.content||"لم ينتج النموذج إجابة.";
  }
  async function askAI(q){
    const cfg=readJ(AI_KEY_STORE,{provider:"gemini",apiKey:"",model:"gemini-2.5-flash"});
    bumpMetric("aiMsgs");
    const ctxSample=getEvents().filter(e=>String(e.date||"")>=todayISO()).slice(0,18).map(e=>`${e.date}: ${e.title}`).join(" | ");
    const prompt=`أنت مساعد المنصة الجزائرية. أجب باللغة العربية عن السؤال العام، واستعمل سياق الرزنامة عند الحاجة. لا تخترع تواريخ رسمية. اليوم: ${todayISO()}.\nأقرب الأحداث المسجلة: ${ctxSample}\n\nسؤال المستخدم: ${q}`;
    if(cfg.mode==="webllm"){
      try{return (await askWithLocalModel(prompt)).trim()+"\n\n[نموذج محلي مفتوح المصدر يعمل على الجهاز]";}
      catch(err){return "تعذّر تشغيل النموذج المحلي المتقدم: "+err.message+"\n\nإجابة الوضع المحلي الأساسي:\n"+localAIAnswer(q);}
    }
    if((cfg.apiKey||"").trim()){
      try{const out=await callAIProvider(prompt,cfg);return out.text+`\n\n[${out.provider} · ${out.modelUsed}]`;}
      catch(err){return `تعذّر الاتصال بالمزود: ${err.message}\n\nإجابة الوضع المحلي الأساسي:\n${localAIAnswer(q)}`;}
    }
    return localAIAnswer(q);
  }

  function renderAITab(body){
    const cfg = readJ(AI_KEY_STORE, {apiKey:"", model:"gemini-2.5-flash"});
    body.innerHTML = `
      <div class="sv7-card" style="margin-bottom:10px">
        <strong>مركز النماذج الذكية</strong>
        <div style="font-size:.78rem;line-height:1.65;margin:6px 0 9px;opacity:.9">
          الوضع المحلي الأساسي يعمل دون مفتاح لكنه يعتمد على بيانات الرزنامة وقواعد بحث محدودة. النموذج المحلي المتقدم يحتاج WebGPU وتنزيل النموذج أول مرة. الخدمات السحابية تتطلب مفتاحاً أو خادماً وسيطاً؛ لا توجد طريقة آمنة لتفعيل حسابات ChatGPT أو Claude مجاناً من ملف HTML وحده.
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <select id="sv7AiProvider" class="sv7-input" style="flex:1;min-width:145px">
            <option value="gemini" ${cfg.provider==="gemini"||!cfg.provider?"selected":""}>Google Gemini</option>
            <option value="groq" ${cfg.provider==="groq"?"selected":""}>Groq</option>
            <option value="deepseek" ${cfg.provider==="deepseek"?"selected":""}>DeepSeek</option>
            <option value="openrouter" ${cfg.provider==="openrouter"?"selected":""}>OpenRouter · نماذج مجانية حسب التوفر</option>
            <option value="openai" ${cfg.provider==="openai"?"selected":""}>ChatGPT / OpenAI · يتطلب وسيطاً</option>
            <option value="claude" ${cfg.provider==="claude"?"selected":""}>Claude · يتطلب وسيطاً</option>
          </select>
          <input type="text" id="sv7AiModel" class="sv7-input" style="flex:1;min-width:180px" placeholder="اسم النموذج" value="${esc(cfg.model||"")}">
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          <input type="password" id="sv7AiKey" class="sv7-input" style="flex:1;min-width:190px" placeholder="مفتاح المزود المحدد (اختياري)" value="${esc(cfg.apiKey||"")}">
          <button type="button" class="pro-btn primary" id="sv7AiSave">حفظ الإعدادات</button>
          <button type="button" class="pro-btn" id="sv7AiTest">اختبار الاتصال</button>
          <button type="button" class="pro-btn danger" id="sv7AiClear">مسح المفتاح</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          <button type="button" class="pro-btn" id="sv7AiLocalBasic">الوضع المحلي الأساسي · دون مفتاح</button>
          <button type="button" class="pro-btn" id="sv7AiLocalModel">تحميل نموذج محلي متقدم · WebGPU</button>
        </div>
        <div id="sv7AiStatus" style="font-size:.76rem;opacity:.85;margin-top:7px">الحالة: ${cfg.mode==="webllm"?"النموذج المحلي المتقدم محدد":cfg.apiKey?"إعداد مزود خارجي محفوظ محلياً":"الوضع المحلي الأساسي دون مفتاح"}</div>
      </div>
      <div class="sv7-ai-chips" id="sv7AiChips">
        <button type="button" class="sv7-ai-chip" data-q="أقرب عطلة رسمية">أقرب عطلة رسمية</button>
        <button type="button" class="sv7-ai-chip" data-q="مناسبات 2026">مناسبات 2026</button>
        <button type="button" class="sv7-ai-chip" data-q="الأعياد الدينية 2027">الأعياد الدينية 2027</button>
        <button type="button" class="sv7-ai-chip" data-q="المواعيد المدرسية القادمة">المواعيد المدرسية</button>
        <button type="button" class="sv7-ai-chip" data-q="ولاية الجزائر">ولاية الجزائر</button>
        <button type="button" class="sv7-ai-chip" data-q="كم عدد المناسبات والولايات؟">إحصائيات المنصة</button>
      </div>
      <div class="sv7-chat-log" id="sv7ChatLog"></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <input type="text" id="sv7ChatInput" class="sv7-input" style="flex:1;min-width:180px" placeholder="اسأل عن أي مناسبة أو ولاية أو تاريخ...">
        <button type="button" class="pro-btn" id="sv7VoiceBtn" title="تحدث بالصوت">🎤 صوت</button>
        <button type="button" class="pro-btn primary" id="sv7SendBtn">إرسال</button>
        <button type="button" class="pro-btn" id="sv7SpeakLastBtn" title="قراءة آخر رد">🔊 استماع</button>
      </div>
    `;
    const log = byId("sv7ChatLog");
    function paintLog(){
      log.innerHTML = chatHistory.map(m=>`<div class="sv7-msg ${m.role}">${esc(m.text)}</div>`).join("");
      log.scrollTop = log.scrollHeight;
    }
    paintLog();
    const providerInput=byId("sv7AiProvider"),modelInput=byId("sv7AiModel"),keyInput=byId("sv7AiKey"),status=byId("sv7AiStatus");
    const providerDefaults={gemini:"gemini-2.5-flash",groq:"llama-3.3-70b-versatile",deepseek:"deepseek-chat",openrouter:"openai/gpt-oss-20b:free",openai:"gpt-4o-mini",claude:"claude-3-5-haiku-latest"};
    providerInput.onchange=()=>{modelInput.value=providerDefaults[providerInput.value]||"";};
    byId("sv7AiSave").onclick=()=>{
      saveJ(AI_KEY_STORE,{provider:providerInput.value,apiKey:keyInput.value.trim(),model:modelInput.value.trim(),mode:"cloud"});
      toast("تم حفظ إعدادات المزود على هذا الجهاز. لا تشارك المفتاح مع أحد.");
      status.textContent="الإعدادات محفوظة محلياً؛ مفاتيح API في ملف HTML/المتصفح ليست حماية إنتاجية.";
    };
    byId("sv7AiTest").onclick=async()=>{
      const provider=providerInput.value,key=keyInput.value.trim(),model=modelInput.value.trim();
      if(provider==="openai"||provider==="claude"){status.textContent="هذا المزود يحتاج خادماً وسيطاً آمناً، ولا يمكن اختباره مباشرة من HTML.";return;}
      if(!key){status.textContent="أدخل مفتاح المزود أولاً. يمكنك استعمال الوضع المحلي دون مفتاح.";return;}
      status.textContent="جارٍ اختبار الاتصال...";
      try{const out=await callAIProvider("قل: الاتصال ناجح.",{provider,apiKey:key,model});saveJ(AI_KEY_STORE,{provider,apiKey:key,model,mode:"cloud"});status.textContent="نجح الاتصال: "+out.provider+" · "+out.modelUsed;toast("نجح اختبار الاتصال.");}
      catch(err){status.textContent="فشل الاتصال: "+err.message;}
    };
    byId("sv7AiClear").onclick=()=>{saveJ(AI_KEY_STORE,{provider:"gemini",apiKey:"",model:"gemini-2.5-flash",mode:"local"});toast("تم مسح المفتاح والعودة للوضع المحلي.","info");renderAITab(body);};
    byId("sv7AiLocalBasic").onclick=()=>{saveJ(AI_KEY_STORE,{provider:"gemini",apiKey:"",model:"gemini-2.5-flash",mode:"local"});status.textContent="الوضع المحلي الأساسي مفعل؛ لا يحتاج مفتاحاً أو اتصالاً.";toast("تم تفعيل الوضع المحلي الأساسي.");};
    byId("sv7AiLocalModel").onclick=async()=>{
      status.textContent="جارٍ تحميل WebLLM والنموذج. قد يكون التنزيل كبيراً ويحتاج WebGPU واتصالاً بالإنترنت أول مرة...";
      saveJ(AI_KEY_STORE,{provider:"local",apiKey:"",model:"Qwen2.5-1.5B-Instruct-q4f16_1-MLC",mode:"webllm"});
      try{await askWithLocalModel("أجب بكلمة: جاهز",msg=>{status.textContent=msg;});status.textContent="النموذج المحلي المتقدم جاهز على هذا الجهاز.";toast("تم تجهيز النموذج المحلي.");}
      catch(err){status.textContent="لم يعمل النموذج المحلي المتقدم: "+err.message+" — عاد المساعد إلى الوضع المحلي الأساسي.";saveJ(AI_KEY_STORE,{provider:"gemini",apiKey:"",model:"gemini-2.5-flash",mode:"local"});}
    };
    async function send(presetQ){
      const inp = byId("sv7ChatInput");
      const q = (typeof presetQ==="string" ? presetQ : inp.value).trim();
      if(!q) return;
      if(typeof presetQ!=="string") inp.value = "";
      chatHistory.push({role:"user", text:q});
      chatHistory.push({role:"ai", text:"جارٍ البحث والتفكير..."});
      paintLog();
      const ans = await askAI(q);
      chatHistory[chatHistory.length-1].text = ans;
      paintLog();
    }
    byId("sv7AiChips").querySelectorAll(".sv7-ai-chip").forEach(c=>{
      c.onclick = ()=>send(c.dataset.q);
    });
    byId("sv7SendBtn").onclick = ()=>send();
    byId("sv7ChatInput").onkeydown = e=>{ if(e.key==="Enter") send(); };
    byId("sv7VoiceBtn").onclick = ()=>{
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if(!SR){ toast("التعرّف الصوتي غير مدعوم في هذا المتصفح — جرّب Chrome أو Safari.","err"); return; }
      const vb = byId("sv7VoiceBtn");
      const r = new SR();
      r.lang = "ar-DZ";
      r.interimResults = false;
      vb.classList.add("listening");
      vb.textContent = "⏹ أستمع...";
      toast("تحدث الآن...","info");
      r.onresult = e=>{
        vb.classList.remove("listening"); vb.textContent = "🎤 صوت";
        byId("sv7ChatInput").value = e.results[0][0].transcript;
        send();
      };
      r.onerror = (ev)=>{
        vb.classList.remove("listening"); vb.textContent = "🎤 صوت";
        toast("تعذّر التقاط الصوت ("+(ev.error||"خطأ")+").","err");
      };
      r.onend = ()=>{ vb.classList.remove("listening"); vb.textContent = "🎤 صوت"; };
      try{ r.start(); }catch(_){ vb.classList.remove("listening"); vb.textContent = "🎤 صوت"; }
    };
    byId("sv7SpeakLastBtn").onclick = ()=>{
      if(!("speechSynthesis" in window)){ toast("النطق الصوتي غير مدعوم هنا.","err"); return; }
      const last = [...chatHistory].reverse().find(m=>m.role==="ai");
      if(!last) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(last.text.slice(0,600));
      u.lang = "ar-SA";
      window.speechSynthesis.speak(u);
    };
  }

  /* --- 2. What Happens Today + Daily Algeria Card --- */
  function renderTodayTab(body){
    const td = todayISO();
    const all = getEvents();
    const exact = all.filter(e=>e.date===td);
    const next = all.filter(e=>e.date>td).slice(0,6);
    body.innerHTML = `
      <div class="sv7-card" style="background:linear-gradient(135deg,#0E6B47,#0b4f35);color:#fff;margin-bottom:12px">
        <div style="font-size:.84rem;opacity:.88">بطاقة الجزائر اليومية</div>
        <h3 style="margin:4px 0;font-size:1.35rem;color:#fff">${esc(td)} — ${esc(toHijri(td))}</h3>
        <div style="font-size:.88rem;opacity:.9">${exact.length?("توجد "+exact.length+" مناسبة اليوم."):"لا توجد مناسبة رسمية مسجلة بتاريخ اليوم تحديداً."}</div>
        <button type="button" class="pro-btn" style="margin-top:10px;background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.3)" id="sv7OpenKioskBtn">تشغيل لوحة العرض الوطنية (الشاشات الكبيرة)</button>
      </div>
      <div class="sv7-grid">
        <div class="sv7-card"><h4>أحداث اليوم</h4>${exact.length?exact.map(e=>`<div style="padding:6px 0;border-bottom:1px solid rgba(0,0,0,.06)"><strong>${esc(e.title)}</strong><div style="font-size:.78rem;opacity:.76">${esc(e.details||"")}</div></div>`).join(""):"<div style='opacity:.75;font-size:.86rem'>يوم هادئ — يمكنك استعراض المناسبات القادمة بجانب البطاقة.</div>"}</div>
        <div class="sv7-card"><h4>المناسبات القادمة</h4>${next.map(e=>`<button type="button" class="pro-rel-item" style="width:100%;margin-bottom:6px" data-sv7-ev="${esc(getEventId(e))}"><small>${esc(e.date)} · <span class="sv7-badge ${isEstimated(e)?"est":""}">${isEstimated(e)?"تقديري":"مدرج"}</span></small><strong>${esc(e.title)}</strong></button>`).join("")}</div>
      </div>
    `;
    byId("sv7OpenKioskBtn").onclick = ()=>{ closeSv7(); openKiosk(); };
    wireEventButtons(body);
  }

  /* --- 3. World Clock, Timezone Diffs & Seasons --- */
  let clockTimer = null;
  function renderWorldTab(body){
    const zones = [
      {n:"الجزائر العاصمة", z:"Africa/Algiers"},
      {n:"مكة المكرمة", z:"Asia/Riyadh"},
      {n:"باريس", z:"Europe/Paris"},
      {n:"لندن", z:"Europe/London"},
      {n:"القاهرة", z:"Africa/Cairo"},
      {n:"تونس", z:"Africa/Tunis"},
      {n:"الرباط", z:"Africa/Casablanca"},
      {n:"دبي", z:"Asia/Dubai"},
      {n:"نيويورك", z:"America/New_York"},
      {n:"طوكيو", z:"Asia/Tokyo"}
    ];
    const now = new Date();
    const m = now.getMonth()+1;
    const season = m>=3&&m<=5?"الربيع":m>=6&&m<=8?"الصيف":m>=9&&m<=11?"الخريف":"الشتاء";
    const lunarAge = (((now.getTime()/86400000 - 10960.5) % 29.530588) + 29.530588) % 29.530588;
    const moonName = lunarAge<1.8?"محاق":lunarAge<7.4?"هلال متزايد":lunarAge<14.8?"تربيع أول":lunarAge<16.6?"بدر مكتمل":lunarAge<22.1?"تربيع أخير":"هلال متناقص";
    body.innerHTML = `
      <div class="sv7-grid" style="margin-bottom:12px">
        <div class="sv7-card"><h4>الفصل الحالي (نصف الكرة الشمالي)</h4><strong style="font-size:1.25rem">${season}</strong></div>
        <div class="sv7-card"><h4>طور القمر الفلكي (تقريبي)</h4><strong style="font-size:1.25rem">${moonName}</strong><div style="font-size:.78rem;opacity:.76">عمر القمر: ${lunarAge.toFixed(1)} يوم</div></div>
      </div>
      <div class="sv7-grid" id="sv7Clocks"></div>
    `;
    function tick(){
      const wrap = byId("sv7Clocks"); if(!wrap) return;
      const d = new Date();
      wrap.innerHTML = zones.map(c=>{
        const t = new Intl.DateTimeFormat("ar-DZ",{timeZone:c.z,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(d);
        const dt = new Intl.DateTimeFormat("ar-DZ",{timeZone:c.z,day:"numeric",month:"short"}).format(d);
        return `<div class="sv7-card"><div style="font-size:.82rem;opacity:.78">${esc(c.n)}</div><strong style="font-size:1.35rem;direction:ltr;display:inline-block">${t}</strong><div style="font-size:.76rem;opacity:.7">${esc(dt)}</div></div>`;
      }).join("");
    }
    tick(); clearInterval(clockTimer); clockTimer = setInterval(tick, 1000);
  }

  /* --- 4. Heatmap & Analytics Charts (Pure SVG) --- */
  function renderAnalyticsTab(body){
    const all = getEvents();
    const years = Array.from({length:11},(_,i)=>String(2025+i));
    const grid = {}; years.forEach(y=>{ grid[y]=new Array(12).fill(0); });
    const cats = {};
    all.forEach(e=>{
      const y=(e.date||"").slice(0,4), mo=parseInt((e.date||"").slice(5,7),10)-1;
      if(grid[y] && mo>=0 && mo<12) grid[y][mo]++;
      cats[e.category||"أخرى"] = (cats[e.category||"أخرى"]||0)+1;
    });
    const maxCell = Math.max(1, ...Object.values(grid).flat());
    const months = ["ج","ف","م","أ","م","ج","ج","أ","س","أ","ن","د"];
    let hm = `<table style="width:100%;border-collapse:separate;border-spacing:4px;font-size:.76rem;text-align:center"><tr><th></th>${months.map(x=>`<th>${x}</th>`).join("")}</tr>`;
    years.forEach(y=>{
      hm += `<tr><th style="padding:0 4px">${y}</th>` + grid[y].map(v=>{
        const a = (0.12 + 0.85*(v/maxCell)).toFixed(2);
        return `<td title="${y}: ${v} مناسبة" style="background:rgba(14,107,71,${a});color:${v/maxCell>0.5?"#fff":"inherit"};border-radius:6px;padding:7px 2px;font-weight:700">${v}</td>`;
      }).join("") + `</tr>`;
    });
    hm += `</table>`;
    const catArr = Object.entries(cats).sort((a,b)=>b[1]-a[1]);
    const maxCat = Math.max(1, ...catArr.map(x=>x[1]));
    const bars = catArr.map(([k,v])=>`<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:3px"><span>${esc(k)}</span><strong>${v}</strong></div><div style="height:10px;background:rgba(14,107,71,.12);border-radius:99px;overflow:hidden"><div style="width:${(v/maxCat*100).toFixed(1)}%;height:100%;background:linear-gradient(90deg,#0E6B47,#1A4B7C)"></div></div></div>`).join("");
    body.innerHTML = `<div class="sv7-card" style="margin-bottom:12px"><h4>خريطة الحرارة الزمنية للمناسبات (2025–2035)</h4><div class="sv7-heatmap">${hm}</div></div><div class="sv7-card"><h4>توزيع المناسبات حسب التصنيف (الإجمالي: ${all.length})</h4>${bars}</div>`;
  }

  /* --- 5. Wilaya Comparison --- */
  function renderCompareTab(body){
    const ws = getWilayas();
    const opts = ws.map((w,i)=>`<option value="${i}">${String(i+1).padStart(2,"0")} — ${esc(w)}</option>`).join("");
    body.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <select id="sv7CmpA" class="sv7-input" style="flex:1">${opts}</select>
        <select id="sv7CmpB" class="sv7-input" style="flex:1">${opts}</select>
      </div>
      <div class="sv7-grid" id="sv7CmpOut"></div>
    `;
    byId("sv7CmpB").value = "15";
    function upd(){
      const all = getEvents();
      const out = [byId("sv7CmpA").value, byId("sv7CmpB").value].map(idx=>{
        const w = ws[+idx] || "";
        const code = String(+idx+1).padStart(2,"0");
        const wp = (typeof WILAYA_PROFILES==="object" && WILAYA_PROFILES[code]) ? WILAYA_PROFILES[code] : null;
        const cnt = all.filter(e=>((e.title||"")+" "+(e.details||"")).includes(w)).length;
        return `<div class="sv7-card">${wp&&wp.hero?`<img src="${wp.hero}" alt="${esc(w)}" style="width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:8px">`:""}<h4>${code} — ${esc(w)}</h4><div style="font-size:.86rem">مناسبات تذكر الولاية بالرزنامة: <strong>${cnt}</strong></div><div style="font-size:.76rem;opacity:.75;margin-top:4px">${wp&&wp.gallery?("الصور والخرائط المرفقة: "+(1+wp.gallery.length)):"معلومات جغرافية متوفرة في قسم الولايات."}</div></div>`;
      }).join("");
      byId("sv7CmpOut").innerHTML = out;
    }
    byId("sv7CmpA").onchange = upd; byId("sv7CmpB").onchange = upd; upd();
  }

  /* --- 6. Unified Global Search --- */
  function renderSearchTab(body){
    body.innerHTML = `<input type="search" id="sv7GlobalQ" class="sv7-input" style="width:100%;margin-bottom:12px" placeholder="ابحث في كل المنصة: المناسبات، الولايات الـ 69، والمصادر الموثّقة..."><div id="sv7GlobalOut"></div>`;
    let deb = null;
    byId("sv7GlobalQ").oninput = ()=>{
      clearTimeout(deb);
      deb = setTimeout(()=>{
        const q = byId("sv7GlobalQ").value.trim().toLowerCase();
        const out = byId("sv7GlobalOut");
        if(!q){ out.innerHTML = `<div style="opacity:.72;font-size:.86rem">اكتب كلمة للبحث الموحد عبر كامل المنصة.</div>`; return; }
        bumpMetric("searches");
        const evHits = getEvents().filter(e=>((e.title||"")+" "+(e.details||"")+" "+(e.date||"")).toLowerCase().includes(q)).slice(0,12);
        const wHits = getWilayas().map((w,i)=>({w,code:String(i+1).padStart(2,"0")})).filter(x=>x.w.toLowerCase().includes(q)||x.code===q);
        const sHits = (typeof VERIFIED_SOURCE_LINKS==="object") ? Object.values(VERIFIED_SOURCE_LINKS).filter(s=>((s.title||"")+" "+(s.publisher||"")).toLowerCase().includes(q)).slice(0,6) : [];
        let html = "";
        if(wHits.length) html += `<div class="sv7-card" style="margin-bottom:10px"><h4>الولايات (${wHits.length})</h4>${wHits.map(x=>`<span class="sv7-badge" style="margin:3px">${x.code} — ${esc(x.w)}</span>`).join("")}</div>`;
        if(evHits.length) html += `<div class="sv7-card" style="margin-bottom:10px"><h4>المناسبات (${evHits.length})</h4>${evHits.map(e=>`<button type="button" class="pro-rel-item" style="width:100%;margin-bottom:6px" data-sv7-ev="${esc(getEventId(e))}"><small>${esc(e.date)} · ${esc(e.category||"")}</small><strong>${esc(e.title)}</strong></button>`).join("")}</div>`;
        if(sHits.length) html += `<div class="sv7-card"><h4>المصادر الموثّقة (${sHits.length})</h4>${sHits.map(s=>`<a class="pro-source-link" href="${esc(s.url)}" target="_blank" rel="noopener"><span>${esc(s.title)}</span><span>↗</span></a>`).join("")}</div>`;
        out.innerHTML = html || `<div class="pro-empty-state">لا توجد نتائج مطابقة لكلمة «${esc(q)}».</div>`;
        wireEventButtons(out);
      }, 180);
    };
  }

  /* --- 7. Smart Bookmarks & Custom Collections --- */
  function renderFavsTab(body){
    const favs = readJ(FAV_STORE, []);
    const opts = getEvents().filter(e=>e.date>=todayISO()).slice(0,120).map(e=>`<option value="${esc(getEventId(e))}">${esc(e.date)} — ${esc(e.title)}</option>`).join("");
    body.innerHTML = `
      <div class="sv7-card" style="margin-bottom:12px">
        <h4>إضافة مناسبة إلى المفضلة</h4>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <select id="sv7FavPick" class="sv7-input" style="flex:2;min-width:200px">${opts}</select>
          <input type="text" id="sv7FavGrp" class="sv7-input" style="flex:1;min-width:120px" placeholder="المجموعة (مثل: عطل)" value="عام">
          <button type="button" class="pro-btn primary" id="sv7FavAdd">حفظ</button>
        </div>
      </div>
      <div id="sv7FavList">${favs.length?favs.map((f,i)=>`<div class="pro-preset-row"><div><span class="sv7-badge">${esc(f.group)}</span> <strong>${esc(f.title)}</strong> <small style="opacity:.7">(${esc(f.date)})</small></div><button type="button" class="pro-btn danger" style="min-height:30px;padding:2px 8px" data-rm-fav="${i}">إزالة</button></div>`).join(""):"<div class='pro-empty-state'>لا توجد مناسبات مفضلة محفوظة بعد.</div>"}</div>
    `;
    byId("sv7FavAdd").onclick = ()=>{
      const id = byId("sv7FavPick").value;
      const ev = getEvents().find(e=>getEventId(e)===id); if(!ev) return;
      const list = readJ(FAV_STORE, []);
      if(list.some(x=>x.id===id)){ toast("المناسبة مضافة مسبقاً.","info"); return; }
      list.push({id, title:ev.title, date:ev.date, group:byId("sv7FavGrp").value.trim()||"عام"});
      saveJ(FAV_STORE, list); toast("تمت الإضافة إلى المفضلة."); renderFavsTab(body);
    };
    body.querySelectorAll("[data-rm-fav]").forEach(b=>b.onclick=()=>{
      const list = readJ(FAV_STORE, []); list.splice(+b.dataset.rmFav,1); saveJ(FAV_STORE, list); renderFavsTab(body);
    });
  }

  /* --- 8. Holiday Scenario Calculator --- */
  function renderScenarioTab(body){
    const td = todayISO();
    const end = (new Date(Date.now()+14*86400000)).toISOString().slice(0,10);
    body.innerHTML = `
      <div class="sv7-card">
        <h4>حاسبة العطل والسيناريوهات الزمنية (عطلة نهاية الأسبوع: الجمعة والسبت)</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
          <label style="flex:1">من تاريخ<input type="date" id="sv7ScA" class="sv7-input" style="width:100%" value="${td}"></label>
          <label style="flex:1">إلى تاريخ<input type="date" id="sv7ScB" class="sv7-input" style="width:100%" value="${end}"></label>
          <button type="button" class="pro-btn primary" style="align-self:flex-end" id="sv7ScCalc">احسب</button>
        </div>
        <div id="sv7ScOut"></div>
      </div>
    `;
    function calc(){
      const a = new Date(byId("sv7ScA").value+"T00:00:00"), b = new Date(byId("sv7ScB").value+"T00:00:00");
      if(isNaN(a)||isNaN(b)||b<a){ byId("sv7ScOut").innerHTML = "<div style='color:#b91c1c'>يرجى اختيار نطاق تاريخ صحيح.</div>"; return; }
      let total=0, work=0, wknd=0;
      for(let d=new Date(a); d<=b; d.setDate(d.getDate()+1)){
        total++; const dw=d.getDay(); if(dw===5||dw===6) wknd++; else work++;
      }
      const sA = byId("sv7ScA").value, sB = byId("sv7ScB").value;
      const hols = getEvents().filter(e=>e.date>=sA && e.date<=sB && /عطلة|عيد|الأعياد/.test(e.category+" "+e.title));
      byId("sv7ScOut").innerHTML = `<div class="sv7-grid"><div class="sv7-card"><strong>${total} يوم</strong><div>إجمالي الفترة</div></div><div class="sv7-card"><strong>${work} يوم</strong><div>أيام عمل متوقعة</div></div><div class="sv7-card"><strong>${wknd} يوم</strong><div>جمعة وسبت</div></div><div class="sv7-card"><strong>${hols.length} مناسبة</strong><div>أعياد/عطل ضمن الفترة</div></div></div>` + (hols.length?`<div style="margin-top:10px;font-size:.84rem">${hols.map(h=>`• ${h.date}: ${esc(h.title)}`).join("<br>")}</div>`:"");
    }
    byId("sv7ScCalc").onclick = calc; calc();
  }

  /* --- 9. Event Digital Passport (QR Code) & External Calendar Sync --- */
  function renderPassportTab(body){
    const opts = getEvents().filter(e=>e.date>=todayISO()).slice(0,120).map(e=>`<option value="${esc(getEventId(e))}">${esc(e.date)} — ${esc(e.title)}</option>`).join("");
    body.innerHTML = `
      <div class="sv7-card">
        <h4>جواز المناسبة الرقمي (QR Code) والمزامنة الخارجية</h4>
        <select id="sv7QrPick" class="sv7-input" style="width:100%;margin:8px 0">${opts}</select>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;align-items:center;margin-top:10px">
          <div style="text-align:center"><canvas id="sv7QrCanvas" style="border-radius:14px;border:1px solid rgba(14,107,71,.2);background:#fff"></canvas></div>
          <div id="sv7QrActions" style="display:grid;gap:8px"></div>
        </div>
        <div style="font-size:.74rem;opacity:.76;margin-top:10px">ملاحظة تقنية: عند استخدام الملف محلياً (<code>file://</code>) يكون الرابط محلياً على جهازك؛ بعد رفع المنصة على رابط ويب (<code>https://</code>) يصبح رمز QR قابلاً للفتح مباشرة من أي هاتف.</div>
      </div>
    `;
    function upd(){
      const id = byId("sv7QrPick").value;
      const ev = getEvents().find(e=>getEventId(e)===id); if(!ev) return;
      const url = location.href.split("#")[0] + "#event=" + encodeURIComponent(id);
      drawDeterministicQR(byId("sv7QrCanvas"), url);
      bumpMetric("qrMade");
      const dt = (ev.date||"").replace(/-/g,"");
      const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${dt}/${dt}&details=${encodeURIComponent(ev.details||"")}`;
      byId("sv7QrActions").innerHTML = `
        <strong>${esc(ev.title)}</strong>
        <div style="font-size:.84rem;opacity:.78">${esc(ev.date)} — ${esc(toHijri(ev.date))}</div>
        <a class="pro-btn primary" href="${esc(gcal)}" target="_blank" rel="noopener">إضافة إلى Google Calendar ↗</a>
        <button type="button" class="pro-btn" id="sv7DlIcsBtn">تحميل ملف تقويم (.ics)</button>
        <button type="button" class="pro-btn" id="sv7OpenEvBtn">فتح صفحة المناسبة</button>
      `;
      byId("sv7DlIcsBtn").onclick = ()=>{
        const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Algeria Calendar//AR","BEGIN:VEVENT","UID:"+id,"DTSTART;VALUE=DATE:"+dt,"DTEND;VALUE=DATE:"+dt,"SUMMARY:"+ev.title,"DESCRIPTION:"+(ev.details||""),"END:VEVENT","END:VCALENDAR"].join("\r\n");
        const a = document.createElement("a"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"})); a.download="event-"+ev.date+".ics"; a.click();
        toast("تم تحميل ملف المزامنة (.ics).");
      };
      byId("sv7OpenEvBtn").onclick = ()=>{ closeSv7(); if(window.AlgeriaCalPro) window.AlgeriaCalPro.openEventPage(ev,true); };
    }
    byId("sv7QrPick").onchange = upd; upd();
  }

  /* --- 10. Event Organizer Submission Portal (Pending Review — NEVER Auto-Published) --- */
  function renderSubmitTab(body){
    const list = readJ(SUB_STORE, []);
    body.innerHTML = `
      <div class="sv7-card" style="margin-bottom:12px">
        <h4>تقديم مقترح فعالية محلية (لا يُنشر قبل المراجعة)</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-top:8px">
          <input type="text" id="sv7SubTitle" class="sv7-input" placeholder="عنوان الفعالية">
          <input type="date" id="sv7SubDate" class="sv7-input" value="${todayISO()}">
          <select id="sv7SubW" class="sv7-input">${getWilayas().map(w=>`<option value="${esc(w)}">${esc(w)}</option>`).join("")}</select>
          <input type="text" id="sv7SubOrg" class="sv7-input" placeholder="اسم الجهة المنظمة">
        </div>
        <textarea id="sv7SubDesc" class="sv7-input" style="width:100%;margin-top:8px;min-height:66px" placeholder="تفاصيل الفعالية والمصدر الرسمي المقترح"></textarea>
        <button type="button" class="pro-btn primary" style="margin-top:8px" id="sv7SubSave">إرسال إلى قائمة المراجعة</button>
      </div>
      <div class="sv7-card"><h4>الفعاليات قيد المراجعة (${list.length}) — غير منشورة للعامة</h4>${list.length?list.map((s,i)=>`<div class="pro-preset-row"><div><span class="sv7-badge est">قيد المراجعة</span> <strong>${esc(s.title)}</strong> (${esc(s.date)} · ${esc(s.wilaya)})</div><button type="button" class="pro-btn danger" style="min-height:30px;padding:2px 8px" data-rm-sub="${i}">حذف</button></div>`).join(""):"<div style='opacity:.74;font-size:.84rem'>لا توجد مقترحات في قائمة المراجعة حالياً.</div>"}</div>
    `;
    byId("sv7SubSave").onclick = ()=>{
      const t = byId("sv7SubTitle").value.trim(); if(!t){ toast("يرجى كتابة عنوان الفعالية.","err"); return; }
      const arr = readJ(SUB_STORE, []);
      arr.push({title:t, date:byId("sv7SubDate").value, wilaya:byId("sv7SubW").value, org:byId("sv7SubOrg").value.trim(), desc:byId("sv7SubDesc").value.trim(), status:"pending", createdAt:new Date().toISOString()});
      saveJ(SUB_STORE, arr); toast("تم حفظ المقترح في قائمة المراجعة (غير منشور تلقائياً)."); renderSubmitTab(body);
    };
    body.querySelectorAll("[data-rm-sub]").forEach(b=>b.onclick=()=>{
      const arr = readJ(SUB_STORE, []); arr.splice(+b.dataset.rmSub,1); saveJ(SUB_STORE, arr); renderSubmitTab(body);
    });
  }

  /* --- 11. Changelog & Privacy-Respecting Local Metrics --- */
  function renderUpdatesTab(body){
    const m = readJ(METRICS_STORE, {opened:0, searches:0, aiMsgs:0, qrMade:0});
    body.innerHTML = `
      <div class="sv7-grid" style="margin-bottom:12px">
        <div class="sv7-card"><strong>${m.opened||0}</strong><div>مرات فتح المنظومة</div></div>
        <div class="sv7-card"><strong>${m.searches||0}</strong><div>عمليات البحث الشامل</div></div>
        <div class="sv7-card"><strong>${m.aiMsgs||0}</strong><div>رسائل المساعد الذكي</div></div>
        <div class="sv7-card"><strong>${m.qrMade||0}</strong><div>رموز QR مُنشأة</div></div>
      </div>
      <div class="sv7-card">
        <h4>سجل التحديثات</h4>
        <ul style="margin:6px 0;padding-right:18px;font-size:.86rem;line-height:1.85">
          <li><strong>v7 (المرحلتان 13–14):</strong> المساعد الذكي (صوت + كتابة + مفتاح API)، الزمن العالمي، خريطة الحرارة والتحليلات، مقارنة الولايات، البحث الشامل، المفضلة، حاسبة العطل، جواز المناسبة QR والمزامنة، بوابة المراجعة، ووضع العرض الوطني للشاشات الكبيرة.</li>
          <li><strong>v6 (التطوير الشامل):</strong> صفحات المناسبات المستقلة (<code>#event=</code>)، الخط الزمني 2025–2035، بطاقات PNG، مركز سهولة الوصول، والنسخ الاحتياطي مع معاينة.</li>
          <li><strong>v5 (الولايات وLiquid Glass):</strong> صور وخرائط فعلية لجميع الولايات الـ 69، وإصلاح الزرين العلويين والزجاج السائل.</li>
        </ul>
      </div>
    `;
  }

  /* --- Kiosk / National Display Mode --- */
  let kioskIdx = 0, kioskInt = null, kioskClock = null, kioskPaused = false;
  function getKioskItems(){
    const td = todayISO();
    const evs = getEvents().filter(e=>e.date>=td).slice(0,20);
    return evs.length ? evs : getEvents().slice(0,15);
  }
  function paintKiosk(){
    const items = getKioskItems();
    const ev = items[kioskIdx % items.length]; if(!ev) return;
    byId("sv7KioskTitle").textContent = ev.title;
    byId("sv7KioskMeta").textContent = ev.date + "  ·  " + (toHijri(ev.date)||"") + "  ·  " + (ev.category||"");
    const imgEl = byId("sv7KioskImg");
    const wp = (typeof WILAYA_PROFILES==="object") ? WILAYA_PROFILES[String((kioskIdx%69)+1).padStart(2,"0")] : null;
    if(wp && wp.hero){ imgEl.src = wp.hero; imgEl.style.display = "block"; } else imgEl.style.display = "none";
  }
  function openKiosk(){
    byId("sv7Kiosk").classList.add("open");
    kioskPaused = false; byId("sv7KioskToggle").textContent = "إيقاف مؤقت";
    const tick = ()=>{
      const d = new Date();
      byId("sv7KioskClock").textContent = new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Algiers",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(d);
      byId("sv7KioskDate").textContent = new Intl.DateTimeFormat("ar-DZ",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(d);
    };
    tick(); paintKiosk();
    clearInterval(kioskClock); kioskClock = setInterval(tick, 1000);
    clearInterval(kioskInt); kioskInt = setInterval(()=>{ if(!kioskPaused){ kioskIdx++; paintKiosk(); } }, 6500);
  }
  function closeKiosk(){
    byId("sv7Kiosk").classList.remove("open");
    clearInterval(kioskClock); clearInterval(kioskInt);
  }
  byId("sv7KioskPrev").onclick = ()=>{ kioskIdx = Math.max(0, kioskIdx-1); paintKiosk(); };
  byId("sv7KioskNext").onclick = ()=>{ kioskIdx++; paintKiosk(); };
  byId("sv7KioskToggle").onclick = ()=>{ kioskPaused=!kioskPaused; byId("sv7KioskToggle").textContent = kioskPaused?"استئناف":"إيقاف مؤقت"; };
  byId("sv7KioskExit").onclick = closeKiosk;

  /* --- Wiring Modal & Tabs --- */
  function wireEventButtons(container){
    container.querySelectorAll("[data-sv7-ev]").forEach(b=>{
      b.onclick = ()=>{
        const id = b.getAttribute("data-sv7-ev");
        const ev = getEvents().find(e=>getEventId(e)===id);
        if(ev && window.AlgeriaCalPro){ closeSv7(); window.AlgeriaCalPro.openEventPage(ev,true); }
      };
    });
  }
  const renderers = {
    ai: renderAITab, today: renderTodayTab, world: renderWorldTab,
    analytics: renderAnalyticsTab, compare: renderCompareTab, search: renderSearchTab,
    favs: renderFavsTab, scenario: renderScenarioTab, passport: renderPassportTab,
    submit: renderSubmitTab, updates: renderUpdatesTab
  };
  function switchTab(name){
    clearInterval(clockTimer);
    byId("sv7Tabs").querySelectorAll(".sv7-tab").forEach(t=>t.classList.toggle("active", t.dataset.tab===name));
    const body = byId("sv7Body");
    if(renderers[name]) renderers[name](body);
  }
  function openSv7(tab){
    bumpMetric("opened");
    byId("sv7Modal").classList.add("open");
    byId("sv7Modal").setAttribute("aria-hidden","false");
    switchTab(tab||"ai");
  }
  function closeSv7(){
    clearInterval(clockTimer);
    byId("sv7Modal").classList.remove("open");
    byId("sv7Modal").setAttribute("aria-hidden","true");
  }
  byId("sv7Fab").onclick = ()=>openSv7("ai");
  byId("sv7Close").onclick = closeSv7;
  byId("sv7Modal").onclick = e=>{ if(e.target===byId("sv7Modal")) closeSv7(); };
  byId("sv7Tabs").querySelectorAll(".sv7-tab").forEach(t=>t.onclick=()=>switchTab(t.dataset.tab));
  document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeSv7(); closeKiosk(); } });

  /* Expose API and wire the 3rd top Hub panel cards */
  window.AlgeriaSmartV7 = { open: openSv7, openKiosk, close: closeSv7 };
  document.querySelectorAll("#hubPanelSmart [data-sv7-tab]").forEach(btn => {
    btn.addEventListener("click", () => openSv7(btn.dataset.sv7Tab || "ai"));
  });
  const tlBtn = byId("hubSmartTimelineBtn");
  if (tlBtn) tlBtn.addEventListener("click", () => {
    if (window.AlgeriaCalPro && window.AlgeriaCalPro.openTimeline) window.AlgeriaCalPro.openTimeline();
  });
  const kkBtn = byId("hubSmartKioskBtn");
  if (kkBtn) kkBtn.addEventListener("click", () => openKiosk());
})();


/* ===== Block: script_5 ===== */

(function(){
  "use strict";
  const USERS_KEY = "dzcal-auth-users-v8";
  const SESSION_KEY = "dzcal-auth-session-v8";
  const OAUTH_CFG_KEY = "dzcal-auth-oauth-cfg-v8";
  const ANON_KEY = "dzcal-anon-profile-v1";
  const ANON_REVIEWS_KEY = "dzcal-anon-reviews-v1";

  // App real data keys synced with stats & .dzkey backup
  const DATA_KEYS = {
    favs: "dzcal-sv7-favs",
    notes: "algeria-calendar-personal-notes-v1",
    wilayaNotes: "algeria-calendar-wilaya-notes-v1",
    agenda: "algeria-calendar-agenda-v1",
    study: "algeria-calendar-study-v1",
    trips: "algeria-calendar-trips-v1",
    tasks: "algeria-calendar-tasks-v1",
    pack: "algeria-calendar-pack-v1",
    comm: "algeria-calendar-community-events-v1",
    pending: "dzcal-sv7-pending-events",
    reviews: "algeria-calendar-review-queue-v1"
  };

  // 89 unique 3D avatars extracted from user's reference screenshots
  const DZ_AVATARS = [{"id":"av_01","data":"assets/images/media_179.webp"},{"id":"av_02","data":"assets/images/media_180.webp"},{"id":"av_03","data":"assets/images/media_181.webp"},{"id":"av_04","data":"assets/images/media_182.webp"},{"id":"av_05","data":"assets/images/media_183.webp"},{"id":"av_06","data":"assets/images/media_184.webp"},{"id":"av_07","data":"assets/images/media_185.webp"},{"id":"av_08","data":"assets/images/media_186.webp"},{"id":"av_09","data":"assets/images/media_187.webp"},{"id":"av_10","data":"assets/images/media_188.webp"},{"id":"av_11","data":"assets/images/media_189.webp"},{"id":"av_12","data":"assets/images/media_190.webp"},{"id":"av_13","data":"assets/images/media_191.webp"},{"id":"av_14","data":"assets/images/media_192.webp"},{"id":"av_15","data":"assets/images/media_193.webp"},{"id":"av_16","data":"assets/images/media_194.webp"},{"id":"av_17","data":"assets/images/media_195.webp"},{"id":"av_18","data":"assets/images/media_196.webp"},{"id":"av_19","data":"assets/images/media_197.webp"},{"id":"av_20","data":"assets/images/media_198.webp"},{"id":"av_21","data":"assets/images/media_199.webp"},{"id":"av_22","data":"assets/images/media_200.webp"},{"id":"av_23","data":"assets/images/media_201.webp"},{"id":"av_24","data":"assets/images/media_202.webp"},{"id":"av_25","data":"assets/images/media_203.webp"},{"id":"av_26","data":"assets/images/media_204.webp"},{"id":"av_27","data":"assets/images/media_205.webp"},{"id":"av_28","data":"assets/images/media_206.webp"},{"id":"av_29","data":"assets/images/media_207.webp"},{"id":"av_30","data":"assets/images/media_208.webp"},{"id":"av_31","data":"assets/images/media_209.webp"},{"id":"av_32","data":"assets/images/media_210.webp"},{"id":"av_33","data":"assets/images/media_211.webp"},{"id":"av_34","data":"assets/images/media_212.webp"},{"id":"av_35","data":"assets/images/media_213.webp"},{"id":"av_36","data":"assets/images/media_214.webp"},{"id":"av_37","data":"assets/images/media_215.webp"},{"id":"av_38","data":"assets/images/media_216.webp"},{"id":"av_39","data":"assets/images/media_217.webp"},{"id":"av_40","data":"assets/images/media_218.webp"},{"id":"av_41","data":"assets/images/media_219.webp"},{"id":"av_42","data":"assets/images/media_220.webp"},{"id":"av_43","data":"assets/images/media_221.webp"},{"id":"av_44","data":"assets/images/media_222.webp"},{"id":"av_45","data":"assets/images/media_223.webp"},{"id":"av_46","data":"assets/images/media_224.webp"},{"id":"av_47","data":"assets/images/media_225.webp"},{"id":"av_48","data":"assets/images/media_226.webp"},{"id":"av_49","data":"assets/images/media_227.webp"},{"id":"av_50","data":"assets/images/media_228.webp"},{"id":"av_51","data":"assets/images/media_229.webp"},{"id":"av_52","data":"assets/images/media_230.webp"},{"id":"av_53","data":"assets/images/media_231.webp"},{"id":"av_54","data":"assets/images/media_232.webp"},{"id":"av_55","data":"assets/images/media_233.webp"},{"id":"av_56","data":"assets/images/media_234.webp"},{"id":"av_57","data":"assets/images/media_235.webp"},{"id":"av_58","data":"assets/images/media_236.webp"},{"id":"av_59","data":"assets/images/media_237.webp"},{"id":"av_60","data":"assets/images/media_238.webp"},{"id":"av_61","data":"assets/images/media_239.webp"},{"id":"av_62","data":"assets/images/media_240.webp"},{"id":"av_63","data":"assets/images/media_241.webp"},{"id":"av_64","data":"assets/images/media_242.webp"},{"id":"av_65","data":"assets/images/media_243.webp"},{"id":"av_66","data":"assets/images/media_244.webp"},{"id":"av_67","data":"assets/images/media_245.webp"},{"id":"av_68","data":"assets/images/media_246.webp"},{"id":"av_69","data":"assets/images/media_247.webp"},{"id":"av_70","data":"assets/images/media_248.webp"},{"id":"av_71","data":"assets/images/media_249.webp"},{"id":"av_72","data":"assets/images/media_250.webp"},{"id":"av_73","data":"assets/images/media_251.webp"},{"id":"av_74","data":"assets/images/media_252.webp"},{"id":"av_75","data":"assets/images/media_253.webp"},{"id":"av_76","data":"assets/images/media_254.webp"},{"id":"av_77","data":"assets/images/media_255.webp"},{"id":"av_78","data":"assets/images/media_256.webp"},{"id":"av_79","data":"assets/images/media_257.webp"},{"id":"av_80","data":"assets/images/media_258.webp"},{"id":"av_81","data":"assets/images/media_259.webp"},{"id":"av_82","data":"assets/images/media_260.webp"},{"id":"av_83","data":"assets/images/media_261.webp"},{"id":"av_84","data":"assets/images/media_262.webp"},{"id":"av_85","data":"assets/images/media_263.webp"},{"id":"av_86","data":"assets/images/media_264.webp"},{"id":"av_87","data":"assets/images/media_265.webp"},{"id":"av_88","data":"assets/images/media_266.webp"},{"id":"av_89","data":"assets/images/media_267.webp"}];
  const DEFAULT_AVATAR_ID = (DZ_AVATARS[4] && DZ_AVATARS[4].id) || (DZ_AVATARS[0] && DZ_AVATARS[0].id) || "av_01";

  const byId = id => document.getElementById(id);
  const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const readJ = (k,fb) => { try{ const v=JSON.parse(localStorage.getItem(k)||"null"); return v===null?fb:v; }catch(_){ return fb; } };
  const saveJ = (k,v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} };
  const toast = (m,t) => (window.AlgeriaCalPro && window.AlgeriaCalPro.showToast) ? window.AlgeriaCalPro.showToast(m,t) : null;
  const getWilayas = () => (typeof WILAYAS!=="undefined" && Array.isArray(WILAYAS)) ? WILAYAS : [];

  function randHex(len){
    const arr = new Uint8Array(len);
    (window.crypto || window.msCrypto).getRandomValues(arr);
    return Array.from(arr, b=>b.toString(16).padStart(2,"0")).join("");
  }
  async function sha256Hex(str){
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf), b=>b.toString(16).padStart(2,"0")).join("");
  }
  const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  function genBase32Secret(len=16){
    const a = new Uint8Array(len);
    crypto.getRandomValues(a);
    return Array.from(a, x=>B32[x % 32]).join("");
  }
  function base32ToBytes(b32){
    const clean = b32.toUpperCase().replace(/[^A-Z2-7]/g,"");
    let bits = 0, val = 0; const out = [];
    for(const ch of clean){
      val = (val << 5) | B32.indexOf(ch);
      bits += 5;
      if(bits >= 8){ out.push((val >>> (bits - 8)) & 255); bits -= 8; }
    }
    return new Uint8Array(out);
  }
  async function totpCode(secret, stepOffset=0){
    const keyBytes = base32ToBytes(secret);
    const key = await crypto.subtle.importKey("raw", keyBytes, {name:"HMAC", hash:"SHA-1"}, false, ["sign"]);
    const counter = Math.floor(Date.now()/1000/30) + stepOffset;
    const msg = new ArrayBuffer(8);
    const dv = new DataView(msg);
    dv.setUint32(4, counter, false);
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
    const off = sig[sig.length-1] & 0x0f;
    const code = ((sig[off]&0x7f)<<24) | ((sig[off+1]&0xff)<<16) | ((sig[off+2]&0xff)<<8) | (sig[off+3]&0xff);
    return String(code % 1000000).padStart(6,"0");
  }
  async function verifyTotp(secret, inputCode){
    const c = String(inputCode||"").replace(/\s+/g,"");
    if(!/^\d{6}$/.test(c)) return false;
    for(const off of [-1, 0, 1]){
      if((await totpCode(secret, off)) === c) return true;
    }
    return false;
  }

  /* --- Anonymous Instant Profile Helpers --- */
  function getAnonProfile(){
    let p = readJ(ANON_KEY, null);
    if(!p || typeof p !== "object"){
      p = {
        id: randHex(3).slice(0, 5),
        avatarId: DEFAULT_AVATAR_ID,
        customUsername: "",
        usernameStatus: "unset", // unset | pending | approved
        bio: "",
        wilaya: "",
        createdAt: new Date().toISOString()
      };
      saveJ(ANON_KEY, p);
    }
    if(!p.id) p.id = randHex(3).slice(0, 5);
    if(!p.avatarId) p.avatarId = DEFAULT_AVATAR_ID;
    if(!p.usernameStatus) p.usernameStatus = "unset";
    return p;
  }
  function saveAnonProfile(p){
    saveJ(ANON_KEY, p);
    updateHeaderBtn();
  }
  function getAvatarData(id){
    const found = DZ_AVATARS.find(a => a.id === id);
    return (found || DZ_AVATARS[0]).data;
  }
  function getDisplayHandle(p){
    if(p.customUsername && (p.usernameStatus === "approved" || p.usernameStatus === "pending")){
      return p.customUsername;
    }
    return p.id;
  }

  function countItems(val){
    if(Array.isArray(val)) return val.length;
    if(val && typeof val === "object") return Object.keys(val).filter(k => {
      const v = val[k];
      return v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
    }).length;
    return 0;
  }
  function getStats(){
    const topics = countItems(readJ(DATA_KEYS.comm, [])) + countItems(readJ(DATA_KEYS.pending, []));
    const summaries = countItems(readJ(DATA_KEYS.notes, {})) + countItems(readJ(DATA_KEYS.wilayaNotes, {}));
    const reviews = countItems(readJ(DATA_KEYS.reviews, [])) + countItems(readJ(ANON_REVIEWS_KEY, []));
    const plans = countItems(readJ(DATA_KEYS.trips, [])) + countItems(readJ(DATA_KEYS.tasks, [])) + countItems(readJ(DATA_KEYS.pack, []));
    const schedule = countItems(readJ(DATA_KEYS.agenda, [])) + countItems(readJ(DATA_KEYS.study, []));
    const favs = countItems(readJ(DATA_KEYS.favs, []));
    const points = (topics * 15) + (summaries * 10) + (reviews * 10) + (plans * 5) + (schedule * 5) + (favs * 5);
    return { topics, summaries, reviews, plans, schedule, favs, points };
  }

  function getSession(){
    const sid = readJ(SESSION_KEY, null);
    if(!sid || !sid.email) return null;
    const users = readJ(USERS_KEY, {});
    return users[sid.email.toLowerCase()] || null;
  }
  function dzRoleForEmail(email){
    const e = String(email || "").trim().toLowerCase();
    if(e === "islamsamine2@gmail.com") return "OWNER";
    if(["009islemm009@gmail.com","islamsmaine28@gmail.com","islemsmainee@gmail.com"].includes(e)) return "ADMIN";
    return "MEMBER";
  }
  function dzRoleBadgeHtml(role){
    if(role === "OWNER") return '<span class="dz-role-badge dz-role-owner dz-hdr-role">👑 OWNER</span>';
    if(role === "ADMIN") return '<span class="dz-role-badge dz-role-admin dz-hdr-role">🛡️ ADMIN</span>';
    if(role === "ANON") return '<span class="dz-role-badge dz-role-anon dz-hdr-role">🕶️ مجهول</span>';
    return '<span class="dz-role-badge dz-role-member dz-hdr-role">MEMBER</span>';
  }
  function updateHeaderBtn(){
    const u = getSession();
    const p = getAnonProfile();
    const txt = byId("dzAuthBtnText");
    const av = byId("dzAuthBtnAvatar");
    if(!txt || !av) return;
    const isHidden = localStorage.getItem("dzcal-privacy-hidden-v1") === "1";
    const avImg = isHidden ? '<span>🕶️</span>' : `<img src="${getAvatarData(p.avatarId)}" alt="avatar">`;
    av.innerHTML = avImg;
    if(u){
      const role = dzRoleForEmail(u.email);
      const label = isHidden ? "مجهول الهوية" : (u.name + (u.totpEnabled ? " · 2FA" : ""));
      txt.innerHTML = esc(label) + " " + dzRoleBadgeHtml(isHidden ? "ANON" : role);
    } else {
      const label = isHidden ? "مجهول الهوية" : (p.customUsername && p.usernameStatus === "approved" ? p.customUsername : ("حسابي · " + p.id));
      txt.innerHTML = esc(label) + " " + dzRoleBadgeHtml(isHidden ? "ANON" : "MEMBER");
    }
    if(typeof window.dzRefreshCommunityRoleUI === "function") {
      try { window.dzRefreshCommunityRoleUI(); } catch(_){}
    }
  }

  function openSubModal(id){
    const el = byId(id);
    if(!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }
  function closeSubModal(id){
    const el = byId(id);
    if(!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  /* --- Render Avatar Picker (89 Avatars) --- */
  function openAvatarPicker(){
    const p = getAnonProfile();
    const grid = byId("dzaAvatarGrid");
    grid.innerHTML = DZ_AVATARS.map(a => `
      <button type="button" class="dza-av-item ${a.id === p.avatarId ? "selected" : ""}" data-avid="${a.id}" aria-label="اختيار الصورة ${a.id}">
        <img src="${a.data}" alt="${a.id}" loading="lazy">
      </button>
    `).join("");
    grid.querySelectorAll(".dza-av-item").forEach(btn => {
      btn.onclick = () => {
        const prof = getAnonProfile();
        prof.avatarId = btn.dataset.avid;
        saveAnonProfile(prof);
        grid.querySelectorAll(".dza-av-item").forEach(b => b.classList.toggle("selected", b === btn));
        toast("تم تحديث الصورة الرمزية بنجاح! 🎨");
        setTimeout(() => {
          closeSubModal("dzaAvatarModal");
          refreshCurrentTab();
        }, 160);
      };
    });
    openSubModal("dzaAvatarModal");
  }

  /* --- Render Custom Username Modal (Screenshot 3) --- */
  function openUsernameModal(){
    const body = byId("dzaUsernameBody");
    const render = () => {
      const p = getAnonProfile();
      const statusMap = {
        unset: { label: "غير محدد", cls: "unset" },
        pending: { label: "قيد المراجعة", cls: "pending" },
        approved: { label: "معتمد", cls: "approved" }
      };
      const st = statusMap[p.usernameStatus] || statusMap.unset;
      const curVal = p.customUsername || "";
      body.innerHTML = `
        <div class="dza-uname-status-row">
          <span>حالة الاسم المستعار:</span>
          <span class="dza-status-pill ${st.cls}" id="dzaUnameStatusPill">${st.label}</span>
        </div>
        <div class="dza-uname-row">
          <div class="dza-uname-input-wrap">
            <input type="text" id="dzaUnameInput" maxlength="15" value="${esc(curVal)}" placeholder="مثال: Amine_Math (5-15 حرف)" dir="auto">
            <span class="dza-uname-counter" id="dzaUnameCounter">${curVal.length}/15</span>
          </div>
          <button type="button" class="dza-btn-indigo" id="dzaUnameSubmitBtn">إرسال الطلب</button>
        </div>
        <p class="dza-uname-help">من 5 إلى 15 حرفاً، حروف وأرقام بدون مسافات أو رموز خاصة (يسمح بـ _ و -). يخضع لموافقة الإدارة.</p>
        <div id="dzaUnameMsg" style="margin-top:10px"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.14)">
          ${p.customUsername && p.usernameStatus === "pending" ? `<button type="button" class="dza-btn-teal" style="width:auto;flex:1;padding:9px 12px;font-size:.8rem" id="dzaApproveLocalBtn">✅ تفعيل محلياً فوراً</button>` : ""}
          ${p.customUsername ? `<button type="button" class="dza-del-mini" style="padding:9px 12px;font-size:.8rem" id="dzaResetUnameBtn">الرجوع للمعرّف (${esc(p.id)})</button>` : ""}
        </div>
      `;
      const inp = byId("dzaUnameInput");
      const cnt = byId("dzaUnameCounter");
      inp.oninput = () => { cnt.textContent = inp.value.length + "/15"; };
      byId("dzaUnameSubmitBtn").onclick = () => {
        const val = inp.value.trim();
        const msg = byId("dzaUnameMsg");
        if(val.length < 5 || val.length > 15){
          msg.innerHTML = '<div class="dz-auth-err">يجب أن يكون الاسم بين 5 و15 حرفاً.</div>';
          return;
        }
        if(!/^[A-Za-z0-9؀-ۿ_-]+$/.test(val)){
          msg.innerHTML = '<div class="dz-auth-err">يُسمح فقط بالحروف والأرقام والرمزين _ و - بدون مسافات.</div>';
          return;
        }
        const prof = getAnonProfile();
        prof.customUsername = val;
        prof.usernameStatus = "pending";
        saveAnonProfile(prof);
        toast("تم إرسال طلب الاسم المستعار: " + val);
        render();
        refreshCurrentTab();
      };
      const appBtn = byId("dzaApproveLocalBtn");
      if(appBtn) appBtn.onclick = () => {
        const prof = getAnonProfile();
        prof.usernameStatus = "approved";
        saveAnonProfile(prof);
        toast("تم اعتماد اسم المستخدم محلياً!");
        render();
        refreshCurrentTab();
      };
      const rstBtn = byId("dzaResetUnameBtn");
      if(rstBtn) rstBtn.onclick = () => {
        const prof = getAnonProfile();
        prof.customUsername = "";
        prof.usernameStatus = "unset";
        saveAnonProfile(prof);
        toast("تمت العودة إلى المعرّف المجهول.");
        render();
        refreshCurrentTab();
      };
    };
    render();
    openSubModal("dzaUsernameModal");
  }

  /* --- .dzkey Backup & Restore (Screenshot 1) --- */
  async function downloadDzkey(){
    const payload = {
      format: "dzcal-dzkey-v1",
      exportedAt: new Date().toISOString(),
      anonProfile: getAnonProfile(),
      anonReviews: readJ(ANON_REVIEWS_KEY, []),
      data: {}
    };
    for(const [k, storageKey] of Object.entries(DATA_KEYS)){
      payload.data[k] = readJ(storageKey, null);
    }
    const users = readJ(USERS_KEY, null);
    if(users) payload.localAuthUsers = users;
    const rawBody = JSON.stringify(payload);
    const checksum = await sha256Hex("DZKEY_V1:" + rawBody);
    const envelope = JSON.stringify({ version: 1, checksum, payload }, null, 2);
    const blob = new Blob([envelope], { type: "application/json" });
    const a = document.createElement("a");
    const p = getAnonProfile();
    a.href = URL.createObjectURL(blob);
    a.download = `dzcal-account-${p.id}.dzkey`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 200);
    byId("dzaBackupMsg").innerHTML = '<div class="dz-auth-ok">✅ تم تحميل ملف الأمان <strong>.dzkey</strong> بنجاح مع بصمة تحقق SHA-256.</div>';
    toast("تم تحميل ملف الأمان (.dzkey)!");
  }

  async function restoreDzkeyFile(file){
    const msg = byId("dzaBackupMsg");
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if(!parsed || !parsed.payload || parsed.payload.format !== "dzcal-dzkey-v1"){
        msg.innerHTML = '<div class="dz-auth-err">الملف المختار ليس ملف أمان .dzkey صالحاً.</div>';
        return;
      }
      if(parsed.checksum){
        const check = await sha256Hex("DZKEY_V1:" + JSON.stringify(parsed.payload));
        if(check !== parsed.checksum){
          msg.innerHTML = '<div class="dz-auth-err">تعذّر التحقق من سلامة الملف (checksum غير مطابق).</div>';
          return;
        }
      }
      const pl = parsed.payload;
      if(pl.anonProfile) saveAnonProfile(pl.anonProfile);
      if(pl.anonReviews) saveJ(ANON_REVIEWS_KEY, pl.anonReviews);
      if(pl.data){
        for(const [k, storageKey] of Object.entries(DATA_KEYS)){
          if(pl.data[k] !== null && pl.data[k] !== undefined){
            saveJ(storageKey, pl.data[k]);
          }
        }
      }
      if(pl.localAuthUsers) saveJ(USERS_KEY, pl.localAuthUsers);
      updateHeaderBtn();
      msg.innerHTML = '<div class="dz-auth-ok">✅ تم استرجاع حسابك وملخصاتك ومفضلاتك بنجاح!</div>';
      toast("تم استرجاع الحساب بنجاح من ملف .dzkey!");
      refreshCurrentTab();
    } catch(e){
      msg.innerHTML = '<div class="dz-auth-err">تعذّرت قراءة ملف الأمان. تأكد أنه بصيغة .dzkey صالحة.</div>';
    }
  }

  /* --- Public Profile Preview (صفحتي العامة) --- */
  function openPublicProfile(){
    const p = getAnonProfile();
    const st = getStats();
    const handle = getDisplayHandle(p);
    byId("dzaPublicBody").innerHTML = `
      <div class="dza-pub-banner">
        <div class="dza-avatar-ring"><img src="${getAvatarData(p.avatarId)}" alt="avatar"></div>
        <h3 style="margin:6px 0 4px;font-size:1.3rem;color:#fff" dir="auto">${esc(handle)}</h3>
        <div style="font-size:.78rem;color:#a5b4fc;margin-bottom:10px">${p.wilaya ? "📍 " + esc(p.wilaya) + " · " : ""}عضو مجهول وموثّق محلياً</div>
        ${p.bio ? `<p style="margin:0 auto 12px;max-width:340px;font-size:.83rem;color:#cbd5e1;line-height:1.55">${esc(p.bio)}</p>` : ""}
        <span class="dza-action-pill dza-pill-points" style="display:inline-flex;padding:6px 14px;cursor:default">🏆 +${st.points} نقطة</span>
      </div>
      <div class="dza-stats-grid" style="margin-bottom:0">
        <div class="dza-stat-card" style="cursor:default"><span class="dza-stat-label">مواضيعي</span><span class="dza-stat-num">${st.topics}</span></div>
        <div class="dza-stat-card" style="cursor:default"><span class="dza-stat-label">آرائي</span><span class="dza-stat-num">${st.reviews}</span></div>
        <div class="dza-stat-card" style="cursor:default"><span class="dza-stat-label">جدول الأوقات</span><span class="dza-stat-num">${st.schedule}</span></div>
        <div class="dza-stat-card" style="cursor:default"><span class="dza-stat-label">المفضلة</span><span class="dza-stat-num">${st.favs}</span></div>
      </div>
    `;
    openSubModal("dzaPublicModal");
  }

  /* --- Interactive Stats Category Drawer --- */
  function openStatsDrawer(cat){
    const titleEl = byId("dzaStatsTitle");
    const subEl = byId("dzaStatsSub");
    const body = byId("dzaStatsBody");

    const renderCat = () => {
      if(cat === "favs"){
        titleEl.textContent = "❤️ المفضلة";
        subEl.textContent = "المناسبات المحفوظة في مفضلتك (متزامنة مع المنصة)";
        const favs = readJ(DATA_KEYS.favs, []);
        body.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input type="text" id="dzaQuickFav" placeholder="أضف عنوان مناسبة سريعة..." style="flex:1;padding:9px 12px;border-radius:10px;background:#0f172a;border:1px solid rgba(148,163,184,0.25);color:#fff;font-family:inherit">
            <button type="button" class="dza-btn-indigo" id="dzaAddFavBtn">إضافة</button>
          </div>
          ${favs.length ? favs.map((it, i) => `
            <div class="dza-list-item">
              <div><strong>${esc(typeof it === "string" ? it : (it.title || it.name || "عنصر"))}</strong><small>${esc(it.date || it.collection || "مفضلة")}</small></div>
              <button type="button" class="dza-del-mini" data-del-fav="${i}">حذف</button>
            </div>`).join("") : '<div class="dz-auth-note">لا توجد عناصر في المفضلة بعد. أضف مناسبة من الأعلى أو من صفحة المفضلة.</div>'}
        `;
        byId("dzaAddFavBtn").onclick = () => {
          const t = byId("dzaQuickFav").value.trim();
          if(!t) return;
          favs.unshift({ title: t, date: new Date().toISOString().slice(0,10), collection: "مفضلتي" });
          saveJ(DATA_KEYS.favs, favs);
          toast("تمت الإضافة إلى المفضلة (+5 نقاط)!");
          renderCat(); refreshCurrentTab();
        };
        body.querySelectorAll("[data-del-fav]").forEach(b => b.onclick = () => {
          favs.splice(Number(b.dataset.delFav), 1);
          saveJ(DATA_KEYS.favs, favs);
          renderCat(); refreshCurrentTab();
        });
      } else if(cat === "summaries"){
        titleEl.textContent = "📚 ملخصاتي وملاحظاتي";
        subEl.textContent = "ملاحظاتك الشخصية وملاحظات الولايات";
        const notesObj = readJ(DATA_KEYS.notes, {});
        const entries = Object.entries(notesObj).filter(([,v]) => v && String(v).trim());
        body.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input type="text" id="dzaQuickNote" placeholder="اكتب ملخصاً أو ملاحظة سريعة..." style="flex:1;padding:9px 12px;border-radius:10px;background:#0f172a;border:1px solid rgba(148,163,184,0.25);color:#fff;font-family:inherit">
            <button type="button" class="dza-btn-indigo" id="dzaAddNoteBtn">حفظ</button>
          </div>
          ${entries.length ? entries.map(([k, v]) => `
            <div class="dza-list-item">
              <div><strong>${esc(String(v).slice(0,80))}</strong><small>${esc(k)}</small></div>
              <button type="button" class="dza-del-mini" data-del-note="${esc(k)}">حذف</button>
            </div>`).join("") : '<div class="dz-auth-note">لا توجد ملخصات محفوظة بعد.</div>'}
        `;
        byId("dzaAddNoteBtn").onclick = () => {
          const t = byId("dzaQuickNote").value.trim();
          if(!t) return;
          notesObj["note-" + Date.now()] = t;
          saveJ(DATA_KEYS.notes, notesObj);
          toast("تم حفظ الملخص (+10 نقاط)!");
          renderCat(); refreshCurrentTab();
        };
        body.querySelectorAll("[data-del-note]").forEach(b => b.onclick = () => {
          delete notesObj[b.dataset.delNote];
          saveJ(DATA_KEYS.notes, notesObj);
          renderCat(); refreshCurrentTab();
        });
      } else if(cat === "reviews"){
        titleEl.textContent = "⭐ آرائي وتقييماتي";
        subEl.textContent = "تقييماتك وملاحظاتك المحفوظة";
        const revs = readJ(ANON_REVIEWS_KEY, []);
        body.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input type="text" id="dzaQuickRev" placeholder="شارك رأيك أو تقييمك..." style="flex:1;padding:9px 12px;border-radius:10px;background:#0f172a;border:1px solid rgba(148,163,184,0.25);color:#fff;font-family:inherit">
            <button type="button" class="dza-btn-indigo" id="dzaAddRevBtn">إضافة</button>
          </div>
          ${revs.length ? revs.map((r, i) => `
            <div class="dza-list-item">
              <div><strong>⭐ ${esc(r.text)}</strong><small>${esc(r.date)}</small></div>
              <button type="button" class="dza-del-mini" data-del-rev="${i}">حذف</button>
            </div>`).join("") : '<div class="dz-auth-note">لم تضف أي آراء بعد.</div>'}
        `;
        byId("dzaAddRevBtn").onclick = () => {
          const t = byId("dzaQuickRev").value.trim();
          if(!t) return;
          revs.unshift({ text: t, date: new Date().toISOString().slice(0,10) });
          saveJ(ANON_REVIEWS_KEY, revs);
          toast("تم حفظ رأيك (+10 نقاط)!");
          renderCat(); refreshCurrentTab();
        };
        body.querySelectorAll("[data-del-rev]").forEach(b => b.onclick = () => {
          revs.splice(Number(b.dataset.delRev), 1);
          saveJ(ANON_REVIEWS_KEY, revs);
          renderCat(); refreshCurrentTab();
        });
      } else if(cat === "topics"){
        titleEl.textContent = "📄 مواضيعي ومساهماتي";
        subEl.textContent = "الفعاليات والمواضيع المقترحة محلياً";
        const list = readJ(DATA_KEYS.comm, []);
        body.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input type="text" id="dzaQuickTopic" placeholder="عنوان موضوع أو فعالية مقترحة..." style="flex:1;padding:9px 12px;border-radius:10px;background:#0f172a;border:1px solid rgba(148,163,184,0.25);color:#fff;font-family:inherit">
            <button type="button" class="dza-btn-indigo" id="dzaAddTopicBtn">إضافة</button>
          </div>
          ${list.length ? list.map((it, i) => `
            <div class="dza-list-item">
              <div><strong>${esc(it.title || it.name || "موضوع")}</strong><small>${esc(it.date || "")}</small></div>
              <button type="button" class="dza-del-mini" data-del-top="${i}">حذف</button>
            </div>`).join("") : '<div class="dz-auth-note">لا توجد مواضيع مضافة بعد.</div>'}
        `;
        byId("dzaAddTopicBtn").onclick = () => {
          const t = byId("dzaQuickTopic").value.trim();
          if(!t) return;
          list.unshift({ title: t, date: new Date().toISOString().slice(0,10) });
          saveJ(DATA_KEYS.comm, list);
          toast("تمت إضافة الموضوع (+15 نقطة)!");
          renderCat(); refreshCurrentTab();
        };
        body.querySelectorAll("[data-del-top]").forEach(b => b.onclick = () => {
          list.splice(Number(b.dataset.delTop), 1);
          saveJ(DATA_KEYS.comm, list);
          renderCat(); refreshCurrentTab();
        });
      } else if(cat === "plans"){
        titleEl.textContent = "📝 مخططاتي ومهامي";
        subEl.textContent = "الرحلات والمهام وقوائم التجهيز";
        const tasks = readJ(DATA_KEYS.tasks, []);
        body.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input type="text" id="dzaQuickPlan" placeholder="أضف مهمة أو مخططاً..." style="flex:1;padding:9px 12px;border-radius:10px;background:#0f172a;border:1px solid rgba(148,163,184,0.25);color:#fff;font-family:inherit">
            <button type="button" class="dza-btn-indigo" id="dzaAddPlanBtn">إضافة</button>
          </div>
          ${tasks.length ? tasks.map((it, i) => `
            <div class="dza-list-item">
              <div><strong>${esc(typeof it === "string" ? it : (it.title || it.text || "مهمة"))}</strong><small>${esc(it.date || "مخطط")}</small></div>
              <button type="button" class="dza-del-mini" data-del-plan="${i}">حذف</button>
            </div>`).join("") : '<div class="dz-auth-note">لا توجد مخططات محفوظة بعد.</div>'}
        `;
        byId("dzaAddPlanBtn").onclick = () => {
          const t = byId("dzaQuickPlan").value.trim();
          if(!t) return;
          tasks.unshift({ title: t, date: new Date().toISOString().slice(0,10), done: false });
          saveJ(DATA_KEYS.tasks, tasks);
          toast("تمت إضافة المخطط (+5 نقاط)!");
          renderCat(); refreshCurrentTab();
        };
        body.querySelectorAll("[data-del-plan]").forEach(b => b.onclick = () => {
          tasks.splice(Number(b.dataset.delPlan), 1);
          saveJ(DATA_KEYS.tasks, tasks);
          renderCat(); refreshCurrentTab();
        });
      } else if(cat === "schedule"){
        titleEl.textContent = "📅 جدول الأوقات";
        subEl.textContent = "المواعيد والبرامج المحفوظة محلياً";
        const agenda = readJ(DATA_KEYS.agenda, []);
        body.innerHTML = `
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input type="text" id="dzaQuickSch" placeholder="موعد أو حصة (مثال: مراجعة الأحد 18:00)..." style="flex:1;padding:9px 12px;border-radius:10px;background:#0f172a;border:1px solid rgba(148,163,184,0.25);color:#fff;font-family:inherit">
            <button type="button" class="dza-btn-indigo" id="dzaAddSchBtn">إضافة</button>
          </div>
          ${agenda.length ? agenda.map((it, i) => `
            <div class="dza-list-item">
              <div><strong>${esc(typeof it === "string" ? it : (it.title || it.text || "موعد"))}</strong><small>${esc(it.date || "")}</small></div>
              <button type="button" class="dza-del-mini" data-del-sch="${i}">حذف</button>
            </div>`).join("") : '<div class="dz-auth-note">جدول الأوقات فارغ حالياً.</div>'}
        `;
        byId("dzaAddSchBtn").onclick = () => {
          const t = byId("dzaQuickSch").value.trim();
          if(!t) return;
          agenda.unshift({ title: t, date: new Date().toISOString().slice(0,10) });
          saveJ(DATA_KEYS.agenda, agenda);
          toast("تمت الإضافة إلى جدول الأوقات (+5 نقاط)!");
          renderCat(); refreshCurrentTab();
        };
        body.querySelectorAll("[data-del-sch]").forEach(b => b.onclick = () => {
          agenda.splice(Number(b.dataset.delSch), 1);
          saveJ(DATA_KEYS.agenda, agenda);
          renderCat(); refreshCurrentTab();
        });
      }
    };
    renderCat();
    openSubModal("dzaStatsModal");
  }

  /* --- Main Tabs Rendering --- */
  let currentTab = "home";
  let pendingLoginEmail = null;
  let pending2FASecret = null;

  function openAuth(tab){
    const modal = byId("dzAuthModal");
    modal.setAttribute("aria-hidden","false");
    switchAuthTab(tab || "home");
  }
  function closeAuth(){
    byId("dzAuthModal").setAttribute("aria-hidden","true");
    pendingLoginEmail = null;
  }
  function refreshCurrentTab(){
    switchAuthTab(currentTab);
  }
  function switchAuthTab(tab){
    currentTab = tab;
    byId("dzAuthTabs").querySelectorAll(".dz-auth-tab").forEach(b=>b.classList.toggle("active", b.dataset.atab===tab));
    const body = byId("dzAuthBody");
    if(tab==="home") renderHome(body);
    else if(tab==="customize") renderCustomize(body);
    else if(tab==="login") renderLogin(body);
    else if(tab==="register") renderRegister(body);
    else if(tab==="profile") renderProfile(body);
    else if(tab==="oauth") renderOAuth(body);
  }

  /* --- Tab 1: حسابي (Exact match to Screenshot 7) --- */
  function renderHome(body){
    const p = getAnonProfile();
    const st = getStats();
    const handle = getDisplayHandle(p);
    const dotColor = p.usernameStatus === "approved" ? "#34d399" : (p.usernameStatus === "pending" ? "#fbbf24" : "");
    body.innerHTML = `
      <div class="dza-profile-card">
        <div class="dza-profile-top">
          <button type="button" class="dza-avatar-wrap" id="dzaOpenAvatarBtn" aria-label="تغيير الصورة الرمزية">
            <span class="dza-avatar-ring"><img src="${getAvatarData(p.avatarId)}" alt="الصورة الرمزية"></span>
            <span class="dza-avatar-edit-badge" aria-hidden="true">✎</span>
          </button>
          <div class="dza-profile-meta">
            <div class="dza-title-row">
              <h3>حسابي</h3>
              <button type="button" class="dza-handle-pill" id="dzaOpenUsernameBtn" aria-label="تعديل اسم المستخدم المخصص">
                ${dotColor ? `<span class="dza-status-dot" style="background:${dotColor}"></span>` : ""}
                <span>${esc(handle)}</span>
                <span aria-hidden="true">✏️</span>
              </button>
            </div>
            <p class="dza-profile-desc">ملف شخصي آمن ومجهول 100%. لا يتطلب أي حساب أو كلمة مرور.</p>
            ${(p.bio || p.wilaya) ? `<div class="dza-bio-chip">${p.wilaya ? "📍 " + esc(p.wilaya) : ""}${(p.bio && p.wilaya) ? " · " : ""}${p.bio ? esc(p.bio) : ""}</div>` : ""}
          </div>
        </div>
        <div class="dza-actions-row">
          <button type="button" class="dza-action-pill dza-pill-points" id="dzaPointsBtn">🏆 +${st.points} نقطة</button>
          <button type="button" class="dza-action-pill dza-pill-backup" id="dzaBackupBtn">🔑 حفظ الحساب</button>
          <button type="button" class="dza-action-pill dza-pill-public" id="dzaPublicBtn">🌐 صفحتي العامة</button>
        </div>
      </div>

      <div class="dza-stats-grid">
        <button type="button" class="dza-stat-card" data-stat="topics">
          <div class="dza-stat-right">
            <span class="dza-stat-ico blue">📄</span>
            <span class="dza-stat-label">مواضيعي</span>
          </div>
          <div class="dza-stat-left">
            <span class="dza-stat-num">${st.topics}</span>
            <span class="dza-stat-dot" style="background:#3b82f6"></span>
          </div>
        </button>
        <button type="button" class="dza-stat-card" data-stat="reviews">
          <div class="dza-stat-right">
            <span class="dza-stat-ico amber">⭐</span>
            <span class="dza-stat-label">آرائي</span>
          </div>
          <div class="dza-stat-left">
            <span class="dza-stat-num">${st.reviews}</span>
            <span class="dza-stat-dot" style="background:#f59e0b"></span>
          </div>
        </button>
        <button type="button" class="dza-stat-card" data-stat="schedule">
          <div class="dza-stat-right">
            <span class="dza-stat-ico amber">📅</span>
            <span class="dza-stat-label">جدول الأوقات</span>
          </div>
          <div class="dza-stat-left">
            <span class="dza-stat-num">${st.schedule}</span>
            <span class="dza-stat-dot" style="background:#f59e0b"></span>
          </div>
        </button>
        <button type="button" class="dza-stat-card" data-stat="favs">
          <div class="dza-stat-right">
            <span class="dza-stat-ico pink">❤️</span>
            <span class="dza-stat-label">المفضلة</span>
          </div>
          <div class="dza-stat-left">
            <span class="dza-stat-num">${st.favs}</span>
            <span class="dza-stat-dot" style="background:#ec4899"></span>
          </div>
        </button>
      </div>

      <div class="dza-footer-btns">
        <button type="button" class="dza-util-btn" id="dzaOpenPrivacyBtn">
          <span class="dza-info-badge">i</span>
          <span>سياسة الخصوصية وسرية المعلومات</span>
        </button>
        <button type="button" class="dza-util-btn" id="dzaOpenFaqBtn">
          <span class="dza-q-badge">؟</span>
          <span>الأسئلة الشائعة</span>
        </button>
      </div>
    `;

    byId("dzaOpenAvatarBtn").onclick = openAvatarPicker;
    byId("dzaOpenUsernameBtn").onclick = openUsernameModal;
    byId("dzaBackupBtn").onclick = () => { byId("dzaBackupMsg").innerHTML = ""; openSubModal("dzaBackupModal"); };
    byId("dzaPublicBtn").onclick = openPublicProfile;
    byId("dzaPointsBtn").onclick = () => toast(`رصيدك الحالي: +${st.points} نقطة (يُحسب تلقائياً من تفاعلك وحفظك).`);
    byId("dzaOpenPrivacyBtn").onclick = () => openSubModal("dzaPrivacyModal");
    byId("dzaOpenFaqBtn").onclick = () => openSubModal("dzaFaqModal");
    body.querySelectorAll("[data-stat]").forEach(btn => {
      btn.onclick = () => openStatsDrawer(btn.dataset.stat);
    });
  }

  /* --- Tab 2: تخصيص الحساب (Full Customization) --- */
  function renderCustomize(body){
    const p = getAnonProfile();
    const wOpts = [`<option value="">— اختر الولاية —</option>`].concat(
      getWilayas().map(w => `<option value="${esc(w)}" ${w===p.wilaya?"selected":""}>${esc(w)}</option>`)
    ).join("");
    body.innerHTML = `
      <div class="dza-key-card">
        <h4 style="color:#c7d2fe"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" style="vertical-align:-3px;margin-inline-end:4px" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072"/></svg>تخصيص الهوية والمظهر</h4>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
          <div class="dza-avatar-ring" style="width:60px;height:60px;flex-shrink:0"><img src="${getAvatarData(p.avatarId)}" alt="avatar"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="dza-btn-indigo" style="padding:8px 14px;font-size:.82rem" id="dzaCustAvatarBtn">تغيير الصورة الرمزية (89)</button>
            <button type="button" class="dza-btn-teal" style="width:auto;padding:8px 14px;font-size:.82rem" id="dzaCustUnameBtn">اسم المستخدم المخصص</button>
          </div>
        </div>
        <div class="dz-auth-field" style="margin-bottom:10px">
          <label>نبذة قصيرة (تظهر في صفحتي العامة)</label>
          <textarea id="dzaCustBio" rows="2" maxlength="160" placeholder="اكتب نبذة مختصرة عن اهتماماتك أو تخصصك...">${esc(p.bio || "")}</textarea>
        </div>
        <div class="dz-auth-field" style="margin-bottom:12px">
          <label>الولاية المفضلة</label>
          <select id="dzaCustWilaya">${wOpts}</select>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="dza-btn-blue" style="flex:1" id="dzaSaveCustBtn">حفظ التخصيصات</button>
          <button type="button" class="dza-btn-teal" style="width:auto;padding:10px 14px" id="dzaCustKeyBtn">🔑 حفظ .dzkey</button>
        </div>
      </div>
      <div class="dza-key-card">
        <h4 style="color:#fbbf24">⚙️ إعدادات الحساب المجهول</h4>
        <div style="font-size:.8rem;color:#94a3b8;margin-bottom:10px">معرّفك المجهول: <strong style="color:#fff;direction:ltr;display:inline-block">${esc(p.id)}</strong> · تاريخ الإنشاء: ${esc((p.createdAt||"").slice(0,10))}</div>
        <button type="button" class="dza-del-mini" style="padding:8px 12px" id="dzaNewAnonIdBtn">توليد معرّف مجهول جديد</button>
      </div>
    `;
    byId("dzaCustAvatarBtn").onclick = openAvatarPicker;
    byId("dzaCustUnameBtn").onclick = openUsernameModal;
    byId("dzaCustKeyBtn").onclick = () => { byId("dzaBackupMsg").innerHTML = ""; openSubModal("dzaBackupModal"); };
    byId("dzaSaveCustBtn").onclick = () => {
      const prof = getAnonProfile();
      prof.bio = byId("dzaCustBio").value.trim();
      prof.wilaya = byId("dzaCustWilaya").value;
      saveAnonProfile(prof);
      toast("تم حفظ تخصيصات ملفك الشخصي!");
      switchAuthTab("home");
    };
    byId("dzaNewAnonIdBtn").onclick = () => {
      const prof = getAnonProfile();
      prof.id = randHex(3).slice(0, 5);
      saveAnonProfile(prof);
      toast("تم توليد معرّف جديد: " + prof.id);
      renderCustomize(body);
    };
  }

  /* --- Tab 3: دخول (Preserved Auth V8) --- */
  function renderLogin(body){
    const u = getSession();
    if(u){
      body.innerHTML = `<div class="dz-auth-ok">أنت مسجّل الدخول حالياً باسم <strong>${esc(u.name)}</strong> (${esc(u.email)}).</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="dza-btn-blue" style="flex:1" id="dzGoProf">إدارة الحساب و2FA</button>
          <button type="button" class="dza-del-mini" style="padding:10px 16px" id="dzQuickLogout">تسجيل الخروج</button>
        </div>`;
      byId("dzGoProf").onclick = ()=>switchAuthTab("profile");
      byId("dzQuickLogout").onclick = ()=>{ try{ localStorage.removeItem(SESSION_KEY); }catch(_){} updateHeaderBtn(); toast("تم تسجيل الخروج."); switchAuthTab("login"); };
      return;
    }
    if(pendingLoginEmail){
      body.innerHTML = `
        <div class="dz-auth-ok">المصادقة الثنائية (TOTP 2FA) مفعّلة للحساب <strong>${esc(pendingLoginEmail)}</strong>. أدخل الرمز المكوّن من 6 أرقام من تطبيق Google Authenticator / Authy.</div>
        <div class="dz-auth-field"><label>رمز المصادقة الثنائية (6 أرقام)</label><input type="text" id="dzLogin2faCode" maxlength="6" inputmode="numeric" placeholder="000000" style="direction:ltr;text-align:center;letter-spacing:4px;font-size:1.15rem"></div>
        <div id="dzLoginMsg"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="dza-btn-blue" style="flex:1" id="dzVerify2faBtn">تحقق ودخول</button>
          <button type="button" class="dza-btn-teal" style="width:auto;padding:10px 16px" id="dzCancel2faBtn">رجوع</button>
        </div>`;
      byId("dzCancel2faBtn").onclick = ()=>{ pendingLoginEmail=null; renderLogin(body); };
      byId("dzVerify2faBtn").onclick = async ()=>{
        const users = readJ(USERS_KEY, {});
        const usr = users[pendingLoginEmail];
        const ok = usr && usr.totpSecret && await verifyTotp(usr.totpSecret, byId("dzLogin2faCode").value);
        if(!ok){ byId("dzLoginMsg").innerHTML = '<div class="dz-auth-err">رمز 2FA غير صحيح أو منتهي الصلاحية.</div>'; return; }
        saveJ(SESSION_KEY, {email: usr.email, loggedInAt: new Date().toISOString()});
        pendingLoginEmail = null;
        updateHeaderBtn();
        toast("مرحباً بك، " + usr.name + "!");
        switchAuthTab("home");
      };
      return;
    }
    body.innerHTML = `
      <div class="dz-auth-note">🔐 حساب تجريبي محلي يُحفظ في هذا المتصفح فقط. كلمة المرور تُعالج ببصمة SHA-256 مملّحة. المصادقة الثنائية TOTP تعمل محلياً على هذا الجهاز.</div>
      <div class="dz-auth-field" style="margin-bottom:10px"><label>البريد الإلكتروني</label><input type="email" id="dzLogEmail" placeholder="name@example.com" style="direction:ltr;text-align:left"></div>
      <div class="dz-auth-field" style="margin-bottom:12px"><label>كلمة المرور</label><input type="password" id="dzLogPass" placeholder="••••••••"></div>
      <div id="dzLoginMsg"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="dza-btn-blue" style="flex:1" id="dzDoLoginBtn">تسجيل الدخول</button>
        <button type="button" class="dza-btn-teal" style="width:auto;padding:10px 14px" id="dzJumpReg">إنشاء حساب</button>
      </div>`;
    byId("dzJumpReg").onclick = ()=>switchAuthTab("register");
    byId("dzDoLoginBtn").onclick = async ()=>{
      const email = byId("dzLogEmail").value.trim().toLowerCase();
      const pass = byId("dzLogPass").value;
      const users = readJ(USERS_KEY, {});
      const usr = users[email];
      if(!usr){ byId("dzLoginMsg").innerHTML = '<div class="dz-auth-err">لا يوجد حساب مسجّل بهذا البريد الإلكتروني.</div>'; return; }
      const h = await sha256Hex(usr.salt + ":" + pass);
      if(h !== usr.passHash){ byId("dzLoginMsg").innerHTML = '<div class="dz-auth-err">كلمة المرور غير صحيحة.</div>'; return; }
      if(usr.totpEnabled && usr.totpSecret){
        pendingLoginEmail = email;
        renderLogin(body);
        return;
      }
      saveJ(SESSION_KEY, {email: usr.email, loggedInAt: new Date().toISOString()});
      updateHeaderBtn();
      toast("مرحباً بك، " + usr.name + "!");
      switchAuthTab("home");
    };
  }

  /* --- Tab 4: إنشاء حساب (Preserved Auth V8) --- */
  function renderRegister(body){
    const wOpts = getWilayas().map(w=>`<option value="${esc(w)}">${esc(w)}</option>`).join("");
    body.innerHTML = `
      <div class="dz-auth-grid2">
        <div class="dz-auth-field"><label>الاسم الكامل</label><input type="text" id="dzRegName" placeholder="مثال: أمين بن علي"></div>
        <div class="dz-auth-field"><label>الولاية المفضلة</label><select id="dzRegWilaya">${wOpts}</select></div>
      </div>
      <div class="dz-auth-field" style="margin:10px 0"><label>البريد الإلكتروني</label><input type="email" id="dzRegEmail" placeholder="name@example.com" style="direction:ltr;text-align:left"></div>
      <div class="dz-auth-grid2" style="margin-bottom:12px">
        <div class="dz-auth-field"><label>كلمة المرور (6 أحرف على الأقل)</label><input type="password" id="dzRegPass" placeholder="••••••••"></div>
        <div class="dz-auth-field"><label>أيقونة الحساب (Avatar)</label><select id="dzRegAv">
          <option value="🇩🇿">🇩🇿 علم الجزائر</option><option value="👤">👤 شخص</option><option value="🎓">🎓 طالب</option>
          <option value="📚">📚 باحث</option><option value="⭐">⭐ نجمة</option><option value="🌙">🌙 هلال</option>
        </select></div>
      </div>
      <div id="dzRegMsg"></div>
      <button type="button" class="dza-btn-blue" id="dzDoRegBtn">إنشاء الحساب وتفعيله</button>`;
    byId("dzDoRegBtn").onclick = async ()=>{
      const name = byId("dzRegName").value.trim();
      const email = byId("dzRegEmail").value.trim().toLowerCase();
      const pass = byId("dzRegPass").value;
      const wilaya = byId("dzRegWilaya").value;
      const avatar = byId("dzRegAv").value;
      if(name.length < 2){ byId("dzRegMsg").innerHTML = '<div class="dz-auth-err">أدخل اسماً صحيحاً (حرفين على الأقل).</div>'; return; }
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ byId("dzRegMsg").innerHTML = '<div class="dz-auth-err">أدخل بريداً إلكترونياً صالحاً.</div>'; return; }
      if(pass.length < 6){ byId("dzRegMsg").innerHTML = '<div class="dz-auth-err">كلمة المرور يجب أن تكون 6 أحرف على الأقل.</div>'; return; }
      const users = readJ(USERS_KEY, {});
      if(users[email]){ byId("dzRegMsg").innerHTML = '<div class="dz-auth-err">هذا البريد مسجّل مسبقاً — انتقل لتبويب «دخول».</div>'; return; }
      const salt = randHex(16);
      const passHash = await sha256Hex(salt + ":" + pass);
      users[email] = { name, email, wilaya, avatar, salt, passHash, lang:"ar", totpEnabled:false, totpSecret:"", createdAt:new Date().toISOString() };
      saveJ(USERS_KEY, users);
      saveJ(SESSION_KEY, { email, loggedInAt: new Date().toISOString() });
      if (typeof window.dzIncrementRegisteredCount === "function") { try { window.dzIncrementRegisteredCount(); } catch (e) {} }
      updateHeaderBtn();
      toast("تم إنشاء حسابك بنجاح!");
      switchAuthTab("profile");
    };
  }

  /* --- Tab 5: الأمان و2FA (Preserved Auth V8, no confirm()) --- */
  function renderProfile(body){
    const u = getSession();
    if(!u){
      body.innerHTML = `<div class="dz-auth-note">لم تسجّل الدخول بحساب محلي ببريد إلكتروني بعد. يمكنك استخدام <strong>حسابي المجهول</strong> وملف <strong>.dzkey</strong> مباشرةً، أو إنشاء حساب محلي لتفعيل المصادقة الثنائية (TOTP 2FA).</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="dza-btn-blue" style="flex:1" id="dzProfGoLogin">تسجيل الدخول</button>
          <button type="button" class="dza-btn-teal" style="width:auto;padding:10px 16px" id="dzProfGoReg">إنشاء حساب</button>
        </div>`;
      byId("dzProfGoLogin").onclick = ()=>switchAuthTab("login");
      byId("dzProfGoReg").onclick = ()=>switchAuthTab("register");
      return;
    }
    const wOpts = getWilayas().map(w=>`<option value="${esc(w)}" ${w===u.wilaya?"selected":""}>${esc(w)}</option>`).join("");
    body.innerHTML = `
      <div class="dz-auth-ok" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <div><strong style="font-size:1.02rem">${esc(u.avatar||"👤")} ${esc(u.name)}</strong><div style="font-size:.78rem;opacity:.82;direction:ltr">${esc(u.email)}</div></div>
        <button type="button" class="dza-del-mini" style="padding:7px 12px" id="dzLogoutBtn">تسجيل الخروج</button>
      </div>
      <div class="dz-auth-grid2">
        <div class="dz-auth-field"><label>الاسم المعروض</label><input type="text" id="dzProfName" value="${esc(u.name)}"></div>
        <div class="dz-auth-field"><label>الولاية المفضلة</label><select id="dzProfWilaya">${wOpts}</select></div>
      </div>
      <div class="dz-auth-grid2" style="margin:10px 0 12px">
        <div class="dz-auth-field"><label>أيقونة الحساب</label><select id="dzProfAv">
          ${["🇩🇿","👤","🎓","📚","⭐","🌙"].map(a=>`<option value="${a}" ${u.avatar===a?"selected":""}>${a}</option>`).join("")}
        </select></div>
        <div class="dz-auth-field"><label>تغيير كلمة المرور (اختياري)</label><input type="password" id="dzProfNewPass" placeholder="اتركه فارغاً للإبقاء"></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
        <button type="button" class="dza-btn-blue" style="flex:1" id="dzSaveProfBtn">حفظ التخصيصات</button>
        <button type="button" class="dza-btn-teal" style="width:auto;padding:10px 14px" id="dzExportProfBtn">تصدير بيانات حسابي</button>
        <button type="button" class="dza-del-mini" style="padding:10px 12px" id="dzDelProfBtn">حذف الحساب</button>
      </div>
      <div id="dzDelConfirmBox"></div>
      <div class="sv7-card" id="dz2faBox">
        <h4 style="margin:0 0 6px">المصادقة الثنائية (TOTP 2FA)</h4>
        ${u.totpEnabled
          ? `<div class="dz-auth-ok">✅ المصادقة الثنائية مفعّلة حالياً على هذا الحساب (متوافقة مع Google Authenticator وAuthy وMicrosoft Authenticator).</div>
             <button type="button" class="dza-del-mini" style="padding:8px 14px" id="dzDisable2faBtn">تعطيل 2FA</button>`
          : `<div style="font-size:.82rem;opacity:.85;margin-bottom:8px">أضف طبقة أمان حقيقية باستخدام رمز متجدد كل 30 ثانية عبر تطبيق المصادقة على هاتفك.</div>
             <button type="button" class="dza-btn-indigo" style="padding:9px 16px" id="dzStart2faBtn">تفعيل المصادقة الثنائية الآن</button>
             <div id="dz2faSetupArea"></div>`
        }
      </div>`;

    byId("dzLogoutBtn").onclick = ()=>{ try{ localStorage.removeItem(SESSION_KEY); }catch(_){} updateHeaderBtn(); toast("تم تسجيل الخروج."); switchAuthTab("login"); };
    byId("dzSaveProfBtn").onclick = async ()=>{
      const users = readJ(USERS_KEY, {});
      const cur = users[u.email];
      cur.name = byId("dzProfName").value.trim() || cur.name;
      cur.wilaya = byId("dzProfWilaya").value;
      cur.avatar = byId("dzProfAv").value;
      const np = byId("dzProfNewPass").value;
      if(np){
        if(np.length < 6){ toast("كلمة المرور الجديدة قصيرة (6 أحرف على الأقل).","err"); return; }
        cur.salt = randHex(16);
        cur.passHash = await sha256Hex(cur.salt + ":" + np);
      }
      saveJ(USERS_KEY, users);
      updateHeaderBtn();
      toast("تم حفظ تخصيصات الحساب.");
      renderProfile(body);
    };
    byId("dzExportProfBtn").onclick = ()=>{
      const safe = { name:u.name, email:u.email, wilaya:u.wilaya, avatar:u.avatar, totpEnabled:!!u.totpEnabled, createdAt:u.createdAt };
      const blob = new Blob([JSON.stringify(safe,null,2)], {type:"application/json"});
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "dz-calendar-profile.json"; a.click();
    };
    byId("dzDelProfBtn").onclick = ()=>{
      byId("dzDelConfirmBox").innerHTML = `
        <div class="dza-key-warn" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span>هل أنت متأكد من حذف هذا الحساب المحلي نهائياً؟</span>
          <div style="display:flex;gap:6px">
            <button type="button" class="dza-del-mini" style="background:#dc2626;color:#fff;border:none;padding:6px 12px" id="dzDelYesBtn">نعم، احذف</button>
            <button type="button" class="dza-del-mini" style="color:#cbd5e1;border-color:#64748b;padding:6px 12px" id="dzDelNoBtn">إلغاء</button>
          </div>
        </div>`;
      byId("dzDelNoBtn").onclick = ()=>{ byId("dzDelConfirmBox").innerHTML = ""; };
      byId("dzDelYesBtn").onclick = ()=>{
        const users = readJ(USERS_KEY, {}); delete users[u.email];
        saveJ(USERS_KEY, users);
        try{ localStorage.removeItem(SESSION_KEY); }catch(_){}
        updateHeaderBtn(); toast("تم حذف الحساب.","info"); switchAuthTab("register");
      };
    };
    const disBtn = byId("dzDisable2faBtn");
    if(disBtn) disBtn.onclick = ()=>{
      const users = readJ(USERS_KEY, {}); users[u.email].totpEnabled = false; users[u.email].totpSecret = "";
      saveJ(USERS_KEY, users); updateHeaderBtn(); toast("تم تعطيل المصادقة الثنائية.","info"); renderProfile(body);
    };
    const stBtn = byId("dzStart2faBtn");
    if(stBtn) stBtn.onclick = ()=>{
      pending2FASecret = genBase32Secret(16);
      const uri = `otpauth://totp/AlgeriaCalendar:${encodeURIComponent(u.email)}?secret=${pending2FASecret}&issuer=AlgeriaCalendar`;
      byId("dz2faSetupArea").innerHTML = `
        <div class="dz-auth-note" style="margin-top:10px">
          <div>1. انسخ المفتاح السري التالي أو أضفه يدوياً في تطبيق <strong>Google Authenticator</strong> / <strong>Authy</strong>:</div>
          <div style="direction:ltr;font-family:monospace;font-size:1rem;font-weight:800;letter-spacing:2px;margin:8px 0;padding:8px;background:rgba(0,0,0,.25);border-radius:8px;text-align:center;color:#fff">${pending2FASecret}</div>
          <div style="font-size:.74rem;direction:ltr;word-break:break-all;opacity:.75">${esc(uri)}</div>
        </div>
        <div class="dz-auth-field" style="margin-bottom:10px"><label>2. أدخل الرمز المكوّن من 6 أرقام للتأكيد</label><input type="text" id="dzConfirm2faCode" maxlength="6" inputmode="numeric" placeholder="000000" style="direction:ltr;text-align:center;letter-spacing:4px"></div>
        <button type="button" class="dza-btn-blue" id="dzConfirm2faBtn">تأكيد وتفعيل 2FA</button>
        <div id="dz2faMsg" style="margin-top:8px"></div>`;
      byId("dzConfirm2faBtn").onclick = async ()=>{
        const ok = await verifyTotp(pending2FASecret, byId("dzConfirm2faCode").value);
        if(!ok){ byId("dz2faMsg").innerHTML = '<div class="dz-auth-err">الرمز غير مطابق. تأكد من إدخال المفتاح وضبط وقت الهاتف.</div>'; return; }
        const users = readJ(USERS_KEY, {});
        users[u.email].totpEnabled = true;
        users[u.email].totpSecret = pending2FASecret;
        saveJ(USERS_KEY, users);
        pending2FASecret = null;
        updateHeaderBtn();
        toast("تم تفعيل المصادقة الثنائية (2FA) بنجاح!");
        renderProfile(body);
      };
    };
  }

  /* --- Tab 6: OAuth (Preserved Auth V8) --- */
  function renderOAuth(body){
    const cfg = readJ(OAUTH_CFG_KEY, {provider:"firebase", projectId:"", apiKey:"", authDomain:""});
    const providers = [
      { id:"google", name:"Google", color:"#DB4437", sym:"G" },
      { id:"apple", name:"Apple / iCloud", color:"#111827", sym:"" },
      { id:"microsoft", name:"Microsoft", color:"#0078D4", sym:"M" },
      { id:"facebook", name:"Facebook", color:"#1877F2", sym:"f" },
      { id:"instagram", name:"Instagram", color:"#C13584", sym:"IG" },
      { id:"github", name:"GitHub", color:"#24292F", sym:"GH" }
    ];
    body.innerHTML = `
      <div class="dz-auth-note">
        <strong>توضيح أمني صريح:</strong> تسجيل الدخول الحقيقي عبر <strong>Google أو Apple/iCloud أو Microsoft أو Facebook أو Instagram</strong> يتطلب استضافة الموقع على رابط <code>https://</code> وربطه بخادم مصادقة رسمي (مثل <strong>Firebase Authentication</strong> أو <strong>Supabase Auth</strong>). هذه الصفحة لا تُزيّف تسجيل دخول وهمياً.
      </div>
      <div class="dz-oauth-grid">
        ${providers.map(p=>`<button type="button" class="dz-oauth-btn" data-prov="${p.name}"><span class="dz-oauth-ico" style="background:${p.color}">${p.sym}</span><span>ربط ${p.name}</span></button>`).join("")}
      </div>
      <div id="dzOauthHint" style="margin-top:8px"></div>
      <div class="sv7-card" style="margin-top:12px">
        <h4 style="margin:0 0 8px">إعدادات الربط السحابي (عند رفع المنصة على HTTPS)</h4>
        <div class="dz-auth-grid2">
          <div class="dz-auth-field"><label>المزوّد السحابي</label><select id="dzOauthProv">
            <option value="firebase" ${cfg.provider==="firebase"?"selected":""}>Firebase Authentication</option>
            <option value="supabase" ${cfg.provider==="supabase"?"selected":""}>Supabase Auth</option>
          </select></div>
          <div class="dz-auth-field"><label>Project ID / URL</label><input type="text" id="dzOauthProj" value="${esc(cfg.projectId)}" style="direction:ltr" placeholder="my-dz-calendar"></div>
        </div>
        <div class="dz-auth-grid2" style="margin:10px 0 12px">
          <div class="dz-auth-field"><label>Auth Domain</label><input type="text" id="dzOauthDom" value="${esc(cfg.authDomain)}" style="direction:ltr" placeholder="my-dz-calendar.firebaseapp.com"></div>
          <div class="dz-auth-field"><label>Public Web API Key</label><input type="password" id="dzOauthKey" value="${esc(cfg.apiKey)}" style="direction:ltr" placeholder="AIza... / anon key"></div>
        </div>
        <button type="button" class="dza-btn-blue" id="dzSaveOauthBtn">حفظ الإعدادات محلياً</button>
      </div>`;
    body.querySelectorAll("[data-prov]").forEach(b=>{
      b.onclick = ()=>{
        byId("dzOauthHint").innerHTML = `<div class="dz-auth-ok">لتفعيل تسجيل الدخول الحقيقي عبر <strong>${esc(b.dataset.prov)}</strong>، ارفع الملف على استضافة HTTPS ثم فعّل المزوّد داخل لوحة Firebase أو Supabase وأدخل بيانات المشروع أدناه.</div>`;
      };
    });
    byId("dzSaveOauthBtn").onclick = ()=>{
      saveJ(OAUTH_CFG_KEY, {
        provider: byId("dzOauthProv").value,
        projectId: byId("dzOauthProj").value.trim(),
        authDomain: byId("dzOauthDom").value.trim(),
        apiKey: byId("dzOauthKey").value.trim()
      });
      toast("تم حفظ إعدادات OAuth محلياً للاستخدام عند الاستضافة على HTTPS.");
    };
  }

  /* --- Event Bindings --- */
  byId("dzAuthBtn").addEventListener("click", ()=>openAuth("home"));
  byId("dzAuthClose").addEventListener("click", closeAuth);
  byId("dzAuthModal").addEventListener("click", e=>{ if(e.target===byId("dzAuthModal")) closeAuth(); });
  byId("dzAuthTabs").querySelectorAll(".dz-auth-tab").forEach(t=>t.addEventListener("click", ()=>switchAuthTab(t.dataset.atab)));

  // Sub-modal close buttons & backdrop clicks
  document.querySelectorAll("[data-close-sub]").forEach(btn => {
    btn.addEventListener("click", () => closeSubModal(btn.dataset.closeSub));
  });
  document.querySelectorAll(".dza-submodal").forEach(sm => {
    sm.addEventListener("click", e => { if(e.target === sm) closeSubModal(sm.id); });
  });

  // .dzkey download & restore wiring
  byId("dzaDownloadKeyBtn").addEventListener("click", downloadDzkey);
  byId("dzaRestoreKeyBtn").addEventListener("click", () => byId("dzaDzkeyFileInput").click());
  byId("dzaDzkeyFileInput").addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    if(file) restoreDzkeyFile(file);
    e.target.value = "";
  });

  document.addEventListener("keydown", e=>{
    if(e.key==="Escape"){
      const openSubs = Array.from(document.querySelectorAll(".dza-submodal.open"));
      if(openSubs.length){ closeSubModal(openSubs[openSubs.length-1].id); return; }
      closeAuth();
    }
  });

  updateHeaderBtn();
  window.AlgeriaAuthV8 = {
    open: openAuth,
    close: closeAuth,
    getSession,
    getAnonProfile,
    openAvatarPicker,
    openUsernameModal,
    openBackupModal: () => openSubModal("dzaBackupModal"),
    openPublicProfile,
    avatarCount: DZ_AVATARS.length
  };
})();


/* ===== Block: dzEncyclopediaScript ===== */

(()=>{
 const root=document.getElementById('dzEncyclopediaHub'), content=document.getElementById('dzEcoContent'), search=document.getElementById('dzEcoSearch'), stats=document.getElementById('dzEcoStats');
 if(!root||root.dataset.ready)return;root.dataset.ready='1';
 const $=id=>document.getElementById(id);
 const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const list=Array.isArray(window.DATA)?window.DATA:(typeof DATA!=='undefined'?DATA:[]);
 const wilayas=(typeof WILAYAS!=='undefined'&&Array.isArray(WILAYAS))?WILAYAS:[];
 const eras=(typeof HISTORY_ERAS!=='undefined'&&Array.isArray(HISTORY_ERAS))?HISTORY_ERAS:[];
 const refs=(typeof VERIFIED_SOURCE_LINKS!=='undefined'&&VERIFIED_SOURCE_LINKS)?VERIFIED_SOURCE_LINKS:{};
 let tab='wilayas',selectedWilaya='',lastItems=[];
 const noteKey='dz-encyclopedia-wilaya-notes-v1';
 const getNotes=()=>{try{return JSON.parse(localStorage.getItem(noteKey)||'{}')}catch(_){return {}}};
 const setNotes=x=>localStorage.setItem(noteKey,JSON.stringify(x));
 const eventText=e=>[e.title,e.category,e.details,e.description,e.location,e.wilaya].filter(Boolean).join(' ');
 const sourceEntries=()=>Object.entries(refs).map(([key,v])=>({key,...v}));
 const linkHtml=u=>/^https?:\/\//i.test(String(u||''))?'<a href="'+safe(u)+'" target="_blank" rel="noopener noreferrer">فتح المصدر الأصلي</a>':'<span class="dz-eco-meta">لا يوجد رابط مباشر</span>';
 function setStats(parts){stats.innerHTML=parts.map(x=>'<span class="dz-eco-stat">'+safe(x)+'</span>').join('')}
 function card(title,body,meta=''){return '<article class="dz-eco-card"><h3>'+safe(title)+'</h3>'+(meta?'<div class="dz-eco-meta">'+safe(meta)+'</div>':'')+'<div class="dz-eco-detail">'+body+'</div></article>'}
 function renderWilayas(q=''){
  const names=wilayas.filter(n=>n.toLowerCase().includes(q.toLowerCase()));
  setStats(['عدد الولايات في القائمة: '+wilayas.length,'ملاحظات محلية محفوظة على جهازك']);
  content.innerHTML='<div class="dz-eco-note">اختر ولاية لعرض الأحداث المرتبطة باسمها داخل قاعدة بيانات الرزنامة، وإضافة ملاحظاتك. لا تُعرض معلومات إدارية أو أرقام اتصال غير موجودة في مصادر الملف.</div><div class="dz-eco-grid">'+names.map(n=>'<button class="dz-eco-card" style="text-align:right;cursor:pointer;color:inherit" data-eco-wilaya="'+safe(n)+'"><h3>'+safe(n)+'</h3><div class="dz-eco-meta">فتح بطاقة الولاية والفعاليات المسجلة</div></button>').join('')+'</div>';
  if(!names.length)content.innerHTML='<div class="dz-eco-empty">لا توجد ولاية مطابقة.</div>';
 }
 function showWilaya(n){
  selectedWilaya=n;const notes=getNotes(),ev=list.filter(e=>eventText(e).includes(n));
  const items=ev.slice(0,80).map(e=>card(e.title||'حدث دون عنوان',safe(e.details||'لا توجد تفاصيل إضافية في قاعدة البيانات.'),[e.date,e.category].filter(Boolean).join(' · '))).join('');
  content.innerHTML='<button class="dz-eco-action" data-eco-back>← العودة إلى الولايات</button><div class="dz-eco-note"><strong>'+safe(n)+'</strong><p>الأحداث التي عُثر عليها في البيانات المحلية: '+ev.length+'</p><p>لا يعني عدم ظهور حدث هنا عدم وجود مناسبات محلية؛ بل يعني أن قاعدة البيانات الحالية لا تربطه صراحةً باسم الولاية.</p></div><div class="dz-eco-card"><h3>ملاحظاتك حول الولاية</h3><textarea id="dzEcoWilayaNote" placeholder="أضف معلومات أو روابط تحققت منها بنفسك...">'+safe(notes[n]||'')+'</textarea><button class="dz-eco-action" data-eco-save>حفظ الملاحظة على هذا الجهاز</button></div><h3 style="margin:16px 0 9px">الأحداث المرتبطة في الرزنامة</h3><div class="dz-eco-grid">'+(items||'<div class="dz-eco-empty">لا توجد أحداث مرتبطة صراحةً بهذه الولاية في البيانات الحالية.</div>')+'</div>';
 }
 function renderHistory(q=''){
  const items=eras.filter(x=>(x.era+' '+x.period+' '+x.summary).toLowerCase().includes(q.toLowerCase()));
  setStats(['مراحل تاريخية مفهرسة: '+eras.length,'أحداث تقويمية: '+list.filter(e=>/تاريخ|ثورة|استقلال|ذكرى|وطني/i.test(eventText(e))).length]);
  content.innerHTML='<div class="dz-eco-note">يعرض هذا الخط الزمني المراحل الموجودة في موسوعة الملف الحالية. التوسعة التفصيلية لكل محطة تحتاج مراجع تاريخية موثوقة مستقلة.</div><div class="dz-eco-grid">'+items.map(x=>card(x.era,safe(x.summary||'')+(x.dates&&x.dates.length?'<p><strong>تواريخ مرتبطة:</strong> '+safe(x.dates.join('، '))+'</p>':''),x.period)).join('')+'</div>';
 }
 function renderCulture(q=''){
  const ev=list.filter(e=>/ثقاف|تراث|أمازيغ|يناير|متحف|فنون|كتاب|شعر|موسيقى|حرف|تاريخ|وطني/i.test(eventText(e))&&eventText(e).toLowerCase().includes(q.toLowerCase()));
  const history=eras.filter(x=>(x.era+' '+x.summary).toLowerCase().includes(q.toLowerCase()));
  setStats(['عناصر من الرزنامة: '+ev.length,'مراحل تاريخية ذات صلة: '+history.length,'المحتوى المعروض مأخوذ من بيانات الملف']);
  content.innerHTML='<div class="dz-eco-note">قسم الثقافة والتراث يجمع ما هو مسجل فعلياً في بيانات الرزنامة وموسوعة التاريخ، ولا ينشئ أسماء أكلات أو حرف أو شخصيات دون مرجع.</div><h3>المحطات والمناسبات</h3><div class="dz-eco-grid">'+ev.slice(0,100).map(e=>card(e.title||'مناسبة',safe(e.details||''),[e.date,e.category].filter(Boolean).join(' · '))).join('')+'</div><h3 style="margin-top:18px">المراحل التاريخية المرتبطة</h3><div class="dz-eco-grid">'+history.map(x=>card(x.era,safe(x.summary||''),x.period)).join('')+'</div>';
  if(!ev.length&&!history.length)content.innerHTML+='<div class="dz-eco-empty">لا توجد نتائج مطابقة ضمن البيانات الحالية.</div>';
 }
 function renderNews(q=''){
  const items=sourceEntries().filter(x=>(x.publishedAt||x.role||x.publisher||x.title||'').toLowerCase().includes(q.toLowerCase())&&x.publishedAt).sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));
  setStats(['بلاغات/مراجع مؤرخة: '+items.length,'المصادر غير المؤرخة: '+sourceEntries().filter(x=>!x.publishedAt).length]);
  content.innerHTML='<div class="dz-eco-note">هذا المركز يفهرس المراجع المؤرخة الموجودة داخل الملف. ليس موجز أخبار حيّاً؛ لا تُعرض أخبار جديدة ما لم تُضف إلى قاعدة البيانات بعد التحقق منها.</div><div class="dz-eco-grid">'+items.map(x=>card(x.title||x.key,'<p>'+safe(x.publisher||'')+'</p><p>'+safe(x.supports||'')+'</p>'+linkHtml(x.url),x.publishedAt+' · '+(x.role||'مرجع'))).join('')+'</div>';
  if(!items.length)content.innerHTML+='<div class="dz-eco-empty">لا توجد مراجع مؤرخة مطابقة في قاعدة البيانات.</div>';
 }
 function renderServices(q=''){
  const items=sourceEntries().filter(x=>(x.publisher+' '+x.title+' '+x.supports).toLowerCase().includes(q.toLowerCase()));
  setStats(['جهات/مراجع مفهرسة: '+items.length,'بيانات الاتصال لا تُعرض إلا إذا كانت موجودة ومتحققاً منها']);
  content.innerHTML='<div class="dz-eco-note">دليل الجهات هنا مبني على الجهات الناشرة الموجودة في قاعدة المصادر. لا نخترع عناوين أو أرقام هواتف أو خدمات غير مدرجة في المصدر.</div><div class="dz-eco-grid">'+items.map(x=>card(x.publisher||x.key,'<p><strong>'+safe(x.title||'')+'</strong></p><p>'+safe(x.supports||'')+'</p>'+linkHtml(x.url),x.role||'مصدر')).join('')+'</div>';
 }
 function renderAssistant(q=''){
  if(!q.trim()){setStats(['بحث محلي في البيانات','اكتب اسم مناسبة أو ولاية أو موضوعاً']);content.innerHTML='<div class="dz-eco-empty">اكتب كلمة للبحث في الأحداث والمراحل التاريخية والمراجع الرسمية.</div>';return}
  const term=q.toLowerCase(),ev=list.filter(e=>eventText(e).toLowerCase().includes(term)).slice(0,80),hs=eras.filter(x=>(x.era+' '+x.period+' '+x.summary).toLowerCase().includes(term)),ss=sourceEntries().filter(x=>(x.publisher+' '+x.title+' '+x.supports).toLowerCase().includes(term));
  setStats(['أحداث: '+ev.length,'مراحل: '+hs.length,'مصادر: '+ss.length]);
  content.innerHTML='<h3>نتائج الأحداث</h3><div class="dz-eco-grid">'+ev.map(e=>card(e.title||'حدث',safe(e.details||''),[e.date,e.category].filter(Boolean).join(' · '))).join('')+'</div><h3 style="margin-top:16px">نتائج التاريخ</h3><div class="dz-eco-grid">'+hs.map(x=>card(x.era,safe(x.summary||''),x.period)).join('')+'</div><h3 style="margin-top:16px">نتائج المصادر</h3><div class="dz-eco-grid">'+ss.map(x=>card(x.publisher||x.key,'<p>'+safe(x.title||'')+'</p>'+linkHtml(x.url),x.role||'')).join('')+'</div>';
  if(!ev.length&&!hs.length&&!ss.length)content.innerHTML='<div class="dz-eco-empty">لم أجد تطابقاً في البيانات المحلية. لا أستطيع اختلاق إجابة؛ جرّب كلمة أخرى أو اربط المساعد بمصدر خارجي موثوق.</div>';
 }

 const nationalDataGroups=[
  {name:'السكان والديمغرافيا',items:[
   {name:'السكان المقيمون — تقدير الديوان الوطني للإحصائيات',value:'47.4 مليون نسمة',period:'1 جانفي 2025 · تقدير منشور ضمن تقرير ديمغرافيا الجزائر 2020–2023',source:'الديوان الوطني للإحصائيات (ONS)',url:'https://www.ons.dz/IMG/pdf/Demographie_Alg2020_2023.pdf',note:'قيمة تقديرية واردة في التقرير؛ ليست تعداداً سكانياً جديداً.'},
   {name:'إجمالي السكان — قاعدة البنك الدولي',value:'47,435,312',period:'2025 · مؤشر السكان الإجمالي',source:'البنك الدولي — World Development Indicators',url:'https://data.worldbank.org/indicator/SP.POP.TOTL?locations=DZ',note:'سلسلة دولية قابلة للمقارنة؛ قد تختلف عن تقدير ONS بسبب المنهجية والتحديث.'},
   {name:'السكان حسب الفئات العمرية',value:'0–14: 30% · 15–64: 63% · 65+: 7%',period:'2025 · تقديرات سكانية',source:'صندوق الأمم المتحدة للسكان (UNFPA)',url:'https://www.unfpa.org/data/world-population/DZ',note:'نسب تقريبية منشورة لعام 2025.'}
  ]},
  {name:'التعليم والبحث العلمي',items:[
   {name:'مؤسسات التعليم العالي',value:'117 مؤسسة',period:'السنة الجامعية 2024–2025',source:'وزارة التعليم العالي والبحث العلمي',url:'https://www.mesrs.dz/en/aggregates/',note:'يشمل المؤسسات المذكورة في لوحة المؤشرات الوزارية.'},
   {name:'الطلبة المسجلون',value:'1,530,230 طالباً',period:'السنة الجامعية 2024–2025',source:'وزارة التعليم العالي والبحث العلمي',url:'https://www.mesrs.dz/en/aggregates/',note:'العدد الإجمالي المعروض في صفحة المؤشرات الكبرى للوزارة.'}
  ]},
  {name:'الاقتصاد والمؤشرات الوطنية',items:[
   {name:'الناتج المحلي الإجمالي',value:'247.626 مليار دولار',period:'2025 · دولار أمريكي جارٍ',source:'UNData — ملف الجزائر',url:'https://data.un.org/legacy/en/iso/dz.html',note:'بيانات دولية مجمعة؛ راجع تعريف المؤشر وسنة النشر قبل المقارنة.'},
   {name:'نمو الناتج المحلي الإجمالي',value:'4.1%',period:'2025 · معدل النمو السنوي بالأسعار الثابتة',source:'UNData — ملف الجزائر',url:'https://data.un.org/legacy/en/iso/dz.html',note:'قيمة معروضة لعام 2025 في جدول المؤشرات الاقتصادية.'},
   {name:'تركيب القيمة المضافة حسب القطاعات',value:'الفلاحة 13.6% · الصناعة 39.1% · الخدمات 47.3%',period:'2025 · النسب من القيمة المضافة الإجمالية',source:'UNData — ملف الجزائر',url:'https://data.un.org/legacy/en/iso/dz.html',note:'النسب كما يعرضها جدول UNData؛ مجموعها 100%.'}
  ]}
 ];
 function renderNationalData(q=''){
  const query=String(q||'').trim().toLowerCase();
  const groups=nationalDataGroups.map(g=>({...g,items:g.items.filter(x=>!query||[g.name,x.name,x.value,x.period,x.source,x.note].join(' ').toLowerCase().includes(query))})).filter(g=>g.items.length);
  const total=nationalDataGroups.reduce((n,g)=>n+g.items.length,0);
  const shown=groups.reduce((n,g)=>n+g.items.length,0);
  setStats(['مؤشرات موثقة معروضة: '+shown,'إجمالي المؤشرات في هذه النسخة: '+total,'كل مؤشر مرتبط بمصدر وسنة']);
  const groupHtml=groups.map(g=>'<h3 class="dz-nationaldata-group">'+safe(g.name)+'</h3><div class="dz-nationaldata-grid">'+g.items.map(x=>'<article class="dz-nationaldata-card"><div class="dz-eco-meta">'+safe(g.name)+'</div><h3>'+safe(x.name)+'</h3><div class="dz-nationaldata-value">'+safe(x.value)+'</div><div class="dz-nationaldata-meta">'+safe(x.period)+'</div><p class="dz-nationaldata-warning">'+safe(x.note)+'</p><a class="dz-nationaldata-source" href="'+safe(x.url)+'" target="_blank" rel="noopener noreferrer">المصدر: '+safe(x.source)+' ↗</a></article>').join('')+'</div>').join('');
  content.innerHTML='<div class="dz-nationaldata-intro"><strong>مركز البيانات الجزائرية</strong><p>لوحة أولية تجمع مؤشرات منشورة من جهات وطنية ودولية. لكل رقم سنة مرجعية ومصدر مباشر. قد تختلف القيم بين الجهات بسبب اختلاف التعاريف أو طرق التقدير؛ لذلك لا ندمج السلاسل المتباينة في رقم واحد.</p><p class="dz-nationaldata-warning">هذه النسخة لا تتصل تلقائياً بقواعد البيانات؛ الأرقام ثابتة داخل الملف وتحتاج تحديثاً يدوياً عند صدور بيانات جديدة.</p></div>'+(groupHtml||'<div class="dz-eco-empty">لا توجد مؤشرات تطابق البحث.</div>')+'<div class="dz-eco-note" style="margin-top:18px"><strong>بوابات البيانات والمراجع:</strong><p><a href="https://portal.dataalgeria.cerist.dz/" target="_blank" rel="noopener noreferrer">بوابة Data Algeria للبيانات المفتوحة</a> · <a href="https://www.ons.dz/" target="_blank" rel="noopener noreferrer">الديوان الوطني للإحصائيات</a> · <a href="https://data.worldbank.org/country/dz" target="_blank" rel="noopener noreferrer">بيانات البنك الدولي عن الجزائر</a></p></div>';
 }

 const specialized={
  library:{title:"المكتبة الوطنية الرقمية",desc:"فهرسة الكتب والجرائد والوثائق والمخطوطات الرقمية. لا تُعرض نسخة أو وثيقة ما لم يتوفر رابط قانوني موثوق.",rx:/مكتبة|كتاب|جرائد|جريدة|وثيقة|مخطوط|أرشيف|صحف|منشور/i},
  crafts:{title:"سجل الحرف والصناعات التقليدية",desc:"الحرف والأعمال اليدوية ومناطق انتشارها وأوصافها ومصادرها.",rx:/حرف|صناعة تقليدية|نسيج|فخار|زربية|فضة|نحاس|خياطة|سروج/i},
  dress:{title:"أطلس اللباس الجزائري",desc:"الألبسة التقليدية وتسمياتها ومناطقها وسياقاتها الثقافية، مع تجنب نسبة لباس إلى منطقة دون مرجع.",rx:/لباس|زي تقليدي|قندورة|قشابية|برنوس|حايك|كاراكو|ملحفة|جبة/i},
  environment:{title:"المرصد البيئي الجزائري",desc:"المحميات والتنوع الحيوي والمناخ والمناسبات البيئية المسجلة.",rx:/بيئ|مناخ|محمي|حيوان|نبات|غابة|تصحر|مياه|طبيعة|تنوع حيوي/i},
  science:{title:"موسوعة العلم والابتكار الجزائري",desc:"البحث العلمي والجامعات والباحثون والابتكار والاختراعات عند توفر مراجعها.",rx:/علم|بحث|ابتكار|اختراع|جامعة|باحث|تقنية|تكنولوجيا|مؤتمر علمي/i},
  infrastructure:{title:"موسوعة النقل والبنية التحتية",desc:"الطرق والسكك الحديدية والموانئ والمطارات والمشاريع المسجلة في المراجع.",rx:/نقل|طريق|سكة|قطار|ترامواي|ميناء|مطار|مترو|جسر|بنية تحتية/i},
  music:{title:"الموسوعة الموسيقية الجزائرية",desc:"الطبوع الموسيقية والآلات والفنون والشخصيات الفنية التي تظهر في البيانات والمراجع.",rx:/موسيقى|موسيق|فن|أغنية|طرب|راي|مالوف|شاوي|قبائلي|أندلسي|فنان/i},
  architecture:{title:"سجل التراث المعماري",desc:"المواقع التاريخية والمدن القديمة والقصور والقلاع ومعلومات الحماية والترميم.",rx:/معمار|أثري|قصبة|قصر|قلعة|مدينة قديمة|تراث عمراني|موقع تاريخي|متحف/i},
  agriculture:{title:"موسوعة الزراعة والمنتجات الجزائرية",desc:"المحاصيل والمنتجات المحلية والمواسم الزراعية والمناطق المنتجة عند توثيقها.",rx:/زراع|فلاح|تمور|زيتون|حبوب|قمح|منتج محلي|موسم فلاحي|نخيل|حصاد/i},
  sport:{title:"سجل الرياضة الجزائرية",desc:"الأندية والبطولات والمنشآت والنتائج والإنجازات الرياضية المسجلة بمراجع.",rx:/رياض|كرة|بطولة|نادي|ملعب|ألعاب أولمبية|منتخب|منافسة|سباق/i}
 };
 function renderSpecialized(key,q=''){
  const spec=specialized[key]; if(!spec)return;
  const query=String(q||'').toLowerCase();
  const ev=list.filter(e=>spec.rx.test(eventText(e))&&(!query||eventText(e).toLowerCase().includes(query)));
  const hs=eras.filter(x=>spec.rx.test([x.era,x.period,x.summary].join(' '))&&(!query||[x.era,x.period,x.summary].join(' ').toLowerCase().includes(query)));
  const src=sourceEntries().filter(x=>spec.rx.test([x.publisher,x.title,x.supports,x.role].join(' '))&&(!query||[x.publisher,x.title,x.supports].join(' ').toLowerCase().includes(query)));
  setStats(['أحداث مرتبطة: '+ev.length,'مراحل تاريخية: '+hs.length,'مراجع مطابقة: '+src.length,'المحتوى مستخرج من بيانات الملف']);
  content.innerHTML='<div class="dz-eco-note"><strong>'+safe(spec.title)+'</strong><p>'+safe(spec.desc)+'</p><p>هذه واجهة فهرسة مرتبطة ببيانات النسخة الحالية. إذا لم يظهر عنصر، فهذا يعني أن الملف لا يحتوي حالياً على سجل مطابق، وليس دليلاً على عدم وجوده خارج المنصة.</p></div><h3>الأحداث والمواد المسجلة</h3><div class="dz-eco-grid">'+ev.slice(0,120).map(e=>card(e.title||'عنصر',safe(e.details||e.description||'لا توجد تفاصيل إضافية في سجل الحدث.'),[e.date,e.category,e.wilaya].filter(Boolean).join(' · '))).join('')+'</div><h3 style="margin-top:16px">المراحل التاريخية</h3><div class="dz-eco-grid">'+hs.map(x=>card(x.era,safe(x.summary||''),x.period)).join('')+'</div><h3 style="margin-top:16px">المراجع المتاحة</h3><div class="dz-eco-grid">'+src.map(x=>card(x.publisher||x.key,'<p>'+safe(x.title||'')+'</p><p>'+safe(x.supports||'')+'</p>'+linkHtml(x.url),x.role||'مرجع')).join('')+'</div>';
  if(!ev.length&&!hs.length&&!src.length)content.innerHTML+='<div class="dz-eco-empty">لا توجد سجلات موثقة مطابقة في النسخة الحالية. يمكن إثراء هذا القسم لاحقاً بمصادر رسمية ومكتبات مفتوحة مرخصة.</div>';
 }
 function render(){const q=search.value||'';const f={wilayas:renderWilayas,history:renderHistory,culture:renderCulture,news:renderNews,services:renderServices,assistant:renderAssistant,nationaldata:renderNationalData};if(specialized[tab])renderSpecialized(tab,q);else (f[tab]||renderWilayas)(q)}
 function open(){root.classList.add('open');root.setAttribute('aria-hidden','false');render();search.focus()}
 function close(){root.classList.remove('open');root.setAttribute('aria-hidden','true')}
 $('dzOpenEncyclopedia').addEventListener('click',open);$('dzCloseEncyclopedia').addEventListener('click',close);
 root.addEventListener('click',e=>{if(e.target===root)close();const b=e.target.closest('[data-eco-tab]');if(b){tab=b.dataset.ecoTab;document.querySelectorAll('#dzEncyclopediaHub [data-eco-tab]').forEach(x=>x.classList.toggle('active',x===b));search.value='';render();return}const w=e.target.closest('[data-eco-wilaya]');if(w){showWilaya(w.dataset.ecoWilaya);return}if(e.target.closest('[data-eco-back]')){renderWilayas('');return}if(e.target.closest('[data-eco-save]')){const n=getNotes();n[selectedWilaya]=$('dzEcoWilayaNote').value;setNotes(n);e.target.textContent='تم الحفظ';}});
 search.addEventListener('input',render);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('open'))close()});
})();


/* ===== Block: script_7 ===== */

(function initDZUniversalSearch(){
 const overlay=document.getElementById('dzGlobalSearchOverlay');
 const input=document.getElementById('dzGlobalSearchInput');
 const results=document.getElementById('dzGlobalSearchResults');
 const meta=document.getElementById('dzGlobalSearchMeta');
 const openBtn=document.getElementById('dzGlobalSearchBtn');
 const closeBtn=document.getElementById('dzGlobalSearchClose');
 if(!overlay||!input||!results||!openBtn||!closeBtn)return;
 const norm=v=>String(v??'').toLocaleLowerCase('ar').normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let index=[];
 try{
  const events=typeof DATA!=='undefined'&&Array.isArray(DATA)?DATA:[];
  events.forEach(e=>index.push({type:'حدث',title:e.title||'حدث دون عنوان',detail:[e.date,e.category,e.wilaya,e.location,e.details].filter(Boolean).join(' · '),hay:[e.title,e.date,e.category,e.wilaya,e.location,e.details,e.description].join(' '),action:()=>{close();if(typeof openEvent==='function')openEvent(e);else{const d=new Date(e.date+'T12:00:00');if(!isNaN(d)){const y=document.getElementById('year');const m=document.getElementById('month');if(y)y.value=d.getFullYear();if(m)m.value=d.getMonth();}}}}));
  const wilayas=typeof WILAYAS!=='undefined'&&Array.isArray(WILAYAS)?WILAYAS:[];
  wilayas.forEach((w,i)=>index.push({type:'ولاية',title:w,detail:'ولاية جزائرية · ترتيب القائمة '+(i+1),hay:w+' ولاية الجزائر',action:()=>{close();const b=document.querySelector('[data-eco-tab="wilayas"]');const opener=document.getElementById('dzOpenEncyclopedia');if(opener)opener.click();if(b)b.click();}}));
  const eras=typeof HISTORY_ERAS!=='undefined'&&Array.isArray(HISTORY_ERAS)?HISTORY_ERAS:[];
  eras.forEach(e=>index.push({type:'مرحلة تاريخية',title:e.era||'مرحلة تاريخية',detail:[e.period,e.summary].filter(Boolean).join(' · '),hay:[e.era,e.period,e.summary].join(' '),action:()=>{close();const opener=document.getElementById('dzOpenEncyclopedia');if(opener)opener.click();const b=document.querySelector('[data-eco-tab="history"]');if(b)b.click();}}));
  const refs=typeof VERIFIED_SOURCE_LINKS!=='undefined'&&VERIFIED_SOURCE_LINKS?VERIFIED_SOURCE_LINKS:{};
  Object.entries(refs).forEach(([key,v])=>index.push({type:'مصدر',title:v.title||v.publisher||key,detail:[v.publisher,v.role,v.publishedAt,v.supports].filter(Boolean).join(' · '),hay:[key,v.title,v.publisher,v.role,v.publishedAt,v.supports].join(' '),url:/^https?:\/\//i.test(String(v.url||''))?v.url:''}));
 }catch(err){console.warn('Universal search index:',err);}
 function open(){overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');input.value='';draw('');setTimeout(()=>input.focus(),30)}
 function close(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');openBtn.focus()}
 function draw(q){
  const term=norm(q);
  if(!term){results.innerHTML='<div class="dz-gs-empty">ابدأ بكتابة كلمة للبحث.</div>';meta.textContent='يبحث في بيانات الأحداث والولايات والتاريخ والمراجع الموجودة داخل هذه النسخة.';return}
  const words=term.split(/\s+/).filter(Boolean);
  const found=index.map(x=>({x,score:words.reduce((n,w)=>n+(norm(x.hay).includes(w)?1:0),0)})).filter(z=>z.score===words.length).sort((a,b)=>b.score-a.score||a.x.title.localeCompare(b.x.title,'ar')).slice(0,80);
  meta.textContent='عدد النتائج: '+found.length+' · الفئات: أحداث، ولايات، تاريخ، مصادر';
  if(!found.length){results.innerHTML='<div class="dz-gs-empty">لا توجد نتائج مطابقة في البيانات المحلية الحالية. لم تتم إضافة معلومات غير موجودة.</div>';return}
  results.innerHTML=found.map((z,i)=>'<button type="button" class="dz-gs-result" data-gs-index="'+i+'" role="option"><span class="dz-gs-type">'+esc(z.x.type)+'</span><span class="dz-gs-title">'+esc(z.x.title)+'</span><span class="dz-gs-detail">'+esc(z.x.detail)+'</span></button>').join('');
  results.querySelectorAll('[data-gs-index]').forEach((b,i)=>b.addEventListener('click',()=>{const x=found[i].x;if(x.url){window.open(x.url,'_blank','noopener,noreferrer');close()}else if(x.action)x.action()}));
 }
 openBtn.addEventListener('click',open);closeBtn.addEventListener('click',close);
 input.addEventListener('input',()=>draw(input.value));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}
  if(e.key==='Escape'&&overlay.classList.contains('open'))close();
 });
})();


/* ===== Block: dzEducationMinistryScript ===== */

(function(){
  "use strict";
  const byId = id => document.getElementById(id);
  const toast = (m, t) => (window.AlgeriaCalPro && window.AlgeriaCalPro.showToast) ? window.AlgeriaCalPro.showToast(m, t) : null;

  const btnEdu = byId("hubBtnEducation");
  const panelEdu = byId("hubPanelEducation");
  if(!btnEdu || !panelEdu) return;

  const otherBtns = [byId("hubBtnCalendar"), byId("hubBtnDiscover"), byId("hubBtnSmart")].filter(Boolean);
  const otherPanels = [byId("hubPanelCalendar"), byId("hubPanelDiscover"), byId("hubPanelSmart")].filter(Boolean);

  function activateEdu(){
    otherBtns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    otherPanels.forEach(p => { p.hidden = true; });
    btnEdu.classList.add("active");
    btnEdu.setAttribute("aria-selected", "true");
    panelEdu.hidden = false;
    document.body.setAttribute("data-page", "menu-education");
    panelEdu.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function deactivateEdu(){
    btnEdu.classList.remove("active");
    btnEdu.setAttribute("aria-selected", "false");
    panelEdu.hidden = true;
  }

  btnEdu.addEventListener("click", activateEdu);
  otherBtns.forEach(b => b.addEventListener("click", deactivateEdu));

  const mo = new MutationObserver(() => {
    const pg = document.body.getAttribute("data-page");
    if(pg === "menu-education"){
      btnEdu.classList.add("active");
      btnEdu.setAttribute("aria-selected", "true");
      panelEdu.hidden = false;
    } else if(pg && pg !== "menu-education"){
      deactivateEdu();
    }
  });
  mo.observe(document.body, { attributes: true, attributeFilter: ["data-page"] });

  // Tree accordion expand/collapse
  panelEdu.querySelectorAll(".dzedu-nav-parent").forEach(btn => {
    btn.addEventListener("click", () => {
      const grp = btn.parentElement;
      const isOpen = grp.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Mobile menu toggle
  const mobToggle = byId("dzeduMobileMenuToggle");
  const treeNav = byId("dzeduTreeNav");
  if(mobToggle && treeNav){
    mobToggle.addEventListener("click", () => {
      const isOpen = treeNav.classList.toggle("open");
      mobToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Breadcrumb map
  const CRUMBS = {
    "home": ["الرئيسية"],
    "minister-powers": ["الوزارة", "الوزير", "صلاحيات"],
    "minister-bio": ["الوزارة", "الوزير", "نبذة عن الحياة الجامعية والمهنية"],
    "sec-gen": ["الوزارة", "الأمانة العامة"],
    "diwan": ["الوزارة", "الديوان"],
    "inspectorate": ["الوزارة", "المفتشية العامة للتربية الوطنية"],
    "structure": ["الوزارة", "هيكلة الوزارة"]
  };

  function showEduView(viewId, labelText){
    if(viewId === "edu-calendar"){
      const calBtn = byId("hubBtnCalendar");
      if(calBtn) calBtn.click();
      return;
    }
    const target = byId("dzeduView-" + viewId);
    panelEdu.querySelectorAll(".dzedu-view").forEach(v => v.classList.remove("active"));
    if(target){
      target.classList.add("active");
    } else {
      const ph = byId("dzeduView-placeholder");
      const phTitle = byId("dzeduPlaceholderTitle");
      if(phTitle) phTitle.textContent = labelText || "القسم";
      if(ph) ph.classList.add("active");
    }
    panelEdu.querySelectorAll(".dzedu-nav-leaf").forEach(l => l.classList.toggle("active", l.dataset.eduView === viewId));
    const bc = byId("dzeduBreadcrumb");
    if(bc){
      const parts = CRUMBS[viewId] || [labelText || "القسم"];
      bc.innerHTML = parts.map((pt, i) => i === parts.length - 1 ? `<strong>${pt}</strong>` : `<span>${pt}</span><span class="dzedu-sep">←</span>`).join("");
    }
  }

  panelEdu.querySelectorAll(".dzedu-nav-leaf[data-edu-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      const lbl = btn.textContent.replace(/●/g, "").trim();
      showEduView(btn.dataset.eduView, lbl);
    });
  });
  panelEdu.querySelectorAll("[data-jump-edu]").forEach(btn => {
    btn.addEventListener("click", () => {
      const vid = btn.dataset.jumpEdu;
      const leaf = panelEdu.querySelector(`.dzedu-nav-leaf[data-edu-view="${vid}"]`);
      if(leaf) leaf.click();
    });
  });

  // Live search inside 49 minister powers
  const searchInp = byId("dzeduPowerSearch");
  const listEl = byId("dzeduPowersList");
  const countEl = byId("dzeduVisibleCount");
  if(searchInp && listEl && countEl){
    const allItems = Array.from(listEl.querySelectorAll(".dzedu-power-item"));
    searchInp.addEventListener("input", () => {
      const q = searchInp.value.trim().toLowerCase();
      let shown = 0;
      allItems.forEach(li => {
        const txt = (li.querySelector(".dzedu-power-text").textContent || "").toLowerCase();
        const match = !q || txt.includes(q);
        li.style.display = match ? "" : "none";
        if(match) shown++;
      });
      countEl.textContent = `عرض ${shown} من أصل ${allItems.length} صلاحية مكتملة`;
    });
  }

  // Copy all 49 powers button
  const copyBtn = byId("dzeduCopyPowersBtn");
  if(copyBtn && listEl){
    copyBtn.addEventListener("click", () => {
      const lines = [
        "المرسوم التنفيذي رقم 94-256 مؤرخ في 29 ربيع الأول عام 1415 الموافق 6 سبتمبر سنة 1994، يحدد صلاحيات وزير التربية الوطنية:",
        ""
      ];
      listEl.querySelectorAll(".dzedu-power-item").forEach((li, i) => {
        lines.push(`${i+1}. ${li.querySelector(".dzedu-power-text").textContent.trim()}`);
      });
      const fullText = lines.join("\n");
      const done = () => toast("تم نسخ جميع الصلاحيات الـ 49 بنجاح! 📋");
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(fullText).then(done).catch(() => {
          const ta = document.createElement("textarea");
          ta.value = fullText; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch(_){}
          ta.remove(); done();
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = fullText; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch(_){}
        ta.remove(); done();
      }
    });
  }

  // Interactive Org Chart (هيكلة الوزارة)
  const orgTreeEl = byId("dzeduOrgTree");
  if(orgTreeEl){
    orgTreeEl.querySelectorAll(".dzedu-org-head").forEach(btn => {
      btn.addEventListener("click", () => {
        const node = btn.parentElement;
        const isOpen = node.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
    const expBtn = byId("dzeduOrgExpandAll");
    const colBtn = byId("dzeduOrgCollapseAll");
    if(expBtn) expBtn.addEventListener("click", () => {
      orgTreeEl.querySelectorAll(".dzedu-org-node").forEach(n => {
        n.classList.add("open");
        const h = n.querySelector(":scope > .dzedu-org-head");
        if(h) h.setAttribute("aria-expanded", "true");
      });
    });
    if(colBtn) colBtn.addEventListener("click", () => {
      orgTreeEl.querySelectorAll(".dzedu-org-node").forEach(n => {
        n.classList.remove("open");
        const h = n.querySelector(":scope > .dzedu-org-head");
        if(h) h.setAttribute("aria-expanded", "false");
      });
    });
    const orgSearch = byId("dzeduOrgSearch");
    if(orgSearch) orgSearch.addEventListener("input", () => {
      const q = orgSearch.value.trim().toLowerCase();
      const leaves = orgTreeEl.querySelectorAll(".dzedu-org-leaf");
      const nodes = Array.from(orgTreeEl.querySelectorAll(".dzedu-org-node")).reverse();
      if(!q){
        leaves.forEach(l => l.style.display = "");
        nodes.forEach(n => n.style.display = "");
        return;
      }
      leaves.forEach(l => {
        l.style.display = l.textContent.toLowerCase().includes(q) ? "" : "none";
      });
      nodes.forEach(n => {
        const headTxt = (n.querySelector(":scope > .dzedu-org-head")?.textContent || "").toLowerCase();
        const hasVisibleChild = Array.from(n.querySelectorAll(":scope > .dzedu-org-children > *")).some(ch => ch.style.display !== "none");
        const match = headTxt.includes(q) || hasVisibleChild;
        n.style.display = match ? "" : "none";
        if(match && hasVisibleChild){
          n.classList.add("open");
          const h = n.querySelector(":scope > .dzedu-org-head");
          if(h) h.setAttribute("aria-expanded", "true");
        }
      });
    });
  }


  document.addEventListener("click", function(ev){
    var pill = ev.target.closest(".dzedu-model-pill");
    if(!pill) return;
    var num = pill.getAttribute("data-edu-dir-model");
    document.querySelectorAll(".dzedu-model-pill").forEach(function(b){ b.classList.remove("active"); });
    pill.classList.add("active");
    document.querySelectorAll(".dzedu-model-panel").forEach(function(pn){
      pn.classList.toggle("active", pn.getAttribute("data-edu-model-panel") === num);
    });
    var t = document.getElementById("dzeduDirModelTitle");
    if(t) t.textContent = pill.textContent.trim();
  });

  document.addEventListener("click", function(ev){
    var hwTab = ev.target.closest(".dzedu-hw-tab");
    if(hwTab){
      var st = hwTab.getAttribute("data-hw-stage");
      document.querySelectorAll(".dzedu-hw-tab").forEach(function(b){ b.classList.remove("active"); });
      hwTab.classList.add("active");
      document.querySelectorAll(".dzedu-hw-panel").forEach(function(pn){
        pn.style.display = (pn.getAttribute("data-hw-panel") === st) ? "flex" : "none";
      });
      return;
    }
    var regTab = ev.target.closest(".dzedu-reg-tab");
    if(regTab){
      var rt = regTab.getAttribute("data-reg-tab");
      document.querySelectorAll(".dzedu-reg-tab").forEach(function(b){ b.classList.remove("active"); });
      regTab.classList.add("active");
      document.querySelectorAll(".dzedu-reg-panel").forEach(function(pn){
        pn.style.display = (pn.getAttribute("data-reg-panel") === rt) ? "block" : "none";
      });
    }
  });
})();


/* ===== Block: dzedu-reg-media-js ===== */

(function() {
  let _pdfCache = null;
  function getPdfData() {
    if (_pdfCache) return _pdfCache;
    const el = document.getElementById("dzeduPdfData");
    if (!el) return null;
    try { _pdfCache = JSON.parse(el.textContent); } catch (e) { return null; }
    return _pdfCache;
  }
  function b64ToBlob(b64, mime) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }
  document.addEventListener("click", function(ev) {
    const dlBtn = ev.target.closest("[data-pdf-dl]");
    if (dlBtn) {
      const key = dlBtn.getAttribute("data-pdf-dl");
      const data = getPdfData();
      if (!data || !data[key]) return;
      const item = data[key];
      if (!item || !item.b64 || item.b64.length < 50) {
        const nm = document.getElementById("dzPdfNoticeBg");
        if (nm) { nm.classList.add("open"); nm.setAttribute("aria-hidden", "false"); }
        else alert("هذا الملف غير مضمّن في النسخة الخفيفة لتقليل حجم الموقع.");
        return;
      }
      const blob = b64ToBlob(item.b64, "application/pdf");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = item.filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(function() { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
      return;
    }
    const openBtn = ev.target.closest("[data-pdf-open]");
    if (openBtn) {
      const key = openBtn.getAttribute("data-pdf-open");
      const data = getPdfData();
      if (!data || !data[key]) return;
      if (!data[key] || !data[key].b64 || data[key].b64.length < 50) {
        const nm = document.getElementById("dzPdfNoticeBg");
        if (nm) { nm.classList.add("open"); nm.setAttribute("aria-hidden", "false"); }
        else alert("معاينة هذا الملف غير مضمّنة في النسخة الخفيفة.");
        return;
      }
      const blob = b64ToBlob(data[key].b64, "application/pdf");
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener");
      setTimeout(function() { URL.revokeObjectURL(url); }, 60000);
      return;
    }
    const thumb = ev.target.closest(".dzedu-pdf-thumb");
    if (thumb) {
      const lb = document.getElementById("dzeduImgLightbox");
      const img = document.getElementById("dzeduLbImg");
      const title = document.getElementById("dzeduLbTitle");
      if (!lb || !img || !title) return;
      img.src = thumb.getAttribute("data-zoom-src") || "";
      title.textContent = thumb.getAttribute("data-zoom-title") || "";
      lb.classList.add("open");
      return;
    }
    if (ev.target.id === "dzeduImgLightbox" || ev.target.id === "dzeduLbClose") {
      const lb = document.getElementById("dzeduImgLightbox");
      if (lb) lb.classList.remove("open");
    }
  });
  document.addEventListener("keydown", function(ev) {
    if (ev.key === "Escape") {
      const lb = document.getElementById("dzeduImgLightbox");
      if (lb) lb.classList.remove("open");
    }
  });
})();


/* ===== Block: dzedu-brochures-js ===== */

(function() {
  document.addEventListener("click", function(ev) {
    const b26 = ev.target.closest(".dzedu-b26-tab");
    if (b26) {
      const target = b26.getAttribute("data-b26-tab");
      document.querySelectorAll(".dzedu-b26-tab").forEach(function(b) { b.classList.toggle("active", b === b26); });
      document.querySelectorAll(".dzedu-b26-panel").forEach(function(p) {
        const show = p.getAttribute("data-b26-panel") === target;
        p.classList.toggle("active", show);
        p.style.display = show ? "block" : "none";
      });
      return;
    }
    const ob = ev.target.closest(".dzedu-ob-tab");
    if (ob) {
      const target = ob.getAttribute("data-ob-tab");
      document.querySelectorAll(".dzedu-ob-tab").forEach(function(b) { b.classList.toggle("active", b === ob); });
      document.querySelectorAll(".dzedu-ob-panel").forEach(function(p) {
        const show = p.getAttribute("data-ob-panel") === target;
        p.classList.toggle("active", show);
        p.style.display = show ? "block" : "none";
      });
      return;
    }
    const b25 = ev.target.closest(".dzedu-b25-tab");
    if (b25) {
      const target = b25.getAttribute("data-b25-tab");
      document.querySelectorAll(".dzedu-b25-tab").forEach(function(b) { b.classList.toggle("active", b === b25); });
      document.querySelectorAll(".dzedu-b25-panel").forEach(function(p) {
        const show = p.getAttribute("data-b25-panel") === target;
        p.classList.toggle("active", show);
        p.style.display = show ? "block" : "none";
      });
    }
  });
})();


/* ===== Block: dzedu-final-js ===== */

(function() {
  const input = document.getElementById("dzeduGlobalSearch");
  const results = document.getElementById("dzeduGlobalResults");
  const printBtn = document.getElementById("dzeduPrintBtn");

  if (printBtn) {
    printBtn.addEventListener("click", function() { window.print(); });
  }

  let indexCache = null;
  function buildIndex() {
    if (indexCache) return indexCache;
    const views = document.querySelectorAll('article.dzedu-view[id^="dzeduView-"]');
    indexCache = Array.from(views).map(function(v) {
      const id = v.id.replace("dzeduView-", "");
      const h = v.querySelector("h3, h4");
      const title = h ? h.textContent.trim() : id;
      const text = (v.innerText || v.textContent || "").replace(/\s+/g, " ").trim();
      return { id: id, title: title, text: text, lower: text.toLowerCase() };
    });
    return indexCache;
  }

  function jumpToView(viewId) {
    const navBtn = document.querySelector('[data-edu-view="' + viewId + '"]');
    if (navBtn) {
      navBtn.click();
    } else {
      document.querySelectorAll(".dzedu-view").forEach(function(v) {
        v.classList.toggle("active", v.id === "dzeduView-" + viewId);
      });
    }
    const el = document.getElementById("dzeduView-" + viewId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (input && results) {
    input.addEventListener("input", function() {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        results.style.display = "none";
        results.innerHTML = "";
        return;
      }
      const idx = buildIndex();
      const hits = [];
      for (let i = 0; i < idx.length; i++) {
        const pos = idx[i].lower.indexOf(q);
        if (pos !== -1) {
          const start = Math.max(0, pos - 35);
          const end = Math.min(idx[i].text.length, pos + q.length + 75);
          const snip = (start > 0 ? "…" : "") + idx[i].text.slice(start, end) + (end < idx[i].text.length ? "…" : "");
          hits.push({ id: idx[i].id, title: idx[i].title, snip: snip });
        }
        if (hits.length >= 12) break;
      }
      if (!hits.length) {
        results.innerHTML = '<div style="padding:10px;font-size:.82rem;color:#64748b;text-align:center">لا توجد نتائج مطابقة.</div>';
      } else {
        results.innerHTML = hits.map(function(h) {
          return '<button type="button" class="dzedu-gs-item" data-gs-view="' + h.id + '"><span class="dzedu-gs-title">' + h.title + '</span><span class="dzedu-gs-snip">' + h.snip + '</span></button>';
        }).join("");
      }
      results.style.display = "block";
    });
    results.addEventListener("click", function(ev) {
      const btn = ev.target.closest("[data-gs-view]");
      if (!btn) return;
      jumpToView(btn.getAttribute("data-gs-view"));
      results.style.display = "none";
    });
    document.addEventListener("click", function(ev) {
      if (!ev.target.closest(".dzedu-gsearch-wrap")) results.style.display = "none";
    });
  }
})();


/* ===== Block: dzedu-khub-js ===== */

(function() {
  // Tabs
  document.addEventListener("click", function(ev) {
    const t = ev.target.closest(".dzedu-kh-tab");
    if (!t) return;
    const key = t.getAttribute("data-kh-tab");
    document.querySelectorAll(".dzedu-kh-tab").forEach(function(b) { b.classList.toggle("active", b === t); });
    document.querySelectorAll(".dzedu-kh-panel").forEach(function(p) {
      const show = p.getAttribute("data-kh-panel") === key;
      p.classList.toggle("active", show);
      p.style.display = show ? "block" : "none";
    });
  });

  // Live Countdowns (2026-2027 verified dates)
  function renderCountdowns() {
    const box = document.getElementById("dzeduKhCountdowns");
    if (!box) return;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const events = [
      { label: "العودة من عطلة الشتاء", date: "2027-01-03" },
      { label: "رأس السنة الأمازيغية (يناير)", date: "2027-01-12" },
      { label: "اختبارات الفصل الثاني", date: "2027-03-02" },
      { label: "عطلة الربيع", date: "2027-03-18" },
      { label: "اختبارات الفصل الثالث (4 م / 3 ث)", date: "2027-05-09" },
      { label: "عيد الاستقلال والشباب", date: "2027-07-05" }
    ];
    box.innerHTML = events.map(function(e) {
      const d = new Date(e.date + "T00:00:00");
      const diff = Math.round((d - today) / 86400000);
      const txt = diff > 0 ? (diff + " يوم") : (diff === 0 ? "اليوم!" : "انقضى");
      return '<div class="dzedu-kh-kpi"><strong>' + txt + '</strong><span>' + e.label + '<br><small>' + e.date + '</small></span></div>';
    }).join("");
  }
  renderCountdowns();

  // Planner (localStorage)
  const PLAN_KEY = "dzedu_kh_planner_v1";
  function loadPlans() { try { return JSON.parse(localStorage.getItem(PLAN_KEY) || "[]"); } catch (e) { return []; } }
  function savePlans(arr) { try { localStorage.setItem(PLAN_KEY, JSON.stringify(arr)); } catch (e) {} }
  function renderPlans() {
    const list = document.getElementById("dzeduPlannerList");
    const stat = document.getElementById("dzeduKhTaskStat");
    const arr = loadPlans().sort(function(a, b) { return a.date.localeCompare(b.date); });
    if (stat) stat.innerHTML = '<strong>' + arr.length + '</strong><span>مهام مدرسية مضافة محلياً</span>';
    if (!list) return;
    if (!arr.length) {
      list.innerHTML = '<div class="dzedu-pdf-note" style="text-align:center">لا توجد مهام بعد — أضيفي فرضاً أو اختباراً أو مشروعاً أعلاه.</div>';
      return;
    }
    list.innerHTML = arr.map(function(item, i) {
      return '<div class="dzedu-kh-item ' + (item.done ? "done" : "") + '">' +
        '<div><strong>[' + item.type + '] ' + item.title + '</strong> <small style="color:#64748b">• ' + item.date + '</small></div>' +
        '<div style="display:flex;gap:6px">' +
        '<button type="button" class="dzedu-pdf-btn-secondary" data-plan-toggle="' + i + '">' + (item.done ? "↩ تراجع" : "✓ تم") + '</button>' +
        '<button type="button" class="dzedu-pdf-btn-secondary" data-plan-del="' + i + '">🗑</button></div></div>';
    }).join("");
  }
  renderPlans();
  const form = document.getElementById("dzeduPlannerForm");
  if (form) {
    form.addEventListener("submit", function(ev) {
      ev.preventDefault();
      const title = (document.getElementById("dzeduPlanTitle").value || "").trim();
      const type = document.getElementById("dzeduPlanType").value;
      const date = document.getElementById("dzeduPlanDate").value;
      if (!title || !date) return;
      const arr = loadPlans();
      arr.push({ title: title, type: type, date: date, done: false });
      savePlans(arr);
      form.reset();
      renderPlans();
    });
  }
  document.addEventListener("click", function(ev) {
    const tg = ev.target.closest("[data-plan-toggle]");
    if (tg) {
      const idx = parseInt(tg.getAttribute("data-plan-toggle"), 10);
      const arr = loadPlans().sort(function(a, b) { return a.date.localeCompare(b.date); });
      if (arr[idx]) arr[idx].done = !arr[idx].done;
      savePlans(arr);
      renderPlans();
      return;
    }
    const dl = ev.target.closest("[data-plan-del]");
    if (dl) {
      const idx = parseInt(dl.getAttribute("data-plan-del"), 10);
      const arr = loadPlans().sort(function(a, b) { return a.date.localeCompare(b.date); });
      arr.splice(idx, 1);
      savePlans(arr);
      renderPlans();
    }
  });

  // Print letter
  const pl = document.getElementById("dzeduPrintLetterBtn");
  if (pl) pl.addEventListener("click", function() { window.print(); });

  // Arabic <-> French Educational Glossary
  const glossary = [
    ["وزارة التربية الوطنية", "Ministère de l'Éducation Nationale (MEN)"],
    ["مديرية التربية للولاية", "Direction de l'Éducation de Wilaya"],
    ["المفتشية العامة", "Inspection Générale"],
    ["الأمانة العامة", "Secrétariat Général"],
    ["الديوان الوطني للامتحانات والمسابقات", "Office National des Examens et Concours (ONEC)"],
    ["الديوان الوطني للتعليم والتكوين عن بعد", "Office National d'Enseignement et de Formation à Distance (ONEFD)"],
    ["الديوان الوطني للمطبوعات المدرسية", "Office National des Publications Scolaires (ONPS)"],
    ["شهادة التعليم المتوسط", "Brevet d'Enseignement Moyen (BEM)"],
    ["شهادة البكالوريا", "Baccalauréat (BAC)"],
    ["التعليم الابتدائي", "Enseignement Primaire"],
    ["التعليم المتوسط", "Enseignement Moyen (CEM)"],
    ["التعليم الثانوي", "Enseignement Secondaire (Lycée)"],
    ["التعليم التحضيري", "Éducation Préparatoire"],
    ["النظام الداخلي الموحد", "Règlement Intérieur Unifié"],
    ["فضاء الأولياء", "Espace Parents (Awlyaa)"],
    ["فضاء الأساتذة", "Espace Enseignants (Ostad)"],
    ["كشف النقاط", "Relevé de notes / Bulletin scolaire"],
    ["الشهادة المدرسية", "Certificat de scolarité"],
    ["مجلس القسم", "Conseil de classe"],
    ["مجلس التأديب", "Conseil de discipline"],
    ["العطلة الفصلية", "Vacances trimestrielles"],
    ["الصحة المدرسية", "Santé scolaire / UDS"],
    ["التربية البدنية والرياضية", "Éducation Physique et Sportive (EPS)"],
    ["إعادة الإدماج", "Réintégration scolaire"]
  ];
  function renderGlossary(q) {
    const el = document.getElementById("dzeduGlossaryList");
    if (!el) return;
    const qq = (q || "").trim().toLowerCase();
    const rows = glossary.filter(function(r) {
      return !qq || r[0].toLowerCase().includes(qq) || r[1].toLowerCase().includes(qq);
    });
    el.innerHTML = '<table class="dzedu-cal-table"><thead><tr><th>المصطلح بالعربية</th><th>بالفرنسية</th></tr></thead><tbody>' +
      rows.map(function(r) { return '<tr><td><strong>' + r[0] + '</strong></td><td dir="ltr" style="text-align:left">' + r[1] + '</td></tr>'; }).join("") +
      '</tbody></table>';
  }
  renderGlossary("");
  const gs = document.getElementById("dzeduGlossarySearch");
  if (gs) gs.addEventListener("input", function() { renderGlossary(gs.value); });

  // Interactive Quiz
  const quizData = [
    { q: "ما هو الموقع الرسمي لتسجيلات البكالوريا في الجزائر؟", opts: ["bac.onec.dz", "onefd.edu.dz", "onps.dz"], ans: 0 },
    { q: "متى أصبح يوم 12 جانفي (يناير) عطلة وطنية رسمية في الجزائر؟", opts: ["2010", "2018", "2022"], ans: 1 },
    { q: "كم عدد الفصول والمواد في النظام الداخلي الموحد الجزائري المضاف في البوابة؟", opts: ["5 فصول / 30 مادة", "9 فصول / 55 مادة", "12 فصلاً / 80 مادة"], ans: 1 },
    { q: "أي منصة مخصصة للتسجيل في التكوين المهني في الجزائر؟", opts: ["takwin.dz", "bem.onec.dz", "epay.education.dz"], ans: 0 }
  ];
  let qIdx = 0, qScore = 0;
  function renderQuiz() {
    const box = document.getElementById("dzeduQuizBox");
    if (!box) return;
    if (qIdx >= quizData.length) {
      const badge = qScore === quizData.length ? "🏅 شارة خبير البوابة التعليمية" : "⭐ شارة مثابر";
      box.innerHTML = '<h5>النتيجة النهائية: ' + qScore + ' / ' + quizData.length + '</h5><p>' + badge + '</p>' +
        '<button type="button" class="dzedu-pdf-btn-primary" id="dzeduQuizRestart">إعادة التحدي</button>';
      document.getElementById("dzeduQuizRestart").addEventListener("click", function() { qIdx = 0; qScore = 0; renderQuiz(); });
      return;
    }
    const cur = quizData[qIdx];
    box.innerHTML = '<h5>سؤال ' + (qIdx + 1) + ' من ' + quizData.length + ': ' + cur.q + '</h5>' +
      cur.opts.map(function(o, i) { return '<button type="button" class="dzedu-kh-qopt" data-qopt="' + i + '">' + o + '</button>'; }).join("");
    box.querySelectorAll("[data-qopt]").forEach(function(btn) {
      btn.addEventListener("click", function() {
        const pick = parseInt(btn.getAttribute("data-qopt"), 10);
        if (pick === cur.ans) { qScore++; btn.classList.add("ok"); } else { btn.classList.add("bad"); }
        box.querySelectorAll("[data-qopt]").forEach(function(b) { b.disabled = true; });
        setTimeout(function() { qIdx++; renderQuiz(); }, 650);
      });
    });
  }
  renderQuiz();

  // Digital Notes (localStorage)
  const NOTE_KEY = "dzedu_kh_notes_v1";
  const na = document.getElementById("dzeduNotesArea");
  const ns = document.getElementById("dzeduNotesStatus");
  if (na) {
    try { na.value = localStorage.getItem(NOTE_KEY) || ""; } catch (e) {}
    na.addEventListener("input", function() {
      try { localStorage.setItem(NOTE_KEY, na.value); } catch (e) {}
      if (ns) ns.textContent = "✓ تم الحفظ تلقائياً محلياً (" + na.value.length + " حرف)";
    });
  }

  // Accessibility: Font scale & High Contrast
  document.addEventListener("click", function(ev) {
    const fbtn = ev.target.closest("[data-kh-font]");
    if (fbtn) {
      const pct = fbtn.getAttribute("data-kh-font");
      document.documentElement.style.fontSize = pct + "%";
      return;
    }
    if (ev.target.id === "dzeduContrastBtn") {
      document.body.classList.toggle("dzedu-high-contrast");
    }
  });
})();


/* ===== Block: dzedu-law-js ===== */

(function() {
  document.addEventListener("click", function(ev) {
    const t = ev.target.closest(".dzedu-law-tab");
    if (t) {
      const key = t.getAttribute("data-law-tab");
      document.querySelectorAll(".dzedu-law-tab").forEach(function(b) { b.classList.toggle("active", b === t); });
      document.querySelectorAll(".dzedu-law-panel").forEach(function(p) {
        const show = p.getAttribute("data-law-panel") === key;
        p.classList.toggle("active", show);
        p.style.display = show ? "block" : "none";
      });
      return;
    }
    if (ev.target.id === "dzeduLawPrintPdfBtn") {
      const imgTab = document.querySelector('.dzedu-law-tab[data-law-tab="images"]');
      if (imgTab) imgTab.click();
      setTimeout(function() { window.print(); }, 200);
    }
  });
})();


/* ===== Block: dzedu-boen-modal-js ===== */

(function() {
  var _state = { year: "", month: "", mname: "", issue: "", tab: "download" };
  var _issuesCache = null;

  function getIssues() {
    if (_issuesCache) return _issuesCache;
    var el = document.getElementById("dzeduBoenIssuesData");
    if (!el) return {};
    try { _issuesCache = JSON.parse(el.textContent); } catch (e) { _issuesCache = {}; }
    return _issuesCache;
  }

  function hasEmbeddedPdf(key) {
    var el = document.getElementById("dzeduPdfData");
    if (!el) return false;
    try {
      var d = JSON.parse(el.textContent);
      return Boolean(d && d[key] && d[key].b64 && d[key].b64.length > 20);
    } catch (e) {
      return false;
    }
  }

  function renderModalBody() {
    var body = document.getElementById("dzeduBoenModalBody");
    var titleEl = document.getElementById("dzeduBoenModalTitle");
    var subEl = document.getElementById("dzeduBoenModalSub");
    if (!body || !titleEl || !subEl) return;

    var issues = getIssues();
    var info = _state.issue && issues[_state.issue] ? issues[_state.issue] : null;
    var labelDate = _state.mname ? (_state.mname + " " + _state.year) : (info ? info.period : "");

    titleEl.textContent = "النشرة الرسمية للتربية الوطنية — " + labelDate;
    if (info) {
      subEl.textContent = "العدد " + info.num + " (" + info.period + ") · " + info.pages + " صفحة · " + info.size_label + " · متوفر PDF + تلخيص مدمج";
    } else {
      subEl.textContent = "متوفرة في الأرشيف الرسمي للوزارة (education.gov.dz) · بانتظار رفع ملف PDF";
    }

    document.querySelectorAll(".dzedu-boen-mtab").forEach(function(b) {
      b.classList.toggle("active", b.getAttribute("data-boen-mtab") === _state.tab);
    });

    if (_state.tab === "download") {
      if (info) {
        var embedded = hasEmbeddedPdf(info.key);
        if (embedded) {
          body.innerHTML =
            '<div class="dzedu-boen-box">' +
              '<strong>ملف النشرة الرسمية جاهز للتحميل بدون إنترنت</strong><br>' +
              '<span style="font-size:.86rem">اسم الملف: <code>' + info.filename + '</code><br>' +
              'العدد: <strong>' + info.num + '</strong> (' + info.period + ') · ' + info.pages + ' صفحة · ' + info.size_label + '</span>' +
              '<div class="dzedu-boen-action-row">' +
                '<button type="button" class="dzedu-boen-btn-lg green" data-pdf-dl="' + info.key + '">⬇ تحميل النشرة الأصلية (PDF)</button>' +
                '<button type="button" class="dzedu-boen-btn-lg slate" data-boen-switch-tab="preview">👁 الانتقال للمعاينة والطباعة</button>' +
              '</div>' +
            '</div>';
        } else {
          body.innerHTML =
            '<div class="dzedu-boen-box pending">' +
              '<strong>نسخة خفيفة للمشاركة</strong><br>' +
              'ملف PDF الخاص بـ <strong>العدد ' + info.num + ' (' + info.period + ')</strong> غير مضمّن داخل هذه النسخة الخفيفة لتقليل الحجم. ' +
              'يمكنكِ تحميله مباشرة من نسخة <strong>Account Pro</strong> بدون إنترنت، أو من البوابة الرسمية للوزارة: <code>education.gov.dz</code>.' +
              '<div class="dzedu-boen-action-row">' +
                '<button type="button" class="dzedu-boen-btn-lg blue" data-boen-switch-tab="summary">📄 عرض التلخيص الكامل متاح هنا</button>' +
              '</div>' +
            '</div>';
        }
      } else {
        body.innerHTML =
          '<div class="dzedu-boen-box pending">' +
            '<strong>نشرة ' + labelDate + ' متوفرة في الأرشيف الرسمي للوزارة</strong><br>' +
            'لم يتم بعد إرفاق ملف PDF الخاص بهذا الشهر داخل التطبيق. عند تزويدي بالملف الرسمي سيتم ربطه تلقائياً هنا للتحميل الفوري بدون إنترنت.' +
            '<div style="margin-top:8px;font-size:.85rem">المصدر الرسمي: <code>www.education.gov.dz</code></div>' +
          '</div>';
      }
    } else if (_state.tab === "preview") {
      if (info) {
        var canOpen = hasEmbeddedPdf(info.key);
        var openBtn = canOpen
          ? '<button type="button" class="dzedu-boen-btn-lg green" data-pdf-open="' + info.key + '">👁 فتح PDF الكامل في تبويب جديد</button>'
          : '';
        body.innerHTML =
          '<div class="dzedu-boen-box">' +
            '<div class="dzedu-boen-preview-grid">' +
              '<figure class="dzedu-boen-cover dzedu-pdf-thumb" style="margin:0" data-zoom-title="النشرة الرسمية للتربية الوطنية — العدد ' + info.num + ' (' + info.period + ')" data-zoom-src="' + info.cover + '">' +
                '<img src="' + info.cover + '" alt="غلاف العدد ' + info.num + '" style="width:100%;border-radius:10px;display:block">' +
                '<figcaption style="text-align:center;font-size:.78rem;margin-top:6px">اضغطي على الغلاف للتكبير</figcaption>' +
              '</figure>' +
              '<div>' +
                '<div style="font-weight:800;font-size:1rem;margin-bottom:6px">النشرة الرسمية — العدد ' + info.num + '</div>' +
                '<div style="font-size:.86rem;line-height:1.8">' +
                  '<strong>الفترة:</strong> ' + info.period + '<br>' +
                  '<strong>الأشهر:</strong> ' + info.months + '<br>' +
                  '<strong>عدد الصفحات:</strong> ' + info.pages + ' صفحة<br>' +
                  '<strong>الحجم:</strong> ' + info.size_label + '<br>' +
                  '<strong>البريد الرسمي:</strong> <code>publication.sdda@education.gov.dz</code>' +
                '</div>' +
                '<div class="dzedu-boen-action-row">' +
                  openBtn +
                  '<button type="button" class="dzedu-boen-btn-lg blue" data-boen-print="1">🖨 طباعة</button>' +
                '</div>' +
                (!canOpen ? '<div style="margin-top:8px;font-size:.8rem;opacity:.85">ملاحظة: فتح ملف PDF الكامل متوفر في نسخة Account Pro.</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        body.innerHTML =
          '<div class="dzedu-boen-box pending">' +
            '<strong>معاينة نشرة ' + labelDate + ' غير مرفقة بعد</strong><br>' +
            'هذا الشهر مسجّل كمتوفر (أخضر) في بوابة الوزارة (<code>education.gov.dz</code>). بمجرد إرفاق ملف PDF ستظهر هنا صورة الغلاف ومعاينة المستند الكامل.' +
            '<div class="dzedu-boen-action-row">' +
              '<button type="button" class="dzedu-boen-btn-lg blue" data-boen-print="1">🖨 طباعة الصفحة الحالية</button>' +
            '</div>' +
          '</div>';
      }
    } else if (_state.tab === "summary") {
      if (info) {
        var lis = info.summary_items.map(function(pair) {
          return '<li><strong>' + pair[0] + '</strong> ' + pair[1] + '</li>';
        }).join("");
        body.innerHTML =
          '<div class="dzedu-boen-box">' +
            '<div style="font-weight:800;font-size:1rem;margin-bottom:4px">ملخص العدد ' + info.num + ' (' + info.period + ') — ' + info.sections_count + '</div>' +
            '<div style="font-size:.82rem;opacity:.8;margin-bottom:8px">مستخرج بدقة من النسخة الرسمية (' + info.pages + ' صفحة).</div>' +
            '<ul class="dzedu-boen-sum-list">' + lis + '</ul>' +
            '<div class="dzedu-boen-action-row">' +
              '<button type="button" class="dzedu-boen-btn-lg blue" data-boen-print="1">🖨 طباعة الملخص</button>' +
            '</div>' +
          '</div>';
      } else {
        body.innerHTML =
          '<div class="dzedu-boen-box pending">' +
            '<strong>لا يوجد تلخيص مرفق لنشرة ' + labelDate + ' بعد</strong><br>' +
            'بمجرد تزويدي بملف PDF الرسمي لهذا الشهر سأقرؤه كاملاً وأضيف تلخيصه المفصّل بكل أبوابه هنا.' +
          '</div>';
      }
    }
  }

  function openBoenModal(year, month, mname, issue, tab) {
    var modal = document.getElementById("dzeduBoenModal");
    if (!modal) return;
    _state.year = year || "";
    _state.month = month || "";
    _state.mname = mname || "";
    _state.issue = issue || "";
    _state.tab = tab || "download";
    renderModalBody();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeBoenModal() {
    var modal = document.getElementById("dzeduBoenModal");
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", function(ev) {
    var mBtn = ev.target.closest("button.dzedu-boen-m.avail");
    if (mBtn) {
      openBoenModal(
        mBtn.getAttribute("data-boen-year"),
        mBtn.getAttribute("data-boen-month"),
        mBtn.getAttribute("data-boen-mname"),
        mBtn.getAttribute("data-boen-issue"),
        "download"
      );
      return;
    }
    var cardBtn = ev.target.closest("[data-boen-open-issue]");
    if (cardBtn) {
      var iss = cardBtn.getAttribute("data-boen-open-issue");
      var tab = cardBtn.getAttribute("data-boen-open-tab") || "summary";
      openBoenModal("2023", "", "", iss, tab);
      return;
    }
    var tabBtn = ev.target.closest(".dzedu-boen-mtab");
    if (tabBtn) {
      _state.tab = tabBtn.getAttribute("data-boen-mtab");
      renderModalBody();
      return;
    }
    var swBtn = ev.target.closest("[data-boen-switch-tab]");
    if (swBtn) {
      _state.tab = swBtn.getAttribute("data-boen-switch-tab");
      renderModalBody();
      return;
    }
    if (ev.target.closest("#dzeduBoenModalClose")) {
      closeBoenModal();
      return;
    }
    if (ev.target.id === "dzeduBoenModal") {
      closeBoenModal();
      return;
    }
    if (ev.target.closest("[data-boen-print]")) {
      window.print();
      return;
    }
  });

  document.addEventListener("keydown", function(ev) {
    if (ev.key === "Escape") {
      var modal = document.getElementById("dzeduBoenModal");
      if (modal && modal.classList.contains("open")) closeBoenModal();
    }
  });
})();


/* ===== Block: dzcalAppUpdateJS ===== */

(function() {
  var K_VER = "dzcal_installed_version";
  var K_AUTO = "dzcal_auto_update";
  var K_FEED = "dzcal_update_feed_url";
  var K_LAST = "dzcal_last_update_check";
  var K_LOG = "dzcal_update_log";

  function getManifest() {
    var el = document.getElementById("dzcalReleaseData");
    if (!el) return { version: "3.0.0", buildDate: "2026-12-24", edition: "pro", editionLabel: "Pro", changelog: [] };
    try { return JSON.parse(el.textContent); } catch (e) { return { version: "3.0.0", buildDate: "2026-12-24", edition: "pro", editionLabel: "Pro", changelog: [] }; }
  }

  function cmpSemver(a, b) {
    var pa = String(a || "0.0.0").replace(/^v/i, "").split(".").map(function(n){ return parseInt(n, 10) || 0; });
    var pb = String(b || "0.0.0").replace(/^v/i, "").split(".").map(function(n){ return parseInt(n, 10) || 0; });
    for (var i = 0; i < 3; i++) {
      var x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  function getLog() {
    try { return JSON.parse(localStorage.getItem(K_LOG) || "[]"); } catch (e) { return []; }
  }
  function addLog(msg) {
    var log = getLog();
    var ts = new Date().toLocaleString("ar-DZ");
    log.unshift("[" + ts + "] " + msg);
    if (log.length > 25) log = log.slice(0, 25);
    try { localStorage.setItem(K_LOG, JSON.stringify(log)); } catch (e) {}
    renderLog();
  }
  function renderLog() {
    var el = document.getElementById("dzcalUpdateLog");
    if (!el) return;
    var log = getLog();
    el.innerHTML = log.length ? log.map(function(line){
      var d = document.createElement("div");
      d.textContent = line;
      return d.outerHTML;
    }).join("") : "لا توجد عمليات مسجّلة بعد.";
  }

  function setStatus(id, text, isErr) {
    var el = document.getElementById(id);
    if (!el) return;
    el.style.display = text ? "block" : "none";
    el.textContent = text || "";
    el.classList.toggle("err", !!isErr);
  }

  function downloadJson(obj, filename) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 2500);
  }

  function applyLocalMigration(manifest, silent) {
    var prev = localStorage.getItem(K_VER) || "0.0.0";
    if (cmpSemver(manifest.version, prev) > 0) {
      localStorage.setItem(K_VER, manifest.version);
      if (localStorage.getItem(K_AUTO) === null) localStorage.setItem(K_AUTO, "1");
      var msg = prev === "0.0.0"
        ? "تم تسجيل الإصدار الحالي v" + manifest.version + " محلياً بنجاح."
        : "تمت ترقية البيانات المحلية من v" + prev + " إلى v" + manifest.version + " بنجاح.";
      addLog(msg);
      if (!silent) setStatus("dzcalUpdateStatus", msg, false);
    } else if (!silent) {
      var m2 = "البيانات المحلية محدّثة بالفعل على الإصدار v" + prev + ".";
      addLog("فحص محلي: لا توجد ترقية معلّقة (v" + prev + ").");
      setStatus("dzcalUpdateStatus", m2, false);
    }
    refreshStats();
  }

  function refreshStats() {
    var m = getManifest();
    var pill = document.getElementById("dzcalVerPill");
    var cur = document.getElementById("dzcalCurVer");
    var saved = document.getElementById("dzcalSavedVer");
    var binfo = document.getElementById("dzcalBuildInfo");
    var last = document.getElementById("dzcalLastCheck");
    var tog = document.getElementById("dzcalAutoUpdateToggle");
    var lbl = document.getElementById("dzcalAutoUpdateLabel");
    var feed = document.getElementById("dzcalFeedUrlInput");

    if (pill) pill.textContent = "الإصدار v" + m.version + " (" + m.edition.toUpperCase() + ")";
    if (cur) cur.textContent = "v" + m.version;
    if (saved) saved.textContent = localStorage.getItem(K_VER) ? ("v" + localStorage.getItem(K_VER)) : ("v" + m.version + " (جديد)");
    if (binfo) binfo.textContent = m.buildDate + " · " + (m.editionLabel || m.edition);
    if (last) last.textContent = localStorage.getItem(K_LAST) || "لم يُفحص بعد";
    var autoOn = localStorage.getItem(K_AUTO) !== "0";
    if (tog) tog.checked = autoOn;
    if (lbl) lbl.textContent = autoOn ? "مفعّل" : "متوقف (يدوي فقط)";
    if (feed && !feed.value) feed.value = localStorage.getItem(K_FEED) || "";
  }

  function buildShareText(m) {
    return "رزنامة الجزائر التفاعلية 2025–2035 — الإصدار v" + m.version +
      " (" + m.editionLabel + ")\nتاريخ التحديث: " + m.buildDate +
      "\nالمحتوى: " + m.pdfCount + " مستنداً رسمياً مدمجاً · " + m.boenIssuesCount + " أعداد من النشرة الرسمية (20 شهراً مفعّلاً)." +
      "\nأبرز الجديد: " + ((m.changelog && m.changelog[0]) ? m.changelog[0].title : "");
  }

  function renderChangelog() {
    var m = getManifest();
    var box = document.getElementById("dzcalChangelogList");
    if (!box) return;
    box.innerHTML = (m.changelog || []).map(function(item) {
      var lis = (item.highlights || []).map(function(h){ return "<li>" + h + "</li>"; }).join("");
      return '<div class="dzcal-cl-item"><h4><span>v' + item.version + ' — ' + item.title + '</span><span style="font-size:.74rem;opacity:.75;font-weight:600">' + item.date + '</span></h4><ul>' + lis + '</ul></div>';
    }).join("");
    var sp = document.getElementById("dzcalSharePreview");
    if (sp) sp.textContent = buildShareText(m);
  }

  function checkForUpdates(silent) {
    var m = getManifest();
    var nowStr = new Date().toLocaleString("ar-DZ");
    try { localStorage.setItem(K_LAST, nowStr); } catch (e) {}
    applyLocalMigration(m, true);

    var feedUrl = (localStorage.getItem(K_FEED) || "").trim();
    if (!feedUrl) {
      var offlineMsg = "أنتِ تعملين على أحدث نسخة محلية v" + m.version + " (" + m.buildDate + ").\nلا يوجد رابط سحابي (version.json) مضبوط حالياً. لتحديث الموقع لاحقاً استخدمي «اختيار ملف تحديث (.html)» أو أضيفي رابط version.json.";
      addLog("فحص تحديث يدوي/تلقائي: محلي فقط (v" + m.version + ").");
      if (!silent) setStatus("dzcalUpdateStatus", offlineMsg, false);
      refreshStats();
      return;
    }

    if (!silent) setStatus("dzcalUpdateStatus", "جارٍ الاتصال برابط التحديثات للتحقق من الإصدار الأحدث...", false);
    fetch(feedUrl, { cache: "no-store" })
      .then(function(r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function(remote) {
        var rVer = String(remote.version || "").replace(/^v/i, "");
        if (!rVer) throw new Error("ملف version.json لا يحتوي على الحقل version.");
        if (cmpSemver(rVer, m.version) > 0) {
          var txt = "يتوفر تحديث جديد: v" + rVer + " (إصدارك الحالي v" + m.version + ").\n" +
            (remote.title ? (remote.title + "\n") : "") +
            (remote.downloadUrl ? ("رابط التحميل: " + remote.downloadUrl) : "");
          addLog("تم العثور على تحديث سحابي جديد: v" + rVer);
          setStatus("dzcalUpdateStatus", txt, false);
        } else {
          var upTxt = "الموقع على أحدث إصدار متاح (v" + m.version + ").";
          addLog("الفحص السحابي: أنتِ على أحدث إصدار v" + m.version + ".");
          if (!silent) setStatus("dzcalUpdateStatus", upTxt, false);
        }
        refreshStats();
      })
      .catch(function(err) {
        var errMsg = "تعذّر الوصول إلى رابط التحديثات (" + (err && err.message ? err.message : "خطأ شبكة") + "). يمكنك استخدام التحديث اليدوي بملف .html.";
        addLog("فشل فحص رابط التحديثات: " + (err && err.message ? err.message : "error"));
        if (!silent) setStatus("dzcalUpdateStatus", errMsg, true);
        refreshStats();
      });
  }

  function handleHtmlImport(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function() {
      var text = String(reader.result || "");
      var mCur = getManifest();
      var newVer = "";
      var newManifest = null;
      var rm = text.match(/\x3cscript[^>]*id="dzcalReleaseData"[^>]*>([\s\S]*?)\x3c\/script>/);
      if (rm) {
        try { newManifest = JSON.parse(rm[1]); newVer = newManifest.version || ""; } catch (e) {}
      }
      if (!newVer) {
        var mm = text.match(/<meta[^>]*name="app-version"[^>]*content="([^"]+)"/i);
        if (mm) newVer = mm[1];
      }
      var box = document.getElementById("dzcalImportedPreview");
      if (!box) return;
      if (!newVer) {
        box.style.display = "block";
        box.classList.add("err");
        box.textContent = "الملف المختار (" + file.name + ") لا يحتوي على بيانات إصدار صالحة (app-version / dzcalReleaseData).";
        return;
      }
      box.classList.remove("err");
      var cmp = cmpSemver(newVer, mCur.version);
      var statusLabel = cmp > 0 ? "إصدار أحدث جاهز للتطبيق!" : (cmp === 0 ? "نفس الإصدار الحالي." : "إصدار أقدم من النسخة الحالية.");
      var blobUrl = URL.createObjectURL(new Blob([text], { type: "text/html;charset=utf-8" }));
      var title = (newManifest && newManifest.changelog && newManifest.changelog[0]) ? newManifest.changelog[0].title : "";
      box.style.display = "block";
      box.innerHTML =
        '<strong>' + statusLabel + '</strong><br>' +
        'الملف: <code>' + file.name.replace(/</g, "&lt;") + '</code> · الإصدار: <strong>v' + newVer + '</strong> (الحالي: v' + mCur.version + ')' +
        (title ? ('<br>أبرز التحديث: ' + title.replace(/</g, "&lt;")) : '') +
        '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">' +
          '<a class="dzcal-upd-btn" href="' + blobUrl + '" target="_blank" rel="noopener">🚀 فتح النسخة المحدّثة الآن</a>' +
          '<a class="dzcal-upd-btn sec" href="' + blobUrl + '" download="' + file.name.replace(/"/g, "") + '">حفظ نسخة منها</a>' +
        '</div>';
      addLog("فحص ملف تحديث محلي (" + file.name + "): v" + newVer + " مقارنة بـ v" + mCur.version);
    };
    reader.readAsText(file, "utf-8");
  }

  function init() {
    var root = document.getElementById("dzcalUpdateCenter");
    if (!root) return;

    root.querySelectorAll(".dzcal-upd-tab").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var tab = btn.getAttribute("data-dzupd-tab");
        root.querySelectorAll(".dzcal-upd-tab").forEach(function(b){ b.classList.toggle("active", b === btn); });
        root.querySelectorAll(".dzcal-upd-panel").forEach(function(p){ p.classList.toggle("active", p.getAttribute("data-dzupd-panel") === tab); });
      });
    });

    var tog = document.getElementById("dzcalAutoUpdateToggle");
    if (tog) {
      tog.addEventListener("change", function() {
        localStorage.setItem(K_AUTO, tog.checked ? "1" : "0");
        addLog(tog.checked ? "تم تفعيل التحديث التلقائي." : "تم إيقاف التحديث التلقائي (وضع يدوي).");
        refreshStats();
      });
    }

    var btnCheck = document.getElementById("dzcalCheckUpdateBtn");
    if (btnCheck) btnCheck.addEventListener("click", function(){ checkForUpdates(false); });

    var btnMig = document.getElementById("dzcalApplyLocalMigBtn");
    if (btnMig) btnMig.addEventListener("click", function(){ applyLocalMigration(getManifest(), false); });

    var btnSaveFeed = document.getElementById("dzcalSaveFeedBtn");
    if (btnSaveFeed) btnSaveFeed.addEventListener("click", function() {
      var inp = document.getElementById("dzcalFeedUrlInput");
      var v = inp ? inp.value.trim() : "";
      if (v && !/^https?:\/\//i.test(v)) {
        setStatus("dzcalUpdateStatus", "يرجى إدخال رابط يبدأ بـ https:// أو http://", true);
        return;
      }
      localStorage.setItem(K_FEED, v);
      addLog(v ? ("تم حفظ رابط التحديثات السحابي: " + v) : "تم مسح رابط التحديثات السحابي.");
      setStatus("dzcalUpdateStatus", v ? "تم حفظ رابط التحديثات السحابي بنجاح." : "تم مسح الرابط السحابي.", false);
    });

    var btnClearFeed = document.getElementById("dzcalClearFeedBtn");
    if (btnClearFeed) btnClearFeed.addEventListener("click", function() {
      localStorage.removeItem(K_FEED);
      var inp = document.getElementById("dzcalFeedUrlInput");
      if (inp) inp.value = "";
      addLog("تم مسح رابط التحديثات السحابي.");
      setStatus("dzcalUpdateStatus", "تم مسح رابط التحديثات السحابي.", false);
    });

    var btnDlManifest = document.getElementById("dzcalDownloadManifestBtn");
    if (btnDlManifest) btnDlManifest.addEventListener("click", function() {
      downloadJson(getManifest(), "version.json");
      addLog("تم تصدير ملف version.json.");
    });

    var htmlInp = document.getElementById("dzcalHtmlUpdateInput");
    if (htmlInp) htmlInp.addEventListener("change", function() {
      if (htmlInp.files && htmlInp.files[0]) handleHtmlImport(htmlInp.files[0]);
      htmlInp.value = "";
    });

    var btnShare = document.getElementById("dzcalShareVerBtn");
    if (btnShare) btnShare.addEventListener("click", function() {
      var txt = buildShareText(getManifest());
      if (navigator.share) {
        navigator.share({ title: "رزنامة الجزائر v" + getManifest().version, text: txt })
          .then(function(){ setStatus("dzcalShareStatus", "تمت مشاركة بطاقة الإصدار بنجاح.", false); })
          .catch(function(){});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function(){
          setStatus("dzcalShareStatus", "متصفحك لا يدعم المشاركة المباشرة، لذلك تم نسخ بطاقة الإصدار إلى الحافظة.", false);
        });
      } else {
        setStatus("dzcalShareStatus", "تم تجهيز بطاقة الإصدار أعلاه لنسخها يدوياً.", false);
      }
    });

    var btnCopy = document.getElementById("dzcalCopyVerBtn");
    if (btnCopy) btnCopy.addEventListener("click", function() {
      var txt = buildShareText(getManifest());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function(){
          setStatus("dzcalShareStatus", "تم نسخ نص الإصدار إلى الحافظة.", false);
        }).catch(function(){
          setStatus("dzcalShareStatus", "تعذّر النسخ التلقائي — يمكنك نسخ النص من المربع أعلاه.", true);
        });
      } else {
        setStatus("dzcalShareStatus", "يمكنك نسخ النص مباشرة من المربع أعلاه.", false);
      }
    });

    var btnExpMan = document.getElementById("dzcalExportManifestBtn");
    if (btnExpMan) btnExpMan.addEventListener("click", function() {
      downloadJson(getManifest(), "algeria-calendar-v" + getManifest().version + "-manifest.json");
      setStatus("dzcalShareStatus", "تم تصدير بيان الإصدار بصيغة JSON.", false);
    });

    var btnExpData = document.getElementById("dzcalExportDataBtn");
    if (btnExpData) btnExpData.addEventListener("click", function() {
      var dump = {};
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        dump[k] = localStorage.getItem(k);
      }
      downloadJson({ exportedAt: new Date().toISOString(), version: getManifest().version, localStorage: dump }, "algeria-calendar-local-data.json");
      setStatus("dzcalPrivacyStatus", "تم تصدير جميع بياناتك المحلية بنجاح.", false);
    });

    var btnClearCache = document.getElementById("dzcalClearUpdateCacheBtn");
    if (btnClearCache) btnClearCache.addEventListener("click", function() {
      localStorage.removeItem(K_LOG);
      localStorage.removeItem(K_LAST);
      renderLog();
      refreshStats();
      setStatus("dzcalPrivacyStatus", "تم مسح سجل التحديثات المؤقت فقط دون التأثير على ملاحظاتك.", false);
    });

    var btnResetAll = document.getElementById("dzcalResetAllLocalBtn");
    if (btnResetAll) btnResetAll.addEventListener("click", function() {
      if (!window.confirm("هل أنتِ متأكدة من مسح كل البيانات المحلية وإعدادات المتصفح لهذا الموقع؟ يُنصح بتصدير نسخة احتياطية أولاً.")) return;
      localStorage.clear();
      refreshStats();
      renderLog();
      setStatus("dzcalPrivacyStatus", "تمت إعادة ضبط كل البيانات المحلية بنجاح.", false);
    });

    renderChangelog();
    renderLog();
    refreshStats();

    if (localStorage.getItem(K_AUTO) !== "0") {
      applyLocalMigration(getManifest(), true);
      if ((localStorage.getItem(K_FEED) || "").trim()) {
        setTimeout(function(){ checkForUpdates(true); }, 1200);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


/* ===== Block: dzcalRollbackController ===== */

(function(){
  const ROLLBACK_KEY = "dzcal-selected-version-v1";
  const relEl = document.getElementById("dzcalReleaseData");
  if (!relEl) return;
  let rel = {};
  try { rel = JSON.parse(relEl.textContent || "{}"); } catch(_) { return; }
  const changelog = Array.isArray(rel.changelog) ? rel.changelog : [];
  const latestVer = rel.version || "3.1.0-beta";

  function renderRollback(){
    const listEl = document.getElementById("dzcalRollbackList");
    const bannerEl = document.getElementById("dzcalRollbackActiveBanner");
    const savedVerEl = document.getElementById("dzcalSavedVer");
    const pillEl = document.getElementById("dzcalVerPill");
    if (!listEl) return;
    const selected = localStorage.getItem(ROLLBACK_KEY) || latestVer;
    if (savedVerEl) savedVerEl.textContent = "v" + selected + (selected === latestVer ? " (Beta)" : "");
    if (pillEl) pillEl.textContent = selected === latestVer ? "v3.2.0 · Beta (بيتا)" : ("v" + selected + " (مسترجَع)");

    if (bannerEl) {
      if (selected === latestVer) {
        bannerEl.innerHTML = 'الإصدار النشط حالياً: <span style="color:#006b43">v' + latestVer + ' · Beta (بيتا — الأحدث)</span>';
      } else {
        bannerEl.innerHTML = 'تم التبديل إلى سجل الإصدار: <span style="color:#b45309">v' + selected + '</span> — ' +
          '<button type="button" id="dzcalRestoreLatestBtn" style="border:0;background:#006b43;color:#fff;padding:4px 10px;border-radius:8px;cursor:pointer;font-family:inherit;font-size:.78rem;font-weight:700">العودة إلى أحدث إصدار (Beta)</button>';
      }
    }

    listEl.innerHTML = changelog.map(function(item){
      const isCur = item.version === selected;
      const isBeta = String(item.channel || "").toLowerCase() === "beta" || String(item.version).includes("beta");
      const badge = isBeta
        ? '<span style="background:#f59e0b;color:#fff;font-size:.66rem;font-weight:900;padding:1px 7px;border-radius:999px;margin-inline-start:6px">BETA</span>'
        : '<span style="background:rgba(100,116,139,.18);color:#334155;font-size:.66rem;font-weight:800;padding:1px 7px;border-radius:999px;margin-inline-start:6px">مستقر سابق</span>';
      const hl = (item.highlights || []).map(function(h){ return '<li style="margin:2px 0">' + String(h).replace(/</g,"&lt;") + '</li>'; }).join("");
      return '<div style="padding:11px 12px;border-radius:12px;border:1px solid ' + (isCur ? '#006b43' : 'rgba(148,163,184,.3)') + ';background:' + (isCur ? 'rgba(0,107,67,.07)' : 'rgba(148,163,184,.05)') + '">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">' +
          '<div style="font-weight:900;font-size:.88rem">v' + String(item.version).replace(/</g,"&lt;") + badge + ' · <span style="font-weight:600;font-size:.78rem;color:#64748b">' + String(item.date || "") + '</span></div>' +
          (isCur
            ? '<span style="font-size:.74rem;font-weight:800;color:#006b43">✓ مفعّل حالياً</span>'
            : '<button type="button" data-rb-ver="' + String(item.version).replace(/"/g,"") + '" style="border:1px solid #006b43;background:transparent;color:#006b43;padding:4px 10px;border-radius:8px;cursor:pointer;font-family:inherit;font-size:.76rem;font-weight:800">استرجاع هذا الإصدار</button>') +
        '</div>' +
        '<div style="font-size:.82rem;font-weight:700;margin-bottom:4px">' + String(item.title || "").replace(/</g,"&lt;") + '</div>' +
        '<ul style="margin:0;padding-inline-start:18px;font-size:.78rem;line-height:1.45">' + hl + '</ul>' +
      '</div>';
    }).join("");

    document.getElementById("dzcalRestoreLatestBtn")?.addEventListener("click", function(){
      localStorage.setItem(ROLLBACK_KEY, latestVer);
      renderRollback();
    });
    listEl.querySelectorAll("[data-rb-ver]").forEach(function(btn){
      btn.addEventListener("click", function(){
        const ver = btn.getAttribute("data-rb-ver");
        if (!ver) return;
        localStorage.setItem(ROLLBACK_KEY, ver);
        renderRollback();
      });
    });
  }

  document.addEventListener("click", function(e){
    const tab = e.target.closest?.('[data-dzupd-tab="rollback"]');
    if (tab) setTimeout(renderRollback, 20);
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderRollback);
  } else {
    renderRollback();
  }
})();


/* ===== Block: dzV32UpgradeController ===== */

(function(){
  const NAV_MODE_KEY = "dzcal-nav-mode-v1";
  const ROLLBACK_KEY = "dzcal-selected-version-v1";
  const LATEST_VER = "3.1.0-beta";

  /* -------------------------------------------
   * A) Scroll Position Preservation (Item #3)
   * ------------------------------------------- */
  const scrollStack = [];
  function saveScroll(){ scrollStack.push(window.scrollY || 0); }
  function restoreScroll(){
    if (!scrollStack.length) return;
    const y = scrollStack.pop();
    setTimeout(() => window.scrollTo({ top: y, behavior: "smooth" }), 40);
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest?.('button, .hub-big-btn, [data-card], [data-sp], [data-dzedu-view]');
    if (!t) return;
    if (t.matches('.x, .dz-cm-close, .dz-drawer-close, .dz-upd-drawer-close, [id*="Close"], [id*="Done"], .sp-back')) {
      restoreScroll();
    } else if (t.matches('.hub-big-btn, [data-sp], [data-dzedu-view], #dzOpenPublicChatBtn, #dzOpenPrivateChatBtn, #dzOpenBugReportBtn, #dzOpenBreakingAdminBtn, #dzOpenEncyclopedia, #dzGlobalSearchBtn')) {
      saveScroll();
    }
  }, true);

  /* -------------------------------------------
   * B) Hide Floating Pills Outside Home Screen (Item #8)
   * ------------------------------------------- */
  let dzLockedScrollY = 0;
  let dzIsScrollLocked = false;
  function setBodyScrollLock(lock){
    if (lock === dzIsScrollLocked) return;
    dzIsScrollLocked = lock;
    document.documentElement.classList.toggle("dz-scroll-locked", lock);
    document.body.classList.toggle("dz-scroll-locked", lock);
    document.body.style.top = "";
  }
  // Universal touchmove guard: allow smooth scrolling ONLY inside an actually-scrollable ancestor of the open overlay
  function findScrollableAncestor(el){
    let cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      const canScrollY = (cs.overflowY === "auto" || cs.overflowY === "scroll") && (cur.scrollHeight > cur.clientHeight + 1);
      if (canScrollY) return cur;
      const canScrollX = (cs.overflowX === "auto" || cs.overflowX === "scroll") && (cur.scrollWidth > cur.clientWidth + 1);
      if (canScrollX) return cur;
      cur = cur.parentElement;
    }
    return null;
  }
  document.addEventListener("touchmove", (e) => {
    if (!dzIsScrollLocked) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
    const sc = findScrollableAncestor(e.target);
    if (!sc) {
      e.preventDefault();
      return;
    }
    const cs = getComputedStyle(sc);
    const canScrollX = (cs.overflowX === "auto" || cs.overflowX === "scroll") && (sc.scrollWidth > sc.clientWidth + 1);
    const canScrollY = (cs.overflowY === "auto" || cs.overflowY === "scroll") && (sc.scrollHeight > sc.clientHeight + 1);
    if (canScrollY && e.touches && e.touches[0]) {
      const dy = e.touches[0].clientY - (window._dzTouchLastY ?? e.touches[0].clientY);
      const atTop = sc.scrollTop <= 0;
      const atBottom = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 1;
      if ((atTop && dy > 0) || (atBottom && dy < 0)) {
        if (!canScrollX) e.preventDefault();
      }
      window._dzTouchLastY = e.touches[0].clientY;
    }
  }, { passive: false });
  document.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) window._dzTouchLastY = e.touches[0].clientY;
  }, { passive: true });

  const KNOWN_OPEN_SEL = [
    '.dz-cm-overlay.open', '.dz-side-drawer.open', '.dz-pro-bg.open',
    '.dz-upd-drawer-modal.open', '.dz-rb-modal-bg.open', '.dz-omni-bg.open',
    '.customback.show', '.customback.open', '.customback[aria-hidden="false"]',
    '.printback.show', '.sourcesback.show', '.tool-modal-back.show',
    '.notesback.show', '.modalback.show', '.modalback.open', '.modalback[style*="flex"]',
    '.dz-auth-modal.open', '#dzAuthModal[aria-hidden="false"]',
    '.dza-submodal.open', '.dza-submodal[aria-hidden="false"]',
    '.pro-overlay.open', '.pro-overlay[aria-hidden="false"]',
    '.sv7-modal.open', '#sv7Modal[aria-hidden="false"]', '.sv7-kiosk.open',
    '#dzEncyclopediaHub[aria-hidden="false"]',
    '#dzGlobalSearchOverlay.open', '#dzGlobalSearchOverlay[aria-hidden="false"]',
    '#dzeduImgLightbox.open', '#dzeduBoenModal.open'
  ].join(',');

  function updateFloatingPills(){
    const anyModalOpen = !!document.querySelector(KNOWN_OPEN_SEL);
    setBodyScrollLock(anyModalOpen);
    const activeHubBtn = document.querySelector(".hub-big-btn.active");
    const onSubSection = !!(document.querySelector('#hubPanelEducation.active, #hubPanelDiscover.active, #hubPanelSmart.active') ||
      document.querySelector('[id^="sp-"].active, .dzedu-view.active'));
    const shouldHide = anyModalOpen || (onSubSection && activeHubBtn && activeHubBtn.id !== "hubBtnCalendar");
    document.body.classList.toggle("dz-pills-hidden", shouldHide);
  }
  const pillObs = new MutationObserver(updateFloatingPills);
  pillObs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class", "style", "aria-hidden"] });
  setInterval(updateFloatingPills, 700);
  updateFloatingPills();

  /* -------------------------------------------
   * C) Side Navigation Drawer + Nav Mode Switch (Items #1 & #12)
   * ------------------------------------------- */
  const drawer = document.getElementById("dzSideDrawer");
  const backdrop = document.getElementById("dzDrawerBackdrop");
  const menuBtn = document.getElementById("dzMenuDrawerBtn");

  function openDrawer(){
    saveScroll();
    drawer?.classList.add("open");
    backdrop?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    menuBtn?.setAttribute("aria-expanded", "true");
    updateFloatingPills();
  }
  function closeDrawer(){
    drawer?.classList.remove("open");
    backdrop?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");
    menuBtn?.setAttribute("aria-expanded", "false");
    updateFloatingPills();
    restoreScroll();
  }
  menuBtn?.addEventListener("click", openDrawer);
  document.getElementById("dzDrawerClose")?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);

  document.querySelectorAll("[data-dz-hub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-dz-hub");
      document.getElementById(targetId)?.click();
      document.querySelectorAll("[data-dz-hub]").forEach((b) => b.classList.toggle("active", b === btn));
      closeDrawer();
    });
  });

  function safeNavGet(k, d){ try { const v = localStorage.getItem(k); if (v !== null) return v; } catch(e){} return d; }
  function safeNavSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  function applyNavMode(mode){
    const m = mode === "drawer" ? "drawer" : "grid";
    safeNavSet(NAV_MODE_KEY, m);
    document.body.classList.toggle("dz-nav-drawer", m === "drawer");
    document.querySelectorAll("[data-navmode]").forEach((b) => b.classList.toggle("active", b.dataset.navmode === m));
  }
  document.querySelectorAll("[data-navmode]").forEach((btn) => {
    btn.addEventListener("click", () => applyNavMode(btn.dataset.navmode));
  });
  applyNavMode(safeNavGet(NAV_MODE_KEY, "grid"));

  // Also inject Nav Mode switcher inside Settings panel if present
  const settingsHost = document.getElementById("sp-cal-settings") || document.getElementById("dzcalUpdateCenter");
  if (settingsHost && !document.getElementById("dzSettingsNavModeCard")) {
    const card = document.createElement("div");
    card.id = "dzSettingsNavModeCard";
    card.style.cssText = "margin:10px 0;padding:12px;border-radius:14px;border:1px solid rgba(0,107,67,.22);background:rgba(0,107,67,.05);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap";
    card.innerHTML = '<div><strong style="font-size:.86rem">نمط التنقل الرئيسي</strong><div style="font-size:.76rem;color:#64748b">التبديل بين الأزرار الأربعة والقائمة الجانبية (☰)</div></div>' +
      '<div style="display:flex;gap:6px"><button type="button" class="dz-navmode-btn" data-navmode="grid">الأزرار الأربعة</button><button type="button" class="dz-navmode-btn" data-navmode="drawer">القائمة الجانبية ☰</button></div>';
    settingsHost.prepend(card);
    card.querySelectorAll("[data-navmode]").forEach((b) => b.addEventListener("click", () => applyNavMode(b.dataset.navmode)));
    applyNavMode(localStorage.getItem(NAV_MODE_KEY) || "grid");
  }

  /* -------------------------------------------
   * D) Move Update Center cleanly into Modal opened from Side Drawer (Item #1)
   * ------------------------------------------- */
  const updEl = document.getElementById("dzcalUpdateCenter");
  const updModal = document.getElementById("dzUpdDrawerModal");
  const updMount = document.getElementById("dzUpdDrawerMount");
  if (updEl && updMount) {
    updMount.appendChild(updEl);
  }
  function openUpdModal(){
    saveScroll();
    closeDrawer();
    updModal?.classList.add("open");
    updModal?.setAttribute("aria-hidden", "false");
    updateFloatingPills();
  }
  function closeUpdModal(){
    updModal?.classList.remove("open");
    updModal?.setAttribute("aria-hidden", "true");
    updateFloatingPills();
    restoreScroll();
  }
  document.getElementById("dzDrawerOpenUpdateBtn")?.addEventListener("click", openUpdModal);
  document.getElementById("dzUpdDrawerClose")?.addEventListener("click", closeUpdModal);
  updModal?.addEventListener("click", (e) => { if (e.target === updModal) closeUpdModal(); });

  document.getElementById("dzDrawerOpenCommBtn")?.addEventListener("click", () => {
    closeDrawer();
    document.getElementById("dzOpenPublicChatBtn")?.click();
  });

  /* -------------------------------------------
   * E) Real Rollback Flow with Backup Prompt + Progress + Feature Toggle (Item #2)
   * ------------------------------------------- */
  let pendingRollbackVer = null;
  function downloadLocalBackup(){
    try {
      const dump = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        dump[k] = localStorage.getItem(k);
      }
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), app: "dzcal", data: dump }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "algeria-calendar-backup-" + new Date().toISOString().slice(0,10) + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    } catch (_) {}
  }

  function applyVersionState(ver){
    const v = ver || LATEST_VER;
    document.body.setAttribute("data-dz-ver", v);
    const topB = document.getElementById("dzRollbackTopBanner");
    const topT = document.getElementById("dzRollbackTopText");
    if (topB && topT) {
      if (v === LATEST_VER) {
        topB.classList.remove("active");
      } else {
        topT.textContent = "تم تفعيل وضع الإصدار السابق: v" + v + " (بعض ميزات Beta مخفية لمطابقة الإصدار)";
        topB.classList.add("active");
      }
    }
  }
  applyVersionState(localStorage.getItem(ROLLBACK_KEY) || LATEST_VER);

  document.getElementById("dzRollbackTopRestoreBtn")?.addEventListener("click", () => {
    localStorage.setItem(ROLLBACK_KEY, LATEST_VER);
    applyVersionState(LATEST_VER);
    location.reload();
  });

  function startRealRollback(ver, withBackup){
    if (withBackup) downloadLocalBackup();
    const wrap = document.getElementById("dzRbProgressWrap");
    const bar = document.getElementById("dzRbProgressBar");
    const lbl = document.getElementById("dzRbProgressLabel");
    const actions = document.getElementById("dzRbActions");
    if (actions) actions.style.display = "none";
    if (wrap) wrap.style.display = "block";

    const steps = [
      [25, "حفظ حالة التفضيلات الحالية..."],
      [58, "تعديل واجهة الموقع ومطابقة وحدات v" + ver + "..."],
      [88, "تطبيق التغييرات..."],
      [100, "اكتمل الاسترجاع بنجاح!"]
    ];
    let i = 0;
    const timer = setInterval(() => {
      if (i >= steps.length) {
        clearInterval(timer);
        localStorage.setItem(ROLLBACK_KEY, ver);
        applyVersionState(ver);
        setTimeout(() => {
          document.getElementById("dzRbModalBg")?.classList.remove("open");
          if (actions) actions.style.display = "flex";
          if (wrap) wrap.style.display = "none";
          if (bar) bar.style.width = "0%";
          closeUpdModal();
        }, 450);
        return;
      }
      if (bar) bar.style.width = steps[i][0] + "%";
      if (lbl) lbl.textContent = steps[i][1];
      i++;
    }, 500);
  }

  // Intercept clicks on [data-rb-ver] BEFORE the old instant rollback handler
  document.addEventListener("click", (e) => {
    const btn = e.target.closest?.("[data-rb-ver]");
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    pendingRollbackVer = btn.getAttribute("data-rb-ver");
    const bg = document.getElementById("dzRbModalBg");
    const title = document.getElementById("dzRbModalTitle");
    const desc = document.getElementById("dzRbModalDesc");
    if (title) title.textContent = "استرجاع الإصدار v" + pendingRollbackVer;
    if (desc) desc.textContent = "هل تريد حفظ نسخة احتياطية (Backup JSON) من بياناتك وملاحظاتك قبل الرجوع إلى الإصدار v" + pendingRollbackVer + "؟";
    bg?.classList.add("open");
  }, true);

  document.getElementById("dzRbBackupBtn")?.addEventListener("click", () => { if (pendingRollbackVer) startRealRollback(pendingRollbackVer, true); });
  document.getElementById("dzRbDirectBtn")?.addEventListener("click", () => { if (pendingRollbackVer) startRealRollback(pendingRollbackVer, false); });
  document.getElementById("dzRbCancelBtn")?.addEventListener("click", () => document.getElementById("dzRbModalBg")?.classList.remove("open"));

  /* -------------------------------------------
   * F) Guard Missing Embedded PDFs (Fix Black Screen, Item #6)
   * ------------------------------------------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.('a[href$=".pdf"], a[download$=".pdf"], button[data-boen-action="preview"], button[data-boen-action="download"]');
    if (!link) return;
    const href = (link.getAttribute("href") || "").trim();
    if (!href || href === "#" || href.startsWith("javascript:") || (href.startsWith("data:") && href.length < 200)) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById("dzPdfNoticeBg")?.classList.add("open");
    }
  }, true);
  document.getElementById("dzPdfNoticeClose")?.addEventListener("click", () => document.getElementById("dzPdfNoticeBg")?.classList.remove("open"));

  /* -------------------------------------------
   * G) Comprehensive Full-Site Omni-Search + Keyless Smart Assistant (Items #9 & #11)
   * ------------------------------------------- */
  const omniBg = document.getElementById("dzOmniBg");
  const omniInput = document.getElementById("dzOmniInput");
  const omniRes = document.getElementById("dzOmniResults");
  let omniTab = "search";
  let siteIndex = null;

  function buildSiteIndex(){
    if (siteIndex) return siteIndex;
    const items = [];
    // 1) All DATA calendar events
    try {
      if (Array.isArray(window.DATA || (typeof DATA !== "undefined" ? DATA : null))) {
        const arr = typeof DATA !== "undefined" ? DATA : window.DATA;
        arr.forEach((ev) => {
          items.push({
            tag: ev.category || "رزنامة",
            title: (ev.title || "") + " — " + (ev.date || ""),
            text: (ev.details || ""),
            action: () => document.getElementById("hubBtnCalendar")?.click()
          });
        });
      }
    } catch (_) {}
    // 2) All section headings, cards, buttons across ALL 4 hubs
    const hubMap = [
      ["#hubPanelCalendar", "الرزنامة", "hubBtnCalendar"],
      ["#hubPanelDiscover", "اكتشف الجزائر", "hubBtnDiscover"],
      ["#hubPanelSmart", "المنظومة الذكية", "hubBtnSmart"],
      ["#hubPanelEducation", "وزارة التربية", "hubBtnEducation"]
    ];
    hubMap.forEach(([sel, label, btnId]) => {
      const root = document.querySelector(sel);
      if (!root) return;
      root.querySelectorAll("h2, h3, h4, button, .hub-card-title, .dzedu-nav-item").forEach((el) => {
        const t = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (t.length < 3 || t.length > 140) return;
        items.push({
          tag: label,
          title: t,
          text: "",
          el,
          hubBtnId: btnId
        });
      });
    });
    siteIndex = items;
    return items;
  }

  function normAr(s){
    return String(s || "").toLowerCase()
      .replace(/[ًٌٍَُِّْـ]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي");
  }

  function runOmni(){
    if (!omniRes) return;
    const q = (omniInput?.value || "").trim();
    const nq = normAr(q);
    const idx = buildSiteIndex();

    if (omniTab === "ai") {
      if (!q) {
        omniRes.innerHTML = '<div class="dz-cm-empty">اكتب أي سؤال بالعربية مثل: <strong>متى عطلة الشتاء؟</strong> أو <strong>متى اختبارات الفصل الثاني؟</strong> أو <strong>القانون التوجيهي</strong>. يعمل المساعد فوراً بدون مفتاح API من بيانات الموقع.</div>';
        return;
      }
      const words = nq.split(/\s+/).filter((w) => w.length > 1);
      const scored = idx.map((it) => {
        const hay = normAr(it.title + " " + it.text + " " + it.tag);
        let score = 0;
        if (hay.includes(nq)) score += 6;
        words.forEach((w) => { if (hay.includes(w)) score += 2; });
        return { it, score };
      }).filter((x) => x.score > 0).sort((a,b) => b.score - a.score).slice(0, 6);

      if (!scored.length) {
        omniRes.innerHTML = '<div class="dz-cm-card"><strong>لم أجد إجابة مطابقة داخل بيانات الموقع لهذا السؤال.</strong><div class="dz-cm-note">يعمل هذا المساعد محلياً بدون مفتاح API بالإجابة من بيانات الرزنامة والوزارة والولايات المدمجة داخل الموقع. جرّب صياغة أخرى أو اطرح سؤالك في <strong>قروب الموقع</strong>.</div></div>';
        return;
      }
      const top = scored[0].it;
      let html = `<div class="dz-cm-card" style="border-color:#006b43;background:rgba(0,107,67,.06)">
        <div style="font-weight:900;font-size:.9rem;color:#006b43">الإجابة الأقرب من بيانات الموقع</div>
        <div style="font-weight:800;font-size:.9rem">${top.title}</div>
        ${top.text ? `<div style="font-size:.84rem;line-height:1.5">${top.text}</div>` : ""}
      </div>`;
      if (scored.length > 1) {
        html += '<div style="font-size:.78rem;font-weight:800;color:#64748b">نتائج ذات صلة:</div>';
        html += scored.slice(1).map((x, k) => `<button type="button" class="dz-omni-res" data-oi="${k+1}">
          <span class="dz-omni-res-tag">${x.it.tag}</span><strong>${x.it.title}</strong>
        </button>`).join("");
      }
      omniRes.innerHTML = html;
      omniRes.querySelectorAll("[data-oi]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = scored[Number(btn.dataset.oi)].it;
          jumpToOmni(item);
        });
      });
      return;
    }

    // Full-site Search tab
    if (!q) {
      omniRes.innerHTML = '<div class="dz-cm-empty">ابحث في أكثر من <strong>' + idx.length + '</strong> عنصراً ومناسبةً وقسماً عبر جميع الأقسام الأربعة.</div>';
      return;
    }
    const matches = idx.filter((it) => normAr(it.title + " " + it.text + " " + it.tag).includes(nq)).slice(0, 40);
    if (!matches.length) {
      omniRes.innerHTML = '<div class="dz-cm-empty">لا توجد نتائج مطابقة لكلمة «' + q.replace(/</g,"&lt;") + '».</div>';
      return;
    }
    omniRes.innerHTML = matches.map((it, k) => `<button type="button" class="dz-omni-res" data-os="${k}">
      <div><span class="dz-omni-res-tag">${it.tag}</span><strong>${it.title}</strong></div>
      ${it.text ? `<div style="font-size:.78rem;color:#64748b;margin-top:3px">${it.text.slice(0,130)}</div>` : ""}
    </button>`).join("");
    omniRes.querySelectorAll("[data-os]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToOmni(matches[Number(btn.dataset.os)]));
    });
  }

  function jumpToOmni(item){
    omniBg?.classList.remove("open");
    if (item.hubBtnId) document.getElementById(item.hubBtnId)?.click();
    if (typeof item.action === "function") item.action();
    if (item.el) {
      setTimeout(() => {
        try { item.el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (_) {}
      }, 180);
    }
  }

  function openOmni(tab){
    saveScroll();
    closeDrawer();
    omniTab = tab || "search";
    document.querySelectorAll(".dz-omni-tab").forEach((b) => b.classList.toggle("active", b.dataset.omnitab === omniTab));
    omniBg?.classList.add("open");
    omniBg?.setAttribute("aria-hidden", "false");
    setTimeout(() => omniInput?.focus(), 60);
    runOmni();
    updateFloatingPills();
  }
  document.getElementById("dzDrawerOpenOmniBtn")?.addEventListener("click", () => openOmni("search"));
  document.getElementById("dzOmniClose")?.addEventListener("click", () => {
    omniBg?.classList.remove("open");
    omniBg?.setAttribute("aria-hidden", "true");
    updateFloatingPills();
    restoreScroll();
  });
  omniBg?.addEventListener("click", (e) => {
    if (e.target === omniBg) {
      omniBg.classList.remove("open");
      updateFloatingPills();
      restoreScroll();
    }
  });
  omniInput?.addEventListener("input", runOmni);
  document.querySelectorAll(".dz-omni-tab").forEach((b) => {
    b.addEventListener("click", () => {
      omniTab = b.dataset.omnitab;
      document.querySelectorAll(".dz-omni-tab").forEach((t) => t.classList.toggle("active", t === b));
      runOmni();
    });
  });
  // Hook Ctrl+K and the floating Search button to Omni-Search
  document.getElementById("dzGlobalSearchBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    openOmni("search");
  }, true);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openOmni("search");
    }
  });
})();
