// صفحات المنتجات والأقسام: تُبنى من قاعدة البيانات عشان محركات البحث تقرأها كاملة
const SITE='https://alolba.com';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const slugify=s=>String(s||'').trim().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').toLowerCase().slice(0,80);
const imgUrl=i=>!i?'/brand/og.jpg':i.startsWith('/')||i.startsWith('http')?i:'/'+i;
const abs=u=>u.startsWith('http')?u:SITE+u;
const tel=p=>'+966'+String(p||'0548306314').replace(/\D/g,'').replace(/^(966|0)/,'');

// نصوص الأقسام: مقدمة ومميزات، تظهر في صفحة القسم وتحت كل منتج فيه
export const CATS={
 'أكواب':{t:'طباعة أكواب ورقية بشعارك',d:'أكواب ورقية مطبوعة بشعارك للمقاهي والمطاعم والفعاليات، بمقاسات 4 و8 و12 و16 أونص، بطبقة واحدة أو مزدوجة، وبطباعة واضحة تتحمل الحرارة.',f:['ورق آمن للأطعمة والمشروبات الساخنة','مقاسات من 4 إلى 16 أونص','أغطية وأكمام كرتونية مطبوعة','كميات تبدأ من 500 كوب']},
 'علب هدايا':{t:'طباعة علب هدايا فاخرة',d:'علب هدايا فاخرة مطبوعة بهويتك، بطباعة ذهبية بارزة وتشطيب يدوي، مناسبة للمتاجر والشركات والمناسبات والتوزيعات.',f:['طباعة ذهبية وفضية بارزة','ورق مقوّى فاخر وتشطيب يدوي','مغناطيسية أو بغطاء منفصل أو بشريطة','حشوات داخلية حسب منتجك']},
 'علب مطاعم':{t:'طباعة علب مطاعم وتغليف طلبات',d:'علب وتغليف للمطاعم والوجبات السريعة مطبوعة بشعارك، مصنوعة من ورق كرافت ومواد آمنة للأطعمة، تحافظ على الأكل وتبرز علامتك مع كل طلب.',f:['مواد آمنة للأطعمة','مقاومة للدهون والحرارة','مقاسات للبيتزا والبرجر والنودلز','تصميم يبرز هويتك مع كل طلب توصيل']},
 'حلويات':{t:'طباعة علب حلويات وكيك',d:'علب حلويات وكيك وشوكولاتة مطبوعة بشعارك، بنوافذ شفافة أو أدراج منزلقة، تعطي محلك لمسة أنيقة وتحمي المنتج.',f:['نوافذ شفافة تعرض المنتج','أدراج منزلقة وعلب بغطاء','مقاسات للكيك والحلا والشوكولاتة','ورق آمن للأطعمة']},
 'أكياس':{t:'طباعة أكياس ورقية بشعارك',d:'أكياس ورقية وكرافت مطبوعة بشعارك للمتاجر والمطاعم والمعارض، بمقابض مبرومة أو مسطحة، وبألوان وأحجام حسب طلبك.',f:['ورق كرافت أو أبيض أو ملون','مقابض مبرومة أو مسطحة','أحجام صغيرة ومتوسطة وكبيرة','طباعة شعارك على جهة أو جهتين']},
 'مطبوعات':{t:'طباعة كروت شخصية وستيكرات',d:'كروت شخصية فاخرة وستيكرات وملصقات للعبوات، بطباعة بارزة وذهبية وقص خاص، تعطي علامتك انطباعًا احترافيًا من أول نظرة.',f:['طباعة بارزة وذهبية','قص خاص بأي شكل','ورق فاخر وتشطيبات مطفية ولامعة','ملصقات مقاومة للماء للعبوات']},
};
const catInfo=c=>CATS[c]||{t:'طباعة '+c,d:'منتجات '+c+' مطبوعة بشعارك من مطبعة العلبة الأنيقة.',f:[]};

