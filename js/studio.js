// استوديو التصميم — العلبة الأنيقة
(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let WA='966548306314';const SITEKEY='0x4AAAAAAGxirNfFMWcvyT7J';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const hit=k=>{try{navigator.sendBeacon('/api/hit',new Blob([JSON.stringify({k})],{type:'application/json'}))}catch(e){}};
hit('view');
if(!window.THREE){$('#load').textContent='متصفحك ما يدعم العرض ثلاثي الأبعاد.';return}

// ================= المنتجات
const ICON={
 cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 5h14l-1.6 15a1 1 0 0 1-1 .9H7.6a1 1 0 0 1-1-.9z"/><path d="M4.5 5h15"/><path d="M6 10h12"/></svg>',
 box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 9h18v3H3z"/><path d="M4.5 12h15v8h-15z"/><path d="M12 9v11"/><path d="M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 1 6-1.5S14 5 12 9z"/></svg>',
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 8h14l1 13H4z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 burger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 12h16l-1.5 7h-13z"/><path d="M5 12l1.5-6h11L19 12"/></svg>',
 sweets:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="1.5"/><rect x="5.5" y="9.5" width="8" height="6" rx="1"/><circle cx="17" cy="12.5" r="1.4"/></svg>'};
const PRODS={
 cup:{name:'كوب ورقي',surf:{w:2048,h:975},label:'غلاف الكوب · يلف كامل الكوب',tpl:'الكوب',both:true,target:1.3,dist:8.2,color:'#f4f1ea',L:{x:0,y:-.04,s:.5},T:{x:0,y:.33,s:.42},
  note:'القالب مفرود بشكل مستطيل بنفس نسبة غلاف الكوب. الطرفين يلتقون عند خط اللحام، ومنتصف القالب هو واجهة الكوب. المطبعة تحوّله لقالب القص المقوّس حسب حجم الكوب.'},
 box:{name:'علبة هدايا',surf:{w:1024,h:1024},label:'غطاء العلبة',tpl:'غطاء العلبة',both:false,target:.6,dist:8,color:'#18181b',ink:'gold',L:{x:0,y:-.05,s:.55},T:{x:0,y:.3,s:.32},
  note:'القالب مربع بمقاس سطح الغطاء. خلّ المهم داخل الخط المتقطع.'},
 bag:{name:'كيس ورقي',surf:{w:800,h:1022},label:'واجهة الكيس',tpl:'واجهة الكيس',both:true,target:1.35,dist:8.4,color:'#b88b58',L:{x:0,y:-.06,s:.62},T:{x:0,y:.3,s:.55},
  note:'القالب لواجهة الكيس. إذا فعّلت التكرار، نفس التصميم ينطبع على الخلف.'},
 burger:{name:'علبة برجر',surf:{w:1024,h:1024},label:'غطاء علبة البرجر',tpl:'غطاء علبة البرجر',both:false,target:.75,dist:7.4,color:'#b88b58',ink:'black',L:{x:0,y:-.04,s:.55},T:{x:0,y:.32,s:.35},
  note:'القالب لسطح الغطاء العلوي.'},
 sweets:{name:'كرتون حلويات',surf:{w:1400,h:900},hole:[.06,.16,.5,.68],label:'غطاء الكرتون (مع نافذة)',tpl:'غطاء كرتون الحلويات',both:false,target:.45,dist:7.6,color:'#f2dcdc',ink:'orig',L:{x:.29,y:-.06,s:.5},T:{x:.29,y:.3,s:.36},
  note:'المنطقة المخططة في القالب نافذة شفافة تبين الحلويات، ما ينطبع عليها شي.'}};
const SW=[['أبيض','#f4f1ea'],['كرافت','#b88b58'],['أسود','#18181b'],['عنابي','#6b1826'],['كحلي','#1c2740'],['زيتي','#2f4a3a'],['وردي','#f2dcdc'],['ذهبي فاتح','#d9c08a']];
const INKS={gold:['#a37b34','#f2d79b','#c9a45c','#8d6a2c'],silver:['#8c8f96','#f1f2f4','#b9bcc2','#7b7e85'],white:['#fbf8f2'],black:['#141414']};

// ================= الحالة
const S={prod:'cup',color:'#f4f1ea',ink:'orig',logo:null,logoFile:null,bgOff:true,L:{x:0,y:0,s:.5,r:0},T:{x:0,y:.33,s:.42,r:0,txt:'',font:$('#tFont').value,col:'#7a1e2c'},both:true,wrap:null,wrapFile:null,fit:'cover',scene:'studio',time:'day',sel:'logo',cmp:false};

// ================= ثلاثي الأبعاد
const cv=$('#cv'),stage=$('#stage');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,200);
const pm=new THREE.PMREMGenerator(R);const envTex=pm.fromScene(new THREE.RoomEnvironment(),.04).texture;scene.environment=envTex;
const hemi=new THREE.HemisphereLight(0xfff4e0,0x3a3026,.45);scene.add(hemi);
const key=new THREE.DirectionalLight(0xfff1dc,1.6);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;key.shadow.bias=-.0004;
Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:40});scene.add(key);
const rimL=new THREE.DirectionalLight(0xe8c27a,.9);rimL.position.set(5,3,-5);scene.add(rimL);
const lamp=new THREE.PointLight(0xffb867,0,18,2);lamp.position.set(2.5,4.2,2.5);lamp.castShadow=true;lamp.shadow.mapSize.set(512,512);scene.add(lamp);
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const ctex=(c,srgb=true)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
// أرضية الاستوديو: ظل فقط
const floor=new THREE.Mesh(new THREE.CircleGeometry(6,64),new THREE.ShadowMaterial({opacity:.32}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
// طاولة المقهى
const woodC=cnv(1024,1024);{const g=woodC.getContext('2d');const pl=8;for(let i=0;i<pl;i++){const y=i*128,base=[118+Math.random()*20,78+Math.random()*14,48+Math.random()*10];g.fillStyle=`rgb(${base.map(Math.round)})`;g.fillRect(0,y,1024,128);
 for(let k=0;k<70;k++){g.strokeStyle=`rgba(${Math.random()<.5?'60,35,18':'190,140,95'},${.08+Math.random()*.12})`;g.lineWidth=1+Math.random()*2.5;g.beginPath();const yy=y+Math.random()*128;g.moveTo(0,yy);for(let x=0;x<=1024;x+=64)g.lineTo(x,yy+Math.sin(x/90+k)*3+Math.random()*2);g.stroke()}
 g.fillStyle='rgba(30,18,8,.55)';g.fillRect(0,y,1024,3)}}
const woodT=ctex(woodC);woodT.wrapS=woodT.wrapT=THREE.RepeatWrapping;woodT.repeat.set(2.2,2.2);
const table=new THREE.Mesh(new THREE.CircleGeometry(7,64),new THREE.MeshStandardMaterial({map:woodT,roughness:.55,envMapIntensity:.5}));table.rotation.x=-Math.PI/2;table.position.y=-.002;table.receiveShadow=true;scene.add(table);
const cupX=new THREE.Group();{ // كوب قهوة صغير كديكور على الطاولة
 const m=new THREE.MeshStandardMaterial({color:0xf4efe6,roughness:.35});const c=new THREE.Mesh(new THREE.CylinderGeometry(.42,.34,.62,40),m);c.position.y=.31;c.castShadow=true;cupX.add(c);
 const cof=new THREE.Mesh(new THREE.CircleGeometry(.37,40),new THREE.MeshStandardMaterial({color:0x3b2412,roughness:.2}));cof.rotation.x=-Math.PI/2;cof.position.y=.56;cupX.add(cof);
 const sau=new THREE.Mesh(new THREE.CylinderGeometry(.75,.6,.06,48),m);sau.position.y=.03;sau.castShadow=true;sau.receiveShadow=true;cupX.add(sau);
 const h=new THREE.Mesh(new THREE.TorusGeometry(.17,.045,12,24,Math.PI*1.2),m);h.position.set(.47,.33,0);h.rotation.z=-Math.PI*.6;cupX.add(h);
 cupX.position.set(-2.6,0,-1.4);scene.add(cupX)}
function bgCanvas(kind){const c=cnv(1024,640),g=c.getContext('2d');
 const rg=(x,y,r,a,b)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,1024,640)};
 if(kind=='studio-day'){rg(512,260,700,'#f3ede4','#cdc3b4')}
 else if(kind=='studio-night'){rg(480,260,640,'#3a2c36','#121318')}
 else if(kind=='cafe-day'){const lg=g.createLinearGradient(0,0,0,640);lg.addColorStop(0,'#e9dccb');lg.addColorStop(1,'#bfa98e');g.fillStyle=lg;g.fillRect(0,0,1024,640);
  rg(760,200,380,'rgba(255,250,235,.9)','rgba(255,250,235,0)');
  for(let i=0;i<9;i++)rg(80+Math.random()*260,330+Math.random()*200,60+Math.random()*80,'rgba(70,95,55,.55)','rgba(70,95,55,0)');
  for(let i=0;i<5;i++)rg(Math.random()*1024,40+Math.random()*120,30,'rgba(255,230,180,.7)','rgba(255,230,180,0)')}
 else{g.fillStyle='#120e10';g.fillRect(0,0,1024,640);rg(500,320,600,'rgba(70,40,30,.7)','rgba(18,14,16,0)');
  for(let i=0;i<34;i++){const r=10+Math.random()*34,h=Math.random()<.75?'255,170,90':'255,220,170';rg(Math.random()*1024,Math.random()*420,r,`rgba(${h},${.35+Math.random()*.35})`,`rgba(${h},0)`)}}
 return ctex(c)}
