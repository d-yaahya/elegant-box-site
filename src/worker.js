// واجهة الموقع العامة: بيانات الموقع، استقبال الطلبات، الصور، والإحصائيات
import {productPage,categoryPage,sitemap,infoPage,INFO_PATHS} from './pages.js';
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
 const rows=(lead.items||[]).map(i=>`<tr><td style="padding:10px 0;border-bottom:1px solid #2a2418;color:#e8e2d6">${escH(i.name)}</td><td style="padding:10px 0;border-bottom:1px solid #2a2418;color:#f3dca3;text-align:left;white-space:nowrap">${escH(i.qty)} حبة</td></tr>`).join('')||'<tr><td style="padding:10px 0;color:#8f8676">ما حدد منتجات</td></tr>';
 const wa='966'+lead.phone.replace(/\D/g,'').replace(/^(966|0)/,'');
 const site='https://alolba.com',L=t=>`<div style="font-size:12px;color:#8f8676;margin:0 0 4px">${t}</div>`;
 const html=`<!doctype html><html dir="rtl" lang="ar"><body style="margin:0;background:#0e0d10;padding:28px 12px;font-family:Tahoma,Arial,sans-serif">
<table role="presentation" align="center" width="100%" style="max-width:560px;background:#16151a;border:1px solid #3a2f1c;border-radius:18px;overflow:hidden">
<tr><td style="height:4px;background:linear-gradient(90deg,#8d6a2c,#f2d79b,#c9a45c,#8d6a2c)"></td></tr>
<tr><td style="padding:28px 28px 6px;text-align:center"><img src="${site}/brand/icon-192.png" width="56" height="56" alt="" style="display:block;margin:0 auto 10px">
<div style="font-size:13px;color:#c9a45c;letter-spacing:.5px">العلبة الأنيقة · طلب جديد</div>
<div style="font-size:24px;font-weight:700;color:#f4eee3;margin-top:6px">طلب تسعيرة #${id}</div></td></tr>
<tr><td style="padding:20px 28px 4px">
<table role="presentation" width="100%" style="background:#1c1a1f;border:1px solid #2f281b;border-radius:14px"><tr><td style="padding:16px 18px">
${L('العميل')}<div style="font-size:18px;font-weight:700;color:#f4eee3">${escH(lead.name)||'بدون اسم'}</div>
<div style="height:12px"></div>${L('الجوال')}<div dir="ltr" style="font-size:18px;color:#f3dca3;text-align:right">${escH(lead.phone)}</div>
</td></tr></table></td></tr>
<tr><td style="padding:14px 28px 4px"><table role="presentation" width="100%"><tr>
<td width="50%" style="padding-left:6px"><a href="https://wa.me/${wa}" style="display:block;background:#1fae5a;color:#fff;text-decoration:none;text-align:center;border-radius:12px;padding:13px;font-weight:700">واتساب</a></td>
<td width="50%" style="padding-right:6px"><a href="tel:${escH(lead.phone)}" style="display:block;background:linear-gradient(90deg,#b08a45,#f2d79b,#c9a45c);color:#1b1407;text-decoration:none;text-align:center;border-radius:12px;padding:13px;font-weight:700">اتصال</a></td></tr></table></td></tr>
<tr><td style="padding:18px 28px 0">${L('المنتجات')}<table role="presentation" width="100%" style="font-size:15px">${rows}</table></td></tr>
${lead.notes?`<tr><td style="padding:18px 28px 0">${L('ملاحظات العميل')}<div style="color:#e8e2d6;font-size:15px;line-height:1.8;background:#1c1a1f;border-radius:12px;padding:12px 14px">${escH(lead.notes)}</div></td></tr>`:''}
${lead.specs&&lead.specs.length?`<tr><td style="padding:18px 28px 0">${L('مواصفات التصميم')}<div style="color:#e8e2d6;font-size:14px;line-height:1.9">${lead.specs.map(escH).join('<br>')}</div></td></tr>`:''}
${lead.shot?`<tr><td style="padding:18px 28px 0"><img src="${escH(lead.shot)}" alt="التصميم" style="display:block;max-width:100%;border-radius:12px;border:1px solid #2f281b"></td></tr>`:''}
<tr><td style="padding:24px 28px 26px;text-align:center"><a href="https://admin.alolba.com" style="display:inline-block;border:1px solid #c9a45c;color:#e9d3a0;text-decoration:none;border-radius:12px;padding:11px 26px;font-weight:700">افتح لوحة التحكم</a>
<div style="color:#6f6759;font-size:12px;margin-top:14px">المصدر: ${escH(lead.source||'النموذج')}</div></td></tr>
<tr><td style="padding:14px;text-align:center;background:#121115;color:#6f6759;font-size:12px;border-top:1px solid #2a2418">alolba.com</td></tr>
</table></body></html>`;
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:`Bearer ${String(env.RESEND_KEY).trim()}`,'content-type':'application/json'},
  body:JSON.stringify({from:env.MAIL_FROM||'العلبة الأنيقة <onboarding@resend.dev>',to,subject:`طلب تسعيرة جديد من ${lead.name} #${id}`,html})});
 if(!r.ok)console.log('resend',r.status,await r.text());
}

