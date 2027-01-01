// Capturas de la web y de las tiendas. Necesita Playwright y el juego servido: node herramientas/capturas.js http://localhost:8102/
const {chromium}=require('playwright'),path=require('path'),R=path.join(__dirname,'..'),URL=process.argv[2]||'http://localhost:8102/';
const TAM={'tienda/ficha/capturas/ipad-13':[1376,1032,2],'tienda/ficha/capturas/iphone-69':[440,956,3],'tienda/ficha/capturas/android-tableta':[1280,800,1.5],'tienda/ficha/capturas/android-movil':[360,640,3]};
const PASOS=[['p3','menu'],['p3','patio'],['infantil','patio','asig:animales'],['p5','mudo'],['p3','cursos']];
const niveles={'p3-lengua-0':{mejor:10,veces:2},'p3-lengua-1':{mejor:8,veces:1},'p3-mates-0':{mejor:9,veces:1},'p3-ingles-0':{mejor:8,veces:1}};
(async()=>{const b=await chromium.launch();
const abre=async(w,h,s,etapa)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s,serviceWorkers:'block'});p.on('console',m=>m.text().startsWith('falta')&&console.log(m.text()));p.on('pageerror',e=>console.log('ERROR',e.message));
await p.addInitScript(([etapa,niveles])=>{sessionStorage.recreoIntro=1;localStorage['recreo-v1']=JSON.stringify({nombre:'Vera',avatar:'zorro',etapa,niveles,sonido:true})},[etapa,niveles]);await p.goto(URL);await p.waitForTimeout(900);await p.addStyleTag({content:'[data-ir=app],[data-ir=descargar],#bajar{display:none!important}'});return p};
const pulsa=async(p,d)=>{await p.evaluate(d=>{const[k,v]=d.split(':'),x=document.createElement('button');x.dataset[k]=v;document.body.append(x);x.click();x.remove()},d);await p.waitForTimeout(700)};
await Promise.all(Object.entries(TAM).map(async([f,[w,h,s]])=>{for(const[i,[c,ir,...mas]]of PASOS.entries()){const p=await abre(w,h,s,c);
if(ir=='mudo'){await pulsa(p,'ir:estudio');for(const t of['Mapas','España','Comunidades']){await p.evaluate(t=>{const b=[...document.querySelectorAll('main button')].find(b=>b.innerText.trim().startsWith(t));if(b)b.click();else console.log('falta',t)},t);await p.waitForTimeout(900)}}
else if(ir!='menu')await pulsa(p,'ir:'+ir);
for(const m of mas)await pulsa(p,m);
await p.screenshot({path:path.join(R,`${f}-${i+1}.png`)});await p.close()}}));
for(const[f,w,h,s]of[['captura-movil',390,844,2],['captura-ancha',1280,800,1]]){const p=await abre(w,h,s,'p3');await p.screenshot({path:path.join(R,f+'.png')});await p.close()}
for(const[f,w,h]of[['og',1200,630],['tienda/ficha/destacado-1024x500',1024,500]]){const p=await abre(w,h,1,'p3');
const dib=await p.evaluate(()=>[document.querySelector('.portada').outerHTML,document.querySelector('header .letras').outerHTML]);await pulsa(p,'ir:entrada');
await p.evaluate(([dib,letras])=>{const caras=['zorro','rana','pulpo','panda'].map(k=>`<i>${document.querySelector(`[data-avatar=${k}] svg`).outerHTML}</i>`).join('');
document.body.innerHTML=`<div class="tarjeta-og"><div><h1>${letras}</h1><p>Aprende jugando, de los 4 años a 2º de Bachillerato</p><div class="caras">${caras}</div></div><div class="dib">${dib}</div></div><style>
.tarjeta-og{position:fixed;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:4vw;align-items:center;padding:0 5vw;background:radial-gradient(circle at 30% 30%,#3a78ee,#1d4fc4 70%);color:#fff}
.tarjeta-og h1{font-size:10vw;line-height:1;margin:0}.tarjeta-og p{font-size:2.7vw;line-height:1.3;margin:2vw 0 3vw}.tarjeta-og .caras{display:flex;gap:1.6vw}.tarjeta-og i{width:6.4vw}.tarjeta-og i svg{width:100%;display:block}.tarjeta-og .dib *{max-width:100%}.tarjeta-og .dib>*{width:100%!important;height:auto!important;margin:0}*{animation:none!important}</style>`},dib);
await p.waitForTimeout(400);await p.screenshot({path:path.join(R,f+'.png')});await p.close()}
await b.close()})();