const BG={};['studio-day','studio-night','cafe-day','cafe-night'].forEach(k=>BG[k]=bgCanvas(k));

// خامات المنتج
const bodyMats=[];const mkBody=(o={})=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.55,envMapIntensity:.6,side:THREE.DoubleSide,...o});bodyMats.push(m);return m};
const paperM=new THREE.MeshStandardMaterial({color:0xf3efe8,roughness:.85,side:THREE.DoubleSide});
const ovC=cnv(16,16),ovT=ctex(ovC);
const ovM=new THREE.MeshStandardMaterial({map:ovT,transparent:true,roughness:.5,metalness:0,envMapIntensity:.9,side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});
const shade=o=>{o.traverse(x=>{if(x.isMesh){x.castShadow=x.material!==ovM;x.receiveShadow=true}});return o};
const RBG=(w,h,d,r)=>THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(w,h,d,4,r):new THREE.BoxGeometry(w,h,d);

const builders={
 cup(){const g=new THREE.Group(),H=2.6,RT=1,RB=.74,bm=mkBody({roughness:.5});
  const body=new THREE.Mesh(new THREE.CylinderGeometry(RT,RB,H,128,1,true),bm);
  const ov=new THREE.Mesh(new THREE.CylinderGeometry(RT*1.004,RB*1.004,H*.985,128,1,true),ovM);
  [body,ov].forEach(m=>{m.rotation.y=Math.PI;m.position.y=H/2;g.add(m)});
  const inner=new THREE.Mesh(new THREE.CylinderGeometry(RT*.985,RB*.985,H,96,1,true),new THREE.MeshStandardMaterial({color:0xf3efe8,side:THREE.BackSide,roughness:.8}));inner.position.y=H/2;g.add(inner);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(RT,.04,16,128),bm);rim.rotation.x=Math.PI/2;rim.position.y=H;g.add(rim);
  const bot=new THREE.Mesh(new THREE.CircleGeometry(RB*.985,64),paperM);bot.rotation.x=-Math.PI/2;bot.position.y=.12;g.add(bot);
  return g},
 box(){const g=new THREE.Group(),bm=mkBody({roughness:.6});
  const base=new THREE.Mesh(RBG(2.4,1,2.4,.03),bm);base.position.y=.5;g.add(base);
  const lid=new THREE.Mesh(RBG(2.5,.42,2.5,.035),bm);lid.position.y=.86;g.add(lid);
  const ov=new THREE.Mesh(new THREE.PlaneGeometry(2.42,2.42),ovM);ov.rotation.x=-Math.PI/2;ov.position.y=1.072;g.add(ov);
  return g},
 bag(){const g=new THREE.Group(),W=1.8,H=2.35,D=.85,bm=mkBody({roughness:.75});
  const pl=(w,h,x,y,z,ry,m)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=ry;g.add(p);return p};
  pl(W,H,0,H/2,D/2,0,bm);pl(W,H,0,H/2,-D/2,Math.PI,bm);
  // الجوانب مع طيّة
  [-1,1].forEach(s=>{const sh=new THREE.Shape();sh.moveTo(-D/2,0);sh.lineTo(D/2,0);sh.lineTo(D/2,H);sh.lineTo(-D/2,H);sh.lineTo(-D/2,0);
   const gg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,-D/2),new THREE.Vector3(-.12*s,0,0),new THREE.Vector3(0,0,D/2),new THREE.Vector3(0,H,-D/2),new THREE.Vector3(-.16*s,H,0),new THREE.Vector3(0,H,D/2)]);
   gg.setIndex([0,1,4,0,4,3,1,2,5,1,5,4]);gg.computeVertexNormals();const m=new THREE.Mesh(gg,bm);m.position.x=s*W/2;g.add(m)});
  const btm=new THREE.Mesh(new THREE.PlaneGeometry(W,D),bm);btm.rotation.x=-Math.PI/2;btm.position.y=.002;g.add(btm);
  const band=new THREE.Mesh(new THREE.BoxGeometry(W-.02,.16,D-.02),new THREE.MeshStandardMaterial({color:0x000000,transparent:true,opacity:.18,side:THREE.BackSide}));band.position.y=H-.08;g.add(band);
  const ovF=new THREE.Mesh(new THREE.PlaneGeometry(W,H*.86),ovM);ovF.position.set(0,H*.45,D/2+.004);g.add(ovF);
  const ovB=ovF.clone();ovB.position.z=-D/2-.004;ovB.rotation.y=Math.PI;ovB.userData.back=true;g.add(ovB);
  const ropeM=new THREE.MeshStandardMaterial({color:0x3b2a1a,roughness:.8});ropeM.userData.rope=true;
  [D/2+.01,-D/2-.01].forEach(z=>{const c=new THREE.CatmullRomCurve3([new THREE.Vector3(-.42,H-.18,z),new THREE.Vector3(-.4,H+.45,z),new THREE.Vector3(0,H+.72,z),new THREE.Vector3(.4,H+.45,z),new THREE.Vector3(.42,H-.18,z)]);
   g.add(new THREE.Mesh(new THREE.TubeGeometry(c,48,.035,10,false),ropeM))});
  return g},
 burger(){const g=new THREE.Group(),W=2.3,bm=mkBody({roughness:.7});
  const taper=(geo,top,k)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){if(top?p.getY(i)>0:p.getY(i)<0){p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}}geo.computeVertexNormals();return geo};
  const base=new THREE.Mesh(taper(new THREE.BoxGeometry(W,.72,W),false,.84),bm);base.position.y=.36;g.add(base);
  const lip=new THREE.Mesh(new THREE.BoxGeometry(W+.06,.04,W+.06),bm);lip.position.y=.73;g.add(lip);
  const lid=new THREE.Mesh(taper(new THREE.BoxGeometry(W,.7,W),true,.8),bm);lid.position.y=1.1;g.add(lid);
  const ov=new THREE.Mesh(new THREE.PlaneGeometry(W*.8,W*.8),ovM);ov.rotation.x=-Math.PI/2;ov.position.y=1.454;g.add(ov);
  return g},
 sweets(){const g=new THREE.Group(),W=2.8,H=.55,D=1.8,bm=mkBody({roughness:.6}),T=.04;
  const bx=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  bx(W,T,D,0,T/2,0,bm);bx(W,H,T,0,H/2,D/2-T/2,bm);bx(W,H,T,0,H/2,-D/2+T/2,bm);bx(T,H,D,W/2-T/2,H/2,0,bm);bx(T,H,D,-W/2+T/2,H/2,0,bm);
  bx(W-2*T-.01,.01,D-2*T-.01,0,T+.006,0,paperM);
  const cols=[0x4a2a17,0x6b3b1f,0xe6b8b8,0x9bbf7a,0xf1e2c2,0x7a1e2c];
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){const c=cols[(i*3+j)%cols.length];const s=new THREE.Mesh(i%2?new THREE.SphereGeometry(.17,24,16):RBG(.34,.22,.34,.06),new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:.35}));s.position.set(-1.05+i*.42,T+.15,-.6+j*.4);s.scale.y=i%2?.75:1;g.add(s)}
  const LW=W+.06,LD=D+.06,LH=.2,ly=H+.02;
  const lid=new THREE.Group();g.add(lid);
  const hole=PRODS.sweets.hole,aC=cnv(512,330),ag=aC.getContext('2d');ag.fillStyle='#fff';ag.fillRect(0,0,512,330);ag.fillStyle='#000';ag.fillRect(hole[0]*512,hole[1]*330,hole[2]*512,hole[3]*330);
  const topM=mkBody({roughness:.6,alphaMap:ctex(aC,false),alphaTest:.5});
  const top=new THREE.Mesh(new THREE.PlaneGeometry(LW,LD),topM);top.rotation.x=-Math.PI/2;top.position.y=ly+LH;lid.add(top);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(LW*hole[2],LD*hole[3]),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.12,roughness:.05,metalness:0,envMapIntensity:1.6,clearcoat:1}));
  win.rotation.x=-Math.PI/2;win.position.set(-LW/2+LW*(hole[0]+hole[2]/2),ly+LH-.004,-LD/2+LD*(hole[1]+hole[3]/2));lid.add(win);
  const sd=(w,d,x,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,LH,d),bm);o.position.set(x,ly+LH/2,z);lid.add(o)};
  sd(LW,T,0,LD/2-T/2);sd(LW,T,0,-LD/2+T/2);sd(T,LD,LW/2-T/2,0);sd(T,LD,-LW/2+T/2,0);
  const ov=new THREE.Mesh(new THREE.PlaneGeometry(LW,LD),ovM);ov.rotation.x=-Math.PI/2;ov.position.y=ly+LH+.003;lid.add(ov);
  return g}};
