// Genera el icono y las pantallas de arranque de la web, Android y iPhone/iPad. Uso: node herramientas/iconos.js (necesita Playwright)
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..') + '/', { chromium } = require('playwright');
const z=`<path d="M10 2L44 26 12 48zM90 2L56 26 88 48z" fill="#d94f27"/><path d="M17 14l17 15-15 9zM83 14L66 29l15 9z" fill="#5a2618"/><path d="M12 44Q22 24 50 24Q78 24 88 44Q88 66 50 90Q12 66 12 44z" fill="#f47b45"/><path d="M50 24Q78 24 88 44Q88 66 50 90z" fill="#e9692f" opacity=".45"/><path d="M13 52Q34 48 50 76Q66 48 87 52Q80 74 50 90Q20 74 13 52z" fill="#fff"/><path d="M50 76Q66 48 87 52Q80 74 50 90z" fill="#dfe8fb"/><circle cx="32" cy="48" r="8" fill="#10214a"/><circle cx="35" cy="45" r="3" fill="#fff"/><circle cx="29.500" cy="51" r="1.500" fill="#fff"/><circle cx="68" cy="48" r="8" fill="#10214a"/><circle cx="71" cy="45" r="3" fill="#fff"/><circle cx="65.500" cy="51" r="1.500" fill="#fff"/><path d="M50 74v4M43 78q3.500 5 7 0q3.500 5 7 0" fill="none" stroke="#10214a" stroke-width="2.200" stroke-linecap="round"/><ellipse cx="50" cy="71" rx="7.500" ry="5.500" fill="#10214a"/><ellipse cx="48" cy="69" rx="2.300" ry="1.300" fill="#fff" opacity=".8"/>`;
// casillas en perspectiva
const px=(u,y)=>256+u*(y-120)/200,cas=(a,b,y,w,c)=>`<path d="M${px(a,y)} ${y}L${px(b,y)} ${y} ${px(b,w)} ${w} ${px(a,w)} ${w}z" fill="${c}"/>`;
const rayos=Array.from({length:12},(_,i)=>`<path d="M256 215L${256+620*Math.cos((i*30-5)*Math.PI/180)} ${215+620*Math.sin((i*30-5)*Math.PI/180)} ${256+620*Math.cos((i*30+10)*Math.PI/180)} ${215+620*Math.sin((i*30+10)*Math.PI/180)}z"/>`).join('');
const fondo=`<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#4b93ff"/><stop offset="1" stop-color="#1a4bb4"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/><g fill="#fff" opacity=".09">${rayos}</g>`;
const suelo=`<g stroke="#fff" stroke-width="9" stroke-linejoin="round">${''}${cas(-118,0,350,404,'#ff8fc0')}${cas(0,118,350,404,'#38c172')}${cas(-59,59,404,474,'#ffd034')}</g>`;
const punto=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.48:r;d+=(i?'L':'M')+(x+k*Math.cos(a)).toFixed(1)+' '+(y+k*Math.sin(a)).toFixed(1)}return d+'z'};
const silueta=`<path d="M10 2L44 26 12 48zM90 2L56 26 88 48zM12 44Q22 24 50 24Q78 24 88 44Q88 66 50 90Q12 66 12 44z" fill="#fff" stroke="#fff" stroke-width="11" stroke-linejoin="round"/>`;
const zorro=`<g transform="translate(68.500 50) scale(3.750)"><g transform="translate(0 2.500)" opacity=".28"><path d="M10 2L44 26 12 48zM90 2L56 26 88 48zM12 44Q22 24 50 24Q78 24 88 44Q88 66 50 90Q12 66 12 44z" fill="#10214a" stroke="#10214a" stroke-width="11" stroke-linejoin="round"/></g>${silueta}${z}<g fill="#ff8f6b" opacity=".0"/></g>`;
const estrella=`<path d="${punto(424,104,56)}" fill="#ffd034" stroke="#fff" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/>`;
const arte=suelo+zorro+estrella;
const s=(c,clip)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${clip?`<clipPath id="c"><rect width="512" height="512" rx="114"/></clipPath><g clip-path="url(#c)">${c}</g>`:c}</svg>`;
const chico=(c,k)=>`<g transform="translate(${256*(1-k)} ${256*(1-k)}) scale(${k})">${c}</g>`;
const marca=`<g transform="translate(106 70) scale(.58)">${zorro}${estrella}</g><text x="256" y="425" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="112">${[...'Recreo'].map((l,i)=>`<tspan fill="${['#ffd034','#ff9ecb','#8fe3ff','#ff8f6b','#8ee6a0','#fff'][i]}">${l}</tspan>`).join('')}</text>`;
const I={redondo:s(fondo+arte,1),lleno:s(fondo+arte),seguro:s(fondo+chico(arte,.82)),frente:s(chico(arte,.62)),fondo:s(fondo),circulo:s(`<clipPath id="o"><circle cx="256" cy="256" r="256"/></clipPath><g clip-path="url(#o)">${fondo+chico(arte,.82)}</g>`)};
fs.writeFileSync(raiz+'icono.svg',I.redondo);
(async()=>{
  const b=await chromium.launch(),p=await b.newPage(),letra=fs.readFileSync(raiz+'fuentes/baloo-2.woff2').toString('base64');
  const foto=async(f,svg,w,h=w,claro)=>{await p.setViewportSize({width:w,height:h});await p.setContent(`<style>@font-face{font-family:Baloo;font-weight:400 800;src:url(data:font/woff2;base64,${letra})}body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`);await p.evaluate(()=>document.fonts.load('800 20px Baloo'));await p.screenshot({path:raiz+f,omitBackground:!!claro});};
  const arranque=(w,h,k)=>{const m=Math.min(w,h)*k;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#1f56c9"/><g transform="translate(${(w-m)/2} ${(h-m)/2}) scale(${m/512})">${marca}</g></svg>`;};
  await foto('icono-192.png',I.lleno,192);await foto('icono-512.png',I.lleno,512);await foto('icono-maskable.png',I.seguro,512);await foto('tienda/ficha/icono-512.png',I.lleno,512);
  const res='tienda/android/app/src/main/res/';
  for(const[d,k]of Object.entries({mdpi:1,hdpi:1.5,xhdpi:2,xxhdpi:3,xxxhdpi:4})){const m=res+`mipmap-${d}/ic_launcher`;
    await foto(m+'.png',I.redondo,48*k,48*k,1);await foto(m+'_round.png',I.circulo,48*k,48*k,1);await foto(m+'_foreground.png',I.frente,108*k,108*k,1);await foto(m+'_background.png',I.fondo,108*k);}
  for(const c of['drawable',...['land','port'].flatMap(o=>['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi'].map(d=>`drawable-${o}-${d}`))]){const f=res+c+'/splash.png',x=fs.readFileSync(raiz+f),w=x.readUInt32BE(16),h=x.readUInt32BE(20);await foto(f,arranque(w,h,.6),w,h);}
  const ios='tienda/ios/App/App/Assets.xcassets/';await foto(ios+'AppIcon.appiconset/AppIcon-512@2x.png',I.lleno,1024);
  for(const n of['','-1','-2'])await foto(ios+`Splash.imageset/splash-2732x2732${n}.png`,arranque(2732,2732,.34),2732);
  await b.close();
})();
