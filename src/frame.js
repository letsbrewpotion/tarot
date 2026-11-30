/* ---------- card frame ---------- */
const SUITS={
 major:{label:'Major Arcana',cap:'#f2e3b3',ring:K.G,win:'M45 372 L45 193 A115 115 0 0 1 275 193 L275 372Z'},
 wands:{label:'Wands',cap:'#f4cbbf',ring:'#b8574a',win:'M45 372 L45 192 C45 136 96 100 160 76 C224 100 275 136 275 192 L275 372Z'},
 cups:{label:'Cups',cap:'#cddff3',ring:'#4d78ad',win:'M45 372 L45 168 A36 36 0 0 1 96 128 A68 68 0 0 1 224 128 A36 36 0 0 1 275 168 L275 372Z'},
 swords:{label:'Swords',cap:'#ffffff',ring:'#8d86a6',win:'M45 372 L45 122 L72 96 L110 96 L160 74 L210 96 L248 96 L275 122 L275 372Z'},
 pentacles:{label:'Pentacles',cap:'#d5e9d3',ring:'#4c8a5b',win:'M45 372 L45 114 A26 26 0 0 0 71 88 L138 88 A22 22 0 0 1 182 88 L249 88 A26 26 0 0 0 275 114 L275 372Z'}
};
const FONT_T="'Cinzel', 'Trajan Pro', Georgia, serif",FONT_B="'Cormorant Garamond', Garamond, Georgia, serif";
let _mctx=null;function measure(txt,font){try{if(!_mctx)_mctx=document.createElement('canvas').getContext('2d');_mctx.font=font;return _mctx.measureText(txt).width;}catch(e){return txt.length*6;}}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function wrap(txt,font,maxW){const words=String(txt).split(/\s+/).filter(Boolean),lines=[];let cur='';words.forEach(w=>{const t=cur?cur+' '+w:w;if(measure(t,font)>maxW&&cur){lines.push(cur);cur=w;}else cur=t;});if(cur)lines.push(cur);return lines;}
function suitIcon(suit,x,y){switch(suit){
 case 'wands':return wand(x-8,y+7,x+8,y-7,true);
 case 'cups':return cup(x,y+9,0.5);
 case 'swords':return quill(x-9,y+7,x+9,y-7,true);
 case 'pentacles':return coin(x,y,7.5);}return '';}
function corner(suit,x,y,flipX,flipY){const o={x,y,s:1};const t=`translate(${x} ${y}) scale(${flipX?-1:1} ${flipY?-1:1})`;let c='';
 switch(suit){
 case 'wands':c=wand(-6,8,10,-8,false)+blossom(10,-8,0.9)+blossom(-2,4,0.6);break;
 case 'cups':c=shell(0,4,0.75,-20)+gl('M-10 12 Q-6 9 -2 12 T6 12',0.9);break;
 case 'swords':c=feather(-4,10,-35,0.55)+feather(4,10,10,0.5,K.L);break;
 case 'pentacles':c=leaf(-8,6,-50,0.8,K.L)+coin(4,0,6);break;
 default:return flower(x,y,1);}
 return `<g transform="${t}">${c}</g>`;}
function badge(card,cfg){const BY=42;let s=ci(160,BY,20,K.C,K.P,2);
 s+=ci(160,BY,16,cfg.cap,K.G,0.8);
 const PIP={Ace:'I',Two:'II',Three:'III',Four:'IV',Five:'V',Six:'VI',Seven:'VII',Eight:'VIII',Nine:'IX',Ten:'X'};
 const rank=String(card.name||'').split(' ')[0];
 if(card.suit!=='major'&&PIP[rank])card=Object.assign({},card,{num:PIP[rank],suit:'major',_pip:true});
 const num=card.num||'';
 if(card.suit==='major'||num){const fz=num.length>3?10:num.length>2?11:12.5;s+=`<text class="bnum" x="160" y="${(BY+fz*0.35).toFixed(2)}" text-anchor="middle" font-family="${FONT_T}" font-size="${fz}" font-weight="600" fill="${K.P}">${num}</text>`;}
 else s+=suitIcon(card.suit,160,BY);
 return s;}
