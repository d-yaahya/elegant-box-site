// تتبع Google (GA4 / Google Ads): يتفعّل فقط إذا أُضيفت المعرّفات من لوحة التحكم ← المحتوى والألوان ← التتبع
window.initTracking=function(st){
 if(!st||window.__trk)return;
 const ga=/^G-[A-Z0-9]{4,}$/.test(st.ga4||'')?st.ga4:null,aw=/^AW-\d{5,}$/.test(st.adsId||'')?st.adsId:null;
 if(!ga&&!aw)return;window.__trk=1;
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+(ga||aw);document.head.append(s);
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());
 if(ga)gtag('config',ga);if(aw)gtag('config',aw);
 if(window.__conv){ // صفحة الشكر: تسجيل التحويل
  if(aw&&/^[\w-]{4,}$/.test(st.adsLabel||''))gtag('event','conversion',{send_to:aw+'/'+st.adsLabel,transaction_id:String(window.__conv)});
  if(ga)gtag('event','generate_lead',{lead_source:window.__convSrc||'form'})}
};

// ضغطات الاتصال والواتساب: أحداث GA4 تُستورد كإحالات ناجحة في إعلانات Google
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||!window.gtag)return;const h=a.getAttribute('href')||'';const k=/^tel:/i.test(h)?'click_call':/wa\.me|api\.whatsapp\.com/i.test(h)?'click_whatsapp':null;if(k)gtag('event',k,{link_url:h,page_path:location.pathname,transport_type:'beacon'})},true);