export default{
 async fetch(req,env,ctx){
  const url=new URL(req.url),p=url.pathname;
  // الدومين الرسمي: أي عنوان ثاني (www أو workers.dev) يتحوّل له
  if(url.hostname!=='alolba.com'&&url.hostname!=='localhost'&&url.hostname!=='127.0.0.1'&&!p.startsWith('/api/')&&(req.method==='GET'||req.method==='HEAD'))return Response.redirect('https://alolba.com'+p+url.search,301);
  if(req.method==='GET'||req.method==='HEAD'){
   if(p==='/sitemap.xml')return sitemap(env);
   const ik=p.replace(/^\/|\/$/g,'');if(INFO_PATHS.includes(ik))return infoPage(env,ik);
   const pm=p.match(/^\/(p|c)\/([^/]+)\/?$/);
   if(pm){let sl;try{sl=decodeURIComponent(pm[2]).toLowerCase()}catch{sl=''}
    const r=pm[1]==='p'?await productPage(env,sl):await categoryPage(env,sl);
    if(r)return r;return new Response('',{status:302,headers:{location:'/'}})}
  }
  try{
   if(p==='/api/site'&&req.method==='GET'){
    const [pr,rv,st]=await Promise.all([
     env.DB.prepare('SELECT id,name,cat,img,note,slug FROM products WHERE active=1 ORDER BY sort,rowid').all(),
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
   if(p==='/api/design'&&req.method==='POST'){
    if(+(req.headers.get('content-length')||0)>26e6)return J({ok:false,error:'big'},413);
    const fd=await req.formData().catch(()=>null);if(!fd)return J({ok:false,error:'bad'},400);
    let b;try{b=JSON.parse(fd.get('data')||'{}')}catch{return J({ok:false,error:'bad'},400)}
    if(b.website)return J({ok:true,id:0});
    if(!await verifyTurnstile(env,b.token,req.headers.get('cf-connecting-ip')))return J({ok:false,error:'captcha'},403);
    const lead={name:clean(b.name,80),phone:clean(b.phone,25),notes:clean(b.notes,1500),source:'استوديو التصميم',
     items:[{id:'design',name:clean(b.product,60)||'تصميم مخصص',qty:Math.max(1,Math.min(10000000,parseInt(String(b.qty||'').replace(/\D/g,''))||1))}]};
    if(lead.name.length<2||lead.phone.replace(/\D/g,'').length<9)return J({ok:false,error:'invalid'},400);
    const specs=(Array.isArray(b.specs)?b.specs:[]).slice(0,12).map(x=>clean(x,160));
    const tag=Date.now().toString(36)+Math.random().toString(36).slice(2,8),files={};
    const LIM={shot:4e6,logo:9e6,wrap:16e6};
    for(const k of ['shot','logo','wrap']){const f=fd.get(k);if(!f||typeof f==='string')continue;
     if(!/^image\//.test(f.type)||f.size>LIM[k])return J({ok:false,error:'big'},400);
     const ext=(f.name||'').split('.').pop().toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||'jpg';
     const key=`d/${tag}-${k}.${ext}`;await env.MEDIA.put(key,await f.arrayBuffer(),{metadata:{type:f.type}});files[k]='/api/img/'+key}
    const design=JSON.stringify({...files,specs});
    if(!lead.notes&&specs.length)lead.notes='';
    const r=await env.DB.prepare('INSERT INTO leads(name,phone,notes,items,source,ip_country,design) VALUES(?,?,?,?,?,?,?)')
     .bind(lead.name,lead.phone,lead.notes,JSON.stringify(lead.items),lead.source,req.cf?.country||'',design).run();
    const id=r.meta.last_row_id;lead.specs=specs;lead.shot=files.shot?url.origin+files.shot:'';
    ctx.waitUntil(Promise.all([bump(env,'lead'),getSettings(env).then(s=>notify(env,lead,id,s))]).catch(e=>console.log('post-design',e)));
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
