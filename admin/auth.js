// دخول لوحة التحكم: كود من 6 أرقام يوصل على الإيميل، وجلسة موقّعة في كوكي
const enc=new TextEncoder();
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));
const sha=async s=>b64u(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const COOKIE='elb_s',DAYS=30;
let KEY=null;
async function hkey(env){
 if(KEY)return KEY;
 let raw=await env.MEDIA.get('auth/key');
 if(!raw){raw=b64u(crypto.getRandomValues(new Uint8Array(32)));await env.MEDIA.put('auth/key',raw)}
 KEY=await crypto.subtle.importKey('raw',unb64u(raw),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);return KEY;
}
export const admins=env=>String(env.ADMINS||'').toLowerCase().split(/[,\s]+/).filter(Boolean);
export async function session(req,env){
 const c=(req.headers.get('cookie')||'').split(/;\s*/).find(x=>x.startsWith(COOKIE+'='));if(!c)return null;
 const [p,s]=c.slice(COOKIE.length+1).split('.');if(!p||!s)return null;
 try{
  if(!await crypto.subtle.verify('HMAC',await hkey(env),unb64u(s),enc.encode(p)))return null;
  const d=JSON.parse(new TextDecoder().decode(unb64u(p)));
  if(d.x<Date.now()||!admins(env).includes(d.e))return null;
  return d.e;
 }catch{return null}
}
async function cookieFor(env,email){
 const p=b64u(enc.encode(JSON.stringify({e:email,x:Date.now()+DAYS*864e5})));
 const s=b64u(await crypto.subtle.sign('HMAC',await hkey(env),enc.encode(p)));
 return `${COOKIE}=${p}.${s}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${DAYS*86400}`;
}
const J=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...h}});
async function bump(env,k,ttl){const n=+(await env.MEDIA.get(k)||0)+1;await env.MEDIA.put(k,String(n),{expirationTtl:ttl});return n}

function mailHtml(code,site){
 const d=code.split('').map(c=>`<td style="width:46px;height:58px;background:#1c1a1f;border:1px solid #6d5528;border-radius:10px;text-align:center;font:700 30px Arial,sans-serif;color:#f3dca3">${c}</td>`).join('<td style="width:8px"></td>');
 return `<!doctype html><html dir="rtl" lang="ar"><body style="margin:0;background:#0e0d10;padding:32px 12px;font-family:Tahoma,Arial,sans-serif">
<table role="presentation" align="center" width="100%" style="max-width:480px;background:#16151a;border:1px solid #3a2f1c;border-radius:18px;overflow:hidden">
<tr><td style="height:4px;background:linear-gradient(90deg,#8d6a2c,#f2d79b,#c9a45c,#8d6a2c)"></td></tr>
<tr><td style="padding:34px 28px 8px;text-align:center">
<img src="${site}/brand/icon-192.png" width="64" height="64" alt="" style="display:block;margin:0 auto 12px">
<div style="font-size:22px;font-weight:700;color:#e9d3a0">العلبة الأنيقة</div>
<div style="font-size:13px;color:#8f8676;margin-top:4px">لوحة التحكم</div></td></tr>
<tr><td style="padding:22px 28px 6px;text-align:center;color:#e8e2d6;font-size:16px;line-height:1.8">هذا كود الدخول لحسابك:</td></tr>
<tr><td style="padding:8px 20px 18px"><table role="presentation" align="center" dir="ltr"><tr>${d}</tr></table></td></tr>
<tr><td style="padding:0 28px 30px;text-align:center;color:#8f8676;font-size:13px;line-height:1.9">الكود صالح لمدة 10 دقائق.<br>إذا ما طلبت الدخول، تجاهل الرسالة وما راح يتغير شيء.</td></tr>
<tr><td style="padding:16px;text-align:center;background:#121115;color:#6f6759;font-size:12px;border-top:1px solid #2a2418">alolba.com</td></tr>
</table></body></html>`;
}

export async function handleAuth(req,env,url){
 const p=url.pathname,m=req.method;
 if(p==='/auth/logout')return new Response(null,{status:302,headers:{location:'/','set-cookie':`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`}});
 if(m!=='POST')return null;
 if(req.headers.get('x-req')!=='1')return J({error:'csrf'},403);
 const b=await req.json().catch(()=>({}));
 const email=String(b.email||'').trim().toLowerCase().slice(0,120);
 const ip=req.headers.get('cf-connecting-ip')||'x';
 if(p==='/auth/send'){
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return J({error:'اكتب إيميل صحيح'},400);
  if(+(await env.MEDIA.get('auth/ip2/'+ip)||0)>=15)return J({error:'محاولات كثيرة، جرّب بعد ربع ساعة'},429);
  // نفس الرد دائمًا عشان ما ينعرف أي إيميل مسموح
  if(!admins(env).includes(email))return J({ok:true});
  const nk='auth/n2/'+await sha(email);
  if(+(await env.MEDIA.get(nk)||0)>=5)return J({error:'محاولات كثيرة، جرّب بعد ربع ساعة'},429);
  const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0');
  await env.MEDIA.put('auth/c/'+await sha(email),JSON.stringify({h:await sha(code+email),t:0}),{expirationTtl:600});
  if(env.DEV_NO_AUTH==='1'&&url.hostname==='localhost'){console.log('DEV CODE',email,code);return J({ok:true})}
  if(!env.RESEND_KEY)return J({error:'إرسال الإيميل غير مفعّل بعد'},503);
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:`Bearer ${String(env.RESEND_KEY).trim()}`,'content-type':'application/json'},
   body:JSON.stringify({from:env.MAIL_FROM||'العلبة الأنيقة <login@alolba.com>',to:[email],subject:`كود الدخول: ${code}`,html:mailHtml(code,env.SITE_URL||'https://alolba.com')})});
  if(!r.ok){const k=String(env.RESEND_KEY);console.log('resend',r.status,await r.text(),'keyinfo',k.length,k.trim().startsWith('re_'),/\s/.test(k));return J({error:'تعذّر إرسال الإيميل، جرّب بعد شوي'},502)}
  // نحسب بس الإرسال الناجح
  await bump(env,nk,900);await bump(env,'auth/ip2/'+ip,900);
  return J({ok:true});
 }
 if(p==='/auth/verify'){
  const code=String(b.code||'').replace(/\D/g,'');
  const k='auth/c/'+await sha(email),raw=await env.MEDIA.get(k);
  if(!raw||!admins(env).includes(email))return J({error:'الكود غير صحيح أو انتهت صلاحيته'},400);
  const d=JSON.parse(raw);
  if(d.t>=5){await env.MEDIA.delete(k);return J({error:'محاولات كثيرة، اطلب كود جديد'},429)}
  if(await sha(code+email)!==d.h){d.t++;await env.MEDIA.put(k,JSON.stringify(d),{expirationTtl:600});return J({error:'الكود غير صحيح'},400)}
  await env.MEDIA.delete(k);
  return J({ok:true},200,{'set-cookie':await cookieFor(env,email)});
 }
 return null;
}