const CSS=`:root{--ink:#121115;--ink2:#1b1a1f;--txt:#f4eee3;--mute:#a9a296;--gold:#c9a45c;--gold2:#e9d3a0;--line:#2f281b}
*{box-sizing:border-box}html{overflow-x:clip}body{margin:0;background:var(--ink);color:var(--txt);font:17px/1.85 "IBM Plex Sans Arabic",system-ui,sans-serif}
a{color:inherit}img{max-width:100%;display:block}
.w{max-width:1120px;margin:auto;padding:0 20px}
header{position:sticky;top:0;z-index:5;background:#121115e6;backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header .w{display:flex;align-items:center;justify-content:space-between;height:68px;gap:12px}
header img{height:42px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:12px 22px;font-weight:700;text-decoration:none;white-space:nowrap}
.gold{background:linear-gradient(90deg,#b08a45,#f2d79b,#c9a45c);color:#1b1407}.wa{background:#1fae5a;color:#fff}.ghost{border:1px solid var(--gold);color:var(--gold2)}
.crumb{font-size:14px;color:var(--mute);margin:22px 0 10px}.crumb a{text-decoration:none}.crumb a:hover{color:var(--gold2)}
h1,h2{font-family:"Reem Kufi",sans-serif;line-height:1.35;margin:0 0 14px}
h1{font-size:clamp(28px,4vw,44px);background:linear-gradient(90deg,#c9a45c,#f3dca3,#c9a45c);-webkit-background-clip:text;background-clip:text;color:transparent}
h2{font-size:clamp(22px,2.6vw,30px);color:var(--gold2)}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;padding:10px 0 40px}
.hero .im{border-radius:24px;overflow:hidden;border:1px solid var(--line);aspect-ratio:1;background:#e2d3bb}.hero .im img{width:100%;height:100%;object-fit:cover}
.lead{color:#ddd5c6;font-size:18px}
.cta{display:flex;flex-wrap:wrap;gap:10px;margin:24px 0 12px}
.feat{list-style:none;padding:0;margin:18px 0 0;display:grid;gap:8px}.feat li{padding-inline-start:28px;position:relative}.feat li::before{content:"";position:absolute;inset-inline-start:4px;top:.75em;width:10px;height:10px;transform:rotate(45deg);background:var(--gold)}
section{padding:36px 0;border-top:1px solid var(--line)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;counter-reset:s}.steps div{background:var(--ink2);border:1px solid var(--line);border-radius:18px;padding:18px}.steps b{display:block;color:var(--gold2);margin-bottom:4px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{display:block;text-decoration:none;background:var(--ink2);border:1px solid var(--line);border-radius:18px;overflow:hidden;transition:transform .3s,border-color .3s}.card:hover{transform:translateY(-4px);border-color:var(--gold)}
.card .ph{aspect-ratio:1;background:#e2d3bb}.card .ph img{width:100%;height:100%;object-fit:cover}.card span{display:block;padding:12px 14px;font-weight:700}
.cats{display:flex;flex-wrap:wrap;gap:8px}.cats a{border:1px solid var(--line);border-radius:999px;padding:8px 16px;text-decoration:none;font-size:15px}.cats a:hover,.cats a.on{border-color:var(--gold);color:var(--gold2)}
footer{border-top:1px solid var(--line);padding:30px 0 100px;color:var(--mute);font-size:14px;text-align:center}.flinks{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;margin-bottom:12px}.flinks a{text-decoration:none}.flinks a:hover{color:var(--gold2)}
.doc{max-width:780px;padding-bottom:20px}.doc h2{margin-top:30px}.doc p,.doc li{color:#ddd5c6}.doc ul{padding-inline-start:22px}.doc .upd{color:var(--mute);font-size:14px}
.cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:24px 0}.cgrid a,.cgrid div{display:block;text-decoration:none;background:var(--ink2);border:1px solid var(--line);border-radius:18px;padding:20px}.cgrid b{display:block;color:var(--gold2);font-size:18px;margin-bottom:4px}@media(max-width:860px){.cgrid{grid-template-columns:1fr}}
.dock{position:fixed;inset-inline:0;bottom:0;z-index:6;display:none;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#121115f2;border-top:1px solid var(--line)}.dock .btn{flex:1}
@media(max-width:860px){.hero{grid-template-columns:1fr;gap:20px}.grid{grid-template-columns:repeat(2,1fr);gap:10px}.steps{grid-template-columns:1fr 1fr}.dock{display:flex}header .hc{display:none}}`;

const ICON_TEL='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>';
const ICON_WA='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.4.3.2.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>';

