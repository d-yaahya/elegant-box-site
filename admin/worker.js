// لوحة تحكم العلبة الأنيقة: الدخول بكود على الإيميل (auth.js)، أو عبر Cloudflare Access على رابط workers.dev
import PAGE from './page.html';
import LOGIN from './login.html';
import {session,handleAuth} from './auth.js';
const J=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const clean=(v,n)=>String(v??'').replace(/[\u0000-\u0008\u000b-\u001f]/g,' ').trim().slice(0,n);
const b64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));
let CERTS=null,CERTS_AT=0;
async function verifyAccess(req,env){
 const tok=req.headers.get('cf-access-jwt-assertion');if(!tok||!env.ACCESS_TEAM)return null;
 const [h,p,sg]=tok.split('.');if(!sg)return null;
 const head=JSON.parse(new TextDecoder().decode(b64u(h))),pay=JSON.parse(new TextDecoder().decode(b64u(p)));
 if(Date.now()-CERTS_AT>3600e3||!CERTS){CERTS=(await (await fetch(`https://${env.ACCESS_TEAM}/cdn-cgi/access/certs`)).json()).keys;CERTS_AT=Date.now()}
 const jwk=CERTS.find(k=>k.kid===head.kid);if(!jwk)return null;
 const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 const ok=await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,b64u(sg),new TextEncoder().encode(h+'.'+p));
 if(!ok||pay.exp*1000<Date.now()||pay.iss!==`https://${env.ACCESS_TEAM}`)return null;
 const aud=Array.isArray(pay.aud)?pay.aud:[pay.aud];if(env.ACCESS_AUD&&!aud.includes(env.ACCESS_AUD))return null;
 return pay.email||'service';
}
const slugify=s=>String(s||'').trim().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').toLowerCase().slice(0,80);
const SITE_KEYS=['name','tagline','heroTitle','heroText','phone','whatsapp','address'];
const COLOR_KEYS=['gold','gold2','ink','ink2','paper','wine'];
export default{
 async fetch(req,env){
  const url=new URL(req.url),p=url.pathname,m=req.method;
  if(p.startsWith('/auth/')){const r=await handleAuth(req,env,url);if(r)return r}
  const who=await session(req,env)||await verifyAccess(req,env).catch(()=>null);
  if(!who){
   if(p==='/'||p==='/index.html')return new Response(LOGIN,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-frame-options':'DENY'}});
   return J({error:'سجّل دخولك من جديد'},401)}
  if(p==='/'||p==='/index.html')return new Response(PAGE,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-frame-options':'DENY'}});
  if(!p.startsWith('/api/'))return new Response('not found',{status:404});
  if(m!=='GET'&&req.headers.get('x-req')!=='1')return J({error:'csrf'},403);
  const DB=env.DB;
  try{
   if(p.startsWith('/api/img/')&&m==='GET'){const o=await env.MEDIA.getWithMetadata(decodeURIComponent(p.slice(9)),{type:'arrayBuffer'});if(!o.value)return new Response('',{status:404});return new Response(o.value,{headers:{'content-type':o.metadata?.type||'image/jpeg','cache-control':'private, max-age=86400'}})}
   if(p==='/api/me')return J({email:who,site:env.SITE_URL});
   // الطلبات
   if(p==='/api/leads'&&m==='GET'){const st=url.searchParams.get('status');
    const q=st?DB.prepare('SELECT * FROM leads WHERE status=? ORDER BY id DESC LIMIT 500').bind(st):DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 500');
    return J((await q.all()).results)}
   let mt=p.match(/^\/api\/leads\/(\d+)$/);
   if(mt&&m==='PATCH'){const b=await req.json();const st=['new','contacted','quoted','won','lost'].includes(b.status)?b.status:null;
    await DB.prepare('UPDATE leads SET status=COALESCE(?,status),admin_note=COALESCE(?,admin_note) WHERE id=?').bind(st,b.admin_note==null?null:clean(b.admin_note,2000),+mt[1]).run();return J({ok:true})}
   // المنتجات
   if(p==='/api/products'&&m==='GET')return J((await DB.prepare('SELECT * FROM products ORDER BY sort,rowid').all()).results);
   if(p==='/api/products'&&m==='POST'){const b=await req.json();const id=clean(b.id,60).replace(/[^\w-]/g,'')||('p'+Date.now().toString(36));
    const name=clean(b.name,120),cat=clean(b.cat,40);if(!name||!cat)return J({error:'الاسم والقسم مطلوبين'},400);
    const slug=slugify(clean(b.slug,100)||name);
    if(await DB.prepare('SELECT 1 FROM products WHERE slug=? AND id<>?').bind(slug,id).first())return J({error:'رابط الصفحة مستخدم لمنتج ثاني، غيّره'},400);
    await DB.prepare(`INSERT INTO products(id,name,cat,img,note,sort,active,slug,descr,kw,updated) VALUES(?,?,?,?,?,?,?,?,?,?,datetime('now'))
     ON CONFLICT(id) DO UPDATE SET name=excluded.name,cat=excluded.cat,img=excluded.img,note=excluded.note,sort=excluded.sort,active=excluded.active,slug=excluded.slug,descr=excluded.descr,kw=excluded.kw,updated=excluded.updated`)
     .bind(id,name,cat,clean(b.img,300),clean(b.note,300),parseInt(b.sort)||0,b.active===false||b.active===0?0:1,slug,String(b.descr??'').replace(/[\u0000-\u0008\u000b-\u001f]/g,' ').trim().slice(0,600),clean(b.kw,300)).run();return J({ok:true,id})}
   mt=p.match(/^\/api\/products\/([\w-]+)$/);
   if(mt&&m==='DELETE'){await DB.prepare('DELETE FROM products WHERE id=?').bind(mt[1]).run();return J({ok:true})}
   if(p==='/api/upload'&&m==='POST'){const type=req.headers.get('content-type')||'';if(!/^image\/(jpeg|png|webp)$/.test(type))return J({error:'الصورة لازم JPG أو PNG أو WebP'},400);
    const buf=await req.arrayBuffer();if(buf.byteLength>4e6)return J({error:'حجم الصورة كبير (الحد 4MB)'},400);
    const key='p/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await env.MEDIA.put(key,buf,{metadata:{type}});return J({ok:true,url:'/api/img/'+key})}
   // الإعدادات
   if(p==='/api/settings'&&m==='GET'){const r=await DB.prepare("SELECT v FROM settings WHERE k='site'").first();return J(r?JSON.parse(r.v):{})}
   if(p==='/api/settings'&&m==='PUT'){const b=await req.json(),o={};
    for(const k of SITE_KEYS)if(b[k])o[k]=clean(b[k],300);
    o.colors={};for(const k of COLOR_KEYS)if(/^#[0-9a-f]{6}$/i.test(b.colors?.[k]||''))o.colors[k]=b.colors[k];
    if(/^G-[A-Z0-9]{4,20}$/.test(b.ga4||''))o.ga4=b.ga4;
    if(/^AW-\d{5,15}$/.test(b.adsId||''))o.adsId=b.adsId;
    if(/^[\w-]{4,40}$/.test(b.adsLabel||''))o.adsLabel=b.adsLabel;
    o.notifyEmails=(Array.isArray(b.notifyEmails)?b.notifyEmails:[]).map(e=>clean(e,120)).filter(e=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)).slice(0,10);
    await DB.prepare("INSERT INTO settings(k,v) VALUES('site',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(JSON.stringify(o)).run();return J({ok:true})}
   // آراء العملاء
   if(p==='/api/reviews'&&m==='GET')return J((await DB.prepare('SELECT * FROM reviews ORDER BY id DESC').all()).results);
   if(p==='/api/reviews'&&m==='POST'){const b=await req.json();const name=clean(b.name,80),text=clean(b.text,600);if(!name||!text)return J({error:'الاسم والنص مطلوبين'},400);
    if(b.id)await DB.prepare('UPDATE reviews SET name=?,role=?,text=?,stars=?,active=? WHERE id=?').bind(name,clean(b.role,80),text,Math.max(1,Math.min(5,+b.stars||5)),b.active===false?0:1,+b.id).run();
    else await DB.prepare('INSERT INTO reviews(name,role,text,stars,active) VALUES(?,?,?,?,?)').bind(name,clean(b.role,80),text,Math.max(1,Math.min(5,+b.stars||5)),b.active===false?0:1).run();return J({ok:true})}
   mt=p.match(/^\/api\/reviews\/(\d+)$/);
   if(mt&&m==='DELETE'){await DB.prepare('DELETE FROM reviews WHERE id=?').bind(+mt[1]).run();return J({ok:true})}
   // الإحصائيات
   if(p==='/api/stats'){const d=Math.max(1,Math.min(365,+url.searchParams.get('days')||30));
    const [rows,lc]=await Promise.all([DB.prepare("SELECT day,kind,n FROM stats WHERE day>=date('now',?) ORDER BY day").bind(`-${d-1} days`).all(),
     DB.prepare("SELECT status,count(*) n FROM leads GROUP BY status").all()]);
    return J({days:d,rows:rows.results,leads:lc.results})}
  }catch(e){console.log(e);return J({error:'خطأ في الخادم'},500)}
  return J({error:'not found'},404);
 }
};