function cardFrame(card,sceneSvg,opts){opts=opts||{};sceneSvg=fixShade(sceneSvg);const cfg=SUITS[card.suit];const id=uid('w');
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 548.57" width="320" height="548.57" class="tcard">`;
 s+=`<defs><clipPath id="${id}"><path d="${cfg.win}"/></clipPath></defs>`;
 s+=`<rect x="1.5" y="1.5" width="317" height="545.57" rx="15" fill="${K.C}" stroke="${K.P}" stroke-width="3"/>`;
 s+=`<rect x="9" y="9" width="302" height="530.57" rx="9" fill="none" stroke="${K.G}" stroke-width="0.9"/><rect x="13" y="13" width="294" height="522.57" rx="7" fill="none" stroke="${K.P}" stroke-width="0.7"/>`;
 s+=`<path d="M24 70 L24 290 M296 70 L296 290" stroke="${K.G}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0 7"/>`;
 s+=sprig(132,42,180,1,4)+sprig(188,42,0,1,4);
 s+=corner(card.suit,43,42,false,false)+corner(card.suit,277,42,true,false);
 s+=badge(card,cfg);
 /* illustration window: as wide as the name banner, within the top half; the art is scaled evenly and anchored to the window's base */
 const WT='translate(160 80.36) scale(1.07 0.74) translate(-160 -74)',ST='translate(160 301) scale(0.76) translate(-160 -372)';
 s=s.replace(`<clipPath id="${id}"><path d="${cfg.win}"/></clipPath>`,`<clipPath id="${id}"><path d="${cfg.win}" transform="${WT}"/></clipPath>`);
 s+=`<g clip-path="url(#${id})"><rect x="30" y="64" width="260" height="248" fill="${opts.bg||K.C}"/><g transform="${ST}">${(sceneSvg.split('<line').length<10&&!opts.noRays)?haloRays((opts.focal||[160,150])[0],(opts.focal||[160,150])[1],50,150,84):''}${sceneSvg}</g></g>`;
 s+=`<path d="${cfg.win}" transform="${WT}" fill="none" stroke="${K.P}" stroke-width="2.3" stroke-linejoin="round"${NS}/>`;
 s+=`<path d="${cfg.win}" transform="${WT} translate(160 230) scale(0.955 0.965) translate(-160 -230)" fill="none" stroke="${K.G}" stroke-width="0.85" stroke-linejoin="round"${NS}/>`;
 /* banner */
 s+=`<path d="M26 326 L37 312 L283 312 L294 326 L283 340 L37 340Z" fill="${K.C}" stroke="${K.P}" stroke-width="1.9" stroke-linejoin="round"/><path d="M34 326 L42 316 L278 316 L286 326 L278 336 L42 336Z" fill="none" stroke="${K.G}" stroke-width="0.8"/>`;
 let tsz=17.5,tf=()=>`600 ${tsz}px ${FONT_T}`;const T=card.name.toUpperCase();while(measure(T,tf())+T.length*2>236&&tsz>11)tsz-=0.5;
 const ls=tsz>=13?2.2:1.2;
 s+=`<text x="160" y="${(326+tsz*0.36).toFixed(1)}" text-anchor="middle" font-family="${FONT_T}" font-size="${tsz}" font-weight="600" fill="${K.P}" letter-spacing="${ls}">${esc(T)}</text>`;
 let ms=18.5;const mf=()=>`italic 500 ${ms}px ${FONT_B}`;while(measure(card.meaning,mf())>268&&ms>17)ms-=0.5;let ml=[card.meaning];if(measure(card.meaning,mf())>268)ml=wrap(card.meaning,mf(),268);const dy=(ml.length-1)*18;
 s+=`<text text-anchor="middle" font-family="${FONT_B}" font-style="italic" font-size="${ms.toFixed(1)}" font-weight="500" fill="#9a7520">`+ml.map((l,i)=>`<tspan x="160" y="${(368+i*18).toFixed(1)}">${esc(l)}</tspan>`).join('')+`</text>`;
 s+=`<path d="M100 ${385+dy} L148 ${385+dy} M172 ${385+dy} L220 ${385+dy}" stroke="${K.G}" stroke-width="0.9" stroke-linecap="round"/>`+sparkle(160,385+dy,4.5,K.G,0.5);
 let fs=18.5,lh=21,mw=268,lines=wrap(card.message,`500 ${fs}px ${FONT_B}`,mw);
 const room=4-(dy?1:0);while(lines.length>room&&fs>14.5){fs-=0.5;lh=fs*1.14;mw=Math.min(276,mw+2);lines=wrap(card.message,`500 ${fs}px ${FONT_B}`,mw);}
 const y0=413+dy+(lines.length<room?(room-lines.length)*lh*0.45:0);
 s+=`<text text-anchor="middle" font-family="${FONT_B}" font-size="${fs}" font-weight="500" fill="${K.P}">`+lines.map((l,i)=>`<tspan x="160" y="${(y0+i*lh).toFixed(1)}">${esc(l)}</tspan>`).join('')+`</text>`;
 /* footer: cauldron mark and sprigs centred on the same line as the lower corner symbols */
 const FY=506.5;
 s+=`<g class="cornerL">`+corner(card.suit,40,FY,false,true)+corner(card.suit,280,FY,true,true)+`</g>`;
 s+=sprig(144,FY,180,0.9,4)+sprig(176,FY,0,0.9,4);
 s+=`<g transform="translate(0 ${FY-521})"><path d="M151 518 C151 526 155 530 160 530 C165 530 169 526 169 518" fill="${K.C}" stroke="${K.P}" stroke-width="1.6" stroke-linecap="round"/><path d="M149 518 L171 518 M154 529 L152 533 M166 529 L168 533" stroke="${K.P}" stroke-width="1.6" stroke-linecap="round"/>`+ci(157.5,512.5,1.6,'none',K.P,0.9)+ci(162,509,1.1,'none',K.P,0.9)+ci(164,513.5,1.2,'none',K.P,0.9)+`</g>`;
 s+='</svg>';return s;}