function shell({title,desc,path,img,ld,body,st}){
 const ph=tel(st.phone),wa=tel(st.whatsapp||st.phone).slice(1);
 return `<!DOCTYPE html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${encodeURI(path)}">
<meta property="og:type" content="website"><meta property="og:locale" content="ar_SA"><meta property="og:site_name" content="العلبة الأنيقة">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${encodeURI(path)}"><meta property="og:image" content="${esc(abs(img))}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#121115">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
<style>${CSS}</style><script src="/js/track.js" defer></script>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PZGHLZ4R');</script>
<!-- End Google Tag Manager -->
</head><body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PZGHLZ4R" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<header><div class="w"><a href="/"><img src="/brand/logo-gold.svg" alt="العلبة الأنيقة"></a><div style="display:flex;gap:8px"><a class="btn ghost hc" href="tel:${ph}" data-hit="call">${ICON_TEL} اتصل الآن</a><a class="btn wa" href="https://wa.me/${wa}" data-hit="wa">${ICON_WA} واتساب</a></div></div></header>
<main class="w">${body}</main>
<footer><div class="w"><nav class="flinks"><a href="/about">من نحن</a><a href="/contact">تواصل معنا</a><a href="/terms">شروط الطلب</a><a href="/privacy">سياسة الخصوصية</a></nav>العلبة الأنيقة · مطبعة تغليف ومطبوعات فاخرة · <a href="tel:${ph}" dir="ltr">${esc(st.phone||'0548306314')}</a> · <a href="/">alolba.com</a></div></footer>
<div class="dock"><a class="btn gold" href="tel:${ph}" data-hit="call">${ICON_TEL} اتصل الآن</a><a class="btn wa" href="https://wa.me/${wa}" data-hit="wa">${ICON_WA} واتساب</a></div>
<script>
document.addEventListener('click',e=>{const a=e.target.closest('[data-hit]');if(a)navigator.sendBeacon&&navigator.sendBeacon('/api/hit',new Blob([JSON.stringify({k:a.dataset.hit})],{type:'application/json'}));
 const q=e.target.closest('[data-add]');if(q){e.preventDefault();let c={};try{c=JSON.parse(localStorage.getItem('elbox-cart')||'{}')}catch(_){}if(!c[q.dataset.add])c[q.dataset.add]=500;try{localStorage.setItem('elbox-cart',JSON.stringify(c))}catch(_){}location.href='/#join'}});
fetch('/api/site').then(r=>r.json()).then(d=>window.initTracking&&initTracking(d.settings)).catch(()=>{});
</script></body></html>`;
}

const cardsHtml=list=>`<div class="grid">${list.map(p=>`<a class="card" href="/p/${encodeURIComponent(p.slug)}"><div class="ph"><img src="${esc(imgUrl(p.img))}" alt="${esc(p.name)}" loading="lazy" width="400" height="400"></div><span>${esc(p.name)}</span></a>`).join('')}</div>`;
const steps=`<section><h2>كيف تطلب؟</h2><div class="steps"><div><b>1. تواصل معنا</b>اتصل أو راسلنا واتساب واذكر المنتج والكمية.</div><div><b>2. التصميم</b>نجهز لك التصميم بشعارك ونرسله لك للاعتماد.</div><div><b>3. الطباعة</b>نطبع بخامات فاخرة ونراجع الجودة قطعة قطعة.</div><div><b>4. التسليم</b>نوصل طلبك جاهز لين باب محلك.</div></div></section>`;
const orgRef={'@type':'LocalBusiness','@id':SITE+'/#business','name':'العلبة الأنيقة','url':SITE+'/'};

async function load(env){
 const [pr,st]=await Promise.all([env.DB.prepare('SELECT id,name,cat,img,slug,descr,kw FROM products WHERE active=1 ORDER BY sort,rowid').all(),env.DB.prepare("SELECT v FROM settings WHERE k='site'").first()]);
 const P=pr.results.map(p=>({...p,slug:p.slug||slugify(p.name)}));
 let s={};try{s=st?JSON.parse(st.v):{}}catch{}
 return {P,st:s};
}
const html=(b,s=200)=>new Response(b,{status:s,headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}});