let obj=null;const cache={};
function showProduct(k){if(obj)scene.remove(obj);if(!cache[k])cache[k]=shade(builders[k]());obj=cache[k];scene.add(obj);
 const s=PRODS[k].surf;if(ovC.width!==s.w||ovC.height!==s.h){ovC.width=s.w;ovC.height=s.h;ovT.dispose()}
 cupX.position.set(k=='sweets'?-2.9:-2.6,0,k=='sweets'?-2.2:-1.6);
 orbit.target=PRODS[k].target;orbit.distT=PRODS[k].dist;dirty=true}

// ================= الرسم على سطح الطباعة
let logoInk=null; // الشعار بعد إزالة الخلفية والتلوين
function inkFill(g,w,h){const c=INKS[S.ink];if(c.length==1)return c[0];const gr=g.createLinearGradient(0,0,w,h);c.forEach((x,i)=>gr.addColorStop(i/(c.length-1),x));return gr}
function rebuildLogo(){if(!S.logo){logoInk=null;return}const src=S.logo,m=Math.min(1,1400/Math.max(src.width,src.height)),w=Math.max(1,Math.round(src.width*m)),h=Math.max(1,Math.round(src.height*m));
 const c=cnv(w,h),g=c.getContext('2d');g.drawImage(src,0,0,w,h);
 if(S.bgOff){try{const d=g.getImageData(0,0,w,h),a=d.data;for(let i=0;i<a.length;i+=4){const mn=Math.min(a[i],a[i+1],a[i+2]);if(mn>238)a[i+3]=0;else if(mn>205)a[i+3]=Math.round(a[i+3]*(238-mn)/33)}g.putImageData(d,0,0)}catch(e){}}
 if(S.ink!='orig'){g.globalCompositeOperation='source-in';g.fillStyle=inkFill(g,w,h);g.fillRect(0,0,w,h)}
 logoInk=c}
