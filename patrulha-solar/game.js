/* Patrulha Solar · jogo (gerado por make_game.py a partir da v0.4) */
window.startGame=function(){
const $=id=>document.getElementById(id);
const ORB={};const qLang=new URLSearchParams(location.search).get('lang');
const LG=(qLang||PORTAL.locale()||'en').toLowerCase().startsWith('pt')?'pt':'en';const LANG=I18N[LG],LOC=LG==='pt'?"pt-BR":"en-US";
document.documentElement.lang=LOC;document.title=LANG.title;
const T=(k,...a)=>{let s=LANG[k]!==undefined?LANG[k]:I18N.en[k];if(s===undefined)return k;if(typeof s==='string')a.forEach((v,i)=>{s=s.split('{'+i+'}').join(String(v))});return s};
const NK={'SOL':'sun','MERCÚRIO':'mercury','VÊNUS':'venus','TERRA':'earth','LUA':'moon','MARTE':'mars','JÚPITER':'jupiter','SATURNO':'saturn','URANO':'uranus','NETUNO':'neptune','CINTURÃO':'belt'};
const BN=n=>T('n_'+NK[n]);
let TOUCH=false;const TT=(k,...a)=>T(TOUCH&&I18N.en[k+'_t']!==undefined?k+'_t':k,...a);
const KL={};const kl=s=>String(s).replace(/\b([A-Z])\b/g,(m,c)=>KL['Key'+c]||c);
document.querySelectorAll('[data-t]').forEach(el=>el.textContent=T(el.dataset.t));
const _c={};const setTxt=(id,s)=>{if(_c[id]!==s){_c[id]=s;$(id).textContent=s}},setHTML=(id,s)=>{if(_c[id]!==s){_c[id]=s;$(id).innerHTML=s}};
const wrap=$('wrap'),cv=$('cv'),ov=$('ov'),oc=ov.getContext('2d');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,logarithmicDepthBuffer:true});renderer.setPixelRatio(1);
const scene=new THREE.Scene();scene.background=new THREE.Color('#0b0b1e');
const cam=new THREE.PerspectiveCamera(70,1.6,0.05,200000);
const uni=new THREE.Group();scene.add(uni);
const act=new THREE.Group();scene.add(act);
scene.add(new THREE.AmbientLight(0x4b3b7a,0.9));uni.add(new THREE.PointLight(0xfff0d0,1.6,0));
const hex=c=>new THREE.Color(c);
const AU=1000,KMU=149597.87,SHIPKM=0.003,KM=AU/149.6e6,PS=150,SS=30,MI=1.609344,C_KMS=299792.458;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const fmt=(n,d=0)=>n.toLocaleString(LOC,{minimumFractionDigits:d,maximumFractionDigits:d});

/* ---------- Sistema Solar ---------- */
function dot(parent,col,size){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0],3));parent.add(new THREE.Points(g,new THREE.PointsMaterial({color:col,size:size,sizeAttenuation:false})))}
const sunR=696000*KM*SS;
const sun=new THREE.Mesh(new THREE.IcosahedronGeometry(sunR,3),new THREE.MeshBasicMaterial({color:'#ffd27a'}));uni.add(sun);dot(sun,'#ffd27a',7);

function colorize(geo,fn){const p=geo.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i+=3){const cy=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,cx=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,cz=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;const col=hex(fn(cx,cy,cz));for(let k=0;k<3;k++){c[(i+k)*3]=col.r;c[(i+k)*3+1]=col.g;c[(i+k)*3+2]=col.b}}geo.setAttribute('color',new THREE.BufferAttribute(c,3));return geo}
const P=[
{n:'MERCÚRIO',au:0.387,km:2440,y:0.241,c:'#a89a8a'},
{n:'VÊNUS',au:0.723,km:6052,y:0.615,c:'#e8c07a'},
{n:'TERRA',au:1,km:6371,y:1,earth:1,c:'#3a7ad0'},
{n:'MARTE',au:1.524,km:3390,y:1.881,c:'#c0583a'},
{n:'JÚPITER',au:5.203,km:69911,y:11.86,bands:['#d9a066','#f0d2a0','#a86a3a','#e8c08a'],c:'#d9a066'},
{n:'SATURNO',au:9.537,km:58232,y:29.46,bands:['#e6cf8a','#f5e6b8','#c9a860'],ring:'#d9c38a',c:'#e6cf8a'},
{n:'URANO',au:19.19,km:25362,y:84.01,c:'#8fd0d8',ring:'#6a9aa8',thin:1},
{n:'NETUNO',au:30.07,km:24622,y:164.8,c:'#3a5ab0'}];
/* ---------- Planetas com textura gerada por código: Terra ---------- */
function mkNoise(seed){const P=new Uint8Array(512);const r=rng(seed);const a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255];
const V=new Float32Array(256);for(let i=0;i<256;i++)V[i]=r();const sm=t=>t*t*(3-2*t);
function n3(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,X=xi&255,Y=yi&255,Z=zi&255,u=sm(xf),v=sm(yf),w=sm(zf);
const h=(i,j,k)=>V[P[P[P[X+i]+Y+j]+Z+k]];const l=(a,b,t)=>a+(b-a)*t;
return l(l(l(h(0,0,0),h(1,0,0),u),l(h(0,1,0),h(1,1,0),u),v),l(l(h(0,0,1),h(1,0,1),u),l(h(0,1,1),h(1,1,1),u),v),w)}
return (x,y,z,o)=>{let s=0,a=0.5,f=1,n=0;for(let i=0;i<o;i++){s+=a*n3(x*f,y*f,z*f);n+=a;a*=0.5;f*=2.03}return s/n}}
function planetCanvas(w,h,fn,post){const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d'),im=ctx.createImageData(w,h),d=im.data;
for(let j=0;j<h;j++){const lat=(0.5-(j+0.5)/h)*Math.PI,cl=Math.cos(lat),sl=Math.sin(lat);for(let i=0;i<w;i++){const lon=(i+0.5)/w*Math.PI*2;const o=(j*w+i)*4;fn(cl*Math.cos(lon),sl,cl*Math.sin(lon),lat,d,o)}}
if(post)post(d,w,h);ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const PL_VS=`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`;
function earthMaterials(R){const tq=matchMedia('(pointer:coarse)').matches?1:2;const W=[512,768,1024][tq],H=W/2;const t0=performance.now();
const fbm=mkNoise(7),fbm2=mkNoise(19);
const col=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const DEEP=[18,44,98],SHAL=[42,104,168],GRN=[74,118,58],DRY=[176,150,96],MTN=[118,104,84],ICE=[236,242,248];
const lights=[];
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const wx=fbm2(x*2+3,y*2,z*2,3)-0.5;const h=fbm(x*1.7+wx*0.9,y*1.7+wx*0.6,z*1.7-wx*0.7,6);const sea=0.505;const al=Math.abs(lat)*180/Math.PI;
const ice=al+ (fbm2(x*4,y*4,z*4,3)-0.5)*22>72;let c,city=0;
if(ice)c=ICE;
else if(h<sea){c=col(DEEP,SHAL,Math.max(0,(h-sea+0.09)/0.09))}
else{const e=(h-sea)/0.2;const dry=Math.max(0,1-Math.abs(al-24)/16)*(fbm2(x*3+9,y*3,z*3,3)>0.45?1:0.35);c=col(col(GRN,DRY,Math.min(1,dry)),MTN,Math.min(1,Math.max(0,e-0.45)*1.6));if(e<0.5&&al<60){const n=fbm2(x*48,y*48,z*48,2);city=n>0.66?Math.min(1,(n-0.66)*5):0}}
d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255;lights.push(city)});
const lc=document.createElement('canvas');lc.width=W;lc.height=H;const lx=lc.getContext('2d'),li=lx.createImageData(W,H);for(let i=0;i<lights.length;i++){const v=Math.min(255,lights[i]*230);li.data[i*4]=v;li.data[i*4+1]=v*0.78;li.data[i*4+2]=v*0.5;li.data[i*4+3]=255}lx.putImageData(li,0,0);const night=new THREE.CanvasTexture(lc);
const fc=mkNoise(31);const CW=W/2,CH=CW/2;
const clouds=planetCanvas(CW,CH,(x,y,z,lat,d,o)=>{const wx=fc(x*3,y*3,z*3,2)-0.5;let n=fc(x*2.4+wx,y*5.5,z*2.4-wx,5);const band=1-Math.abs(Math.abs(lat)-0.55)*0.6;n=n*band;const a=Math.max(0,Math.min(1,(n-0.38)*3.2));d[o]=d[o+1]=d[o+2]=255;d[o+3]=a*235});
window.__earthMs=Math.round(performance.now()-t0);
const sunU={value:new THREE.Vector3()};
const surf=new THREE.ShaderMaterial({uniforms:{map:{value:map},night:{value:night},sunPos:sunU},vertexShader:PL_VS,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D map;uniform sampler2D night;uniform vec3 sunPos;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
vec3 N=normalize(vN),L=normalize(sunPos-vW),V=normalize(cameraPosition-vW);float nl=dot(N,L);float day=smoothstep(-0.12,0.25,nl);
vec3 c=texture2D(map,vUv).rgb;float ocean=step(c.r+0.12,c.b)*step(c.g,c.b);
vec3 lit=c*(0.06+1.05*max(nl,0.0));
lit+=ocean*pow(max(dot(reflect(-L,N),V),0.0),28.0)*0.55*day*vec3(1.0,0.92,0.75);
lit+=texture2D(night,vUv).rgb*(1.0-day)*1.1;
float rim=pow(1.0-max(dot(N,V),0.0),2.5);lit+=vec3(0.32,0.6,1.0)*rim*(0.15+0.85*day)*0.9;
gl_FragColor=vec4(lit,1.0);}`});
const cl=new THREE.ShaderMaterial({uniforms:{map:{value:clouds},sunPos:sunU},vertexShader:PL_VS,transparent:true,depthWrite:false,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D map;uniform vec3 sunPos;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
vec3 N=normalize(vN),L=normalize(sunPos-vW);float nl=dot(N,L);float a=texture2D(map,vUv).a;
gl_FragColor=vec4(vec3(1.0)*(0.05+1.0*max(nl,0.0)),a*smoothstep(-0.35,0.1,nl)*0.95+a*0.04);}`});
const atm=new THREE.ShaderMaterial({uniforms:{sunPos:sunU,cen:{value:new THREE.Vector3()}},vertexShader:PL_VS,side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 sunPos;uniform vec3 cen;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
vec3 V=normalize(cameraPosition-vW);float t=clamp(-dot(normalize(vN),V)/0.36,0.0,1.0);float g=t*t*t;
float day=smoothstep(-0.3,0.4,dot(normalize(vW-cen),normalize(sunPos-cen)));
gl_FragColor=vec4(vec3(0.35,0.62,1.0)*g*(0.08+0.95*day),1.0);}`});
return {surf,cl,atm,sunU}}
function makeEarth(p,m,pv){const E=earthMaterials(p.r);m.geometry.dispose();m.geometry=new THREE.SphereGeometry(p.r,72,48);m.material=E.surf;
const cm=new THREE.Mesh(new THREE.SphereGeometry(p.r*1.012,64,40),E.cl);m.add(cm);
const am=new THREE.Mesh(new THREE.SphereGeometry(p.r*1.07,64,40),E.atm);m.add(am);
const sw=new THREE.Vector3(),cw=new THREE.Vector3();m.onBeforeRender=()=>{sun.getWorldPosition(sw);E.sunU.value.copy(sw);m.getWorldPosition(cw);E.atm.uniforms.cen.value.copy(cw);cm.rotation.y+=0.00012};
p.clouds=cm}
/* ---------- Sol: superfície com granulação, escurecimento na borda e coroa ---------- */
function makeSun(){const f=mkNoise(53),f2=mkNoise(71);const t0=performance.now();
const tex=planetCanvas(512,256,(x,y,z,lat,d,o)=>{const g=f(x*9,y*9,z*9,4);const big=f2(x*2.2,y*2.2,z*2.2,3);let v=0.55+0.9*(g-0.5)+0.5*(big-0.5);
const al=Math.abs(lat);const spot=(al>0.12&&al<0.6)?f2(x*6+4,y*6,z*6,3):0;if(spot>0.7)v*=0.35+0.65*(1-Math.min(1,(spot-0.7)*6));
const c=Math.max(0,Math.min(1,v));d[o]=255*c;d[o+1]=255*c;d[o+2]=255*c;d[o+3]=255});
tex.wrapS=THREE.RepeatWrapping;
const surf=new THREE.ShaderMaterial({uniforms:{map:{value:tex},time:{value:0}},vertexShader:PL_VS,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D map;uniform float time;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float mu=clamp(dot(N,V),0.0,1.0);
float g=texture2D(map,vUv+vec2(time*0.004,0.0)).r*0.6+texture2D(map,vUv*1.9+vec2(-time*0.006,time*0.002)).r*0.4;
float limb=pow(mu,0.45);vec3 edge=vec3(1.0,0.36,0.10),mid=vec3(1.0,0.72,0.30),core=vec3(1.0,0.97,0.82);
vec3 c=mix(edge,mid,smoothstep(0.0,0.55,limb));c=mix(c,core,smoothstep(0.5,1.0,limb));
c*=0.72+0.55*g;gl_FragColor=vec4(c,1.0);}`});
sun.geometry.dispose();sun.geometry=new THREE.SphereGeometry(sunR,72,48);sun.material=surf;
/* coroa: duas camadas sempre viradas para a câmera, somando luz */
function glowTex(stops,rays){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const g=x.createRadialGradient(256,256,0,256,256,256);stops.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,512,512);
if(rays){x.globalCompositeOperation='lighter';const r=rng(5);for(let i=0;i<rays;i++){const a=r()*Math.PI*2,l=150+r()*100,w=0.02+r()*0.05;const gr=x.createRadialGradient(256,256,90,256,256,256);gr.addColorStop(0,'rgba(255,210,150,0.16)');gr.addColorStop(l/256,'rgba(255,170,110,0)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.beginPath();x.moveTo(256,256);x.arc(256,256,256,a-w,a+w);x.closePath();x.fill()}}
return new THREE.CanvasTexture(c)}
const K=2.7;/* a borda do Sol fica em 1/K do raio do brilho */
const e=1/K;
const corona=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,250,230,1)'],[e*0.98,'rgba(255,225,160,1)'],[e*1.02,'rgba(255,190,110,0.85)'],[e*1.25,'rgba(255,150,80,0.38)'],[e*1.7,'rgba(240,110,80,0.12)'],[1,'rgba(200,80,80,0)']],26),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
corona.scale.setScalar(sunR*2*K);sun.add(corona);
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,200,140,0.35)'],[0.15,'rgba(255,170,110,0.18)'],[0.45,'rgba(200,110,120,0.05)'],[1,'rgba(0,0,0,0)']],0),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
halo.scale.setScalar(sunR*2*9);sun.add(halo);
sun.onBeforeRender=()=>{surf.uniforms.time.value=performance.now()/1000};window.__sunMs=Math.round(performance.now()-t0)}
makeSun();
/* gera a textura só quando a câmera chega perto (não pesa no carregamento)
   e libera a memória de vídeo quando a nave se afasta muito; volta a gerar se você retornar */