export async function productPage(env,slug){
 const {P,st}=await load(env);const p=P.find(x=>x.slug===slug);if(!p)return null;
 const c=catInfo(p.cat),desc=(p.descr||`${p.name} مطبوع بشعارك من مطبعة العلبة الأنيقة. ${c.d}`).replace(/\s+/g,' ').trim();
 const kw=(p.kw||'').split(/[,،\n]+/).map(s=>s.trim()).filter(Boolean);
 const rel=P.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const path='/p/'+p.slug,img=imgUrl(p.img);
 const ld={'@context':'https://schema.org','@graph':[
  {'@type':'Product','name':p.name,'description':desc,'image':abs(img),'url':SITE+encodeURI(path),'category':p.cat,'brand':{'@type':'Brand','name':'العلبة الأنيقة'},...(kw.length?{keywords:kw.join(', ')}:{})},
  {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'الرئيسية','item':SITE+'/'},{'@type':'ListItem','position':2,'name':p.cat,'item':SITE+encodeURI('/c/'+slugify(p.cat))},{'@type':'ListItem','position':3,'name':p.name,'item':SITE+encodeURI(path)}]},
  {...orgRef,'telephone':tel(st.phone),'image':SITE+'/brand/og.jpg'}]};
 const wa=tel(st.whatsapp||st.phone).slice(1),msg=encodeURIComponent(`السلام عليكم، أبغى أستفسر عن: ${p.name}`);
 const body=`<nav class="crumb"><a href="/">الرئيسية</a> › <a href="/c/${encodeURIComponent(slugify(p.cat))}">${esc(p.cat)}</a> › ${esc(p.name)}</nav>
<div class="hero"><div><h1>${esc(p.name)}</h1><p class="lead">${esc(desc)}</p>
<div class="cta"><a class="btn gold" href="tel:${tel(st.phone)}" data-hit="call">${ICON_TEL} اتصل واطلب الآن</a><a class="btn wa" href="https://wa.me/${wa}?text=${msg}" data-hit="wa">${ICON_WA} اطلب عبر واتساب</a><a class="btn ghost" href="/#join" data-add="${esc(p.id)}">أضف لطلب التسعيرة</a></div>
${c.f.length?`<ul class="feat">${c.f.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}</div>
<div class="im"><img src="${esc(img)}" alt="${esc(p.name)} - العلبة الأنيقة" width="800" height="800"></div></div>
<section><h2>${esc(c.t)}</h2><p>${esc(c.d)}</p>${kw.length?`<div class="cats">${kw.map(k=>`<span style="border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-size:14px;color:var(--mute)">${esc(k)}</span>`).join('')}</div>`:''}</section>
${steps}
${rel.length?`<section><h2>منتجات مشابهة</h2>${cardsHtml(rel)}</section>`:''}
<section><h2>صمّم منتجك بنفسك</h2><p>جرّب شعارك على الأكواب والعلب في استوديو التصميم وشوف النتيجة ثلاثية الأبعاد قبل الطباعة.</p><a class="btn ghost" href="/design">افتح استوديو التصميم</a></section>`;
 return html(shell({title:`${p.name} | طباعة ${p.cat} بشعارك - العلبة الأنيقة`,desc:desc.slice(0,158),path,img,ld,body,st}));
}

export async function categoryPage(env,cslug){
 const {P,st}=await load(env);const cats=[...new Set(P.map(p=>p.cat))];const cat=cats.find(c=>slugify(c)===cslug);if(!cat)return null;
 const c=catInfo(cat),list=P.filter(p=>p.cat===cat),path='/c/'+slugify(cat);
 const ld={'@context':'https://schema.org','@graph':[
  {'@type':'CollectionPage','name':c.t,'description':c.d,'url':SITE+encodeURI(path),'mainEntity':{'@type':'ItemList','itemListElement':list.map((p,i)=>({'@type':'ListItem','position':i+1,'url':SITE+encodeURI('/p/'+p.slug),'name':p.name}))}},
  {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'الرئيسية','item':SITE+'/'},{'@type':'ListItem','position':2,'name':cat,'item':SITE+encodeURI(path)}]},
  {...orgRef,'telephone':tel(st.phone)}]};
 const body=`<nav class="crumb"><a href="/">الرئيسية</a> › ${esc(cat)}</nav>