const lum=hex=>{const n=parseInt(hex.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
const BB={logo:null,text:null};
function drawEl(g,W,H,el,fn,wrapX){const draw=dx=>{g.save();g.translate(W/2+el.x*W+dx,H/2+el.y*H);g.rotate(el.r*Math.PI/180);fn(g);g.restore()};
 draw(0);if(wrapX){draw(-W);draw(W);if(S.both){draw(W/2);draw(-W/2);draw(W*1.5);draw(-W*1.5)}}}
function paint(){const P=PRODS[S.prod],W=ovC.width,H=ovC.height,g=ovC.getContext('2d'),wrapX=S.prod=='cup';
 g.clearRect(0,0,W,H);
 if(S.wrap){const im=S.wrap,k=(S.fit=='cover'?Math.max:Math.min)(W/im.width,H/im.height);g.drawImage(im,(W-im.width*k)/2,(H-im.height*k)/2,im.width*k,im.height*k)}
 // الشعار
 const lb=S.L.s*H;
 if(logoInk){const k=Math.min(lb/logoInk.width,lb*.85/logoInk.height),w=logoInk.width*k,h=logoInk.height*k;BB.logo={w,h};drawEl(g,W,H,S.L,c=>c.drawImage(logoInk,-w/2,-h/2,w,h),wrapX)}
 else if(!S.wrap){const dark=lum(S.color)<.45,col=S.ink=='orig'?(dark?'#e2c387':'#7a1e2c'):inkFill(g,W,H),w=lb*1.2,h=lb*.7;BB.logo={w,h};
  drawEl(g,W,H,S.L,c=>{c.strokeStyle=c.fillStyle=col;c.setLineDash([lb*.06,lb*.045]);c.lineWidth=Math.max(3,lb*.014);c.strokeRect(-w/2,-h/2,w,h);c.setLineDash([]);c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.font=`700 ${lb*.2}px "Reem Kufi"`;c.fillText('شعارك هنا',0,0)},wrapX)}
 else BB.logo=null;
 // النص
 if(S.T.txt.trim()){const fs=S.T.s*H*.3,font=S.T.font.replace('X',fs+'px');g.font=font;const tw=g.measureText(S.T.txt).width;BB.text={w:tw,h:fs*1.2};
  const col=S.ink=='orig'?S.T.col:inkFill(g,W,H);drawEl(g,W,H,S.T,c=>{c.font=font;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText(S.T.txt,0,0)},wrapX)}
 else BB.text=null;
 if(P.hole){g.clearRect(P.hole[0]*W,P.hole[1]*H,P.hole[2]*W,P.hole[3]*H)}
 ovT.needsUpdate=true;
 const met=(S.ink=='gold'||S.ink=='silver')&&!S.wrap;ovM.metalness=met?.9:0;ovM.roughness=met?.28:.5;
 // اللون
 const c=new THREE.Color(S.color).convertSRGBToLinear();bodyMats.forEach(m=>m.color.copy(c));
 const dk=lum(S.color)<.3;bodyMats.forEach(m=>m.envMapIntensity=dk?.3:.6);
 if(obj)obj.traverse(x=>{if(x.material===ovM&&x.userData.back)x.visible=S.both});
 drawFlat();dirty=true}

// ================= لوحة الطباعة المسطحة
const flat=$('#flat'),fg=flat.getContext('2d');
function drawFlat(){const W=ovC.width,H=ovC.height,fw=flat.clientWidth||360,k=fw/W;flat.width=Math.round(fw*devicePixelRatio);flat.height=Math.round(H*k*devicePixelRatio);flat.style.height=H*k+'px';
 const s=flat.width/W;fg.setTransform(1,0,0,1,0,0);fg.fillStyle=S.color;fg.fillRect(0,0,flat.width,flat.height);
 const P=PRODS[S.prod];if(P.hole){fg.save();fg.fillStyle='#0c0d10';fg.fillRect(P.hole[0]*flat.width,P.hole[1]*flat.height,P.hole[2]*flat.width,P.hole[3]*flat.height);fg.strokeStyle='#ffffff40';fg.setLineDash([6,5]);fg.strokeRect(P.hole[0]*flat.width,P.hole[1]*flat.height,P.hole[2]*flat.width,P.hole[3]*flat.height);fg.restore()}
 fg.drawImage(ovC,0,0,flat.width,flat.height);
 if(S.prod=='cup'){fg.save();fg.strokeStyle='#00000030';fg.setLineDash([5,5]);[.25,.75].forEach(u=>{fg.beginPath();fg.moveTo(u*flat.width,0);fg.lineTo(u*flat.width,flat.height);fg.stroke()});fg.restore()}
 const el=S.sel=='logo'?S.L:S.T,bb=BB[S.sel];
 if(bb){fg.save();fg.translate(flat.width/2+el.x*flat.width,flat.height/2+el.y*flat.height);fg.rotate(el.r*Math.PI/180);fg.strokeStyle='#c9a45c';fg.lineWidth=2*devicePixelRatio;fg.setLineDash([6*devicePixelRatio,4*devicePixelRatio]);fg.strokeRect(-bb.w*s/2-4,-bb.h*s/2-4,bb.w*s+8,bb.h*s+8);fg.restore()}
 $('#flatName').textContent=P.label}
let fdrag=null;
const fpos=e=>{const r=flat.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5}};
function pickEl(p){for(const k of ['text','logo']){const bb=BB[k],el=k=='logo'?S.L:S.T;if(!bb)continue;const W=ovC.width,H=ovC.height;if(Math.abs((p.x-el.x)*W)<bb.w/2+20&&Math.abs((p.y-el.y)*H)<bb.h/2+20)return k}return null}
flat.addEventListener('pointerdown',e=>{const p=fpos(e),k=pickEl(p);if(k&&k!=S.sel)setSel(k);const el=S.sel=='logo'?S.L:S.T;fdrag={p,x:el.x,y:el.y};flat.setPointerCapture(e.pointerId)});
flat.addEventListener('pointermove',e=>{if(!fdrag)return;const p=fpos(e),el=S.sel=='logo'?S.L:S.T;el.x=clamp(fdrag.x+p.x-fdrag.p.x,-.5,.5);el.y=clamp(fdrag.y+p.y-fdrag.p.y,-.5,.5);paint()});
['pointerup','pointercancel'].forEach(ev=>flat.addEventListener(ev,()=>fdrag=null));
flat.addEventListener('wheel',e=>{e.preventDefault();const el=S.sel=='logo'?S.L:S.T;el.s=clamp(el.s*(1-e.deltaY*.0012),.08,1);$('#size').value=el.s;paint()},{passive:false});
function setSel(k){S.sel=k;$$('#sel button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));const el=k=='logo'?S.L:S.T;$('#size').value=el.s;$('#rot').value=el.r;drawFlat()}

// ================= المدار: تدوير بكل الاتجاهات + تقريب
const orbit={yaw:.75,pitch:.32,dist:9.5,yawT:.38,pitchT:.3,distT:8.2,target:1.3,tY:1.3};
let dirty=true,lastInt=0;const ptrs=new Map();let pinch=0;
cv.tabIndex=0;
cv.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);$('#hint').style.opacity=0;lastInt=performance.now()});
cv.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;
 if(ptrs.size==1){orbit.yawT-=(e.clientX-p.x)*.0085;orbit.pitchT=clamp(orbit.pitchT+(e.clientY-p.y)*.0065,S.scene=='cafe'?.02:-1.2,1.45)}
 p.x=e.clientX;p.y=e.clientY;
 if(ptrs.size==2){const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)orbit.distT=clamp(orbit.distT*pinch/d,3.2,16);pinch=d}
 lastInt=performance.now()});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=0};['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,up));
cv.addEventListener('wheel',e=>{e.preventDefault();orbit.distT=clamp(orbit.distT*(1+e.deltaY*.0011),3.2,16);lastInt=performance.now()},{passive:false});
cv.addEventListener('dblclick',()=>resetView());
cv.addEventListener('keydown',e=>{const m={ArrowLeft:[.15,0],ArrowRight:[-.15,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(m){e.preventDefault();orbit.yawT+=m[0];orbit.pitchT=clamp(orbit.pitchT+m[1],-1.2,1.45)}if(e.key=='+'||e.key=='=')orbit.distT=clamp(orbit.distT*.9,3.2,16);if(e.key=='-')orbit.distT=clamp(orbit.distT*1.1,3.2,16)});
$('#zin').onclick=()=>orbit.distT=clamp(orbit.distT*.85,3.2,16);$('#zout').onclick=()=>orbit.distT=clamp(orbit.distT*1.18,3.2,16);
function resetView(){orbit.yawT=Math.round(orbit.yaw/(2*Math.PI))*2*Math.PI+.38;orbit.pitchT=.3;orbit.distT=PRODS[S.prod].dist}
$('#zreset').onclick=resetView;

// ================= المشهد
function applyScene(){const cafe=S.scene=='cafe',night=S.time=='night';
 scene.background=BG[(cafe?'cafe':'studio')+'-'+(night?'night':'day')];
 table.visible=cupX.visible=cafe;floor.visible=!cafe;floor.material.opacity=night?.5:.3;
 hemi.intensity=night?.12:.5;key.intensity=night?.25:1.6;rimL.intensity=night?.5:.9;lamp.intensity=night?(cafe?2.6:1.8):0;
 R.toneMappingExposure=night?1.05:1;scene.environment=envTex;
 bodyMats.forEach(m=>m.envMapIntensity=(night?.35:.6)*(lum(S.color)<.3?.5:1));ovM.envMapIntensity=night?.6:.9;
 if(cafe)orbit.pitchT=Math.max(orbit.pitchT,.06);dirty=true}

// ================= الرسم
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);dirty=true;drawFlat()}
addEventListener('resize',size);
const CMP=['#b88b58','#18181b','#f4f1ea'];let lastT=performance.now();
function place(c,dist,yaw){const t=orbit.tY;c.position.set(Math.sin(yaw)*Math.cos(orbit.pitch)*dist,t+Math.sin(orbit.pitch)*dist,Math.cos(yaw)*Math.cos(orbit.pitch)*dist);c.lookAt(0,t,0)}
function frame(now){const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
 const idle=now-lastInt>6000&&!ptrs.size&&!reduce;if(idle)orbit.yawT+=dt*.12;
 const k=1-Math.pow(.0009,dt);const ch=Math.abs(orbit.yawT-orbit.yaw)+Math.abs(orbit.pitchT-orbit.pitch)+Math.abs(orbit.distT-orbit.dist)+Math.abs(orbit.target-orbit.tY);
 orbit.yaw=lerp(orbit.yaw,orbit.yawT,k);orbit.pitch=lerp(orbit.pitch,orbit.pitchT,k);orbit.dist=lerp(orbit.dist,orbit.distT,k);orbit.tY=lerp(orbit.tY,orbit.target,k);
 if(ch>1e-4||dirty){dirty=false;const w=R.domElement.width/R.getPixelRatio(),h=R.domElement.height/R.getPixelRatio();
  if(!S.cmp){R.setScissorTest(false);R.setViewport(0,0,w,h);cam.aspect=w/h;cam.updateProjectionMatrix();const fit=Math.max(1,1.05/cam.aspect);place(cam,orbit.dist*fit,orbit.yaw);R.render(scene,cam)}
  else{R.setScissorTest(true);const cw=w/3;cam.aspect=cw/h;cam.updateProjectionMatrix();const fit=Math.max(1,1.05/cam.aspect);const keep=S.color;
   CMP.forEach((c,i)=>{const col=new THREE.Color(c).convertSRGBToLinear();bodyMats.forEach(m=>m.color.copy(col));R.setViewport(i*cw,0,cw,h);R.setScissor(i*cw,0,cw,h);place(cam,orbit.dist*fit,orbit.yaw);R.render(scene,cam)});
   const col=new THREE.Color(keep).convertSRGBToLinear();bodyMats.forEach(m=>m.color.copy(col));R.setScissorTest(false)}}
 requestAnimationFrame(frame)}

// ================= الواجهة
$('#prods').innerHTML=Object.entries(PRODS).map(([k,p])=>`<button data-k="${k}" aria-pressed="${k==S.prod}" class="${k==S.prod?'on':''}">${ICON[k]}<span>${p.name}</span></button>`).join('');
$('#sw').innerHTML=SW.map(([n,c])=>`<button data-c="${c}" title="${n}" aria-label="${n}" style="background:${c}"></button>`).join('');
const syncColorUI=()=>{$('#cPick').value=S.color;$('#cHex').value=S.color;$$('#sw button').forEach(b=>b.classList.toggle('on',b.dataset.c.toLowerCase()==S.color.toLowerCase()))};
const setInk=k=>{S.ink=k;$$('#ink button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));rebuildLogo()};
function setProd(k,fresh){S.prod=k;const P=PRODS[k];$$('#prods button').forEach(b=>{b.classList.toggle('on',b.dataset.k==k);b.setAttribute('aria-pressed',b.dataset.k==k)});
 if(fresh!==false){Object.assign(S.L,P.L);Object.assign(S.T,{x:P.T.x,y:P.T.y,s:P.T.s});if(!S.userColor){S.color=P.color;syncColorUI()}if(!S.userInk)setInk(P.ink||'orig')}
 $('#twoSides').style.display=P.both?'':'none';$('#tplName').textContent=P.tpl;$('#tplNote').textContent=P.note;
 showProduct(k);setSel(S.sel);paint()}
$('#prods').onclick=e=>{const b=e.target.closest('button');if(b)setProd(b.dataset.k)};
$('#sw').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.color=b.dataset.c;S.userColor=1;syncColorUI();paint()};
$('#cPick').oninput=e=>{S.color=e.target.value;S.userColor=1;$('#cHex').value=S.color;syncColorUI();paint()};
$('#cHex').oninput=e=>{let v=e.target.value.trim();if(!v.startsWith('#'))v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){S.color=v.toLowerCase();S.userColor=1;$('#cPick').value=S.color;$$('#sw button').forEach(b=>b.classList.toggle('on',b.dataset.c==S.color));paint()}};
$('#ink').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.userInk=1;setInk(b.dataset.k);paint()};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#tabs button').forEach(x=>x.classList.toggle('on',x==b));$$('.pane').forEach(p=>p.classList.toggle('on',p.id=='p-'+b.dataset.p));drawFlat()};
$('#sel').onclick=e=>{const b=e.target.closest('button');if(b)setSel(b.dataset.k)};
$('#size').oninput=e=>{(S.sel=='logo'?S.L:S.T).s=+e.target.value;paint()};
$('#rot').oninput=e=>{(S.sel=='logo'?S.L:S.T).r=+e.target.value;paint()};
$('#center').onclick=()=>{const el=S.sel=='logo'?S.L:S.T,P=PRODS[S.prod];el.x=(S.sel=='logo'?P.L:P.T).x;el.y=(S.sel=='logo'?P.L:P.T).y;el.r=0;$('#rot').value=0;paint()};
$('#both').onchange=e=>{S.both=e.target.checked;paint()};
$('#bgOff').onchange=e=>{S.bgOff=e.target.checked;rebuildLogo();paint()};
const fontLoad=()=>document.fonts.load(S.T.font.replace('X','64px'),S.T.txt||'ع').then(paint,paint);
$('#tTxt').oninput=e=>{S.T.txt=e.target.value;if(S.T.txt&&S.sel!='text')setSel('text');fontLoad()};
$('#tFont').onchange=e=>{S.T.font=e.target.value;fontLoad()};
$('#tCol').oninput=e=>{S.T.col=e.target.value;paint()};
$('#fit').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.fit=b.dataset.k;$$('#fit button').forEach(x=>x.classList.toggle('on',x==b));paint()};
const pillSet=(id,key,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[key]=b.dataset.k;$$(id+' button').forEach(x=>x.classList.toggle('on',x==b));fn()};
pillSet('#scene','scene',applyScene);pillSet('#time','time',applyScene);
$('#cmp').onclick=()=>{S.cmp=!S.cmp;$('#cmp').classList.toggle('on',S.cmp);$('#cmp').setAttribute('aria-pressed',S.cmp);stage.classList.toggle('compare',S.cmp);dirty=true};