const LAZY=[],_lw=new THREE.Vector3();let lazyT=0;
function lazyPlanet(p,m,fn){const ring=m.children.find(c=>c.geometry&&c.geometry.type==='RingGeometry');
const L={p,m,fn,built:false,base:new THREE.MeshPhongMaterial({color:p.c||'#c9c2b4',shininess:0}),ring,ringBase:ring?ring.material:null};LAZY.push(L);lazyArm(L)}
function lazyArm(L){const wp=new THREE.Vector3();L.m.onBeforeRender=(r,sc,cam)=>{L.m.getWorldPosition(wp);if(cam.position.distanceTo(wp)<L.p.r*80){L.m.onBeforeRender=()=>{};setTimeout(()=>{L.fn(L.p,L.m);L.built=true},0)}}}
function lazyRelease(L){const kill=[];L.m.traverse(o=>{if(!o.material)return;const ms=Array.isArray(o.material)?o.material:[o.material];
ms.forEach(mt=>{if(mt===L.base||mt===L.ringBase)return;if(mt.uniforms)for(const k in mt.uniforms){const v=mt.uniforms[k].value;if(v&&v.isTexture)v.dispose()}if(mt.map)mt.map.dispose();mt.dispose()});
if(o!==L.m&&o!==L.ring&&o.material.blending===THREE.AdditiveBlending)kill.push(o)});
kill.forEach(o=>{o.parent.remove(o);o.geometry.dispose()});L.m.material=L.base;if(L.ring){L.ring.material=L.ringBase;L.ring.onBeforeRender=()=>{}}L.built=false;lazyArm(L)}
function lazyTick(dt){lazyT+=dt;if(lazyT<2)return;lazyT=0;for(const L of LAZY){if(!L.built)continue;L.m.getWorldPosition(_lw);if(ship.position.distanceTo(_lw)>L.p.r*300)lazyRelease(L)}}
/* ---------- Planetas rochosos (textura gerada + atmosfera opcional): Marte ---------- */
function stampCraters(d,w,h,list){for(const c of list){const cy=(0.5-c.lat/Math.PI)*h,cx=(c.lon/(Math.PI*2))*w,ry=c.r*h/Math.PI,rx=ry/Math.max(0.25,Math.cos(c.lat));
for(let y=Math.max(0,Math.floor(cy-ry*1.4));y<Math.min(h,Math.ceil(cy+ry*1.4));y++)for(let xx=Math.floor(cx-rx*1.4);xx<Math.ceil(cx+rx*1.4);xx++){const x=((xx%w)+w)%w;const dx=(xx-cx)/rx,dy=(y-cy)/ry,q=Math.sqrt(dx*dx+dy*dy);if(q>1.35)continue;
let k=q<0.8?0.78+0.1*q:q<1.0?1.0+0.35*Math.sin((q-0.8)/0.2*Math.PI/2):1.0+0.18*(1.35-q)/0.35;k=1+(k-1)*c.s;const o=(y*w+x)*4;d[o]=Math.min(255,d[o]*k);d[o+1]=Math.min(255,d[o+1]*k);d[o+2]=Math.min(255,d[o+2]*k)}}}
function rockyMaterials(map,atmCol,atmK){const sunU={value:new THREE.Vector3()};
const surf=new THREE.ShaderMaterial({uniforms:{map:{value:map},sunPos:sunU,atm:{value:new THREE.Color(atmCol||'#000')},atmK:{value:atmK||0}},vertexShader:PL_VS,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D map;uniform vec3 sunPos;uniform vec3 atm;uniform float atmK;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
vec3 N=normalize(vN),L=normalize(sunPos-vW),V=normalize(cameraPosition-vW);float nl=dot(N,L);float day=smoothstep(-0.12,0.25,nl);
vec3 c=texture2D(map,vUv).rgb;vec3 lit=c*(0.05+1.08*max(nl,0.0));
float rim=pow(1.0-max(dot(N,V),0.0),2.5);lit+=atm*rim*(0.1+0.9*day)*atmK;gl_FragColor=vec4(lit,1.0);}`});
let atmMat=null;if(atmK){atmMat=new THREE.ShaderMaterial({uniforms:{sunPos:sunU,cen:{value:new THREE.Vector3()},col:{value:new THREE.Color(atmCol)},k:{value:atmK}},vertexShader:PL_VS,side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 sunPos;uniform vec3 cen;uniform vec3 col;uniform float k;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
vec3 V=normalize(cameraPosition-vW);float t=clamp(-dot(normalize(vN),V)/0.3,0.0,1.0);float g=t*t*t;
float day=smoothstep(-0.3,0.4,dot(normalize(vW-cen),normalize(sunPos-cen)));gl_FragColor=vec4(col*g*(0.06+0.95*day)*k,1.0);}`})}
return {surf,atmMat,sunU}}
function dressPlanet(p,m,map,atmCol,atmK,shell){const R=rockyMaterials(map,atmCol,atmK);m.geometry.dispose();m.geometry=new THREE.SphereGeometry(p.r,64,40);m.material=R.surf;
let am=null;if(R.atmMat){am=new THREE.Mesh(new THREE.SphereGeometry(p.r*(shell||1.05),48,32),R.atmMat);m.add(am)}
const sw=new THREE.Vector3(),cw=new THREE.Vector3();m.onBeforeRender=()=>{sun.getWorldPosition(sw);R.sunU.value.copy(sw);if(am){m.getWorldPosition(cw);R.atmMat.uniforms.cen.value.copy(cw)}};return R}
function makeMars(p,m){const t0=performance.now();const tq=matchMedia('(pointer:coarse)').matches?1:2;const W=[512,768,1024][tq],H=W/2;
const f=mkNoise(101),f2=mkNoise(113),r=rng(9);
const RUST=[168,74,40],LIGHT=[196,116,72],DARK=[84,44,32],DUST=[206,148,98],ICE=[240,236,230];const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const big=f(x*1.6,y*1.6,z*1.6,5),fine=f2(x*12,y*12,z*12,3);let c=mix(LIGHT,RUST,Math.min(1,Math.max(0,(big-0.4)*3.5)));
if(big>0.54)c=mix(c,DARK,Math.min(0.85,(big-0.54)*4.5));c=mix(c,DUST,Math.max(0,f2(x*3+7,y*3,z*3,3)-0.55)*1.6);
const k=0.86+0.28*fine;c=[c[0]*k,c[1]*k,c[2]*k];
const lo=Math.atan2(z,x),span=Math.cos(lo-0.6);if(span>0.75){const wob=(f(x*4,y*4,z*4,3)-0.5)*0.09,dd=Math.abs(lat+0.14+wob);const wd=0.012+0.022*(span-0.75)*4;if(dd<wd)c=mix(c,DARK,0.55*(1-dd/wd))}
const al=Math.abs(lat)*180/Math.PI,ice=al+(f(x*5,y*5,z*5,3)-0.5)*16>(lat>0?76:80);if(ice)c=ICE;
d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255},(d,w,h)=>{const L=[];for(let i=0;i<260;i++){const lat=(r()*2-1)*1.15,lon=r()*Math.PI*2,rr=0.005+Math.pow(r(),4)*0.06;L.push({lat,lon,r:rr,s:0.2+r()*0.35})}stampCraters(d,w,h,L)});
dressPlanet(p,m,map,'#f0a080',0.55,1.04);window.__marsMs=Math.round(performance.now()-t0)}
/* ---------- Vênus: nuvens espessas em faixas e em "V", atmosfera amarelada ---------- */
function makeVenus(p,m){const t0=performance.now();const tq=matchMedia('(pointer:coarse)').matches?1:2;const W=[512,768,1024][tq],H=W/2;
const f=mkNoise(211),f2=mkNoise(223);const C1=[222,198,150],C2=[192,158,104],C3=[156,118,74],C4=[236,220,184];const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const lon=Math.atan2(z,x);
/* faixas que se curvam em V a partir do equador (super-rotação) */
const v=lat*3.2+Math.abs(lat)*1.6*Math.cos(lon*1.0)+(f(x*2.2,y*2.2,z*2.2,4)-0.5)*1.4;const band=0.5+0.5*Math.sin(v*2.4);
const turb=f2(x*6+3,y*9,z*6,4);let c=mix(C2,C1,band);c=mix(c,C3,Math.min(1,Math.max(0,turb-0.52)*2.4));c=mix(c,C4,Math.max(0,0.42-turb)*1.6);
const pol=Math.max(0,Math.abs(lat)-1.0)*1.5;c=mix(c,C4,Math.min(0.6,pol));
d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255});
dressPlanet(p,m,map,'#ffe2a8',0.75,1.06);window.__venusMs=Math.round(performance.now()-t0)}
/* ---------- Júpiter: faixas com turbulência e a Grande Mancha Vermelha ---------- */
function makeJupiter(p,m){const t0=performance.now();const tq=matchMedia('(pointer:coarse)').matches?1:2;const W=[512,1024,1024][tq],H=W/2;
const f=mkNoise(307),f2=mkNoise(331);const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/* faixas: (latitude em graus, cor) da zona polar sul à norte */
const B=[[-90,[150,128,110]],[-55,[176,150,120]],[-40,[214,196,168]],[-30,[160,110,74]],[-20,[232,220,196]],[-12,[190,128,82]],[-4,[238,228,206]],[6,[196,136,88]],[16,[226,210,180]],[26,[168,118,80]],[36,[218,200,170]],[50,[178,150,122]],[90,[150,128,110]]];
const band=la=>{for(let i=0;i<B.length-1;i++)if(la<=B[i+1][0]){const t=(la-B[i][0])/(B[i+1][0]-B[i][0]);return mix(B[i][1],B[i+1][1],t*t*(3-2*t))}return B[B.length-1][1]};
const SPOT={lat:-22*Math.PI/180,lon:1.2};
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const lon=Math.atan2(z,x);
const shear=(f(x*3,y*14,z*3,4)-0.5)*7+(f2(x*9,y*30,z*9,3)-0.5)*3;let la=lat*180/Math.PI+shear;
/* redemoinho em volta da mancha */
let dl=lon-SPOT.lon;dl=Math.atan2(Math.sin(dl),Math.cos(dl));const ex=dl*Math.cos(lat)/0.2,ey=(lat-SPOT.lat)/0.085,q=Math.sqrt(ex*ex+ey*ey);
if(q<2.2)la+=Math.sin(Math.atan2(ey,ex)*1+q*2)*(2.2-q)*1.8;
let c=band(la);const fine=0.9+0.2*f2(x*20,y*40,z*20,2);c=[c[0]*fine,c[1]*fine,c[2]*fine];
if(q<1){const k=1-q*q;c=mix(c,[192,96,64],0.85*Math.min(1,k*1.6));if(q<0.45)c=mix(c,[210,120,84],0.4)}else if(q<1.25)c=mix(c,[236,222,198],0.5*(1.25-q)/0.25);
d[o]=Math.min(255,c[0]);d[o+1]=Math.min(255,c[1]);d[o+2]=Math.min(255,c[2]);d[o+3]=255});
dressPlanet(p,m,map,'#f0d8b0',0.35,1.03);window.__jupMs=Math.round(performance.now()-t0)}
/* ---------- Saturno: faixas suaves e anéis com divisão de Cassini, luz e sombra do planeta ---------- */
function ringMaterial(inner,outer,profile,planetMesh,planetR){const c=document.createElement('canvas');c.width=1024;c.height=1;const x=c.getContext('2d'),im=x.createImageData(1024,1);
for(let i=0;i<1024;i++){const [r,g,b,a]=profile(i/1023);im.data[i*4]=r;im.data[i*4+1]=g;im.data[i*4+2]=b;im.data[i*4+3]=a}x.putImageData(im,0,0);const tex=new THREE.CanvasTexture(c);tex.minFilter=THREE.LinearFilter;
const U={tex:{value:tex},inner:{value:inner},outer:{value:outer},sunPos:{value:new THREE.Vector3()},cen:{value:new THREE.Vector3()},pr:{value:planetR},nrm:{value:new THREE.Vector3(0,1,0)}};
const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vL;varying vec3 vW;
void main(){vL=position.xy;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D tex;uniform float inner;uniform float outer;uniform vec3 sunPos;uniform vec3 cen;uniform float pr;uniform vec3 nrm;varying vec2 vL;varying vec3 vW;
void main(){
#include <logdepthbuf_fragment>
float t=(length(vL)-inner)/(outer-inner);if(t<0.0||t>1.0)discard;vec4 c=texture2D(tex,vec2(t,0.5));
vec3 L=normalize(sunPos-vW);float lit=0.6+0.6*abs(dot(normalize(nrm),L));
vec3 oc=vW-cen;float b=dot(oc,L),cc=dot(oc,oc)-pr*pr,disc=b*b-cc;if(disc>0.0&&(-b-sqrt(disc))>0.0)lit*=0.12;
gl_FragColor=vec4(c.rgb*lit,c.a);}`});
const sw=new THREE.Vector3(),cw=new THREE.Vector3();mat.userData.upd=(mesh)=>{sun.getWorldPosition(sw);U.sunPos.value.copy(sw);planetMesh.getWorldPosition(cw);U.cen.value.copy(cw);U.nrm.value.set(0,0,1).transformDirection(mesh.matrixWorld)};return mat}
function makeSaturn(p,m){const t0=performance.now();const tq=matchMedia('(pointer:coarse)').matches?1:2;const W=[512,768,1024][tq],H=W/2;
const f=mkNoise(401),f2=mkNoise(419);const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const B=[[-90,[128,132,138]],[-66,[170,150,112]],[-52,[214,192,146]],[-40,[176,146,98]],[-30,[226,206,160]],[-20,[190,158,106]],[-8,[238,220,176]],[4,[242,228,188]],[14,[196,164,110]],[24,[230,210,164]],[34,[182,150,100]],[46,[220,198,152]],[60,[170,150,112]],[76,[136,150,160]],[90,[126,140,152]]];
const band=la=>{for(let i=0;i<B.length-1;i++)if(la<=B[i+1][0]){const t=(la-B[i][0])/(B[i+1][0]-B[i][0]);return mix(B[i][1],B[i+1][1],t*t*(3-2*t))}return B[B.length-1][1]};
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const la=lat*180/Math.PI+(f(x*3,y*12,z*3,4)-0.5)*3.2;let c=band(la);const k=0.94+0.12*f2(x*16,y*40,z*16,2);d[o]=Math.min(255,c[0]*k);d[o+1]=Math.min(255,c[1]*k);d[o+2]=Math.min(255,c[2]*k);d[o+3]=255});
dressPlanet(p,m,map,'#f0dcb0',0.3,1.03);
const rg=m.children.find(c=>c.geometry&&c.geometry.type==='RingGeometry');if(rg){const inner=p.r*1.24,outer=p.r*2.3;rg.geometry.dispose();rg.geometry=new THREE.RingGeometry(inner,outer,160,1);
/* perfil radial (do anel C ao A): faixa fraca, anel B brilhante, divisão de Cassini, anel A com a falha de Encke */
const ru=(p.r*2.3-p.r*1.24);const R=t=>1.24+t*(2.3-1.24);const fr=mkNoise(433);
rg.material=ringMaterial(inner,outer,t=>{const r=R(t);let a=0,col=[214,196,160];const n=0.75+0.5*fr(t*90,0.5,0.5,3);
if(r<1.53){a=0.22*n;col=[150,140,124]}else if(r<1.95){a=(0.75+0.2*Math.sin(r*60))*n;col=[226,210,174]}else if(r<2.03){a=0.04}else if(r<2.27){a=(r>2.205&&r<2.215)?0.05:0.55*n;col=[204,190,160]}else a=0;
return [col[0],col[1],col[2],Math.max(0,Math.min(255,a*255))]},m,p.r);const old=rg.onBeforeRender;rg.onBeforeRender=()=>rg.material.userData.upd(rg)}
window.__satMs=Math.round(performance.now()-t0)}
/* ---------- Urano: ciano liso com faixas leves, eixo quase deitado e anéis finos e escuros ---------- */
function makeUranus(p,m){const t0=performance.now();const W=512,H=256;const f=mkNoise(503),f2=mkNoise(521);
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const la=lat*180/Math.PI;const band=0.5+0.5*Math.sin(la*0.16+(f(x*2,y*8,z*2,3)-0.5)*1.5);const pol=Math.max(0,(Math.abs(la)-50)/40);
let r=150+14*band+20*pol,g=206+10*band+14*pol,b=214+8*band+8*pol;const k=0.97+0.06*f2(x*10,y*24,z*10,2);d[o]=Math.min(255,r*k);d[o+1]=Math.min(255,g*k);d[o+2]=Math.min(255,b*k);d[o+3]=255});
dressPlanet(p,m,map,'#a8f0f0',0.6,1.04);
const rg=m.children.find(c=>c.geometry&&c.geometry.type==='RingGeometry');if(rg){const inner=p.r*1.6,outer=p.r*2.05;rg.geometry.dispose();rg.geometry=new THREE.RingGeometry(inner,outer,160,1);
const rings=[0.06,0.14,0.22,0.3,0.36,0.47,0.55,0.96];
rg.material=ringMaterial(inner,outer,t=>{let a=0;for(const q of rings)if(Math.abs(t-q)<(q===0.96?0.016:0.008))a=q===0.96?0.4:0.3;return [150,160,170,a*255]},m,p.r);rg.onBeforeRender=()=>rg.material.userData.upd(rg)}
window.__uraMs=Math.round(performance.now()-t0)}
/* ---------- Netuno: azul profundo, faixas, Grande Mancha Escura e nuvens brancas esticadas ---------- */
function makeNeptune(p,m){const t0=performance.now();const W=768,H=384;const f=mkNoise(601),f2=mkNoise(619);const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const SP={lat:-0.38,lon:2.0},SC=[{lat:-0.3,lon:2.25,w:0.35},{lat:0.45,lon:0.6,w:0.5},{lat:-0.75,lon:4.1,w:0.4},{lat:0.2,lon:3.6,w:0.3}];
const map=planetCanvas(W,H,(x,y,z,lat,d,o)=>{const lon=Math.atan2(z,x);const la=lat*180/Math.PI;
const band=0.5+0.5*Math.sin(la*0.12+(f(x*2,y*9,z*2,4)-0.5)*1.8);let c=mix([34,70,168],[58,104,206],band);c=mix(c,[26,50,130],Math.max(0,(Math.abs(la)-55)/35));
let dl=lon-SP.lon;dl=Math.atan2(Math.sin(dl),Math.cos(dl));const ex=dl*Math.cos(lat)/0.22,ey=(lat-SP.lat)/0.1,q=Math.sqrt(ex*ex+ey*ey);if(q<1)c=mix(c,[18,34,96],0.8*(1-q*q));
for(const s of SC){let d2=lon-s.lon;d2=Math.atan2(Math.sin(d2),Math.cos(d2));const sx=d2*Math.cos(lat)/s.w,sy=(lat-s.lat)/0.025;const qq=sx*sx+sy*sy;if(qq<1){const n=f2(x*30,y*30,z*30,2);c=mix(c,[236,242,250],Math.max(0,(1-qq)*(0.6+0.6*n)))}}
const k=0.95+0.1*f2(x*12,y*30,z*12,2);d[o]=Math.min(255,c[0]*k);d[o+1]=Math.min(255,c[1]*k);d[o+2]=Math.min(255,c[2]*k);d[o+3]=255});
dressPlanet(p,m,map,'#6aa0ff',0.7,1.04);window.__nepMs=Math.round(performance.now()-t0)}
/* ---------- Mercúrio e Lua: cinza, muitas crateras, algumas com raios claros ---------- */
function stampRays(d,w,h,list,r){for(const c of list){const n=10+Math.floor(r()*8);for(let k=0;k<n;k++){const a=r()*Math.PI*2,len=c.len*(0.5+r()*0.8);for(let t=c.r;t<len;t+=0.004){const la=c.lat+Math.sin(a)*t,lo=c.lon+Math.cos(a)*t/Math.max(0.3,Math.cos(c.lat));
const y=Math.floor((0.5-la/Math.PI)*h),x=((Math.floor(lo/(Math.PI*2)*w)%w)+w)%w;if(y<0||y>=h)continue;if(r()<0.35)continue;const s0=0.14*(1-t/len);for(let dx=-2;dx<=2;dx++){const s=1+s0*(1-Math.abs(dx)/3);const o=(y*w+(((x+dx)%w)+w)%w)*4;d[o]=Math.min(255,d[o]*s);d[o+1]=Math.min(255,d[o+1]*s);d[o+2]=Math.min(255,d[o+2]*s)}}}}}
function cratered(seed,base,maria,mariaCol,nCr,small){const tq=matchMedia('(pointer:coarse)').matches?1:2;const W=small?512:[512,768,1024][tq],H=W/2;const f=mkNoise(seed),f2=mkNoise(seed+17),r=rng(seed);const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
return planetCanvas(W,H,(x,y,z,lat,d,o)=>{const g=f(x*1.8,y*1.8,z*1.8,5),fine=f2(x*14,y*14,z*14,3);let c=base.map(v=>v*(0.82+0.36*g));if(maria){const mm=f2(x*1.3+5,y*1.3,z*1.3,4);if(mm>maria)c=mix(c,mariaCol,Math.min(1,(mm-maria)*7))}
const k=0.88+0.24*fine;d[o]=Math.min(255,c[0]*k);d[o+1]=Math.min(255,c[1]*k);d[o+2]=Math.min(255,c[2]*k);d[o+3]=255},(d,w,h)=>{const L=[];for(let i=0;i<nCr;i++){const lat=(r()*2-1)*1.35,lon=r()*Math.PI*2,rr=0.004+Math.pow(r(),4)*0.09;L.push({lat,lon,r:rr,s:0.22+r()*0.38})}stampCraters(d,w,h,L);
const RY=[];for(let i=0;i<3;i++)RY.push({lat:(r()*2-1)*1.0,lon:r()*Math.PI*2,r:0.02,len:0.25+r()*0.2});stampRays(d,w,h,RY,r);stampCraters(d,w,h,RY.map(c=>({lat:c.lat,lon:c.lon,r:0.022,s:0.6})))})}
function makeMercury(p,m){const t0=performance.now();dressPlanet(p,m,cratered(701,[158,150,140],0,null,420),null,0);window.__merMs=Math.round(performance.now()-t0)}
function makeMoon(p,m){const t0=performance.now();dressPlanet(p,m,cratered(809,[178,176,170],0.52,[92,92,96],320,true),null,0);window.__moonMs=Math.round(performance.now()-t0)}
const bodies=[{n:'SOL',m:sun,r:sunR}];
P.forEach((p,idx)=>{const pv=new THREE.Object3D();uni.add(pv);p.r=p.km*KM*PS;p.d=p.au*AU;p.ph=idx*2.1;
const geo=new THREE.IcosahedronGeometry(p.r,p.r>20?3:2);let mat;
if(p.bands){colorize(geo,(x,y)=>p.bands[Math.floor((y/p.r+1)*5)%p.bands.length]);mat=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:0})}
else if(p.earth){const s=1/p.r;colorize(geo,(x,y,z)=>Math.abs(y*s)>0.8?'#fff6d8':(Math.sin(x*s*4.6)+Math.sin(z*s*3.8+y*s*2.8))>0.4?'#6a8a4a':'#3a7ad0');mat=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:0})}
else mat=new THREE.MeshPhongMaterial({color:p.c,flatShading:true,shininess:0});
const m=new THREE.Mesh(geo,mat);m.position.x=p.d;pv.add(m);if(p.earth)makeEarth(p,m,pv);if(p.n==='MARTE')lazyPlanet(p,m,makeMars);if(p.n==='VÊNUS')lazyPlanet(p,m,makeVenus);if(p.n==='JÚPITER')lazyPlanet(p,m,makeJupiter);if(p.n==='SATURNO')lazyPlanet(p,m,makeSaturn);if(p.n==='URANO')lazyPlanet(p,m,makeUranus);if(p.n==='NETUNO')lazyPlanet(p,m,makeNeptune);if(p.n==='MERCÚRIO')lazyPlanet(p,m,makeMercury);dot(m,p.c,3);
if(p.ring){const rg=new THREE.Mesh(new THREE.RingGeometry(p.r*1.4,p.r*(p.thin?1.7:2.3),48,1),new THREE.MeshPhongMaterial({color:p.ring,side:THREE.DoubleSide,flatShading:true,shininess:0}));rg.rotation.x=-Math.PI/2+(p.thin?1.3:0.45);m.add(rg)}
if(p.earth){const mp=new THREE.Object3D();m.add(mp);const mr=1737*KM*PS;const moon=new THREE.Mesh(new THREE.IcosahedronGeometry(mr,1),new THREE.MeshPhongMaterial({color:'#c9c2b4',flatShading:true,shininess:0}));moon.position.x=p.r*8;mp.add(moon);dot(moon,'#c9c2b4',2);p.moonPivot=mp;p.moon={n:'LUA',m:moon,r:mr};lazyPlanet({r:mr},moon,makeMoon)}
const pts=[];for(let i=0;i<=256;i++){const a=i/256*Math.PI*2;pts.push(V(Math.cos(a)*p.d,0,Math.sin(a)*p.d))}
uni.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),(ORB.m||(ORB.m=new THREE.LineBasicMaterial({color:'#4b3b7a',transparent:true,opacity:0.6})))));
p.pv=pv;p.m=m;bodies.push({n:p.n,m:m,r:p.r});if(p.moon)bodies.push(p.moon)});
const EARTH=P[2];
const belt=new THREE.Object3D();uni.add(belt);
{const ast=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshPhongMaterial({color:'#8a7a6a',flatShading:true,shininess:0}),1400);const dm=new THREE.Object3D();for(let i=0;i<1400;i++){const a=Math.random()*Math.PI*2,r=2200+Math.random()*1100;dm.position.set(Math.cos(a)*r,(Math.random()-0.5)*120,Math.sin(a)*r);dm.rotation.set(Math.random()*3,Math.random()*3,0);dm.scale.setScalar(1+Math.random()*4);dm.updateMatrix();ast.setMatrixAt(i,dm.matrix)}belt.add(ast)}
const sky=new THREE.Group();scene.add(sky);
/* céu em degradê: faixa mais clara no plano das órbitas, escuro nos polos */
{const g=new THREE.SphereGeometry(100000,32,16),c=[],pa=g.attributes.position,top=new THREE.Color('#07071a'),band=new THREE.Color('#2a2152'),mid=new THREE.Color('#141433');for(let i=0;i<pa.count;i++){const y=Math.abs(pa.getY(i)/100000);const col=y<0.18?band.clone().lerp(mid,y/0.18):mid.clone().lerp(top,Math.min(1,(y-0.18)/0.6));c.push(col.r,col.g,col.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
const dome=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,depthWrite:false,fog:false}));dome.renderOrder=-10;sky.add(dome)}
{const sg=new THREE.BufferGeometry(),sp=[],sc=[];const scol=['#fff6d8','#8fd0c8','#ffb347','#c06aa0'];for(let i=0;i<1800;i++){const v=V(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).normalize().multiplyScalar(150000);sp.push(v.x,v.y,v.z);const c=hex(scol[Math.random()<0.8?0:1+Math.floor(Math.random()*3)]);sc.push(c.r,c.g,c.b)}
sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));sg.setAttribute('color',new THREE.Float32BufferAttribute(sc,3));sky.add(new THREE.Points(sg,new THREE.PointsMaterial({size:1.5,sizeAttenuation:false,vertexColors:true,depthWrite:false})))}

/* ---------- Materiais compartilhados ---------- */
const matCache={};const ph=c=>matCache[c]||(matCache[c]=new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:0}));
const basicCache={};const bm=c=>basicCache[c]||(basicCache[c]=new THREE.MeshBasicMaterial({color:c}));

/* ---------- Nave do jogador ---------- */
const ship=new THREE.Object3D(),body=new THREE.Object3D();ship.add(body);scene.add(ship);
function part(parent,g,m,x,y,z,rx,ry,rz){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);parent.add(o);return o}
/* silhuetas vistas de cima (x, z), extrudadas na altura: forma mais marcante que caixas e cones */
function shp(pts){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);s.closePath();return s}
function extY(pts,h,bev){const g=new THREE.ExtrudeGeometry(shp(pts),{depth:h,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev||0,bevelSegments:1});g.rotateX(Math.PI/2);g.translate(0,h/2,0);return g}
function finG(pts,t){const g=new THREE.ExtrudeGeometry(shp(pts),{depth:t,bevelEnabled:false});g.translate(0,0,-t/2);g.rotateY(-Math.PI/2);return g}
/* 0 fuselagem */part(body,extY([[0,-3.4],[0.32,-2.3],[0.62,-0.8],[0.78,0.9],[0.62,2.1],[-0.62,2.1],[-0.78,0.9],[-0.62,-0.8],[-0.32,-2.3]],0.5,0.08),ph('#c7cbd6'),0,0,0);
/* 1 bloco do motor */part(body,extY([[0.85,0.6],[0.95,2.3],[-0.95,2.3],[-0.85,0.6]],0.72,0.05),ph('#7a86a8'),0,0.02,0);
/* 2 asa enflechada */part(body,extY([[0,-0.9],[2.75,0.85],[2.75,1.75],[0.7,1.5],[-0.7,1.5],[-2.75,1.75],[-2.75,0.85]],0.12),ph('#9aa4c0'),0,-0.08,0);
/* 3,4 casulos das pontas */[2.6,-2.6].forEach(x=>part(body,extY([[0.17,-0.4],[0.2,1.9],[-0.2,1.9],[-0.17,-0.4],[0,-0.8]],0.26,0.03),ph('#f08a6a'),x,-0.06,0));
/* 5,6 derivas inclinadas */[0.6,-0.6].forEach(x=>part(body,finG([[1.3,0],[2.3,0],[2.3,0.25],[1.85,1.05],[1.45,1.05]],0.09),ph('#4b5a8a'),x,0.2,0,0,0,x>0?-0.32:0.32));
/* 7 cabine */part(body,new THREE.IcosahedronGeometry(0.36,1),ph('#4fa3b8'),0,0.36,-1.0).scale.set(1,0.75,2.3);
/* 8,9 bocais */[0.45,-0.45].forEach(x=>part(body,new THREE.CylinderGeometry(0.24,0.32,0.7,8),ph('#2e2a5a'),x,0.02,2.5,Math.PI/2));
/* modelo feito no Blender (blender/nave_jogador.py): peças nomeadas, cor por papel */
const MDL_MAT={};function mdlMat(c,b){const k=c+(b?'b':'');return MDL_MAT[k]||(MDL_MAT[k]=b?new THREE.MeshBasicMaterial({color:c}):new THREE.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:0.16,flatShading:true,shininess:18,specular:'#333344'}))}
function b64f(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Float32Array(u.buffer)}
function buildModel(d){const g=new THREE.Group(),nodes={};for(const n in d){const o=new THREE.Group();o.position.fromArray(d[n].p);o.name=n;for(const r in d[n].g){const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(b64f(d[n].g[r]),3));ge.computeVertexNormals();const m=new THREE.Mesh(ge,mdlMat('#ffffff'));m.userData.r=r;o.add(m)}g.add(o);nodes[n]=o}g.userData.nodes=nodes;return g}
let shipModel=null;
const flameMat=new THREE.MeshBasicMaterial({color:'#ffb347'});const flames=[0.45,-0.45].map(x=>part(body,new THREE.ConeGeometry(0.24,1.1,8),flameMat,x,0.02,3.4,Math.PI/2));
if(window.MODELOS&&MODELOS.nave_jogador){body.children.forEach(c=>{if(!flames.includes(c))c.visible=false});shipModel=buildModel(MODELOS.nave_jogador);body.add(shipModel)}
/* detalhes fixos: faixa no dorso, entradas de ar, luz de navegação */
part(body,extY([[0.09,-2.6],[0.12,0.6],[-0.12,0.6],[-0.09,-2.6]],0.06),ph('#2e2a5a'),0,0.3,0);
[0.7,-0.7].forEach(x=>part(body,new THREE.BoxGeometry(0.22,0.26,0.6),ph('#2e2a5a'),x,0.06,0.2));
[2.6,-2.6].forEach(x=>part(body,new THREE.BoxGeometry(0.12,0.12,0.12),bm('#ffd27a'),x,0.1,-0.75));
const TL=8;const trails=[2.6,-2.6].map(x=>{const g=new THREE.BufferGeometry();const a=new Float32Array(TL*3);g.setAttribute('position',new THREE.BufferAttribute(a,3).setUsage(THREE.DynamicDrawUsage));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:'#fff6d8',transparent:true,opacity:0.4}));l.frustumCulled=false;scene.add(l);return{x,a,g,init:false}});

/* ---------- Pós-processamento pixel art ---------- */
const rt=new THREE.WebGLRenderTarget(10,10,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
const pal=['#0b0b1e','#1a1a3a','#2e2a5a','#4b3b7a','#7a4f9a','#c06aa0','#f08a6a','#ffb347','#ffd27a','#fff6d8','#2f6f8a','#4fa3b8','#8fd0c8','#3a7ad0','#a86a3a','#6a8a4a','#c7cbd6','#7a86a8'].map(hex);
const post=new THREE.ShaderMaterial({uniforms:{t:{value:rt.texture},res:{value:new THREE.Vector2(10,10)},pal:{value:pal},dth:{value:0.1}},
vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:'uniform sampler2D t;uniform vec2 res;uniform vec3 pal[18];uniform float dth;varying vec2 vUv;float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}float b4(vec2 a){return b2(.5*a)*.25+b2(a);}void main(){vec3 c=texture2D(t,vUv).rgb;c+=(b4(vUv*res)-.5)*dth;float best=9.;vec3 o=c;for(int i=0;i<18;i++){float d=distance(c,pal[i]);if(d<best){best=d;o=pal[i];}}gl_FragColor=vec4(o,1.);}'});
const pscene=new THREE.Scene(),pcam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);pscene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),post));
    /* a paleta e o pontilhado são calculados uma vez por pixel grande (rt2) e depois só ampliados na tela */
    const rt2=new THREE.WebGLRenderTarget(10,10,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false});
    const blit=new THREE.ShaderMaterial({uniforms:{t:{value:rt2.texture}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}',depthTest:false,depthWrite:false});
    const bscene=new THREE.Scene();bscene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),blit));
let W=800,H=500,psz=3,fx=false,qlt=2;
const QPR=[()=>0.7,()=>1,()=>Math.min(2,window.devicePixelRatio||1)];
function resize(){W=wrap.clientWidth||800;H=wrap.clientHeight||500;renderer.setPixelRatio(QPR[qlt]());renderer.setSize(W,H,false);ov.width=W;ov.height=H;cam.aspect=W/H;cam.updateProjectionMatrix();const rw=Math.max(1,Math.floor(W/psz)),rh=Math.max(1,Math.floor(H/psz));rt.setSize(rw,rh);rt2.setSize(rw,rh);post.uniforms.res.value.set(rw,rh)}
const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

/* ---------- Aleatório com semente ---------- */
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashSeed(...n){let h=2166136261;for(const v of n){h^=v&0xffffffff;h=Math.imul(h,16777619)}return h>>>0}
const pick=(r,a)=>a[Math.floor(r()*a.length)];

/* ---------- Gerador procedural de naves inimigas ---------- */
const ARCH={
drone:{name:'DRONE',cost:1,hp:12,speed:15,turn:2.6,range:45,fireCd:2.4,dmg:3,size:0.7,hulls:['agulha','disco'],wings:['nenhuma','reta'],eng:[1,1],guns:1,charge:0.38,bolt:70},
batedor:{name:'BATEDOR',cost:2,hp:22,speed:21,turn:2.2,range:50,fireCd:1.6,dmg:4,size:0.9,hulls:['cunha','agulha'],wings:['delta'],eng:[2,2],guns:1,charge:0.38,bolt:70},
caca:{name:'CAÇA',cost:3,hp:40,speed:14,turn:1.8,range:65,fireCd:1.8,dmg:6,size:1.1,hulls:['cunha','bloco','agulha'],wings:['reta','delta','dupla'],eng:[1,3],guns:2,charge:0.38,bolt:70},
atirador:{name:'ATIRADOR',cost:4,hp:35,speed:10,turn:1.4,range:150,fireCd:3.4,dmg:14,size:1.2,hulls:['bloco'],wings:['reta','nenhuma'],eng:[1,2],guns:1,charge:0.9,bolt:110,heavy:true,turret:true,longGun:true},
tanque:{name:'TANQUE',cost:6,hp:150,speed:7,turn:0.9,range:70,fireCd:1.1,dmg:4,size:1.7,hulls:['disco','bloco'],wings:['nenhuma','dupla'],eng:[2,3],guns:2,charge:0.25,bolt:65,turret:true,armor:true},
elite:{name:'ELITE',cost:10,hp:130,speed:17,turn:2.1,range:90,fireCd:1.3,dmg:7,size:1.5,hulls:['cunha','agulha','bloco'],wings:['delta','dupla'],eng:[3,3],guns:2,charge:0.45,bolt:85,shield:50,elite:true}};
const UNLOCK={drone:0,batedor:0,caca:0,atirador:1,tanque:2};
const HULL_COLS=['#7a4f9a','#c06aa0','#9a5aa0'];
const emCache={};const eph=c=>emCache[c]||(emCache[c]=new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:0,emissive:c,emissiveIntensity:0.4}));
const ENEMY_MAT=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:0,emissive:new THREE.Color(0.4,0.4,0.4)});
ENEMY_MAT.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n\ttotalEmissiveRadiance*=vColor;')};
/* junta as peças de uma nave em poucas malhas: uma colorida por vértice e uma por cor de material básico */
function mergeParts(src,dst){const ph=[],bs={};src.children.forEach(m=>{m.updateMatrix();const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);m.geometry.dispose();
if(m.material.type==='MeshBasicMaterial'){const k=m.material.color.getHexString();(bs[k]=bs[k]||{mat:m.material,gs:[]}).gs.push(g)}else{g.userData.col=m.material.color;ph.push(g)}});
const own=[];const build=(gs,withCol)=>{let n=0;gs.forEach(g=>n+=g.attributes.position.count);const p=new Float32Array(n*3),c=withCol?new Float32Array(n*3):null;let o=0;
gs.forEach(g=>{const cnt=g.attributes.position.count;p.set(g.attributes.position.array,o*3);if(c){const col=g.userData.col;for(let i=0;i<cnt;i++){c[(o+i)*3]=col.r;c[(o+i)*3+1]=col.g;c[(o+i)*3+2]=col.b}}o+=cnt;g.dispose()});
const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(p,3));if(c)G.setAttribute('color',new THREE.BufferAttribute(c,3));G.computeBoundingSphere();own.push(G);return G};
if(ph.length)dst.add(new THREE.Mesh(build(ph,true),ENEMY_MAT));for(const k in bs)dst.add(new THREE.Mesh(build(bs[k].gs,false),bs[k].mat));return own}
const ESC=1.35;/* naves inimigas maiores na tela */
function triShape(a,b,c){const s=new THREE.Shape();s.moveTo(a[0],a[1]);s.lineTo(b[0],b[1]);s.lineTo(c[0],c[1]);s.closePath();return s}
function extr(shape,depth){const g=new THREE.ExtrudeGeometry(shape,{depth:depth,bevelEnabled:false});g.rotateX(Math.PI/2);g.center();return g}
function buildEnemy(type,seed){const A=ARCH[type],r=rng(seed);const g=new THREE.Group(),b=new THREE.Group(),tb=new THREE.Group();g.add(b);
const s=A.size*(0.85+r()*0.3),hc0=pick(r,HULL_COLS),hc=A.elite?'#c06aa0':hc0,acc=A.elite?'#ffd27a':hc==='#c06aa0'?'#fff6d8':'#c06aa0';const hull=pick(r,A.hulls),wing=pick(r,A.wings);
let len=2.6*s;if(A.elite&&window.MODELOS&&MODELOS.chefe_elite)return buildEliteModel(A,s,g,b,tb);if(window.MODELOS&&MODELOS['inimigo_'+type])return buildEnemyModel(type,A,s,hc,acc,g,b,tb);
if(hull==='agulha'){part(tb,extY([[0,-1.6*s],[0.45*s,-0.3*s],[0.55*s,0.9*s],[0.3*s,1.3*s],[-0.3*s,1.3*s],[-0.55*s,0.9*s],[-0.45*s,-0.3*s]],0.55*s,0.06*s),eph(hc),0,0,0);len=2.9*s}
else if(hull==='cunha'){part(tb,extY([[0,-1.7*s],[1.05*s,0.9*s],[0.8*s,1.25*s],[-0.8*s,1.25*s],[-1.05*s,0.9*s]],0.5*s,0.05*s),eph(hc),0,0,0);part(tb,extY([[0,-0.9*s],[0.35*s,0.5*s],[-0.35*s,0.5*s]],0.3*s),eph(acc),0,0.36*s,0)}
else if(hull==='disco'){part(tb,new THREE.CylinderGeometry(1.1*s,1.25*s,0.45*s,10),eph(hc),0,0,0);part(tb,new THREE.TorusGeometry(1.25*s,0.12*s,4,10),eph(acc),0,0,0,Math.PI/2);part(tb,new THREE.CylinderGeometry(0.5*s,0.6*s,0.35*s,8),eph(acc),0,0.35*s,0);len=2.2*s}
else{part(tb,extY([[0.45*s,-1.15*s],[0.75*s,-0.6*s],[0.75*s,1.1*s],[-0.75*s,1.1*s],[-0.75*s,-0.6*s],[-0.45*s,-1.15*s]],0.75*s,0.06*s),eph(hc),0,0,0);part(tb,new THREE.BoxGeometry(1.0*s,0.2*s,0.9*s),eph(acc),0,0.47*s,0.25*s)}
if(A.armor){part(tb,new THREE.BoxGeometry(2*s,1*s,0.3*s),eph('#7a86a8'),0,0,-len*0.52);part(tb,new THREE.BoxGeometry(1.4*s,0.12*s,0.32*s),eph('#c7cbd6'),0,0.3*s,-len*0.54)}
const span=(1.6+r()*1.4)*s,sweep=wing==='delta'?0.35+r()*0.35:r()*0.3;
if(wing!=='nenhuma'){[1,-1].forEach(sd=>{const sw=Math.tan(sweep)*span;part(tb,extY([[0,-0.45*s],[span,-0.45*s+sw],[span,0.35*s+sw],[0,0.45*s]].map(([x,z])=>[sd*x,z]),0.09*s),eph(hc),sd*0.35*s,0,0.3*s);part(tb,new THREE.BoxGeometry(0.22*s,0.16*s,0.95*s),eph(acc),sd*(span+0.35*s),0,0.3*s+Math.tan(sweep)*span);if(wing==='dupla')part(tb,new THREE.BoxGeometry(span*0.8,0.08*s,0.7*s),eph(hc),sd*(span*0.4+0.35*s),0.45*s,0.5*s,0,sd*sweep,0)})}
const ne=A.eng[0]+Math.floor(r()*(A.eng[1]-A.eng[0]+1));
for(let i=0;i<ne;i++){const x=(i-(ne-1)/2)*0.55*s;part(tb,new THREE.CylinderGeometry(0.2*s,0.26*s,0.7*s,6),eph('#2e2a5a'),x,0,len*0.45,Math.PI/2);part(tb,new THREE.ConeGeometry(0.18*s,0.6*s,6),bm('#f08a6a'),x,0,len*0.45+0.6*s,Math.PI/2)}
const gunMat=new THREE.MeshBasicMaterial({color:acc});const tips=[];const gl=(A.longGun?2.6:1)*s,gy=A.turret?0.42*s:-0.22*s;
for(let i=0;i<A.guns;i++){const x=A.guns===1?0:(i?1:-1)*0.5*s;const zc=-len*0.45-(gl-s)/2;part(tb,new THREE.BoxGeometry(0.12*s,0.12*s,gl),eph('#1a1a3a'),x,gy,zc);tips.push(part(b,new THREE.BoxGeometry(0.2*s,0.2*s,0.2*s),gunMat,x,gy,zc-gl/2-0.05*s))}
{const ez=-len*0.42,ey=hull==='disco'?0.32*s:0.22*s;part(tb,new THREE.BoxGeometry(0.7*s,0.14*s,0.16*s),bm(A.elite?'#ffd27a':'#f08a6a'),0,ey,ez)}
const own=mergeParts(tb,b);const radius=Math.max(len*0.55,span*0.6,1.2*s)+0.4;let shieldMesh=null,aimLine=null;
if(A.shield){shieldMesh=new THREE.Mesh(new THREE.IcosahedronGeometry(radius*1.15,1),new THREE.MeshBasicMaterial({color:'#8fd0c8',wireframe:true,transparent:true,opacity:0.45}));g.add(shieldMesh)}
if(A.heavy||A.elite){const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3).setUsage(THREE.DynamicDrawUsage));aimLine=new THREE.Line(lg,new THREE.LineBasicMaterial({color:'#f08a6a',transparent:true,opacity:0.85}));aimLine.visible=false;aimLine.frustumCulled=false;scene.add(aimLine)}
g.scale.setScalar(ESC);return{g,b,own,gunMat,tips,radius:radius*ESC,shieldMesh,aimLine,desc:hull+' · '+wing+' · '+ne+' motor'+(ne>1?'es':'')}}

function buildEnemyModel(type,A,s,hc,acc,g,b,tb){const d=MODELOS['inimigo_'+type],M=d._meta,k=s/A.size;
const RC={casco:hc,detalhe:acc,escuro:'#2e2a5a',metal:'#7a86a8'},GL={olho:'#f08a6a',brilho:'#f08a6a'};
for(const n in d){if(n==='_meta')continue;for(const r in d[n].g){const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(b64f(d[n].g[r]),3));const m=new THREE.Mesh(ge,GL[r]?bm(GL[r]):eph(RC[r]||hc));m.position.fromArray(d[n].p).multiplyScalar(k);m.scale.setScalar(k);tb.add(m)}}
const gunMat=new THREE.MeshBasicMaterial({color:acc});const tips=M.tips.map(t=>part(b,new THREE.BoxGeometry(0.2*s,0.2*s,0.2*s),gunMat,t[0]*k,t[1]*k,t[2]*k));
const own=mergeParts(tb,b);const radius=Math.max(M.len*k*0.5,M.span*k*0.5)*1.1+0.5;let shieldMesh=null,aimLine=null;
if(A.shield){shieldMesh=new THREE.Mesh(new THREE.IcosahedronGeometry(radius*1.15,1),new THREE.MeshBasicMaterial({color:'#8fd0c8',wireframe:true,transparent:true,opacity:0.45}));g.add(shieldMesh)}
if(A.heavy){const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3).setUsage(THREE.DynamicDrawUsage));aimLine=new THREE.Line(lg,new THREE.LineBasicMaterial({color:'#f08a6a',transparent:true,opacity:0.85}));aimLine.visible=false;aimLine.frustumCulled=false;scene.add(aimLine)}
g.scale.setScalar(ESC);return{g,b,own,gunMat,tips,radius:radius*ESC,shieldMesh,aimLine,desc:'modelo Blender · '+type}}
function buildEliteModel(A,s,g,b,tb){const d=MODELOS.chefe_elite,M=d._meta,k=s/1.5;
const RC={casco:'#c06aa0',ouro:'#ffd27a',escuro:'#2e2a5a',metal:'#7a86a8'},GL={olho:'#ffd27a',brilho:'#f08a6a'};
for(const n in d){if(n==='_meta')continue;for(const r in d[n].g){const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(b64f(d[n].g[r]),3));const m=new THREE.Mesh(ge,GL[r]?bm(GL[r]):eph(RC[r]||'#c06aa0'));m.position.fromArray(d[n].p).multiplyScalar(k);m.scale.setScalar(k);tb.add(m)}}
const gunMat=new THREE.MeshBasicMaterial({color:'#ffd27a'});const tips=M.tips.map(t=>part(b,new THREE.BoxGeometry(0.2*s,0.2*s,0.2*s),gunMat,t[0]*k,t[1]*k,t[2]*k));
const own=mergeParts(tb,b);const radius=Math.max(M.len*k*0.5,M.span*k*0.5)+0.4;
const shieldMesh=new THREE.Mesh(new THREE.IcosahedronGeometry(radius*1.15,1),new THREE.MeshBasicMaterial({color:'#8fd0c8',wireframe:true,transparent:true,opacity:0.45}));g.add(shieldMesh);
const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3).setUsage(THREE.DynamicDrawUsage));const aimLine=new THREE.Line(lg,new THREE.LineBasicMaterial({color:'#f08a6a',transparent:true,opacity:0.85}));aimLine.visible=false;aimLine.frustumCulled=false;scene.add(aimLine);
g.scale.setScalar(ESC);return{g,b,own,gunMat,tips,radius:radius*ESC,shieldMesh,aimLine,desc:'modelo Blender · chefe elite'}}

/* campo de asteroides do Cinturão: rochas do Blender, copiadas (instanced) e repetidas em volta da nave */
let AST=null;const AST_MAT=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:4});
function buildAsteroidField(){if(!window.MODELOS||!MODELOS.asteroides)return;const d=MODELOS.asteroides,cols={rocha:'#8a7a6a',escuro:'#5a4e44',claro:'#a8988a'},S=900,r=rng(4242);
const N=[30,18,22,20];AST={S,on:false,groups:[]};
Object.keys(d).filter(k=>k!=='_meta').forEach((nm,i)=>{const parts=[];let n=0;for(const role in d[nm].g){const a=b64f(d[nm].g[role]);parts.push([a,new THREE.Color(cols[role]||'#8a7a6a')]);n+=a.length}
const pos=new Float32Array(n),col=new Float32Array(n);let o=0;parts.forEach(([a,c])=>{pos.set(a,o);for(let k=0;k<a.length;k+=3){col[o+k]=c.r;col[o+k+1]=c.g;col[o+k+2]=c.b}o+=a.length});
const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));ge.setAttribute('color',new THREE.BufferAttribute(col,3));ge.computeVertexNormals();
const cnt=N[i%4],im=new THREE.InstancedMesh(ge,AST_MAT,cnt);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.frustumCulled=false;im.visible=false;scene.add(im);
const items=[];for(let j=0;j<cnt;j++)items.push({p:V((r()-0.5)*S,(r()-0.5)*S*0.4,(r()-0.5)*S),s:2.5+Math.pow(r(),2.4)*24,ax:V(r()-0.5,r()-0.5,r()-0.5).normalize(),w:(r()-0.5)*0.35,a:r()*6});
AST.groups.push({im,items})})}
const _am=new THREE.Matrix4(),_aq=new THREE.Quaternion(),_as=V(0,0,0),_ar=V(0,0,0),_ap=V(0,0,0);
function astUpdate(dt){if(!AST)return;const on=!!(curZone&&curZone.belt&&!cruise);if(on!==AST.on){AST.on=on;AST.groups.forEach(g=>g.im.visible=on)}if(!on)return;
const S=AST.S,h=S/2,ref=_ar.copy(ship.position).sub(uni.position),frac=[0.35,0.65,1][qlt]||1;for(const g of AST.groups){const cn=Math.ceil(g.items.length*frac);g.im.count=cn;g.items.forEach((it,j)=>{if(j>=cn)return;it.a+=it.w*dt;
_ap.subVectors(it.p,ref);_ap.x=((_ap.x+h)%S+S)%S-h;_ap.y=((_ap.y+h*0.4)%(S*0.4)+S*0.4)%(S*0.4)-h*0.4;_ap.z=((_ap.z+h)%S+S)%S-h;
const dist=_ap.length();let sc=it.s;const keep=it.s*1.6+14;if(dist<keep)sc*=Math.max(0.001,(dist-14)/(it.s*1.6));
const edge=Math.min(1,(h-Math.max(Math.abs(_ap.x),Math.abs(_ap.z)))/60);sc*=Math.max(0.001,edge);
_ap.add(ship.position);_aq.setFromAxisAngle(it.ax,it.a);_as.setScalar(sc);_am.compose(_ap,_aq,_as);g.im.setMatrixAt(j,_am)});g.im.instanceMatrix.needsUpdate=true}}

/* ---------- Estado do jogo ---------- */
let nx=0,ny=0,inside=false,firing=false,boostKey=false,boostMouse=false,rollT=-1,rollDir=1,keyRoll=0,speed=10,camMode=0,gamePaused=false,bank=0,extra=0,cruise=false,aligning=false,tgt=3,foCount=0,orbitT=0,blend=0,kms=0,last=performance.now(),clock=0,started=false;
let travel=null,TUT=null,hudT=0,perfAcc=0,perfN=0,lastFps=60;
const yearMin=60,ZONE_R=900;
const player={hp:100,dead:false,deadT:0,lastHit:-99,fireCd:0,side:1,vel:V(0,0,0),nearDeath:false};
const enemies=[],bolts=[],fxs=[];
const D={phase:'alivio',phaseT:0,relaxDur:12,I:0,skill:1,cycles:0,wave:0,spawnCd:0,theme:'misto',hpStart:100,diedCycle:false,maxT:0,climax:false,lastSeed:0,lastDesc:'',fled:false};
const S={score:0,combo:1,maxCombo:1,kills:0,deaths:0,cyclesWon:0,start:0,zones:new Set(),scrap:0,scrapTotal:0};
const UP={casco:0,dano:0,cadencia:0,turbo:0,reparo:0};
const UPS=[
{k:'casco',n:'Casco reforçado',d:'+15 de casco máximo por nível',c:[6,10,16,24,34]},
{k:'dano',n:'Canhões calibrados',d:'+15% de dano por nível',c:[8,13,20,29,40]},
{k:'cadencia',n:'Cadência de tiro',d:'atira 12% mais rápido por nível',c:[8,13,20,29,40]},
{k:'turbo',n:'Turbo ampliado',d:'+4 de velocidade no turbo por nível',c:[5,8,12,17,24]},
{k:'reparo',n:'Reparo automático',d:'conserto começa antes e é mais rápido',c:[5,8,12,17,24]}];
const maxHp=()=>SH().hp+15*UP.casco;const SH=()=>SHIPS[store.ship]||SHIPS.patrulha;
const pickups=[];let shopOpen=false;
const STORE='patrulha-solar-v1';
const SHIPS={patrulha:{cost:0,hp:100,turn:1,dmg:1,cd:1,spd:10,boost:34,col:['#c7cbd6','#2f6f8a','#4fa3b8','#ffd27a','#2f6f8a'],wing:[1,1,1]},
interceptadora:{cost:30,hp:80,turn:1.3,dmg:0.9,cd:0.82,spd:12,boost:40,col:['#fff6d8','#3a7ad0','#8fd0c8','#f08a6a','#3a7ad0'],wing:[0.85,1,1.25]},
couracada:{cost:45,hp:140,turn:0.8,dmg:1.35,cd:1.12,spd:9,boost:30,col:['#c7cbd6','#6a8a4a','#7a86a8','#ffb347','#2e2a5a'],wing:[1.15,2,1.1]}};
const PERKS=[{k:'kit',c:[8,16,30]},{k:'ima',c:[6,12,24]}];
const STORE_DEF=()=>({best:0,top:[],cores:0,coresTotal:0,ships:['patrulha'],ship:'patrulha',zp:{},perks:{kit:0,ima:0},autoFire:true,zd:{}});
function loadStore(){let d=null;try{d=JSON.parse(PORTAL.getItem(STORE))}catch(e){}const s=Object.assign(STORE_DEF(),d&&typeof d==='object'?d:{});
if(!Array.isArray(s.top))s.top=[];if(!Array.isArray(s.ships))s.ships=['patrulha'];if(!s.ships.includes('patrulha'))s.ships.unshift('patrulha');s.ships=s.ships.filter(k=>SHIPS[k]);
s.zp=s.zp&&typeof s.zp==='object'?s.zp:{};s.perks=Object.assign({kit:0,ima:0},s.perks||{});s.cores=Math.max(0,+s.cores||0);if(!s.ships.includes(s.ship))s.ship='patrulha';return s}
let TESTZ=false;function saveStore(d){if(TESTZ)return;try{PORTAL.setItem(STORE,JSON.stringify(d))}catch(e){}}
let store=loadStore();
const modes=[T('cam0'),T('cam1'),T('cam2')];
let msgT=0;let bannerUntil=0;function msg(t,d=2.5){const w=bannerUntil-performance.now();if(t&&w>0){setTimeout(()=>msg(t,d),w);return}$('msg').textContent=t;msgT=d}

function setCam(m){camMode=m;$('mode').textContent=modes[m];$('mode').style.opacity='1';modeHide=clock+2.5;$('cockpit').style.display=m===2?'block':'none';body.visible=m!==2&&!player.dead}
function setGame(p){if(!started)return;if(p&&shopOpen){shopOpen=false;$('shop').style.display='none'}gamePaused=p;if(SND){try{p?SND.ctx.suspend():SND.ctx.resume()}catch(e){}}firing=false;boostMouse=false;boostKey=false;keyRoll=0;touchReset();$('pz').style.display=p?'flex':'none';if(!p){$('hangar').style.display='none';hangarFrom=''}if(p)renderPause();else wrap.focus();syncPlay()}
function syncPlay(){if(started&&!gamePaused&&!shopOpen&&!resOpen)PORTAL.gameplayStart();else PORTAL.gameplayStop()}
function enemiesNear(){return enemies.some(e=>!e.leaving&&e.g.position.distanceTo(ship.position)<ZONE_R)}
function setCruise(c){if(c&&enemiesNear()){msg(T('cruiseBlocked'));return}if(c&&!cruise)play('whoosh');cruise=c;flameMat.color.set(c?'#8fd0c8':'#ffb347')}
function nextTgt(){tgt=(tgt+1)%bodies.length}
/* núcleos (moeda salva) e liberação das zonas */
const UNLOCK_WINS=2;
function addCores(n){store.cores+=n;store.coresTotal=(store.coresTotal||0)+n;S.cores=(S.cores||0)+n;saveStore(store)}
const _zn=V(0,0,0);function nearZoneBody(z){z.b.m.getWorldPosition(_zn);return ship.position.distanceTo(_zn)<z.b.r*2.2+45}
/* chegada: para o cruzeiro e vira a nave de lado, com o planeta à frente e ao lado (não bate nele) */
let arrTurn=null;const _am4=new THREE.Matrix4();function arriveAt(z){setCruise(false);travel=null;msg(T('zoneArrive',BN(z.n),z.level),3.5);if(z.belt)return;z.b.m.getWorldPosition(_zn);const to=_zn.clone().sub(ship.position).normalize(),up=V(0,1,0).applyQuaternion(ship.quaternion);let tg=to.clone().cross(up);if(tg.lengthSq()<1e-4)tg=to.clone().cross(V(1,0,0));tg.normalize();const dd=ship.position.distanceTo(_zn),ang=Math.asin(Math.min(0.9,(z.b.r*1.8+10)/Math.max(1,dd)));const dir=tg.multiplyScalar(Math.sin(ang)).addScaledVector(to,Math.cos(ang)).normalize();_am4.lookAt(ship.position,ship.position.clone().add(dir),up);arrTurn={q:new THREE.Quaternion().setFromRotationMatrix(_am4),t:0}}
function zoneUnlocked(z){const i=ZONES.indexOf(z);if(i<=0||(store.lap||0)>0)return true;const pz=ZONES[i-1].id;return !!(store.zd&&store.zd[pz])||(store.zp[pz]||0)>=4}
function dominate(z){if(!z)return;setTimeout(()=>showZoneResult(z),2600);store.zd=store.zd||{};const i=ZONES.indexOf(z),nz=ZONES[i+1],was=!!nz&&zoneUnlocked(nz),first=!store.zd[z.id];store.zd[z.id]=1;const c=3*z.level;addCores(c);if(D.zRun)D.zRun.cores+=c;
D.zUnl=(nz&&!was&&zoneUnlocked(nz))?nz:null;if(ZONES.every(q=>store.zd[q.id])){store.lap=(store.lap||0)+1;store.zd={};D.lapRec=store.lap+1>(store.bestLap||1);if(D.lapRec)store.bestLap=store.lap+1;saveStore(store);D.zUnl=ZONES[0];D.lapUp=store.lap+1}}
function zoneWin(z){if(!z)return null;const i=ZONES.indexOf(z),nz=ZONES[i+1];const was=!!nz&&zoneUnlocked(nz);store.zp[z.id]=(store.zp[z.id]||0)+1;saveStore(store);return nz&&!was&&zoneUnlocked(nz)?nz:null}
/* V: viaja para a próxima zona (ou a escolhida no menu): aponta, entra em cruzeiro e sai dele na chegada */
function travelTo(z){if(!started||player.dead)return;if(travel&&!z){travel=null;setCruise(false);return}travel=null;
if(!z)z=suggestZone();if(!z){const i=ZONES.indexOf(D.zone);for(let k=1;k<ZONES.length;k++){const c=ZONES[(i+k)%ZONES.length];if(zoneUnlocked(c)&&c!==curZone){z=c;break}}if(!z){const nz=ZONES[i+1];msg(nz?T('needWins',UNLOCK_WINS,BN(D.zone.n),BN(nz.n)):T('alreadyThere'),3.5);play('deny');return}}if(!zoneUnlocked(z)){msg(T('lockedZone',BN(z.n)),3);play('deny');return}if(curZone===z){msg(T('alreadyThere'));return}
if(enemiesNear()){msg(T('cruiseBlocked'));play('deny');return}tgt=bodies.indexOf(z.b);aligning=false;travel={z,go:false};msg(T('travelTo',BN(z.n)),3);
if(TUT&&TUT.step===5&&TUT.shown)tutEnd(true)}

/* ---------- Som (Web Audio, tudo gerado em código) ---------- */
let SND=null,musT=0,alarmT=0;
function initAudio(){if(SND){try{if(!gamePaused&&SND.ctx.state!=='running')SND.ctx.resume()}catch(e){}return}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
try{const ctx=new AC();const master=ctx.createGain();master.gain.value=isMuted()?0:0.55;const comp=ctx.createDynamicsCompressor();master.connect(comp);comp.connect(ctx.destination);
const sfxG=ctx.createGain();sfxG.gain.value=0.9;sfxG.connect(master);const mus=ctx.createGain();mus.gain.value=0.45;mus.connect(master);
const L={};['pad','bass','kick','hat','arp'].forEach(k=>{L[k]=ctx.createGain();L[k].gain.value=0;L[k].connect(mus)});
const nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
const eo=ctx.createOscillator(),eo2=ctx.createOscillator(),ef=ctx.createBiquadFilter(),eg=ctx.createGain();eo.type='sawtooth';eo2.type='sawtooth';eo.frequency.value=50;eo2.frequency.value=50.7;ef.type='lowpass';ef.frequency.value=260;eg.gain.value=0;eo.connect(ef);eo2.connect(ef);ef.connect(eg);eg.connect(sfxG);eo.start();eo2.start();
SND={ctx,master,sfx:sfxG,L,noise:nb,eng:{eo,eo2,ef,eg},step:0,next:ctx.currentTime+0.1};
SND.timer=setInterval(scheduler,25)}catch(e){SND=null}}
function tone(type,f0,f1,dur,vol,dest,t0){if(!SND)return;const c=SND.ctx,t=t0||c.currentTime;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.006);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(dest||SND.sfx);o.start(t);o.stop(t+dur+0.03)}
function noiseHit(dur,vol,ft,f0,f1,dest,t0){if(!SND)return;const c=SND.ctx,t=t0||c.currentTime;const src=c.createBufferSource();src.buffer=SND.noise;const f=c.createBiquadFilter();f.type=ft;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);src.connect(f);f.connect(g);g.connect(dest||SND.sfx);src.start(t,Math.random()*0.4);src.stop(t+dur+0.03)}
const SFX={
pickup:()=>tone('sine',880,1320,0.07,0.04),
buy:()=>{const t=SND.ctx.currentTime;[392,523,784].forEach((f,i)=>tone('triangle',f,0,0.2,0.05,null,t+i*0.07))},
deny:()=>tone('square',220,160,0.15,0.03),
laser:()=>tone('square',1200,420,0.07,0.03),
elaser:()=>tone('sawtooth',380,160,0.14,0.028),
heavy:()=>{tone('sawtooth',240,60,0.45,0.09);noiseHit(0.3,0.08,'lowpass',3000,300)},
charge:d=>tone('sine',300,1100,d,0.05),
hit:()=>noiseHit(0.05,0.05,'highpass',3000),
clink:()=>tone('triangle',1900,1500,0.09,0.05),
shield:()=>tone('sine',900,1400,0.09,0.035),
hurt:()=>{tone('sine',150,50,0.25,0.2);noiseHit(0.18,0.12,'lowpass',1400,200)},
boom:sz=>{noiseHit(0.45+0.35*sz,Math.min(0.35,0.2*sz),'lowpass',2600,70);tone('sine',95,30,0.35+0.25*sz,0.22)},
contact:()=>{const t=SND.ctx.currentTime;tone('square',660,0,0.08,0.03,null,t);tone('square',880,0,0.1,0.03,null,t+0.11)},
clear:()=>{const t=SND.ctx.currentTime;[523,659,784,1047].forEach((f,i)=>tone('triangle',f,0,0.28,0.05,null,t+i*0.09))},
alarm:()=>{const t=SND.ctx.currentTime;tone('square',740,0,0.11,0.022,null,t);tone('square',560,0,0.11,0.022,null,t+0.14)},
whoosh:()=>noiseHit(1.1,0.12,'bandpass',300,3200)};
function play(n,a){if(!SND||isMuted())return;try{SFX[n](a)}catch(e){}}
const BPM=112,S16=60/BPM/4,mtof=m=>440*Math.pow(2,(m-69)/12);
const CHORDS=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],ROOTS=[45,41,36,43];
function scheduler(){if(!SND||SND.ctx.state!=='running')return;const c=SND.ctx;if(SND.next<c.currentTime)SND.next=c.currentTime+0.05;while(SND.next<c.currentTime+0.12){sched(SND.step,SND.next);SND.next+=S16;SND.step=(SND.step+1)%64}}
function sched(step,t){const L=SND.L,bar=Math.floor(step/16)%4,st=step%16,ch=CHORDS[bar];
if(st===0)ch.forEach(m=>{[0,0.08].forEach(dt=>{const o=SND.ctx.createOscillator(),g=SND.ctx.createGain();o.type='triangle';o.frequency.value=mtof(m)*(1+dt/100);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.03,t+0.4);g.gain.exponentialRampToValueAtTime(0.0001,t+S16*16);o.connect(g);g.connect(L.pad);o.start(t);o.stop(t+S16*16+0.05)})});
if(st%2===0){const m=ROOTS[bar]+(st%8===6?12:0);const o=SND.ctx.createOscillator(),f=SND.ctx.createBiquadFilter(),g=SND.ctx.createGain();o.type='sawtooth';o.frequency.value=mtof(m);f.type='lowpass';f.frequency.value=520;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.09,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+S16*1.7);o.connect(f);f.connect(g);g.connect(L.bass);o.start(t);o.stop(t+S16*1.8)}
if(st%4===0)tone('sine',140,45,0.18,0.35,L.kick,t);
if(st===4||st===12)noiseHit(0.12,0.12,'bandpass',1800,0,L.kick,t);
if(st%2===1)noiseHit(0.04,0.06,'highpass',7000,0,L.hat,t);
tone('square',mtof(ch[st%3]+(st%8<4?12:24)),0,S16*0.8,0.025,L.arp,t)}
function musicMix(){if(!SND)return;const L=SND.L,now=SND.ctx.currentTime;let m={pad:0.6,bass:0,kick:0,hat:0,arp:0};
if(started&&!player.dead){const I=D.I;if(D.phase==='alivio')m={pad:1,bass:0.25,kick:0,hat:0,arp:0};
else if(D.phase==='construcao')m={pad:0.7,bass:0.9,kick:I>0.2?1:0.6,hat:I>0.4?0.7:0.2,arp:0};
else m={pad:0.6,bass:1,kick:1,hat:1,arp:I>0.6?1:0.5};if(D.climax&&D.phase!=='alivio')m.arp=1}
else if(started&&player.dead)m={pad:0.5,bass:0,kick:0,hat:0,arp:0};
const base={pad:0.9,bass:0.7,kick:0.8,hat:0.45,arp:0.35};for(const k in m)L[k].gain.setTargetAtTime(m[k]*base[k],now,0.6);
const e=SND.eng,on=started&&!player.dead&&!gamePaused;e.eo.frequency.setTargetAtTime(cruise?95:45+speed*1.1,now,0.2);e.eo2.frequency.setTargetAtTime((cruise?95:45+speed*1.1)*1.012,now,0.2);e.eg.gain.setTargetAtTime(on?(cruise?0.05:0.035+(speed>20?0.02:0)):0,now,0.15)}
function isMuted(){return !!store.mute||PORTAL.isMuted()}
function applyVol(){if(SND)SND.master.gain.setTargetAtTime(isMuted()?0:0.55,SND.ctx.currentTime,0.05)}
function setMute(m){store.mute=m;saveStore(store);applyVol();if(gamePaused)renderPause()}
PORTAL.onMute(()=>{applyVol();if(gamePaused)renderPause()});

/* ---------- Entrada ---------- */
function ptr(e){const r=wrap.getBoundingClientRect();nx=((e.clientX-r.left)/r.width)*2-1;ny=((e.clientY-r.top)/r.height)*2-1;inside=true}
wrap.addEventListener('pointermove',e=>{if(e.pointerType==='touch'){joyMove(e);return}if(TOUCH&&e.pointerType==='mouse')setTouch(false);ptr(e)});
wrap.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;inside=false;firing=false;boostMouse=false});
wrap.addEventListener('contextmenu',e=>e.preventDefault());
wrap.addEventListener('pointerdown',e=>{initAudio();if(e.pointerType==='touch'){if(!TOUCH)setTouch(true);if(!e.target.closest('.layer,button'))joyStart(e);return}if(TOUCH&&e.pointerType==='mouse')setTouch(false);ptr(e);wrap.focus();if(!started||gamePaused||shopOpen)return;if(e.button===2)boostMouse=true;else firing=true});
window.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){joyEnd(e);return}if(e.button===2)boostMouse=false;else firing=false});
window.addEventListener('pointercancel',e=>{if(e.pointerType==='touch')joyEnd(e)});
window.addEventListener('blur',()=>{firing=false;boostMouse=false;boostKey=false;keyRoll=0;if(typeof touchReset==='function')touchReset()});
['touchend','click'].forEach(t=>window.addEventListener(t,()=>{if(SND&&!gamePaused&&SND.ctx.state!=='running'){try{SND.ctx.resume()}catch(e){}}},true));
let lastTap={k:'',t:0};
const BOOST_KEYS=['Space','ShiftLeft','ShiftRight'];
window.addEventListener('keydown',e=>{if(e.target&&(e.target.tagName==='SELECT'||e.target.tagName==='INPUT'))return;const c=e.code;
if(c==='Space'||c.startsWith('Arrow'))e.preventDefault();
if(BOOST_KEYS.includes(c)&&started&&!gamePaused&&!shopOpen)boostKey=true;
if(e.repeat)return;initAudio();
if(resOpen){if(c==='Enter')closeZoneResult();return}
if(shopOpen){if(c==='KeyU'||c==='KeyP')setShop(false);else{const m=/^(Digit|Numpad)([1-5])$/.exec(c);if(m)buy(+m[2]-1)}return}
if(c==='KeyP'){if(started)setGame(!gamePaused);return}
if(!started||gamePaused)return;
if(c==='KeyQ')setCam((camMode+1)%3);
if(c==='KeyA'||c==='KeyD'){const now=performance.now();if(lastTap.k===c&&now-lastTap.t<300&&rollT<0){rollT=0;rollDir=c==='KeyA'?-1:1}lastTap={k:c,t:now};keyRoll=c==='KeyA'?1:-1}
if(c==='KeyM')setMute(!store.mute);if(c==='KeyU')setShop(true);if(c==='KeyV')travelTo();
if(c==='KeyC'){travel=null;setCruise(!cruise)}if(c==='KeyT')nextTgt();if(c==='KeyG')aligning=true;if(c==='KeyI')toggleDev()});
window.addEventListener('keyup',e=>{const c=e.code;if(BOOST_KEYS.includes(c))boostKey=false;if(c==='KeyA'||c==='KeyD')keyRoll=0});
['bpause','bskip'].forEach(id=>$(id).addEventListener('pointerdown',e=>e.stopPropagation()));
$('bpause').onclick=()=>{initAudio();setGame(!gamePaused)};$('bskip').onclick=()=>{tutSkip();wrap.focus()};
function toggleDev(){const d=$('dev');d.style.display=d.style.display==='block'?'none':'block'}

/* ---------- Órbitas ---------- */
const qa=new THREE.Quaternion(),tmp=V(0,0,0),tmp2=V(0,0,0),wp=V(0,0,0),mtx=new THREE.Matrix4(),qt=new THREE.Quaternion(),UPY=V(0,1,0);
function orbits(dt){orbitT+=dt/(yearMin*60);P.forEach(p=>{p.pv.rotation.y=orbitT*Math.PI*2/p.y+p.ph;p.m.rotation.y+=dt*0.3;if(p.moonPivot)p.moonPivot.rotation.y=orbitT*Math.PI*2*13.4});belt.rotation.y=orbitT*Math.PI*2/4.6;sun.rotation.y+=dt*0.02;uni.updateMatrixWorld(true)}
orbits(0);
function earthPos(out){return EARTH.m.getWorldPosition(out)}
function placeNearEarth(){earthPos(wp);ship.position.copy(wp).add(V(0,4,40));ship.quaternion.set(0,0,0,1);trails.forEach(t=>t.init=false)}
placeNearEarth();
/* ---------- Zonas de combate ---------- */
const beltMark=new THREE.Object3D();scene.add(beltMark);bodies.push({n:'CINTURÃO',m:beltMark,r:0,virt:true});
function updateBeltMark(){const sx=ship.position.x-uni.position.x,sz=ship.position.z-uni.position.z,a=Math.atan2(sz,sx);beltMark.position.set(uni.position.x+Math.cos(a)*2750,uni.position.y,uni.position.z+Math.sin(a)*2750);beltMark.updateMatrixWorld(true)}
const bodyBy=n=>bodies.find(b=>b.n===n);
const ZONES=[
{id:1,n:'TERRA',body:'TERRA',R:900,level:1,base:5,themes:['enxame','duelo','misto']},
{id:2,n:'MARTE',body:'MARTE',R:700,level:2,base:8,themes:['duelo','duelo','misto']},
{id:3,n:'VÊNUS',body:'VÊNUS',R:800,level:3,base:10,themes:['cerco','misto','cerco','duelo']},
{id:4,n:'CINTURÃO',belt:true,level:4,base:12,themes:['emboscada','emboscada','misto','enxame']},
{id:5,n:'JÚPITER',body:'JÚPITER',R:1500,level:5,base:14,themes:['cerco','emboscada','duelo','misto']}];
ZONES.forEach(z=>{z.b=z.body?bodyBy(z.body):bodyBy('CINTURÃO');z.lv0=z.level;Object.defineProperty(z,'level',{get(){return z.lv0+(store.lap||0)}})});
/* próxima zona sugerida: a primeira da ordem ainda não dominada nesta volta */
function suggestZone(){if(!D.zone)return null;const q=ZONES.find(c=>zoneUnlocked(c)&&!(store.zd&&store.zd[c.id]));if(!q||q===D.zone)return null;return (store.zd&&store.zd[D.zone.id])||ZONES.indexOf(q)<ZONES.indexOf(D.zone)?q:null}
const zv=V(0,0,0);let curZone=null;const zoneCycles={};
function zoneAt(pos){for(const z of ZONES){if(!zoneUnlocked(z))continue;if(z.belt){zv.copy(pos).sub(uni.position);const rr=Math.hypot(zv.x,zv.z);if(rr>2150&&rr<3350&&Math.abs(zv.y)<220)return z}else{z.b.m.getWorldPosition(zv);if(pos.distanceTo(zv)<z.R)return z}}return null}
function placeNear(z){if(z.belt){updateBeltMark();ship.position.copy(beltMark.position).add(V(0,30,0))}else{z.b.m.getWorldPosition(wp);ship.position.copy(wp).add(V(0,4,z.b.r+34))}ship.quaternion.set(0,0,0,1);trails.forEach(t=>t.init=false)}


/* ---------- Efeitos ---------- */
const boltGeo=new THREE.BoxGeometry(0.14,0.14,2.4),boltGeoH=new THREE.BoxGeometry(0.45,0.45,4.2);
function spawnBolt(pos,dir,spd,dmg,mine,heavy){const m=new THREE.Mesh(heavy?boltGeoH:boltGeo,bm(mine?'#ffd27a':heavy?'#f08a6a':'#c06aa0'));m.position.copy(pos);m.lookAt(tmp.copy(pos).add(dir));act.add(m);bolts.push({m,vel:dir.clone().multiplyScalar(spd),life:mine?1.3:2.4,dmg,mine,heavy:!!heavy,prev:pos.clone()})}
function explode(pos,n,scale){const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*3),v=[];const cols=['#fff6d8','#ffd27a','#ffb347','#f08a6a','#c06aa0'].map(hex);for(let i=0;i<n;i++){const d=V(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).normalize().multiplyScalar((4+Math.random()*14)*scale);v.push(d);const col=cols[Math.floor(Math.random()*cols.length)];c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}
g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({size:3,sizeAttenuation:false,vertexColors:true,transparent:true}));pts.position.copy(pos);pts.frustumCulled=false;act.add(pts);fxs.push({pts,v,life:0.9,max:0.9})}

/* ---------- Diretor de intensidade ---------- */
const MAX_ALIVE=12,PEAK=0.8,FADE=0.5;
const zid=()=>D.zone?D.zone.id:1,eff=()=>D.cycles+(D.zone?D.zone.level-1:0);
const lapF=()=>0.25*Math.log(1+(store.lap||0));/* dificuldade da volta: sobe sempre, cada vez mais devagar */
const baseBudget=()=>(D.zone?D.zone.base:5)+10*lapF()+1.5*Math.min(D.cycles,6);
const tier=()=>Math.max(1,Math.min(5,1+Math.round((D.skill-0.7)/0.3*2)));
function activeCost(){return enemies.reduce((s,e)=>s+(e.leaving?0:e.A.cost),0)}
const THEMES={enxame:{drone:6,batedor:2},duelo:{caca:5,batedor:1,drone:1},misto:{drone:2,batedor:3,caca:2,atirador:1},cerco:{atirador:3,tanque:2,drone:2},emboscada:{batedor:3,drone:3,caca:2,atirador:1}};
const HINT={atirador:T('hint_atirador'),tanque:T('hint_tanque'),elite:T('hint_elite')};
const seen={};
function composeWave(theme,budget,r){const w=THEMES[theme];const list=[];let b=budget,guard=0;
while(b>=1&&guard++<12){const opts=Object.keys(w).filter(k=>eff()>=UNLOCK[k]&&ARCH[k].cost<=b);if(!opts.length)break;let tot=opts.reduce((s,k)=>s+w[k],0),x=r()*tot,ch=opts[0];for(const k of opts){x-=w[k];if(x<=0){ch=k;break}}list.push(ch);b-=ARCH[ch].cost}return list}
function spawnWave(forced){let wr,list;if(forced){D.wave++;wr=rng(hashSeed(zid(),D.cycles,D.wave));list=forced}else{const forceElite=D.climax&&eff()>=3&&!D.eliteDone;const room=Math.min(8,D.target-activeCost()-(forceElite?ARCH.elite.cost:0));if((room<1&&!forceElite)||enemies.length>=MAX_ALIVE)return;D.wave++;wr=rng(hashSeed(zid(),D.cycles,D.wave));list=room>=1?composeWave(D.theme,room,wr):[];if(forceElite){list.unshift('elite');D.eliteDone=true}if(!list.length)return}
const fwd=V(0,0,-1).applyQuaternion(ship.quaternion);const amb=D.theme==='emboscada';let base;if(amb){base=V(wr()<0.5?-1:1,0,0).applyQuaternion(ship.quaternion).addScaledVector(fwd,0.3);base.y+=(wr()-0.5)*0.5;base.normalize()}else{base=fwd.clone();base.applyAxisAngle(UPY,(wr()-0.5)*2.4);base.y+=(wr()-0.5)*0.6;base.normalize()}
const zb=D.zone&&!D.zone.belt&&D.zone.b;let pc=null;if(zb&&!amb){pc=zb.m.getWorldPosition(V(0,0,0));if(pc.distanceTo(ship.position)<zb.r*8+260){const toP=pc.clone().sub(ship.position).normalize();base=toP.multiplyScalar(0.7).addScaledVector(fwd,0.3);base.applyAxisAngle(UPY,(wr()-0.5)*0.8);base.y+=(wr()-0.5)*0.3;base.normalize()}else pc=null}
const center=ship.position.clone().addScaledVector(base,amb?55+wr()*15:85+wr()*25);if(pc){const dc=center.distanceTo(pc),minD=Math.max(zb.r+28,zb.r*1.5);if(dc<minD)center.copy(pc).addScaledVector(center.clone().sub(pc).normalize(),minD)}let hint='';
list.forEach((type,i)=>{if(enemies.length>=MAX_ALIVE)return;const seed=hashSeed(zid(),D.cycles,D.wave,i);const A=ARCH[type],t=tier();const ship3=buildEnemy(type,seed);
ship3.g.position.copy(center).add(V((wr()-0.5)*24,(wr()-0.5)*12,(wr()-0.5)*24));ship3.g.lookAt(ship.position);ship3.g.rotateY(Math.PI);
act.add(ship3.g);const hp=A.hp*(1+0.1*(t-1))*(1+lapF());enemies.push({...ship3,type,A,seed,hp,maxHp:hp,shield:A.shield||0,shieldMax:A.shield||0,shieldT:-99,mode:'duelo',modeT:0,cd:1+wr()*1.5,charge:-1,state:'ataque',st:0,off:V(wr()-0.5,wr()-0.5,wr()-0.5).normalize(),tier:t,leaving:false});
if(type==='elite'&&D.climax){const eb=enemies[enemies.length-1];eb.boss=true;eb.g.scale.multiplyScalar(1.6);eb.radius*=1.6;eb.hp*=2.5;eb.maxHp=eb.hp;eb.shield*=2;eb.shieldMax=eb.shield;hint=T('bossIn')}
if(!seen[type]&&HINT[type]&&!hint){seen[type]=1;hint=HINT[type]}
D.lastSeed=seed;D.lastDesc=A.name+' · '+ship3.desc});
if(hint)msg(hint,4.5);else if(amb)msg(T('ambush'),2.5);else msg(list.length>2?T('contactN',list.length):T('contact'),2);play('contact')}
function setPhase(p){D.phase=p;D.phaseT=0;if(p==='construcao'||p==='alivio')D.plan=null;if(p==='construcao'){D.hpStart=player.hp;D.diedCycle=false;D.maxT=0;D.eliteDone=false;D.climax=D.cycles>0&&(D.cycles+1)%4===0;const r=rng(hashSeed(zid(),D.cycles,999));const zt=D.zone?D.zone.themes:['enxame','duelo','misto'];D.theme=pick(r,zid()===1&&eff()>=1?zt.concat(['cerco']):zt);D.spawnCd=0;msg(D.climax?T('bossWave'):T('waveStart',(D.cycles%4)+1),3)}
if(p==='alivio'){D.relaxDur=9+Math.random()*4}}
function endCycle(){if(!(D.climax&&D.diedCycle))D.cycles++;if(D.zone)zoneCycles[D.zone.id]=D.cycles;if(!D.diedCycle){if(D.climax)dominate(D.zone);const lost=D.hpStart-player.hp;if(lost<30)D.skill=Math.min(1.3,D.skill+0.05);const bonus=500*(D.zone?D.zone.level:1);S.score+=bonus;S.cyclesWon++;const sb=5*(D.zone?D.zone.level:1);S.scrap+=sb;S.scrapTotal+=sb;const cr=D.zone?D.zone.level:1;addCores(cr);const unl=zoneWin(D.zone);const st=missionStars();if(D.zRun){D.zRun.stars+=st;D.zRun.cores+=cr}banner(st,fmt(bonus),sb,cr);if(unl)setTimeout(()=>{if(started)msg(TT('unlocked',BN(unl.n)),4.5)},3000);play('clear');PORTAL.happytime()}if(D.maxT>10)D.skill=Math.max(0.7,D.skill-0.1);setPhase('alivio');tutCycle()}
function enterZone(z){if(D.zone)zoneCycles[D.zone.id]=D.cycles;enemies.forEach(e=>{e.leaving=true;e.charge=-1;if(e.aimLine)e.aimLine.visible=false});D.zone=z;D.cycles=zoneCycles[z.id]||0;D.I=0;setPhase('alivio');D.relaxDur=8;S.zones.add(z.n)}
function director(dt){const inZone=!!curZone&&curZone===D.zone&&!cruise&&!player.dead;
const engaged=enemies.some(e=>!e.leaving&&e.g.position.distanceTo(ship.position)<110);
if(!engaged)D.I=Math.max(0,D.I-0.1*dt);if(D.I>=1)D.maxT+=dt;D.phaseT+=dt;D.spawnCd-=dt;
D.target=baseBudget()*D.skill*(D.climax?1.5:1);
if(TUT&&TUT.step<3){D.phaseT=0;return}
if(!inZone){if(enemies.length&&!D.fled){enemies.forEach(e=>e.leaving=true);D.fled=true}return}
D.fled=false;
if(D.phase==='alivio'){if(D.phaseT>=D.relaxDur)setPhase('construcao')}
else if(D.phase==='construcao'){if(!D.plan)planMission();const alive=enemies.filter(e=>!e.leaving&&!e.dummy).length;if(D.plan.length&&(D.spawnCd<=0||alive<=1)){spawnWave(D.plan.splice(0,Math.ceil(D.mTotal/2)));D.spawnCd=12}if(!D.plan.length){D.plan=null;setPhase('fim')}}
else if(D.phase==='pico'){if(D.spawnCd<=0){spawnWave();D.spawnCd=6}if(D.phaseT>=4)setPhase('fim')}
else if(D.phase==='fim'){const alive=enemies.filter(e=>!e.leaving&&!e.dummy).length;if(alive===0)endCycle();else if(D.phaseT>90){enemies.forEach(e=>e.leaving=true);endCycle()}}}

/* ---------- Combate ---------- */
function damagePlayer(d){if(player.dead)return;shake(Math.min(0.9,0.25+d/40));player.hp-=d;player.lastHit=clock;D.I=Math.min(1,D.I+d/100);S.combo=1;play('hurt');
if(player.hp<0.25*maxHp()&&!player.nearDeath){player.nearDeath=true;D.I=Math.min(1,D.I+0.3)}if(player.hp<=0)killPlayer()}
function killPlayer(){travel=null;player.hp=0;player.dead=true;player.deadT=2.5;body.visible=false;explode(ship.position,60,1.4);play('boom',2.2);S.deaths++;S.combo=1;D.diedCycle=true;D.skill=Math.max(0.7,D.skill-0.1);
enemies.forEach(e=>{e.leaving=true;e.charge=-1;if(e.aimLine)e.aimLine.visible=false});bolts.forEach(b=>act.remove(b.m));bolts.length=0;msg(T('destroyed'),2.5)}
function respawn(){player.dead=false;player.hp=maxHp();player.nearDeath=false;placeNear(D.zone||ZONES[0]);body.visible=camMode!==2;speed=10;setCruise(false);D.I=0;setPhase('alivio');D.relaxDur=12;msg(T('backZone',BN((D.zone||ZONES[0]).n)),3)}
function removeEnemy(e){act.remove(e.g);(e.own||[]).forEach(g=>g.dispose());if(e.shieldMesh)e.shieldMesh.geometry.dispose();if(e.aimLine){scene.remove(e.aimLine);e.aimLine.geometry.dispose()}const i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1)}
function killEnemy(e,byPlayer){if(!e.dummy&&D.mTotal&&D.phase!=='alivio')D.mKills=Math.min(D.mTotal,(D.mKills||0)+1);if(e.dummy&&TUT&&TUT.step===1)tutNext();explode(e.g.position,Math.round(36+e.A.size*18),e.A.size*1.5);if(e.g.position.distanceTo(ship.position)<60)shake(0.25+0.1*e.A.size);play('boom',e.A.size);removeEnemy(e);
if(byPlayer){dropScrap(e.g.position,Math.round(e.A.cost*(1+0.5*((D.zone?D.zone.level:1)-1))));const pts=Math.round(e.A.cost*100*S.combo);S.score+=pts;S.kills++;pops.push({p:e.g.position.clone(),s:'+'+fmt(pts),t:0.9,c:e.A.cost>=4?'#ffd27a':'#fff6d8'});S.combo=Math.min(2,Math.round((S.combo+0.1)*10)/10);S.maxCombo=Math.max(S.maxCombo,S.combo);if(e.A.elite)addCores(2);
if(e.g.position.distanceTo(ship.position)<40)D.I=Math.min(1,D.I+0.05);if(e.A.cost>=6)msg(T('bigKill',T('a_'+e.type),fmt(pts)),2.5)}}
function segHit(a,b,c,r){tmp2.subVectors(b,a);const l2=tmp2.lengthSq();let t=l2?tmp.subVectors(c,a).dot(tmp2)/l2:0;t=Math.max(0,Math.min(1,t));tmp.copy(a).addScaledVector(tmp2,t);return tmp.distanceToSquared(c)<r*r}
const side=V(0,0,0);
function updateEnemies(dt){const pp=ship.position;const mercy=player.hp<0.2*maxHp()?0.06:0;
for(const e of enemies.slice()){if(e.flashT>0){e.flashT-=dt;if(e.flashT<=0&&e.hull)e.hull.material=ENEMY_MAT}const g=e.g,pos=g.position,d=pos.distanceTo(pp);e.st+=dt;e.modeT+=dt;
if(e.A.elite&&e.modeT>7&&e.charge<0){e.modeT=0;e.mode=e.mode==='duelo'?'distancia':'duelo';e.state='ataque'}
const beh=e.A.elite?(e.mode==='duelo'?'caca':'atirador'):e.type;let slow=1;
if(e.dummy&&!e.leaving){tmp.copy(pp).add(e.anchor).addScaledVector(e.off,5*Math.sin(clock*0.8));slow=Math.min(2.5,0.7+pos.distanceTo(tmp)/15)}
else if(e.leaving){tmp.copy(pos).sub(pp).normalize().multiplyScalar(80).add(pos)}
else if(beh==='drone'){tmp.copy(pp).addScaledVector(e.off,7);if(d<10)slow=0.4}
else if(beh==='batedor'){if(e.state==='ataque'&&d<12){e.state='fuga';e.st=0}if(e.state==='fuga'&&e.st>2.5)e.state='ataque';
 if(e.state==='fuga'){tmp.copy(pos).addScaledVector(V(0,0,-1).applyQuaternion(g.quaternion),40).addScaledVector(e.off,15)}else tmp.copy(pp).addScaledVector(player.vel,d/40)}
else if(beh==='atirador'){if(d<80)tmp.copy(pos).sub(pp).normalize().multiplyScalar(40).add(pos).addScaledVector(e.off,20);else if(d>125)tmp.copy(pp).addScaledVector(e.off,30);else{side.subVectors(pos,pp).cross(UPY).normalize();tmp.copy(pos).addScaledVector(side,e.off.x>0?30:-30)}if(e.charge>=0)slow=0.15}
else if(beh==='tanque'){tmp.copy(pp).addScaledVector(e.off,45);if(d<55)slow=0.15}
else{if(e.state==='ataque'&&d<18){e.state='fuga';e.st=0}if(e.state==='fuga'&&e.st>1.6)e.state='ataque';
 if(e.state==='fuga'){tmp.copy(pos).sub(pp).normalize().multiplyScalar(30).add(pos).addScaledVector(e.off,25)}else tmp.copy(pp).addScaledVector(player.vel,d/50).addScaledVector(e.off,d>40?10:3)}
mtx.lookAt(pos,tmp,UPY);qt.setFromRotationMatrix(mtx);const ang=g.quaternion.angleTo(qt);if(ang>1e-4)g.quaternion.slerp(qt,Math.min(1,e.A.turn*dt/ang));
const fwd=V(0,0,-1).applyQuaternion(g.quaternion);pos.addScaledVector(fwd,e.A.speed*(e.leaving?1.6:1)*slow*dt);
for(const o of enemies){if(o!==e){const dd=pos.distanceTo(o.g.position),minD=(e.radius+o.radius)*0.9;if(dd<minD&&dd>0.01)pos.addScaledVector(tmp.subVectors(pos,o.g.position).normalize(),(minD-dd)*dt*2)}}
if(!e.leaving&&!e.dummy){if(e.A.cost>=4||e.boss){const keep=e.radius+(e.boss?14:8);if(d<keep&&d>0.01)pos.addScaledVector(tmp.subVectors(pos,pp).normalize(),(keep-d)*Math.min(1,dt*4))}const dc=pos.distanceTo(cam.position),kc=e.radius+3;if(dc<kc&&dc>0.01)pos.addScaledVector(tmp.subVectors(pos,cam.position).normalize(),kc-dc)}
if(e.shieldMax){if(clock-e.shieldT>3)e.shield=Math.min(e.shieldMax,e.shield+10*dt);e.shieldMesh.visible=e.shield>1;e.shieldMesh.material.opacity=0.15+0.35*e.shield/e.shieldMax;e.shieldMesh.rotation.y+=dt*0.8}
if(e.leaving){if(e.aimLine)e.aimLine.visible=false;if(d>420)removeEnemy(e);continue}
if(e.dummy)continue;
if(!player.dead&&d<e.radius+1.8){if(e.A.cost>=6){damagePlayer(15);e.hp-=20;ship.position.copy(pos).addScaledVector(tmp.subVectors(pp,pos).normalize(),e.radius+2.2);if(e.hp<=0)killEnemy(e,false)}else{damagePlayer(10);killEnemy(e,false)}continue}
const heavyNow=!!(e.A.heavy||(e.A.elite&&e.mode==='distancia')),chargeDur=heavyNow?(e.A.elite?0.6:e.A.charge):e.A.charge,turret=e.A.turret||heavyNow,range=heavyNow?150:e.A.range;
e.cd-=dt;tmp.subVectors(pp,pos).normalize();const aim=fwd.angleTo(tmp);
if(e.charge>=0){e.charge+=dt;e.gunMat.color.set(Math.floor(e.charge*14)%2?'#fff6d8':(e.A.elite?'#ffd27a':'#c06aa0'));
 if(e.aimLine&&heavyNow){e.tips[0].getWorldPosition(wp);const a=e.aimLine.geometry.attributes.position.array;a[0]=wp.x;a[1]=wp.y;a[2]=wp.z;a[3]=pp.x;a[4]=pp.y;a[5]=pp.z;e.aimLine.geometry.attributes.position.needsUpdate=true;e.aimLine.visible=e.charge>chargeDur*0.6||Math.floor(e.charge*16)%2===0}
 if(e.charge>chargeDur){e.charge=-1;e.gunMat.color.set(e.A.elite?'#ffd27a':'#c06aa0');if(e.aimLine)e.aimLine.visible=false;e.cd=e.A.fireCd*(heavyNow&&e.A.elite?2:1)*(1-0.08*(e.tier-1))*(0.8+Math.random()*0.4);
  const spd=heavyNow&&e.A.elite?100:e.A.bolt,dmg=heavyNow&&e.A.elite?12:e.A.dmg;
  e.tips.forEach((tip,ti)=>{if(heavyNow&&ti>0)return;tip.getWorldPosition(wp);const lead=tmp2.copy(pp).addScaledVector(player.vel,d/spd);const dir=lead.sub(wp).normalize();const spread=heavyNow?0.012+mercy*0.5:0.05+mercy-0.006*(e.tier-1)+(e.A.armor?0.03:0);dir.x+=(Math.random()-0.5)*spread*2;dir.y+=(Math.random()-0.5)*spread*2;dir.z+=(Math.random()-0.5)*spread*2;dir.normalize();spawnBolt(wp,dir,spd,dmg,false,heavyNow)});
  if(d<220)play(heavyNow?'heavy':'elaser')}}
else if(e.cd<=0&&d<range&&(turret||aim<0.35)&&!player.dead){e.charge=0;if(heavyNow&&d<240)play('charge',chargeDur)}}}
function updateBolts(dt){for(const b of bolts.slice()){b.prev.copy(b.m.position);b.m.position.addScaledVector(b.vel,dt);b.life-=dt;let hit=false;
if(b.mine){for(const e of enemies){if(!e.leaving&&segHit(b.prev,b.m.position,e.g.position,e.radius)){let dmg=b.dmg;
 if(e.A.armor){const ef=V(0,0,-1).applyQuaternion(e.g.quaternion);if(ef.dot(tmp2.copy(b.vel).normalize())<-0.4){dmg*=0.3;play('clink')}else play('hit')}
 else if(e.shield>1){const sh=Math.min(e.shield,dmg);e.shield-=sh;dmg-=sh;play('shield')}else play('hit');
 if(e.shieldMax)e.shieldT=clock;e.hp-=dmg;hit=true;hitFlash(e);hitMarkT=0.14;if(e.hp<=0){killEnemy(e,true);hitMarkT=0.3;hitKill=true}break}}}
else if(!player.dead&&segHit(b.prev,b.m.position,ship.position,b.heavy?2.3:1.8)){damagePlayer(b.dmg);hit=true}
if(hit||b.life<=0){act.remove(b.m);bolts.splice(bolts.indexOf(b),1)}}}
function updateFx(dt){for(const f of fxs.slice()){f.life-=dt;const a=f.pts.geometry.attributes.position;for(let i=0;i<f.v.length;i++){a.array[i*3]+=f.v[i].x*dt;a.array[i*3+1]+=f.v[i].y*dt;a.array[i*3+2]+=f.v[i].z*dt}a.needsUpdate=true;f.pts.material.opacity=Math.max(0,f.life/f.max);
if(f.life<=0){act.remove(f.pts);f.pts.geometry.dispose();f.pts.material.dispose();fxs.splice(fxs.indexOf(f),1)}}}

/* ---------- Sucata e oficina ---------- */
const scrapGeo=new THREE.OctahedronGeometry(0.55,0),scrapMat=new THREE.MeshBasicMaterial({color:'#8fd0c8'});
function dropScrap(pos,val){const n=Math.min(4,Math.max(1,Math.ceil(val/2)));let left=val;for(let i=0;i<n;i++){const v=i===n-1?left:Math.max(1,Math.floor(val/n));left-=v;if(v<=0)break;const m=new THREE.Mesh(scrapGeo,scrapMat);m.position.copy(pos);act.add(m);pickups.push({m,val:v,life:25,vel:V(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).multiplyScalar(8)})}}
function updatePickups(dt){for(const k of pickups.slice()){k.life-=dt;k.m.rotation.y+=dt*3;k.m.rotation.x+=dt*2;k.vel.multiplyScalar(Math.exp(-dt*1.5));const d=k.m.position.distanceTo(ship.position);
if(!player.dead&&d<12+6*store.perks.ima){tmp.subVectors(ship.position,k.m.position).normalize();k.vel.addScaledVector(tmp,60*dt)}k.m.position.addScaledVector(k.vel,dt);k.m.visible=k.life>5||Math.floor(k.life*6)%2===0;
if(!player.dead&&d<2.6){S.scrap+=k.val;S.scrapTotal+=k.val;play('pickup');act.remove(k.m);pickups.splice(pickups.indexOf(k),1)}else if(k.life<=0){act.remove(k.m);pickups.splice(pickups.indexOf(k),1)}}}
function canShop(){return started&&!player.dead&&(D.phase==='alivio'||!curZone)&&!enemies.some(e=>!e.leaving&&e.g.position.distanceTo(ship.position)<400)}
function renderShop(note,ok){$('shopScrap').textContent=T('scrapLabel',fmt(S.scrap));$('shopMsg').textContent=note||'';$('shopMsg').style.color=ok?'#8fd0c8':'#f08a6a';
$('shopList').innerHTML=UPS.map((u,i)=>{const lv=UP[u.k],max=lv>=u.c.length,cost=max?0:u.c[lv];return '<div class="shoprow"><div><b>'+(i+1)+'. '+T('up_'+u.k)+'</b><small>'+T('upd_'+u.k)+'</small><span class="pips">'+'■'.repeat(lv)+'□'.repeat(u.c.length-lv)+'</span></div><button data-i="'+i+'" class="'+(max||S.scrap<cost?'no':'')+'">'+(max?T('complete'):T('buy',cost))+'</button></div>'}).join('');
$('shopList').querySelectorAll('button').forEach(b=>b.onclick=()=>buy(+b.dataset.i))}
function buy(i){const u=UPS[i];if(!u)return;const lv=UP[u.k];if(lv>=u.c.length){renderShop(T('maxed'));return}const cost=u.c[lv];if(S.scrap<cost){play('deny');renderShop(T('need',fmt(cost-S.scrap)));return}
S.scrap-=cost;UP[u.k]++;if(u.k==='casco')player.hp+=15;play('buy');renderShop(T('bought',T('up_'+u.k),UP[u.k]),true)}
function setShop(o){if(o&&!canShop()){msg(T('shopOnly'),2.5);play('deny');return}shopOpen=o;firing=false;boostMouse=false;boostKey=false;keyRoll=0;touchReset();$('shop').style.display=o?'flex':'none';if(o){renderShop();if(TUT&&TUT.step===4)tutNext()}else wrap.focus();syncPlay()}
$('bshopclose').onclick=()=>setShop(false);

/* ---------- Atualização principal ---------- */
const prevPos=V(0,0,0);let wasInZone=true;
function update(dt,now){clock+=dt;orbits(dt);
if(player.dead){player.deadT-=dt;if(player.deadT<=0)respawn()}
if(TOUCH){const kk=1-Math.exp(-dt*(joy.id!==null?16:5));nx+=(joy.tx-nx)*kk;ny+=(joy.ty-ny)*kk;inside=true}const dz=v=>Math.abs(v)<0.08?0:(v-Math.sign(v)*0.08)/0.92;const steer=inside&&!player.dead&&!travel;const sx=steer?dz(nx):0,sy=steer?dz(ny):0;tutUpdate(dt,sx,sy);const turn=cruise?0.6:1;
qa.setFromAxisAngle(UPY,-sx*1.5*turn*SH().turn*dt);ship.quaternion.multiply(qa);
qa.setFromAxisAngle(V(1,0,0),-sy*1.1*turn*SH().turn*dt);ship.quaternion.multiply(qa);
if(keyRoll){qa.setFromAxisAngle(V(0,0,1),keyRoll*2*dt);ship.quaternion.multiply(qa)}
const tb=bodies[tgt];tb.m.getWorldPosition(wp);
if(aligning){const up=V(0,1,0).applyQuaternion(ship.quaternion);mtx.lookAt(ship.position,wp,up);qt.setFromRotationMatrix(mtx);ship.quaternion.slerp(qt,1-Math.exp(-dt*2.5));if(ship.quaternion.angleTo(qt)<0.01)aligning=false}
if(travel){if(travel.z.belt)updateBeltMark();travel.z.b.m.getWorldPosition(wp);const up=V(0,1,0).applyQuaternion(ship.quaternion);mtx.lookAt(ship.position,wp,up);qt.setFromRotationMatrix(mtx);ship.quaternion.slerp(qt,1-Math.exp(-dt*2.5));if(!travel.go&&ship.quaternion.angleTo(qt)<0.05){travel.go=true;setCruise(true);if(!cruise)travel=null}}
updateBeltMark();let nd=1e12,near='';for(const b of bodies){if(b.virt)continue;b.m.getWorldPosition(tmp);const d=ship.position.distanceTo(tmp)-b.r;if(d<nd){nd=d;near=b.n}}
const boost=(boostKey||boostMouse||touchBoost)&&!cruise;const target=player.dead?0:cruise?Math.max(3,Math.min(6000,0.35*nd)):(boost?SH().boost+4*UP.turbo:SH().spd);
speed+=(target-speed)*(1-Math.exp(-dt*(cruise?1.5:3)));
blend+=((cruise?1:0)-blend)*(1-Math.exp(-dt*1.6));if(Math.abs(blend-(cruise?1:0))<0.002)blend=cruise?1:0;
kms=speed*Math.exp(Math.log(SHIPKM)*(1-blend)+Math.log(KMU)*blend);
const fwd=V(0,0,-1).applyQuaternion(ship.quaternion),up=V(0,1,0).applyQuaternion(ship.quaternion);
prevPos.copy(ship.position);ship.position.addScaledVector(fwd,speed*dt);player.vel.copy(fwd).multiplyScalar(speed);
for(const b of bodies){if(b.virt)continue;b.m.getWorldPosition(tmp);const d=ship.position.distanceTo(tmp),min=b.r+1.6;if(d<min){wp.copy(ship.position).sub(tmp).normalize();ship.position.copy(tmp).addScaledVector(wp,min)}}
const z=zoneAt(ship.position);if(z!==curZone&&!player.dead){if(z){if(z!==D.zone)enterZone(z);const arrived=!!travel&&travel.z===z&&(z.belt||nearZoneBody(z));if(cruise&&(travel?arrived:!z.belt)){arriveAt(z)}else if(cruise){if(!travel)msg(T('beltCruise'),4)}else msg(T('zoneIn',BN(z.n),z.level),3)}else if(!cruise){msg(T('zoneOut'),3);if(D.zone)tgt=bodies.indexOf(D.zone.b)}curZone=z}
if(travel&&cruise&&curZone&&travel.z===curZone&&!curZone.belt&&nearZoneBody(curZone))arriveAt(curZone);
if(arrTurn){arrTurn.t+=dt;ship.quaternion.slerp(arrTurn.q,1-Math.exp(-dt*2.2));if(arrTurn.t>1.8)arrTurn=null}
/* origem flutuante */
if(ship.position.length()>500){const off=ship.position.clone();uni.position.sub(off);ship.position.set(0,0,0);prevPos.sub(off);cam.position.sub(off);act.children.forEach(c=>c.position.sub(off));bolts.forEach(b=>b.prev.sub(off));trails.forEach(tr=>{for(let i=0;i<TL;i++){tr.a[i*3]-=off.x;tr.a[i*3+1]-=off.y;tr.a[i*3+2]-=off.z}});uni.updateMatrixWorld(true);foCount++}
bank+=(-sx*0.9-bank)*(1-Math.exp(-dt*5));extra=0;if(rollT>=0){rollT+=dt/0.7;const t=Math.min(1,rollT);const e=t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;extra=e*Math.PI*2*-rollDir;if(rollT>=1)rollT=-1}
body.rotation.set(-sy*0.25,0,bank+extra);
const fl=(cruise?2.8:boost?2.2:1)*(0.85+Math.random()*0.3);flames.forEach(f=>f.scale.set(1,fl,1));
ship.updateMatrixWorld(true);
/* tiro do jogador */
player.fireCd-=dt;if(!player.dead&&!cruise&&player.fireCd<=0&&(firing||touchFire||autoAim())){player.fireCd=0.11*Math.pow(0.88,UP.cadencia)*SH().cd;player.side*=-1;body.localToWorld(wp.set(player.side*2.6,-0.05,-0.6));const ae=aimEnemy();const aimPt=ae?tmp2.copy(ae.g.position):tmp2.copy(ship.position).addScaledVector(fwd,70);const dir=aimPt.sub(wp).normalize();spawnBolt(wp,dir,150+speed,6*(1+0.15*UP.dano)*SH().dmg,true);play('laser')}
if(!player.dead&&player.hp<0.25*maxHp()){alarmT-=dt;if(alarmT<=0){play('alarm');alarmT=0.9}}
if(!player.dead&&clock-player.lastHit>5-0.7*UP.reparo&&player.hp<maxHp()){player.hp=Math.min(maxHp(),player.hp+(4+2*UP.reparo)*dt);if(player.hp>0.5*maxHp())player.nearDeath=false}
updatePickups(dt);juice(dt);
director(dt);updateEnemies(dt);updateBolts(dt);updateFx(dt);
trails.forEach(tr=>{body.localToWorld(tmp.set(tr.x,-0.05,1.2));if(!tr.init){for(let i=0;i<TL;i++)tr.a.set([tmp.x,tmp.y,tmp.z],i*3);tr.init=true}tr.a.copyWithin(3,0,(TL-1)*3);tr.a.set([tmp.x,tmp.y,tmp.z],0);tr.g.attributes.position.needsUpdate=true;tr.g.computeBoundingSphere()});
const k=1-Math.exp(-dt*6),fovT=pFov(cruise?84:boost?82:70);
if(camMode===0){const pt=W/H<1.1;const des=ship.position.clone().addScaledVector(up,pt?3.4:1.65).addScaledVector(fwd,pt?-7.2:-6.4);cam.position.lerp(des,cruise?1:k);cam.up.lerp(up,k).normalize();cam.lookAt(ship.position.clone().addScaledVector(fwd,pt?24:6));cam.fov+=(fovT-cam.fov)*k}
else if(camMode===1){cam.position.copy(ship.position).add(V(0,60,0.01));cam.up.set(0,0,-1);cam.lookAt(ship.position);cam.fov=pFov(70)}
else{cam.position.copy(ship.position).addScaledVector(up,0.45).addScaledVector(fwd,0.1);cam.quaternion.copy(ship.quaternion);qa.setFromAxisAngle(V(0,0,1),bank+extra);cam.quaternion.multiply(qa);cam.fov+=(fovT+5-cam.fov)*k}
cam.updateProjectionMatrix();
tb.m.getWorldPosition(wp);const td=Math.max(0,ship.position.distanceTo(wp)-tb.r);
hudT-=dt;if(hudT<=0){hudT=0.1;const cx=kms/C_KMS;const l1=blend>0.98?T('cruiseL',fmt(cx,cx<10?1:0)):blend<0.02?T('maneuver'):(cruise?T('entering'):T('leaving'));
setHTML('info',l1+'<br>'+T('target',BN(tb.n),(td/AU).toFixed(td<100?3:2))+'<br>'+T('kmmi',cmp(td*KMU),cmp(td*KMU/MI))+'<br>'+T('eta',fmtT(td/Math.max(speed,0.01)))+'<br>'+T('near',BN(near))+(curZone?'<br>'+T('zoneLine',BN(curZone.n),curZone.level)+(cruise?T('inCruise'):''):''))}
if(S.score>store.best){store.best=S.score}
if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').textContent=''}}

/* ---------- HUD ---------- */
function fmtT(s){if(!isFinite(s))return'--';if(s<60)return Math.round(s)+' s';const m=Math.floor(s/60);if(m<60)return m+' min '+String(Math.round(s%60)).padStart(2,'0')+' s';return Math.floor(m/60)+' h '+(m%60)+' min'}
function cmp(n){const f=(v,d)=>v.toLocaleString(LOC,{minimumFractionDigits:d,maximumFractionDigits:d});const B=T('big');if(n>=1e12)return f(n/1e12,2)+B[0][1];if(n>=1e9)return f(n/1e9,2)+B[1][1];if(n>=1e6)return f(n/1e6,2)+B[2][1];if(n>=1e4)return f(n/1e3,1)+B[3][1];if(n>=10)return f(n,0);if(n>=1)return f(n,1);return f(n,3)}
function dial(cx,cy,r,val,cMark,col){const lo=-2,hi=9,a0=Math.PI*0.75,sw=Math.PI*1.5;const ang=v=>a0+sw*Math.min(1,Math.max(0,(Math.log10(Math.max(v,1e-3))-lo)/(hi-lo)));
oc.fillStyle='#0b0b1e';oc.beginPath();oc.arc(cx,cy,r,0,Math.PI*2);oc.fill();oc.strokeStyle='#4b3b7a';oc.lineWidth=1.5;oc.beginPath();oc.arc(cx,cy,r-3,a0,a0+sw);oc.stroke();
oc.strokeStyle='#c9bfe0';oc.lineWidth=1;for(let e=lo;e<=hi;e++){const a=ang(Math.pow(10,e));const ln=e%3===0?5:3;oc.beginPath();oc.moveTo(cx+Math.cos(a)*(r-3-ln),cy+Math.sin(a)*(r-3-ln));oc.lineTo(cx+Math.cos(a)*(r-3),cy+Math.sin(a)*(r-3));oc.stroke()}
const ac=ang(cMark);oc.strokeStyle='#f08a6a';oc.lineWidth=2;oc.beginPath();oc.moveTo(cx+Math.cos(ac)*(r-9),cy+Math.sin(ac)*(r-9));oc.lineTo(cx+Math.cos(ac)*(r-1),cy+Math.sin(ac)*(r-1));oc.stroke();
const a=ang(val);oc.strokeStyle=col;oc.lineWidth=2;oc.beginPath();oc.moveTo(cx,cy);oc.lineTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));oc.stroke();oc.fillStyle=col;oc.beginPath();oc.arc(cx,cy,2.5,0,Math.PI*2);oc.fill()}
function speedPanel(){const mis=kms/MI;const pw=200,phh=108,x0=W-pw-8,y0=H-phh-8;oc.fillStyle='rgba(26,26,58,0.88)';oc.fillRect(x0,y0,pw,phh);oc.strokeStyle='#4b3b7a';oc.lineWidth=1;oc.strokeRect(x0+0.5,y0+0.5,pw-1,phh-1);
const col=blend>0.5?'#8fd0c8':'#ffb347';const hourFirst=blend<0.5;
oc.textAlign='left';oc.textBaseline='middle';oc.font='9px monospace';oc.fillStyle=col;oc.fillText(blend<0.02?T('scaleShip'):blend>0.98?T('scaleMap'):T('scaleTrans'),x0+8,y0+10);oc.fillStyle='#f08a6a';oc.textAlign='right';oc.fillText(T('light'),x0+pw-6,y0+10);oc.textAlign='left';
[[kms,C_KMS,'km/s','km/h',T('km')],[mis,C_KMS/MI,T('mis'),'mph',T('mi')]].forEach((r,i)=>{const cy=y0+38+i*44,cx=x0+24;dial(cx,cy,19,r[0],r[1],col);const a=hourFirst?[cmp(r[0]*3600)+' '+r[3],cmp(r[0])+' '+r[2]]:[cmp(r[0])+' '+r[2],cmp(r[0]*3600)+' '+r[3]];oc.fillStyle='#c9bfe0';oc.font='9px monospace';oc.fillText(r[4],x0+50,cy-12);oc.fillStyle='#fff6d8';oc.font='11px monospace';oc.fillText(a[0],x0+50,cy+1);oc.fillStyle='#c9bfe0';oc.font='10px monospace';oc.fillText(a[1],x0+50,cy+14)})}
function healthBar(){const bw=Math.min(260,W*0.4),x0=(W-bw)/2,y0=14;oc.fillStyle='rgba(26,26,58,0.88)';oc.fillRect(x0-2,y0-2,bw+4,14);const f=Math.max(0,player.hp)/maxHp();oc.fillStyle=f>0.5?'#8fd0c8':f>0.25?'#ffb347':'#f08a6a';oc.fillRect(x0,y0,bw*f,10);oc.strokeStyle='#4b3b7a';oc.strokeRect(x0-1.5,y0-1.5,bw+3,13);
oc.fillStyle='#fff6d8';oc.font='10px monospace';oc.textAlign='center';oc.textBaseline='middle';oc.fillText(T('hull',Math.round(Math.max(0,player.hp)),maxHp()),W/2,y0+22);oc.textAlign='left'}
function crosshair(){if(camMode===1||player.dead||cruise)return;const fwd=V(0,0,-1).applyQuaternion(ship.quaternion);const v=ship.position.clone().addScaledVector(fwd,70).project(cam);if(v.z>1)return;const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H;oc.strokeStyle='#8fd0c8';oc.lineWidth=1.5;oc.beginPath();oc.arc(sx,sy,6,0,Math.PI*2);oc.moveTo(sx-14,sy);oc.lineTo(sx-8,sy);oc.moveTo(sx+8,sy);oc.lineTo(sx+14,sy);oc.moveTo(sx,sy-14);oc.lineTo(sx,sy-8);oc.moveTo(sx,sy+8);oc.lineTo(sx,sy+14);oc.stroke()}
function edgeArrow(x,y,col,label,z){z=z||1;let dx=x,dy=-y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const m=18+14*z,sc=Math.min((W/2-m)/Math.abs(dx||1e-6),(H/2-m)/Math.abs(dy||1e-6));const ex=W/2+dx*sc,ey=H/2+dy*sc,a=Math.atan2(dy,dx),r1=9*z,r2=7*z;oc.beginPath();oc.moveTo(ex+Math.cos(a)*r1,ey+Math.sin(a)*r1);oc.lineTo(ex+Math.cos(a+2.5)*r2,ey+Math.sin(a+2.5)*r2);oc.lineTo(ex+Math.cos(a-2.5)*r2,ey+Math.sin(a-2.5)*r2);oc.closePath();oc.lineWidth=3;oc.strokeStyle='#0b0b1e';oc.stroke();oc.fillStyle=col;oc.fill();if(label){const f=oc.font;oc.font='bold 12px ui-monospace,Menlo,Consolas,monospace';oc.textAlign=dx>0?'right':'left';const lx=ex-dx*(10+12*z),ly=ey-dy*(10+12*z);oc.lineWidth=3;oc.strokeStyle='#0b0b1e';oc.strokeText(label,lx,ly);oc.fillStyle=col;oc.fillText(label,lx,ly);oc.textAlign='left';oc.font=f}}
function brackets(sx,sy,h,col,w){const c=Math.min(5,h);oc.strokeStyle=col;oc.lineWidth=w;oc.beginPath();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(s=>{const x=sx+s[0]*h,y=sy+s[1]*h;oc.moveTo(x-s[0]*c,y);oc.lineTo(x,y);oc.lineTo(x,y-s[1]*c)});oc.stroke()}
let arrowHint=false;
function legendHTML(){const tri=c=>'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2 L14 8 L2 14 Z" fill="'+c+'" stroke="#0b0b1e" stroke-width="2"/></svg>';const brk='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 5 V1 H5 M11 1 H15 V5 M15 11 V15 H11 M5 15 H1 V11" fill="none" stroke="#c06aa0" stroke-width="2"/></svg>';const dia='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 L15 8 L8 15 L1 8 Z" fill="#8fd0c8"/></svg>';const row=(i,t)=>'<span class="lg">'+i+'</span><span>'+t+'</span>';return '<h2>'+T('legend')+'</h2><div class="keys legend">'+row(tri('#f08a6a'),T('lgEnemy'))+row(tri('#ffd27a'),T('lgElite'))+row(tri('#8fd0c8'),T('lgTarget'))+row(brk,T('lgBracket'))+row(dia,T('lgScrap'))+'</div>'}
function edgeArrowD(dist,x,y,col,label,z){edgeArrow(x,y,col,(label&&W>=560?label+' ':'')+Math.round(dist),z)}
function missionHud(){const show=started&&!player.dead&&curZone&&curZone===D.zone&&!cruise&&!(TUT&&TUT.step<3);$('mission').style.display=show?'':'none';if(!show){$('legend').style.display='none';return}
const n=(D.cycles%4)+1,dom=store.zd&&store.zd[D.zone.id];setTxt('mZone',BN(D.zone.n)+' · '+(store.lap?T('lapTag',store.lap+1)+' · ':'')+T('mN',n)+(dom?' ✓':''));
if(D.phase==='alivio'||!D.mTotal){setTxt('mName',T('mNext'));setTxt('mCount',T('mIn',Math.max(0,Math.ceil(D.relaxDur-D.phaseT))))}else{setTxt('mName',T(D.mName||'m_misto'));const bs=W<560&&enemies.find(e=>e.boss&&!e.leaving);if(bs){const sh=bs.shieldMax?Math.max(0,bs.shield/bs.shieldMax):0,hp=Math.max(0,bs.hp/bs.maxHp);setHTML('mCount','<span class="bb"><i style="width:'+Math.round(sh*100)+'%;background:#8fd0c8"></i></span><span class="bb"><i style="width:'+Math.round(hp*100)+'%"></i></span>')}else setTxt('mCount',(D.mKills||0)+' / '+D.mTotal)}
$('legend').style.display=(S.cyclesWon<2&&D.phase!=='alivio')?'':'none'}
function radar(){if(!started||player.dead||isCalm())return;const R=48,cx=W-R-14,cy=R+14+(TOUCH?58:0);oc.save();oc.fillStyle='rgba(20,20,46,0.78)';oc.strokeStyle='#4b3b7a';oc.lineWidth=2;oc.beginPath();oc.arc(cx,cy,R,0,Math.PI*2);oc.fill();oc.stroke();oc.strokeStyle='rgba(143,208,200,0.25)';oc.lineWidth=1;oc.beginPath();oc.arc(cx,cy,R/2,0,Math.PI*2);oc.stroke();
const iq=ship.quaternion.clone().invert();for(const e of enemies){if(e.leaving||e.dummy)continue;const v=e.g.position.clone().sub(ship.position).applyQuaternion(iq);const d=Math.hypot(v.x,v.z),k=Math.min(1,d/300)*R/(d||1);const px=cx+v.x*k,py=cy+v.z*k;oc.fillStyle=e.boss||e.A.elite?'#ffd27a':'#f08a6a';oc.beginPath();oc.arc(px,py,e.boss?4.5:3,0,Math.PI*2);oc.fill()}
oc.fillStyle='#8fd0c8';oc.beginPath();oc.moveTo(cx,cy-6);oc.lineTo(cx+4.5,cy+4);oc.lineTo(cx-4.5,cy+4);oc.closePath();oc.fill();oc.restore()}
function markers(){oc.clearRect(0,0,W,H);const calm=isCalm();oc.font='10px monospace';oc.textBaseline='middle';cam.updateMatrixWorld();
const th=Math.tan(cam.fov*Math.PI/360);
const _lab=[];[tgt,...bodies.map((_,k)=>k).filter(k=>k!==tgt)].forEach(i=>{const b=bodies[i];if(!b)return;const isT=i===tgt;if(!isT&&!calm)return;b.m.getWorldPosition(wp);tmp.copy(wp).applyMatrix4(cam.matrixWorldInverse);const dist=tmp.length();const col=isT?'#8fd0c8':'rgba(255,246,216,0.55)';oc.fillStyle=col;
if(tmp.z<0){const v=wp.clone().project(cam);if(Math.abs(v.x)<=1&&Math.abs(v.y)<=1){const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H;const pr=b.r/dist*(H/2)/th;const h=Math.max(isT?7:4,pr+3);if(h>H*0.45&&!isT)return;brackets(sx,sy,h,col,isT?1.5:1);const zt=ZONES.find(z=>z.b===b);if(isT||h<40){const lt=BN(b.n)+(zt?T('lvlTag',zt.level):'')+(isT?' '+(Math.max(0,dist-b.r)/AU).toFixed(3)+' '+T('au'):''),lw=oc.measureText(lt).width,lx=sx+h+4,r0=[lx-h*2-8,sy-Math.max(7,h),lx+lw+4,sy+Math.max(7,h)];if(isT||!_lab.some(q=>r0[0]<q[2]&&r0[2]>q[0]&&r0[1]<q[3]&&r0[3]>q[1])){oc.fillText(lt,lx,sy);_lab.push(r0)}}return}}
if(isT&&(calm||!(curZone&&curZone.b===b&&enemies.some(e=>!e.leaving&&!e.dummy))))edgeArrow(tmp.x,tmp.y,'#8fd0c8',BN(b.n),1.5)});
enemies.forEach(e=>{if(e.leaving)return;tmp.copy(e.g.position).applyMatrix4(cam.matrixWorldInverse);const dist=tmp.length();if(tmp.z<0){const v=e.g.position.clone().project(cam);if(Math.abs(v.x)<=1&&Math.abs(v.y)<=1){const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H;const h0=e.radius/dist*(H/2)/th+4,far=dist>150&&h0<14,h=Math.max(14,h0)*(far?1+0.12*Math.sin(clock*6):1);const ec=e.A.elite?'#ffd27a':'#c06aa0';brackets(sx,sy,h,e.charge>=0?'#fff6d8':ec,e.A.cost>=6?2:1.5);if(dist>80&&!(e.A.cost>=4&&dist<160)){oc.fillStyle=ec;oc.fillText(Math.round(dist),sx+h+3,sy+h+2)}if(e.hp<e.maxHp||e.shieldMax){oc.fillStyle='#2e2a5a';oc.fillRect(sx-h,sy-h-7,h*2,3);oc.fillStyle=ec;oc.fillRect(sx-h,sy-h-7,h*2*Math.max(0,e.hp/e.maxHp),3)}if(e.shieldMax){oc.fillStyle='#2e2a5a';oc.fillRect(sx-h,sy-h-12,h*2,3);oc.fillStyle='#8fd0c8';oc.fillRect(sx-h,sy-h-12,h*2*Math.max(0,e.shield/e.shieldMax),3)}if(e.A.cost>=4&&dist<160){oc.fillStyle=ec;oc.fillText(T('a_'+e.type),sx+h+4,sy)}return}}
if(dist<260&&!arrowHint&&started&&!TUT){arrowHint=true;msg(T('arrowHint'),4)}if(dist<260)edgeArrowD(dist,tmp.x,tmp.y,e.boss?'#ffd27a':e.A.elite?'#ffd27a':'#f08a6a',e.boss?T('boss'):e.A.cost>=4?T('a_'+e.type):'',e.boss?2.6:dist<70?2.2:1.8)});
crosshair();drawJuice();radar();healthBar();if(!TOUCH&&isCalm())speedPanel()}
function devPanel(){const d=$('dev');if(d.style.display!=='block')return;const names={alivio:'4. ALÍVIO',construcao:'1. CONSTRUÇÃO',pico:'2. PICO',fim:'3. FIM DO PICO'};
d.innerHTML='DIRETOR DE INTENSIDADE<br>FASE '+names[D.phase]+' · '+fmt(D.phaseT,0)+' s'+(D.phase==='alivio'?' / '+fmt(D.relaxDur,0)+' s':'')+'<br>INTENSIDADE '+fmt(D.I,2)+'<div class="bar"><i style="width:'+Math.round(D.I*100)+'%"></i></div>HABILIDADE '+fmt(D.skill,2)+' · NÍVEL '+tier()+'<br>ORÇAMENTO '+fmt(activeCost(),0)+' / '+fmt(D.target||0,1)+' · BASE '+fmt(baseBudget(),1)+(D.climax?' (CLÍMAX)':'')+'<br>TEMA '+D.theme.toUpperCase()+' · CICLO '+(D.cycles+1)+'<br>ZONA '+(D.zone?D.zone.n+' · NÍVEL '+D.zone.level:'-')+'<br>LIBERADOS: DRONE, BATEDOR, CAÇA'+(eff()>=1?', ATIRADOR':'')+(eff()>=2?', TANQUE':'')+(eff()>=3?', ELITE NO CLÍMAX':'')+'<br>NAVES VIVAS '+enemies.filter(e=>!e.leaving).length+' / '+MAX_ALIVE+'<br>ÚLTIMA SEMENTE '+D.lastSeed+'<br>'+D.lastDesc+'<br>RECENTRAGENS '+foCount}
function objective(){if(!started||player.dead||(TUT&&TUT.step<3))return'';if(travel)return T('objTravel',BN(travel.z.n));if(cruise)return TT('objCruise');if(!curZone||curZone!==D.zone)return D.zone?T('objReturn',BN(D.zone.n)):'';
const foes=enemies.filter(e=>!e.leaving&&!e.dummy);if(foes.some(e=>e.boss))return T('objBoss');if(foes.length){let nd=1e9;foes.forEach(e=>{nd=Math.min(nd,e.g.position.distanceTo(ship.position))});if(nd>150&&!boostKey&&!boostMouse&&!touchBoost)return TT('objFar');return T('objKill2')}
if(D.phase==='alivio'){const i=ZONES.indexOf(D.zone),nz=ZONES[i+1];const sg=suggestZone();if(sg)return TT('objNext',BN(sg.n));const left=Math.max(0,Math.ceil(D.relaxDur-D.phaseT));return T('objRelief',left)+(canShop()?TT('objShop'):'')}
return T('objIncoming')}
function scoreHud(){setHTML('obj',kbd(kl(objective())));missionHud();setTxt('wave',started&&curZone&&curZone===D.zone&&!cruise?T('waveHud',BN(D.zone.n),(D.cycles%4)+1)+(store.zd&&store.zd[D.zone.id]?' ✓':''):'');setTxt('pts',fmt(S.score));setTxt('combo',T('combo',fmt(S.combo,1)));setTxt('best',T('best',fmt(store.best))+((store.bestLap||1)>1?' · '+T('bestLap',store.bestLap):'')+' · '+T('coresHud',fmt(store.cores)));setTxt('scrap',T('scrap',fmt(S.scrap))+(started&&canShop()?kl(TT('shopHint')):''))}

/* ---------- Sessões e placar local ---------- */
function topTable(){if(!store.top.length)return'<p>'+T('noneSaved')+'</p>';return'<table>'+store.top.map((t,i)=>'<tr><td>'+(i+1)+'.</td><td class="n">'+fmt(t.pts)+' '+T('pts')+'</td><td>'+t.date+'</td><td class="n">'+T('cyclesN',t.cycles)+'</td><td class="n">×'+fmt(t.combo,1)+'</td></tr>').join('')+'</table>'}
function saveSession(){if(S.score<=0)return;const d=new Date();const date=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();store.top.push({pts:S.score,date,cycles:S.cyclesWon,combo:S.maxCombo});store.top.sort((a,b)=>b.pts-a.pts);store.top=store.top.slice(0,10);store.best=Math.max(store.best,S.score);saveStore(store)}
function endSession(){if(!started)return;started=false;travel=null;if(TUT){TUT=null;tutShow('')}gamePaused=false;shopOpen=false;$('shop').style.display='none';$('pz').style.display='none';saveSession();const min=Math.max(0,(performance.now()-S.start)/60000);
$('sumStats').innerHTML=[[fmt(S.score),T('s_points')],[fmt(S.kills),T('s_kills')],[fmt(S.cyclesWon),T('s_cycles')],['×'+fmt(S.maxCombo,1),T('s_combo')],[fmt(S.deaths),T('s_deaths')],[fmt(S.zones.size),T('s_zones')],[fmt(S.scrapTotal),T('s_scrap')],[fmt(min,1)+' min',T('s_time')]].map(s=>'<div><b>'+s[0]+'</b><span>'+s[1]+'</span></div>').join('');
$('topSum').innerHTML=topTable();renderSumCores();$('sum').style.display='flex';S.score=0;syncPlay()}
function resetGame(){enemies.slice().forEach(removeEnemy);for(const k in seen)delete seen[k];bolts.forEach(b=>act.remove(b.m));bolts.length=0;
Object.assign(S,{cores:0,score:0,combo:1,maxCombo:1,kills:0,deaths:0,cyclesWon:0,start:performance.now(),zones:new Set(['TERRA'])});for(const k in zoneCycles)delete zoneCycles[k];Object.assign(D,{phase:'alivio',phaseT:0,relaxDur:10,I:0,skill:1,cycles:0,wave:0,spawnCd:0,climax:false,fled:false,eliteDone:false,zone:ZONES[0]});curZone=ZONES[0];
for(const k in UP)UP[k]=0;pickups.forEach(k=>act.remove(k.m));pickups.length=0;S.scrap=8*store.perks.kit;S.scrapTotal=0;shopOpen=false;$('shop').style.display='none';
player.hp=maxHp();player.dead=false;player.nearDeath=false;body.visible=camMode!==2;cruise=false;flameMat.color.set('#ffb347');speed=10;placeNearEarth();started=true;travel=null;arrowHint=false;startTut();wrap.focus();syncPlay()}
$('bagain').onclick=()=>{$('sum').style.display='none';resetGame()};
window.addEventListener('pagehide',()=>{if(started)saveSession()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!gamePaused)setGame(true)});

/* ---------- Controles de toque (celular e tablet) ---------- */
let touchFire=false,touchBoost=false;const joy={id:null,cx:0,cy:0,tx:0,ty:0},JOY_R=60,_aa=V(0,0,0),_af=V(0,0,0);
function setTouch(on){const dv=PORTAL.deviceType();if(dv)on=dv!=='desktop';TOUCH=on;document.body.classList.toggle('touch',on);if(!on){if(joy.id!==null)joyEnd({pointerId:joy.id});touchReset()}_c.scrap=null;if(gamePaused)renderPause();resize()}
function joyStart(e){if(joy.id!==null)return;const r=wrap.getBoundingClientRect();if(e.clientX-r.left>r.width*0.5)return;joy.id=e.pointerId;joy.cx=e.clientX;joy.cy=e.clientY;joy.tx=0;joy.ty=0;
const j=$('tjoy');j.style.display='block';j.style.left=(e.clientX-r.left)+'px';j.style.top=(e.clientY-r.top)+'px';$('tknob').style.transform='translate(-50%,-50%)'}
function joyMove(e){if(e.pointerId!==joy.id)return;let dx=e.clientX-joy.cx,dy=e.clientY-joy.cy;const m=Math.hypot(dx,dy);if(m>JOY_R){dx*=JOY_R/m;dy*=JOY_R/m}joy.tx=dx/JOY_R;joy.ty=dy/JOY_R;
$('tknob').style.transform='translate(calc(-50% + '+dx.toFixed(1)+'px),calc(-50% + '+dy.toFixed(1)+'px))'}
function joyEnd(e){if(joy.id===null||e.pointerId!==joy.id)return;joy.id=null;joy.tx=0;joy.ty=0;$('tjoy').style.display='none'}
function touchReset(){touchFire=false;touchBoost=false;['tfire','tboost'].forEach(id=>$(id).classList.remove('on'))}
function holdBtn(id,set){const b=$(id);b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();initAudio();if(!TOUCH&&e.pointerType==='touch')setTouch(true);if(!started||gamePaused||shopOpen)return;try{b.setPointerCapture(e.pointerId)}catch(_){}set(true);b.classList.add('on')});
const off=()=>{set(false);b.classList.remove('on')};['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,off))}
holdBtn('tfire',v=>touchFire=v);holdBtn('tboost',v=>touchBoost=v);
$('troll').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();initAudio();if(!started||gamePaused||shopOpen||player.dead)return;if(rollT<0){rollT=0;rollDir=nx<0?-1:1}});
/* tiro automático (só no toque): atira quando um inimigo está dentro do cone da mira */
function aimEnemy(){_af.set(0,0,-1).applyQuaternion(ship.quaternion);let best=null,bd=1e9;for(const e of enemies){if(e.leaving)continue;_aa.copy(e.g.position).sub(ship.position);const d=_aa.length();if(d>260||d<1)continue;if(_af.dot(_aa)/d>Math.cos(0.08+Math.atan((e.radius||2)/d))&&d<bd){bd=d;best=e}}return best}
function autoAim(){if(!TOUCH||store.autoFire===false)return false;_af.set(0,0,-1).applyQuaternion(ship.quaternion);for(const e of enemies){if(e.leaving)continue;_aa.copy(e.g.position).sub(ship.position);const d=_aa.length();if(d>260||d<1)continue;if(_af.dot(_aa)/d>Math.cos(0.1+Math.atan((e.radius||2)/d)))return true}return false}
/* na tela vertical, abre o campo de visão para manter a largura da cena */
function pFov(f){const a=W/H;if(a>=1.1)return f;const hf=2*Math.atan(Math.tan(f*Math.PI/360)*1.1);return Math.min(105,2*Math.atan(Math.tan(hf/2)/a)*180/Math.PI)}

/* ---------- Missões curtas ---------- */
let resOpen=false;
function planMission(){const wr=rng(hashSeed(zid(),D.cycles,77));let list=composeWave(D.theme,Math.max(3,Math.min(12,D.target)),wr).slice(0,8);if(D.climax){list=list.slice(0,4);list.unshift('elite')}if(!list.length)list=['drone','drone','batedor'];
D.plan=list;D.mTotal=list.length;D.mKills=0;D.mStart=clock;D.mName=D.climax?'m_boss':'m_'+D.theme;if(D.cycles%4===0||!D.zRun||D.zRun.zone!==D.zone)D.zRun={zone:D.zone,stars:0,kills:S.kills,t0:clock,cores:0,n:0};D.zRun.n++}
function missionStars(){let st=1;const lost=D.hpStart-player.hp;if(lost<0.4*maxHp())st++;if(clock-D.mStart<20+7*D.mTotal)st++;return st}
function banner(st,pts,sb,cr){msg('',0);bannerUntil=performance.now()+2800;const b=$('banner');b.innerHTML='<b>'+T('mDone')+'</b><span class="stars">'+'★'.repeat(st)+'<i>'+'★'.repeat(3-st)+'</i></span><small>+'+pts+' '+T('ptsShort')+' · +'+sb+' '+T('scrapShort')+' · +'+cr+' '+T('coresShort')+'</small>';b.classList.remove('show');void b.offsetWidth;b.classList.add('show')}
function showZoneResult(z){if(!started||player.dead)return;const r=D.zRun||{stars:0,kills:S.kills,t0:clock,cores:0,n:4},nz=D.zUnl;resOpen=true;firing=false;boostMouse=false;boostKey=false;touchReset();syncPlay();
const mins=Math.max(0,(clock-r.t0)/60);$('zresBody').innerHTML='<p class="sub">'+T('zoneDone')+'</p><h1>'+BN(z.n)+'</h1><div class="stars big">'+'★'.repeat(Math.min(12,r.stars))+'<i>'+'★'.repeat(Math.max(0,12-r.stars))+'</i></div>'+
'<div class="stats"><div><b>'+fmt(S.kills-r.kills)+'</b><span>'+T('s_kills')+'</span></div><div><b>'+fmt(mins,1)+' min</b><span>'+T('s_time')+'</span></div><div><b>+'+fmt(r.cores)+'</b><span>'+T('coresShort')+'</span></div><div><b>'+fmt(store.cores)+'</b><span>'+T('coresTotal')+'</span></div></div>'+
(nz?'<p class="unl">'+(D.lapUp?T('lapUp',D.lapUp):T('zoneUnl',BN(nz.n)))+'</p>'+(D.lapUp&&D.lapRec?'<p class="unl rec">'+T('lapRec',D.lapUp)+'</p>':''):'')+'<div class="opts">'+(nz?'<button class="main" id="zgo">'+T('travelTo2',BN(nz.n))+'</button>':'')+'<button id="zstay">'+T('keepPatrol')+'</button><button id="zhangar">'+T('hangar')+'</button></div>';
$('zres').style.display='flex';if(nz)$('zgo').onclick=()=>{closeZoneResult();travelTo(nz)};$('zstay').onclick=()=>closeZoneResult();$('zhangar').onclick=()=>openHangar('zres');play('clear')}
function closeZoneResult(){$('zres').style.display='none';resOpen=false;D.zUnl=null;D.lapUp=0;syncPlay();wrap.focus()}

/* ---------- Hangar (núcleos: naves e melhorias permanentes) ---------- */
let hangarFrom='';
function applyModel(s){if(!shipModel)return;const col=s.col,RC={casco:col[0],motor:col[1],asa:col[2],ponta:col[3],deriva:col[4],escuro:'#2e2a5a',vidro:'#8fd0c8'};
shipModel.traverse(m=>{if(!m.isMesh)return;const r=m.userData.r;m.material=r==='luz'?mdlMat('#ffd27a',1):r==='brilho'?mdlMat('#ffb347',1):mdlMat(RC[r]||col[0])});
const N=shipModel.userData.nodes;if(N.Asa)N.Asa.scale.set(s.wing[0],s.wing[1],s.wing[2]);[['PontaD',1],['PontaE',-1]].forEach(([k,sg])=>{if(N[k]){N[k].position.x=sg*2.6*s.wing[0];N[k].scale.set(1,s.wing[1],s.wing[2])}})}
const _pph={};function pph(c){return _pph[c]||(_pph[c]=new THREE.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:0.32,flatShading:true,shininess:10}))}
function applyShip(){const s=SH(),c=body.children,col=s.col;[[0,0],[1,1],[2,2],[3,3],[4,3],[5,4],[6,4]].forEach(([i,k])=>c[i].material=pph(col[k]));c[2].scale.set(s.wing[0],s.wing[1],s.wing[2]);
[3,4].forEach((i,j)=>{c[i].position.x=(j?-2.6:2.6)*s.wing[0];c[i].scale.set(1,s.wing[1],s.wing[2])});trails[0].x=2.6*s.wing[0];trails[1].x=-2.6*s.wing[0];trails.forEach(t=>t.init=false);applyModel(s)}
function openHangar(from){hangarFrom=from;$(from).style.display='none';$('hangar').style.display='flex';renderHangar()}
function closeHangar(){$('hangar').style.display='none';const f=hangarFrom;hangarFrom='';if(f==='pz'){if(gamePaused){$('pz').style.display='flex';renderPause()}}else if(f==='sum'){$('sum').style.display='flex';renderSumCores()}else if(f){$(f).style.display='flex'}}
function renderHangar(note,ok){$('hgCores').textContent=T('coresLabel',fmt(store.cores));const st=s=>T('shipStats',s.hp,Math.round(s.turn*100),Math.round(s.dmg*100),Math.round(100/s.cd));
$('hgShips').innerHTML=Object.keys(SHIPS).map(k=>{const s=SHIPS[k],own=store.ships.includes(k),eq=store.ship===k;return '<div class="shoprow"><div><b>'+T('ship_'+k)+'</b><small>'+T('shipd_'+k)+'</small><small>'+st(s)+'</small></div><button data-s="'+k+'" class="'+(eq||(!own&&store.cores<s.cost)?'no':'')+'">'+(eq?T('equipped'):own?T('equip'):T('buyCores',s.cost))+'</button></div>'}).join('');
$('hgPerks').innerHTML=PERKS.map((p,i)=>{const lv=store.perks[p.k],max=lv>=p.c.length,cost=max?0:p.c[lv];return '<div class="shoprow"><div><b>'+T('perk_'+p.k)+'</b><small>'+T('perkd_'+p.k)+'</small><span class="pips">'+'■'.repeat(lv)+'□'.repeat(p.c.length-lv)+'</span></div><button data-p="'+i+'" class="'+(max||store.cores<cost?'no':'')+'">'+(max?T('complete'):T('buyCores',cost))+'</button></div>'}).join('');
$('hgMsg').textContent=note||'';$('hgMsg').style.color=ok?'#8fd0c8':'#f08a6a';
$('hgShips').querySelectorAll('button').forEach(b=>b.onclick=()=>shipAct(b.dataset.s));$('hgPerks').querySelectorAll('button').forEach(b=>b.onclick=()=>perkBuy(+b.dataset.p))}
function shipAct(k){const s=SHIPS[k];if(!s||store.ship===k)return;if(!store.ships.includes(k)){if(store.cores<s.cost){play('deny');renderHangar(T('needCores',s.cost-store.cores));return}store.cores-=s.cost;store.ships.push(k);saveStore(store);play('buy')}
if(started&&!canShop()){renderHangar(T('swapLater'));return}
const f=started?player.hp/maxHp():1;store.ship=k;saveStore(store);applyShip();if(started)player.hp=Math.max(1,f*maxHp());renderHangar(T('equippedMsg',T('ship_'+k)),true)}
function perkBuy(i){const p=PERKS[i];if(!p)return;const lv=store.perks[p.k];if(lv>=p.c.length)return;const cost=p.c[lv];if(store.cores<cost){play('deny');renderHangar(T('needCores',cost-store.cores));return}store.cores-=cost;store.perks[p.k]++;saveStore(store);play('buy');renderHangar(T('perkUp',T('perk_'+p.k),store.perks[p.k]),true)}
function renderSumCores(){$('sumCores').textContent=T('sumCores',fmt(S.cores||0),fmt(store.cores))}
['bhangar','bhgclose'].forEach(id=>$(id).addEventListener('pointerdown',e=>e.stopPropagation()));
$('bhangar').onclick=()=>openHangar('sum');$('bhgclose').onclick=()=>closeHangar();

/* ---------- Menu de pausa ---------- */
function renderPause(){const zs=ZONES.map((z,i)=>{const here=z===curZone,lk=!zoneUnlocked(z);return '<button class="zb'+(here?' here':'')+(lk?' lk':'')+'" data-z="'+i+'"'+(here||lk?' disabled':'')+'>'+BN(z.n)+'<small>'+(here?T('here'):lk?T('lockedShort',UNLOCK_WINS,BN(ZONES[i-1].n)):T('level',z.level))+'</small></button>'}).join('');
$('pzBody').innerHTML='<h1>'+T('paused')+'</h1><button class="main" id="presume">'+T('resume')+(TOUCH?'':' (P)')+'</button><h2>'+T('travel')+'</h2><div class="zones">'+zs+'</div>'+
'<div class="opts">'+(TOUCH?'<button id="pauto">'+T(store.autoFire!==false?'autoOn':'autoOff')+'</button>':'')+'<button id="phangar">'+T('hangar')+'</button><button id="pshop"'+(canShop()?'':' disabled')+'>'+T('workshop')+'</button><button id="pcam">'+T('camera')+': '+modes[camMode].split(' / ')[1]+'</button><button id="psnd">'+(isMuted()?T('soundOff'):T('soundOn'))+'</button><label>'+T('quality')+' <select id="ppsz">'+[0,1,2].map(v=>'<option value="'+v+'"'+(v===qlt?' selected':'')+'>'+T(['qLow','qMed','qHigh'][v])+'</option>').join('')+'</select></label></div>'+
legendHTML()+'<h2>'+T('controls')+'</h2><div class="keys">'+TT('ctrl').map(r=>'<span>'+kl(r[0])+'</span><span>'+r[1]+'</span>').join('')+'</div><button class="end" id="pend">'+T('end')+'</button>';
$('presume').onclick=()=>setGame(false);
document.querySelectorAll('#pzBody .zb').forEach(b=>b.onclick=()=>{setGame(false);travelTo(ZONES[+b.dataset.z])});
if($('pauto'))$('pauto').onclick=()=>{store.autoFire=store.autoFire===false;saveStore(store);renderPause()};$('phangar').onclick=()=>openHangar('pz');$('pshop').onclick=()=>{setGame(false);setShop(true)};
$('pcam').onclick=()=>{setCam((camMode+1)%3);renderPause()};
$('psnd').onclick=()=>setMute(!store.mute);

$('ppsz').onchange=e=>{qlt=+e.target.value;store.qlt=qlt;saveStore(store);resize()};
$('pend').onclick=()=>endSession()}

/* ---------- Tutorial (entra direto no jogo, pode ser pulado) ---------- */
const kbd=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(^|[^\p{L}])(ESPAÇO|SPACE|SHIFT|FOGO|FIRE|TURBO|BOOST|GIRO|ROLL|II|[A-Z])(?=[^\p{L}]|$)/gu,'$1<kbd>$2</kbd>');
function tutShow(t){$('tut').style.display=t?'flex':'none';if(t)$('tutText').innerHTML=kbd(kl(t))}
function startTut(){TUT=null;tutShow('');if(store.tut){msg(T('prep'),4);return}TUT={step:-1,t:0,acc:0,shown:0,cyc:0};tutNext()}
function tutNext(){if(!TUT)return;TUT.step++;TUT.t=0;TUT.acc=0;const s=TUT.step;
if(s===0)tutShow(TT('tutSteer'));
else if(s===1){tutShow(TT('tutFire'));spawnDummy()}
else if(s===2)tutShow(TT('tutBoost'));
else if(s===3){tutShow(TT('tutWave'));D.phase='alivio';D.phaseT=0;D.relaxDur=3}
else if(s===4)tutShow(TT('tutShop'));
else if(s===5){if(zoneUnlocked(ZONES[1])){tutShow(TT('tutTravel'));TUT.shown=1}else tutShow('')}
else tutEnd(true)}
function tutEnd(done){TUT=null;tutShow('');store.tut=1;saveStore(store);enemies.filter(e=>e.dummy).forEach(removeEnemy);if(done)msg(T('tutDone'),2.5)}
function tutSkip(){const s=TUT?TUT.step:9;tutEnd(false);if(s<3){D.phase='alivio';D.phaseT=0;D.relaxDur=6;msg(T('prep'),3)}}
function tutCycle(){if(!TUT)return;TUT.cyc++;if(TUT.step===3||TUT.step===4)tutNext();else if(TUT.step===5&&!TUT.shown&&zoneUnlocked(ZONES[1])){TUT.shown=1;TUT.t=0;tutShow(TT('tutTravel'))}}
function tutUpdate(dt,sx,sy){if(!TUT||player.dead)return;TUT.t+=dt;const s=TUT.step;
if(s===0){if(Math.abs(sx)+Math.abs(sy)>0.15)TUT.acc+=dt;if(TUT.acc>1.2)tutNext()}
else if(s===1){if(!enemies.some(e=>e.dummy&&!e.leaving)&&TUT.t>1)spawnDummy()}
else if(s===2){if(boostKey||boostMouse||touchBoost)TUT.acc+=dt;if(TUT.acc>0.8)tutNext()}
else if(s===3){if(TUT.t>6)tutShow('')}
else if(s===4){if(TUT.t>14)tutShow('')}
else if(s===5&&TUT.shown&&TUT.t>25)tutEnd(true)}
function spawnDummy(){enemies.filter(e=>e.dummy).forEach(removeEnemy);const fwd=V(0,0,-1).applyQuaternion(ship.quaternion);const s3=buildEnemy('drone',777);s3.g.position.copy(ship.position).addScaledVector(fwd,45);const anchor=fwd.clone().multiplyScalar(45);s3.g.lookAt(ship.position);s3.g.rotateY(Math.PI);act.add(s3.g);const A=ARCH.drone;
enemies.push({...s3,type:'drone',A,seed:777,hp:A.hp,maxHp:A.hp,shield:0,shieldMax:0,shieldT:-99,mode:'duelo',modeT:0,cd:99,charge:-1,state:'ataque',st:0,off:V(0.4,0.25,0).normalize(),tier:1,leaving:false,dummy:true,anchor})}
try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>{m.forEach((v,k)=>{if(/^Key[A-Z]$/.test(k)&&/^[a-z]$/i.test(v))KL[k]=v.toUpperCase()});setTxt('keys',kl(T('keys')))}).catch(()=>{})}catch(e){}
setTxt('keys',kl(T('keys')));

/* ---------- Laço ---------- */
const FLASH_MAT=new THREE.MeshBasicMaterial({color:'#fff6d8'}),pops=[],_sv=V(0,0,0);let hitMarkT=0,hitKill=false,shakeT=0,shakeAmp=0;
function hitFlash(e){if(!e.hull)e.hull=e.b.children.find(m=>m.material===ENEMY_MAT);if(e.hull){e.hull.material=FLASH_MAT;e.flashT=0.06}}
function shake(a){shakeAmp=Math.max(shakeAmp*(shakeT/0.35),a);shakeT=0.35}
let modeHide=0;function isCalm(){return cruise||!!travel||!curZone||camMode===1}
const DUST_N=260,DUST_R=45,dustG=new THREE.BufferGeometry(),dustA=new Float32Array(DUST_N*3);for(let i=0;i<DUST_N*3;i++)dustA[i]=(Math.random()*2-1)*DUST_R;dustG.setAttribute('position',new THREE.BufferAttribute(dustA,3).setUsage(THREE.DynamicDrawUsage));
const dust=new THREE.Points(dustG,new THREE.PointsMaterial({color:'#c9bfe0',size:1.6,sizeAttenuation:false,transparent:true,opacity:0.8}));dust.frustumCulled=false;scene.add(dust);let dustInit=false;
function updDust(){const p=ship.position;if(!dustInit){for(let i=0;i<DUST_N;i++){dustA[i*3]+=p.x;dustA[i*3+1]+=p.y;dustA[i*3+2]+=p.z}dustInit=true}
for(let i=0;i<DUST_N;i++){for(let k=0;k<3;k++){const j=i*3+k,c=k===0?p.x:k===1?p.y:p.z;let d=dustA[j]-c;if(d>DUST_R)dustA[j]-=2*DUST_R;else if(d<-DUST_R)dustA[j]+=2*DUST_R}}dustG.attributes.position.needsUpdate=true;dust.visible=!cruise}
function juice(dt){updDust();const calm=isCalm();if(ORB.m){const to=calm?0.6:0.1;ORB.m.opacity+=(to-ORB.m.opacity)*Math.min(1,dt*3)}$('info').style.display=calm?'':'none';if(clock>modeHide)$('mode').style.opacity='0';if(shakeT>0)shakeT=Math.max(0,shakeT-dt);if(hitMarkT>0)hitMarkT=Math.max(0,hitMarkT-dt);else hitKill=false;for(const p of pops.slice()){p.t-=dt;p.p.y+=dt*3;if(p.t<=0)pops.splice(pops.indexOf(p),1)}}
function drawJuice(){const bs=enemies.find(e=>e.boss&&!e.leaving);if(bs&&W>=560){const bw=Math.min(360,W*0.6),x0=W/2-bw/2,y0=80;oc.fillStyle='rgba(20,20,46,0.85)';oc.fillRect(x0-4,y0-16,bw+8,30);oc.fillStyle='#ffd27a';oc.font='bold 11px ui-monospace,Menlo,Consolas,monospace';oc.textAlign='center';oc.fillText(T('boss'),W/2,y0-7);oc.fillStyle='#2e2a5a';oc.fillRect(x0,y0,bw,5);oc.fillStyle='#f08a6a';oc.fillRect(x0,y0,bw*Math.max(0,bs.hp/bs.maxHp),5);if(bs.shieldMax){oc.fillStyle='#2e2a5a';oc.fillRect(x0,y0+7,bw,3);oc.fillStyle='#8fd0c8';oc.fillRect(x0,y0+7,bw*Math.max(0,bs.shield/bs.shieldMax),3)}oc.textAlign='left'}
if(hitMarkT>0&&camMode!==1&&!player.dead){const v=ship.position.clone().addScaledVector(V(0,0,-1).applyQuaternion(ship.quaternion),70).project(cam);if(v.z<1){const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H,r=hitKill?16:11,r0=hitKill?7:5;oc.strokeStyle=hitKill?'#ffd27a':'#fff6d8';oc.lineWidth=hitKill?3:2;oc.beginPath();[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{oc.moveTo(sx+a*r0,sy+b*r0);oc.lineTo(sx+a*r,sy+b*r)});oc.stroke()}}
oc.textAlign='center';oc.font='bold 15px ui-monospace,Menlo,Consolas,monospace';for(const p of pops){const v=p.p.clone().project(cam);if(v.z>1)continue;const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H-(0.9-p.t)*30;oc.globalAlpha=Math.min(1,p.t/0.3);oc.fillStyle='#14142e';oc.fillText(p.s,sx+1,sy+1);oc.fillStyle=p.c;oc.fillText(p.s,sx,sy)}oc.globalAlpha=1;oc.textAlign='left'}
function draw(){const sh=shakeT>0&&started&&!gamePaused?shakeAmp*(shakeT/0.35):0;if(sh){_sv.copy(cam.position);cam.position.x+=(Math.random()-0.5)*sh;cam.position.y+=(Math.random()-0.5)*sh;cam.position.z+=(Math.random()-0.5)*sh}draw0();if(sh)cam.position.copy(_sv)}
function draw0(){sky.position.copy(cam.position);if(fx){renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(rt2);renderer.render(pscene,pcam);renderer.setRenderTarget(null);renderer.render(bscene,pcam)}else{renderer.setRenderTarget(null);renderer.render(scene,cam)}markers();scoreHud();devPanel()}
function step(){const now=performance.now();const raw=(now-last)/1000,dt=Math.min(0.05,raw);last=now;
perfAcc+=raw;perfN++;if(perfAcc>=3){lastFps=perfN/perfAcc;if(started&&!gamePaused&&!shopOpen&&!document.hidden&&lastFps<45&&qlt>0){qlt--;resize()}perfAcc=0;perfN=0}musT-=dt;if(musT<=0){musT=0.2;musicMix()}if(started&&!gamePaused&&!shopOpen&&!resOpen){update(dt,now);astUpdate(dt);lazyTick(dt)}else if(!started){orbits(dt*0.2);cam.position.copy(ship.position).add(V(8,4,14));cam.lookAt(ship.position)}draw();requestAnimationFrame(step)}
buildAsteroidField();scene.fog=new THREE.FogExp2('#141433',0.0024);uni.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{x.fog=false;x.needsUpdate=true})});sky.traverse(o=>{if(o.material){o.material.fog=false;o.material.needsUpdate=true}});
qlt=store.qlt!==undefined?store.qlt:(matchMedia('(pointer:coarse)').matches?1:2);resize();
setTouch(matchMedia('(pointer:coarse)').matches);setCam(0);applyShip();applyVol();
{const t0=performance.now();const pw=buildEnemy('elite',1);pw.g.position.copy(ship.position).add(V(0,0,-30));if(pw.shieldMesh)pw.shieldMesh.visible=true;if(pw.aimLine)pw.aimLine.visible=true;act.add(pw.g);const fb=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),FLASH_MAT);fb.position.copy(pw.g.position);scene.add(fb);try{renderer.compile(scene,cam);renderer.compile(pscene,pcam);renderer.compile(bscene,pcam)}catch(e){}act.remove(pw.g);scene.remove(fb);fb.geometry.dispose();(pw.own||[]).forEach(g=>g.dispose());if(pw.aimLine){pw.aimLine.visible=false;scene.remove(pw.aimLine)}window.__bootMs={compile:Math.round(performance.now()-t0)}}
step();
if(/[?&]debug/.test(location.search))window.__g={S,D,UP,player,enemies,bolts,ZONES,ship,bodies,store,setGame,setShop,travelTo,tutSkip,tutNext,endSession,resetGame,update,buy,canShop,
get started(){return started},get gamePaused(){return gamePaused},get shopOpen(){return shopOpen},get cruise(){return cruise},get travel(){return travel},get curZone(){return curZone},get TUT(){return TUT},get psz(){return psz},get speed(){return speed},get camMode(){return camMode},get lastFps(){return lastFps},get LG(){return LG},
buildEnemy,act,ARCH,SHIPS,astUpdate,LAZY,lazyTick,get AST(){return AST},placeNear,showZoneResult,closeZoneResult,get resOpen(){return resOpen},get qlt(){return qlt},body,applyShip,dominate,killEnemy,draw,setPsz(v){psz=v;resize()},joy,autoAim,setTouch,pFov,get TOUCH(){return TOUCH},get touchFire(){return touchFire},get touchBoost(){return touchBoost},get rollT(){return rollT},get nx(){return nx},addCores,zoneUnlocked,openHangar,closeHangar,shipAct,perkBuy,maxHp,explode,spawnBolt,EARTH,uni,setFx(v){fx=v},setBoost(v){boostKey=v},setFiring(v){firing=v},setPtr(x,y){nx=x;ny=y;inside=true},cam,renderer,scene};
return resetGame;
};
