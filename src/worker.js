// واجهة الموقع العامة: بيانات الموقع، استقبال الطلبات، الصور، والإحصائيات
const J=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json; charset=utf-8',...h}});
const clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n);
const DEF_NOTIFY=['hafezshmiet30@gmail.com'];
const KINDS=new Set(['view','wa','call','cart','try','lead']);

async function getSettings(env){const r=await env.DB.prepare("SELECT v FROM settings WHERE k='site'").first();try{return r?JSON.parse(r.v):{}}catch{return{}}}

async function bump(env,kind){await env.DB.prepare("INSERT INTO stats(day,kind,n) VALUES(date('now'),?,1) ON CONFLICT(day,kind) DO UPDATE SET n=n+1").bind(kind).run()}

async function verifyTurnstile(env,token,ip){
 if(!env.TURNSTILE_SECRET)return true;
 if(!token)return false;
 const fd=new FormData();fd.append('secret',env.TURNSTILE_SECRET);fd.append('response',token);if(ip)fd.append('remoteip',ip);
 const r=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:fd});const j=await r.json();return !!j.success}

const escH=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function notify(env,lead,id,settings){
 if(!env.RESEND_KEY)return;
 const to=(settings.notifyEmails&&settings.notifyEmails.length?settings.notifyEmails:DEF_NOTIFY).slice(0,10);
 const rows=(lead.items||[]).map(i=>`<li>${escH(i.name)} — ${escH(i.qty)} حبة</li>`).join('')||'<li>لم يحدد منتجات</li>';
 const wa='966'+lead.phone.replace(/\D/g,'').replace(/^(966|0)/,'');
 const html=`<div dir="rtl" style="font-family:Tahoma,Arial;font-size:15px;line-height:1.8;color:#15171d">
 <h2 style="color:#7a1e2c;margin:0 0 10px">طلب تسعيرة جديد #${id}</h2>
 <p><b>الاسم:</b> ${escH(lead.name)}<br><b>الجوال:</b> <a href="tel:${escH(lead.phone)}">${escH(lead.phone)}</a> · <a href="https://wa.me/${wa}">واتساب</a></p>
 <p><b>المنتجات:</b></p><ul>${rows}</ul>${lead.notes?`<p><b>ملاحظات:</b> ${escH(lead.notes)}</p>`:''}
 <p style="color:#777;font-size:13px">المصدر: ${escH(lead.source||'النموذج')}</p></div>`;
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:`Bearer ${env.RESEND_KEY}`,'content-type':'application/json'},
  body:JSON.stringify({from:env.MAIL_FROM||'العلبة الأنيقة <onboarding@resend.dev>',to,subject:`طلب تسعيرة جديد من ${lead.name} #${id}`,html})});
 if(!r.ok)console.log('resend',r.status,await r.text());
}

export default{
 async fetch(req,env,ctx){
  const url=new URL(req.url),p=url.pathname;
  try{
   if(p==='/api/site'&&req.method==='GET'){
    const [pr,rv,st]=await Promise.all([
     env.DB.prepare('SELECT id,name,cat,img,note FROM products WHERE active=1 ORDER BY sort,rowid').all(),
     env.DB.prepare('SELECT name,role,text,stars FROM reviews WHERE active=1 ORDER BY id DESC LIMIT 12').all(),
     getSettings(env)]);
    delete st.notifyEmails;
    return J({products:pr.results,reviews:rv.results,settings:st},200,{'cache-control':'public, max-age=60'});
   }
   if(p.startsWith('/api/img/')&&req.method==='GET'){
    const key=decodeURIComponent(p.slice(9));const o=await env.MEDIA.getWithMetadata(key,{type:'arrayBuffer'});
    if(!o.value)return new Response('not found',{status:404});
    return new Response(o.value,{headers:{'content-type':o.metadata?.type||'image/jpeg','cache-control':'public, max-age=31536000, immutable'}});
   }
   if(p==='/api/lead'&&req.method==='POST'){
    const b=await req.json().catch(()=>null);if(!b)return J({ok:false,error:'bad'},400);
    if(b.website)return J({ok:true,id:0}); // فخ للبوتات
    const ip=req.headers.get('cf-connecting-ip');
    if(!await verifyTurnstile(env,b.token,ip))return J({ok:false,error:'captcha'},403);
    const lead={name:clean(b.name,80),phone:clean(b.phone,25),notes:clean(b.notes,1500),source:clean(b.source,40)||'النموذج',
     items:(Array.isArray(b.items)?b.items:[]).slice(0,40).map(i=>({id:clean(i.id,60),name:clean(i.name,120),qty:Math.max(1,Math.min(10000000,parseInt(i.qty)||1))}))};
    if(lead.name.length<2||lead.phone.replace(/\D/g,'').length<9)return J({ok:false,error:'invalid'},400);
    const r=await env.DB.prepare('INSERT INTO leads(name,phone,notes,items,source,ip_country) VALUES(?,?,?,?,?,?)')
     .bind(lead.name,lead.phone,lead.notes,JSON.stringify(lead.items),lead.source,req.cf?.country||'').run();
    const id=r.meta.last_row_id;
    ctx.waitUntil(Promise.all([bump(env,'lead'),getSettings(env).then(s=>notify(env,lead,id,s))]).catch(e=>console.log('post-lead',e)));
    return J({ok:true,id});
   }
   if(p==='/api/hit'&&req.method==='POST'){
    const b=await req.json().catch(()=>({}));const k=KINDS.has(b.k)?b.k:null;
    if(k&&k!=='lead')ctx.waitUntil(bump(env,k));
    return new Response(null,{status:204});
   }
   if(p.startsWith('/api/'))return J({error:'not found'},404);
  }catch(e){console.log(e);return J({ok:false,error:'server'},500)}
  return env.ASSETS.fetch(req);
 }
};