<h1>${esc(c.t)}</h1><p class="lead" style="max-width:760px">${esc(c.d)}</p>
<div class="cta"><a class="btn gold" href="tel:${tel(st.phone)}" data-hit="call">${ICON_TEL} اتصل الآن</a><a class="btn wa" href="https://wa.me/${tel(st.whatsapp||st.phone).slice(1)}?text=${encodeURIComponent('السلام عليكم، أبغى أستفسر عن '+c.t)}" data-hit="wa">${ICON_WA} واتساب</a></div>
<div class="cats" style="margin:8px 0 24px">${cats.map(x=>`<a href="/c/${encodeURIComponent(slugify(x))}"${x===cat?' class="on" aria-current="page"':''}>${esc(x)}</a>`).join('')}</div>
${cardsHtml(list)}
${c.f.length?`<section><h2>ليش تطبع ${esc(cat)} عندنا؟</h2><ul class="feat">${c.f.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></section>`:''}
${steps}`;
 return html(shell({title:`${c.t} | العلبة الأنيقة`,desc:c.d.slice(0,158),path,img:list[0]?.img?imgUrl(list[0].img):'/brand/og.jpg',ld,body,st}));
}

export async function sitemap(env){
 const {P}=await load(env);const cats=[...new Set(P.map(p=>p.cat))];
 const u=(l,pr,f)=>`<url><loc>${SITE}${encodeURI(l)}</loc><changefreq>${f}</changefreq><priority>${pr}</priority></url>`;
 const x=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[u('/','1.0','weekly'),u('/design','0.7','monthly'),u('/about','0.5','yearly'),u('/contact','0.5','yearly'),u('/terms','0.3','yearly'),u('/privacy','0.3','yearly'),...cats.map(c=>u('/c/'+slugify(c),'0.8','weekly')),...P.map(p=>u('/p/'+p.slug,'0.8','monthly'))].join('\n')}\n</urlset>\n`;
 return new Response(x,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600'}});
}