// رفع الملفات
function loadImg(file,cb,max){if(!file)return;if(!/^image\//.test(file.type))return toast('الملف لازم يكون صورة');if(file.size>max*1048576)return toast(`حجم الملف كبير (الحد ${max}MB)`);
 const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{if(!im.naturalWidth){im.width=1200;im.height=1200}cb(im)};im.onerror=()=>toast('ما قدرنا نقرأ الصورة');im.src=u}
const dropz=(lab,inp,fn)=>{inp.onchange=()=>fn(inp.files[0]);['dragenter','dragover'].forEach(ev=>lab.addEventListener(ev,e=>{e.preventDefault();lab.classList.add('drag')}));['dragleave','drop'].forEach(ev=>lab.addEventListener(ev,e=>{e.preventDefault();lab.classList.remove('drag')}));lab.addEventListener('drop',e=>fn(e.dataTransfer.files[0]))};
dropz($('#upLogo'),$('#fLogo'),f=>loadImg(f,im=>{S.logo=im;S.logoFile=f;$('#upLogoT').textContent='تم: '+f.name.slice(0,26)+' · تغيير';hit('try');rebuildLogo();setSel('logo');paint()},8));
dropz($('#upWrap'),$('#fWrap'),f=>loadImg(f,im=>{S.wrap=im;S.wrapFile=f;$('#upWrapT').textContent='تم: '+f.name.slice(0,26)+' · تغيير';$('#wrapX').hidden=false;hit('try');paint()},15));
$('#wrapX').onclick=()=>{S.wrap=S.wrapFile=null;$('#wrapX').hidden=true;$('#upWrapT').textContent='ارفع التصميم الكامل';paint()};

// القالب
$('#tpl').onclick=()=>{const P=PRODS[S.prod],k=S.prod=='cup'?1.5:2,W=Math.round(P.surf.w*k),H=Math.round(P.surf.h*k),c=cnv(W,H),g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.strokeStyle='#e6e6e6';g.lineWidth=1;for(let x=0;x<W;x+=W/20){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=H/12){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.strokeStyle='#111';g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);
 const m=Math.round(Math.min(W,H)*.06);g.strokeStyle='#d33';g.setLineDash([18,12]);g.lineWidth=3;g.strokeRect(m,m,W-2*m,H-2*m);g.setLineDash([]);
 g.strokeStyle='#3a7bd5';g.lineWidth=2;g.setLineDash([8,8]);g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2,H);g.moveTo(0,H/2);g.lineTo(W,H/2);g.stroke();g.setLineDash([]);
 g.fillStyle='#111';g.textAlign='center';g.direction='rtl';const fs=Math.round(H*.045);
 g.font=`700 ${fs*1.4}px "Reem Kufi",sans-serif`;g.fillText('قالب '+P.tpl,W/2,H*.2);
 g.font=`500 ${fs}px "IBM Plex Sans Arabic",sans-serif`;g.fillText(`المقاس: ${W} × ${H} بكسل (نفس النسبة مطلوبة)`,W/2,H*.2+fs*1.8);
 g.fillStyle='#d33';g.fillText('الخط الأحمر المتقطع: منطقة الأمان، خلّ النصوص والشعار داخله',W/2,H-m-fs*1.4);
 if(S.prod=='cup'){g.fillStyle='#3a7bd5';g.fillText('الواجهة',W/2,H/2-fs*.6);g.fillText('الخلف',W*.08,H/2-fs*.6);g.fillText('الخلف',W*.92,H/2-fs*.6);g.fillStyle='#111';g.fillText('↔ الطرفين يلتقون عند خط اللحام',W/2,H*.2+fs*3.4)}
 if(P.hole){const[x,y,w,h]=P.hole;g.save();g.beginPath();g.rect(x*W,y*H,w*W,h*H);g.clip();g.strokeStyle='#999';g.lineWidth=3;for(let i=-H;i<W;i+=28){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke()}g.restore();g.fillStyle='#555';g.fillText('نافذة شفافة (لا طباعة)',(x+w/2)*W,(y+h/2)*H)}
 c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`قالب-${P.tpl.replace(/\s+/g,'-')}.png`;a.click()},'image/png')};

// لقطة
function snapshot(maxW=1400){const was=S.cmp;S.cmp=false;dirty=true;frameOnce();const src=R.domElement,k=Math.min(1,maxW/src.width),c=cnv(Math.round(src.width*k),Math.round(src.height*k));c.getContext('2d').drawImage(src,0,0,c.width,c.height);S.cmp=was;dirty=true;return c}
function frameOnce(){const w=R.domElement.width/R.getPixelRatio(),h=R.domElement.height/R.getPixelRatio();R.setScissorTest(false);R.setViewport(0,0,w,h);cam.aspect=w/h;cam.updateProjectionMatrix();place(cam,orbit.dist*Math.max(1,1.05/cam.aspect),orbit.yaw);R.render(scene,cam)}
$('#save').onclick=()=>snapshot(2400).toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='تصميمي-العلبة-الأنيقة.png';a.click()},'image/png');
$('#resetAll').onclick=()=>{if(!confirm('تبغى تمسح التصميم وتبدأ من جديد؟'))return;Object.assign(S,{logo:null,logoFile:null,wrap:null,wrapFile:null,userColor:0,userInk:0});S.T.txt='';$('#tTxt').value='';$('#upLogoT').textContent='ارفع شعارك (PNG أو JPG أو SVG)';$('#wrapX').click();rebuildLogo();setProd(S.prod);resetView()};