// صفحات الثقة: من نحن، تواصل، الشروط، الخصوصية
const UPD='17 ديسمبر 2026';
const INFO={
 about:{t:'من نحن | العلبة الأنيقة - مطبعة تغليف ومطبوعات فاخرة',h:'من نحن',d:'العلبة الأنيقة مطبعة سعودية متخصصة في طباعة التغليف والمطبوعات الفاخرة بهوية مشروعك: أكواب ورقية، علب هدايا، علب مطاعم وحلويات، أكياس، كروت وستيكرات.',
  b:st=>`<p class="lead">العلبة الأنيقة مطبعة سعودية متخصصة في طباعة التغليف والمطبوعات بهوية مشروعك. نؤمن إن التغليف هو أول شي يلمسه عميلك، وإن التفاصيل الصغيرة هي اللي تصنع الانطباع الكبير.</p>
<h2>وش نطبع؟</h2><div class="cgrid">${Object.entries(CATS).map(([k,v])=>`<a href="/c/${encodeURIComponent(slugify(k))}"><b>${esc(k)}</b>${esc(v.t)}</a>`).join('')}</div>
<h2>ليش العلبة الأنيقة؟</h2><ul class="feat"><li>نجهز لك التصميم بشعارك ونرسله لك تعتمده قبل الطباعة</li><li>خامات آمنة للأطعمة وورق مقوّى فاخر</li><li>تشطيبات مميزة: طباعة ذهبية وبارزة وقص خاص</li><li>نراجع جودة كل طلب قبل التسليم</li><li>نخدم المقاهي والمطاعم والمتاجر والشركات في جميع مناطق المملكة</li></ul>
<h2>جرّب قبل ما تطلب</h2><p>في <a href="/design">استوديو التصميم</a> ترفع شعارك وتشوفه على الأكواب والعلب بشكل ثلاثي الأبعاد قبل الطباعة.</p>`},
 contact:{t:'تواصل معنا | العلبة الأنيقة',h:'تواصل معنا',d:'تواصل مع مطبعة العلبة الأنيقة عبر الاتصال أو الواتساب لطلب تسعيرة لطباعة الأكواب والعلب والأكياس والمطبوعات بشعارك.',
  b:st=>{const ph=tel(st.phone),wa=tel(st.whatsapp||st.phone).slice(1);return `<p class="lead">يسعدنا نسمع عن مشروعك. اتصل أو راسلنا واتساب، واذكر المنتج والكمية، ونرجع لك بعرض السعر.</p>
<div class="cgrid"><a href="tel:${ph}" data-hit="call"><b>اتصال</b><span dir="ltr">${esc(st.phone||'0548306314')}</span></a><a href="https://wa.me/${wa}" data-hit="wa"><b>واتساب</b><span dir="ltr">${esc(st.whatsapp||st.phone||'0548306314')}</span></a><div><b>الموقع</b>${esc(st.address||'المملكة العربية السعودية')}</div></div>
<h2>أو أرسل طلب تسعيرة</h2><p>اختر منتجاتك من <a href="/#products">الصفحة الرئيسية</a> وعبّ النموذج، ويوصلنا طلبك مباشرة.</p><a class="btn gold" href="/#join">اطلب تسعيرة</a>`}},
 terms:{t:'شروط الطلب والاستخدام | العلبة الأنيقة',h:'شروط الطلب والاستخدام',d:'شروط الطلب والاستخدام في موقع مطبعة العلبة الأنيقة: الطلبات، اعتماد التصميم، حقوق الشعارات، والتسليم.',
  b:()=>`<p class="upd">آخر تحديث: ${UPD}</p><p>باستخدامك موقع alolba.com أو إرسال طلب لنا، فأنت توافق على الشروط التالية.</p>
<h2>1. الطلبات وعروض الأسعار</h2><ul><li>إرسال النموذج أو التصميم من الموقع هو <b>طلب تسعيرة</b> وليس طلب شراء ملزم.</li><li>نتواصل معك لتأكيد التفاصيل (المنتج، المقاس، الكمية، الخامة) ونرسل لك عرض السعر.</li><li>يصير الطلب مؤكدًا بعد موافقتك على عرض السعر وعلى شروط الدفع والتسليم المذكورة فيه.</li></ul>
<h2>2. اعتماد التصميم</h2><ul><li>نرسل لك نموذج التصميم النهائي قبل الطباعة، ولا نبدأ الإنتاج إلا بعد اعتمادك.</li><li>بعد الاعتماد تكون مسؤولًا عن صحة النصوص والأرقام والألوان الظاهرة في التصميم.</li><li>المعاينة ثلاثية الأبعاد في استوديو التصميم للتوضيح فقط، وقد تختلف الألوان قليلًا حسب الشاشة ونوع الخامة.</li></ul>
<h2>3. الشعارات وحقوق الملكية</h2><ul><li>ترفع لنا فقط الشعارات والتصاميم اللي تملكها أو مصرّح لك باستخدامها.</li><li>تبقى ملكية شعارك وعلامتك التجارية لك، ونستخدمها فقط لتنفيذ طلبك.</li><li>يحق لنا رفض أي طلب فيه محتوى مخالف للأنظمة أو يتعدى على حقوق الآخرين.</li></ul>
<h2>4. الإنتاج والتسليم</h2><ul><li>مدة الإنتاج والتسليم تُحدد في عرض السعر حسب المنتج والكمية.</li><li>المنتجات المطبوعة بشعارك مصنوعة خصيصًا لك، لذلك لا يمكن إرجاعها إلا إذا كان فيها عيب تصنيع أو اختلاف عن التصميم المعتمد.</li><li>لأي ملاحظة على الطلب تواصل معنا خلال 3 أيام من الاستلام، ونعالجها معك.</li></ul>
<h2>5. استخدام الموقع</h2><ul><li>المحتوى والتصاميم والصور في الموقع ملك للعلبة الأنيقة أو مستخدمة بترخيص، ولا يجوز نسخها لأغراض تجارية.</li><li>تخضع هذه الشروط لأنظمة المملكة العربية السعودية.</li></ul>
<h2>6. التواصل</h2><p>لأي استفسار عن هذه الشروط: <a href="/contact">تواصل معنا</a>.</p>`},
 privacy:{t:'سياسة الخصوصية | العلبة الأنيقة',h:'سياسة الخصوصية',d:'سياسة الخصوصية لموقع مطبعة العلبة الأنيقة: البيانات التي نجمعها، سبب جمعها، وكيف نحميها وفق نظام حماية البيانات الشخصية في المملكة.',
  b:()=>`<p class="upd">آخر تحديث: ${UPD}</p><p>نحترم خصوصيتك. توضح هذه السياسة البيانات اللي نجمعها في موقع alolba.com وكيف نستخدمها ونحميها، وذلك وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.</p>
<h2>1. البيانات اللي نجمعها</h2><ul><li><b>بيانات الطلب:</b> الاسم ورقم الجوال والملاحظات والمنتجات اللي تختارها، لما ترسل نموذج طلب التسعيرة.</li><li><b>ملفات التصميم:</b> الشعار أو الصور اللي ترفعها في استوديو التصميم، ومعاينة التصميم.</li><li><b>بيانات الاستخدام:</b> معلومات عامة عن تصفحك للموقع (مثل الصفحات اللي زرتها ونوع الجهاز) عبر أدوات تحليل.</li></ul>
<h2>2. ليش نجمعها؟</h2><ul><li>للتواصل معك وإرسال عرض السعر وتنفيذ طلبك.</li><li>لتجهيز التصميم وطباعته.</li><li>لتحسين الموقع وقياس أداء إعلاناتنا.</li><li>لحماية الموقع من الرسائل المزعجة والاستخدام الآلي.</li></ul>
<h2>3. ملفات تعريف الارتباط والأدوات الخارجية</h2><p>نستخدم أدوات من أطراف موثوقة لتشغيل الموقع وتحسينه، وقد تستخدم ملفات تعريف الارتباط (Cookies):</p><ul><li><b>Google Analytics و Google Tag Manager و Google Ads:</b> لقياس الزيارات وأداء الإعلانات.</li><li><b>Cloudflare:</b> لاستضافة الموقع وحمايته (بما فيها أداة Turnstile للتحقق من أنك لست برنامجًا آليًا).</li><li><b>Google Fonts:</b> لعرض الخطوط.</li></ul><p>تقدر تتحكم في ملفات تعريف الارتباط أو تحذفها من إعدادات متصفحك.</p>
<h2>4. مشاركة البيانات</h2><p>ما نبيع بياناتك ولا نشاركها لأغراض تسويقية. نشاركها فقط مع مزودي الخدمات اللي نحتاجهم لتشغيل الموقع وإرسال الإشعارات، وبالقدر اللازم، أو إذا طلبتها جهة نظامية مختصة.</p>
<h2>5. حفظ البيانات وحمايتها</h2><ul><li>نحفظ بيانات الطلبات بشكل آمن، ولا يطّلع عليها إلا فريقنا المخوّل.</li><li>نحتفظ بها للمدة اللازمة لخدمتك ومتابعة طلبك، أو حسب ما تتطلبه الأنظمة.</li></ul>
<h2>6. حقوقك</h2><p>يحق لك تطلب الاطلاع على بياناتك أو تصحيحها أو حذفها، أو سحب موافقتك على استخدامها. تواصل معنا عبر <a href="/contact">صفحة التواصل</a> ونخدمك.</p>
<h2>7. تحديث السياسة</h2><p>قد نحدّث هذه السياسة من وقت لآخر، وننشر النسخة المحدّثة في هذه الصفحة مع تاريخ التحديث.</p>`},
};
export const INFO_PATHS=Object.keys(INFO);
export async function infoPage(env,key){
 const pg=INFO[key];if(!pg)return null;const {st}=await load(env);
 const path='/'+key;
 const ld={'@context':'https://schema.org','@graph':[{'@type':key==='about'?'AboutPage':key==='contact'?'ContactPage':'WebPage','name':pg.h,'description':pg.d,'url':SITE+path,'inLanguage':'ar'},
  {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'الرئيسية','item':SITE+'/'},{'@type':'ListItem','position':2,'name':pg.h,'item':SITE+path}]},
  {...orgRef,'telephone':tel(st.phone),'image':SITE+'/brand/og.jpg','logo':SITE+'/brand/logo-gold.svg','address':{'@type':'PostalAddress','addressCountry':'SA'}}]};
 const body=`<nav class="crumb"><a href="/">الرئيسية</a> › ${esc(pg.h)}</nav><article class="doc"><h1>${esc(pg.h)}</h1>${pg.b(st)}</article>`;
 return html(shell({title:pg.t,desc:pg.d,path,img:'/brand/og.jpg',ld,body,st}));
}