// ================= الإرسال
const INKN={orig:'ألوان التصميم',gold:'ذهبي',silver:'فضي',white:'أبيض',black:'أسود'};
const specs=()=>{const P=PRODS[S.prod];const a=[`المنتج: ${P.name}`,`لون المنتج: \u2066${S.color}\u2069`,`الطباعة: ${INKN[S.ink]}`];if(S.wrap)a.push('تصميم كامل مرفوع');if(S.logo)a.push('شعار مرفوع');if(S.T.txt.trim())a.push(`النص: «${S.T.txt.trim()}»`);if(P.both)a.push(S.both?'مكرر على الجهتين':'جهة وحدة');return a};
const dlg=$('#dlg');let shotBlob=null,tsId=null;
const waText=(id)=>{let t='السلام عليكم، صممت منتجي في استوديو العلبة الأنيقة وأبغى تسعيرة:\n'+specs().map(x=>'• '+x).join('\n');const n=$('#fn').value.trim(),q=$('#fq').value.trim();if(n)t+=`\nالاسم: ${n}`;if(q)t+=`\nالكمية: ${q}`;if(id)t+=`\nرقم الطلب: ${id}`;else t+='\n\nبرسل لكم صورة التصميم والشعار هنا.';return t};
const waUrl=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
function openSend(){if(!document.getElementById('tsjs')){const sc=document.createElement('script');sc.id='tsjs';sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.async=true;document.head.append(sc)}const c=snapshot();$('#shot').src=c.toDataURL('image/jpeg',.85);c.toBlob(b=>shotBlob=b,'image/jpeg',.88);$('#specs').textContent=specs().join(' · ');dlg.classList.remove('sent');$('#fmsg').textContent='';dlg.showModal();
 const go=()=>{if(window.turnstile){if(tsId===null)tsId=turnstile.render('#ts',{sitekey:SITEKEY,language:'ar',theme:'dark',size:'flexible'});else turnstile.reset(tsId)}else setTimeout(go,300)};go()}
$('#send').onclick=openSend;$('#sendTop').onclick=openSend;
$('#waNow').onclick=e=>{e.currentTarget.href=waUrl(waText());hit('wa')};
$('#sf').onsubmit=async e=>{if(e.submitter&&e.submitter.value=='x')return;e.preventDefault();const fm=$('#fmsg');fm.className='fmsg';
 const name=$('#fn').value.trim(),phone=$('#fp').value.trim();
 if(name.length<2){fm.className='fmsg err';fm.textContent='اكتب اسمك.';return}
 if(phone.replace(/\D/g,'').length<9){fm.className='fmsg err';fm.textContent='اكتب رقم جوال صحيح.';return}
 const fd=new FormData();const P=PRODS[S.prod];
 fd.append('data',JSON.stringify({name,phone,qty:$('#fq').value.trim(),notes:$('#fm').value.trim(),website:$('#fw').value,token:window.turnstile&&tsId!==null?turnstile.getResponse(tsId):'',product:P.name,specs:specs()}));
 if(shotBlob)fd.append('shot',shotBlob,'design.jpg');if(S.logoFile)fd.append('logo',S.logoFile,S.logoFile.name);if(S.wrapFile)fd.append('wrap',S.wrapFile,S.wrapFile.name);
 const b=$('#fsub');b.disabled=true;b.textContent='جاري الإرسال…';
 try{const r=await fetch('/api/design',{method:'POST',body:fd});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||'x');
  location.href=`/thanks?id=${encodeURIComponent(j.id)}&src=design`;return;
  $('#doneT').textContent=`رقم طلبك ${j.id}. وصل التصميم مع شعارك لفريق المبيعات، وبيتواصلون معك بعرض السعر.`;$('#waDone').href=waUrl(waText(j.id));dlg.classList.add('sent')}
 catch(err){fm.className='fmsg err';fm.textContent=err.message=='captcha'?'تأكد من خانة التحقق وحاول مرة ثانية.':err.message=='big'?'حجم الملفات كبير، صغّرها وحاول مرة ثانية.':'ما قدرنا نرسل الآن. أرسل عبر واتساب وبنرد عليك فورًا.';if(window.turnstile&&tsId!==null)turnstile.reset(tsId)}
 finally{b.disabled=false;b.textContent='أرسل للمطبعة'}};

// إعدادات الموقع (الرقم والاسم من لوحة التحكم)
fetch('/api/site').then(r=>r.ok?r.json():null).then(d=>{const st=d&&d.settings;if(!st)return;window.initTracking&&initTracking(st);if(st.whatsapp){const n=st.whatsapp.replace(/\D/g,'').replace(/^0/,'966');if(n.length>=11)WA=n}if(st.name)$('#brand').firstChild.nodeValue=st.name;
 const R2=document.documentElement.style;if(st.colors)for(const[k,v]of Object.entries(st.colors))if(/^#[0-9a-f]{6}$/i.test(v))R2.setProperty('--'+k,v)}).catch(()=>{});

// بدء
size();setProd('cup');applyScene();
document.fonts.load('700 64px "Reem Kufi"').then(paint,()=>{});
$('#load').remove();requestAnimationFrame(frame);
window.__studio={S,orbit,setProd,paint,applyScene};
})();
