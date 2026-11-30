/* ---------- recomposed scenes in the approved Star/Moon style:
   haloed medallion up top, one large central figure, framed landscape ---------- */
function medal(sym,cy,fill){cy=cy||136;return haloRays(160,cy,50,104,80)+`<circle cx="160" cy="${cy}" r="47" fill="none" stroke="${K.G}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0 6"/><circle cx="160" cy="${cy}" r="42" fill="${fill||K.C}" stroke="${K.G}" stroke-width="1.1"/>`+(sym||'');}
function medalP(sym,cy){cy=cy||136;return haloRays(160,cy,50,104,80)+`<circle cx="160" cy="${cy}" r="46" fill="${K.C}" stroke="${K.G}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0 6"/><circle cx="160" cy="${cy}" r="40" fill="${K.L}" stroke="${K.P}" stroke-width="1.8"/>`+(sym||'');}
function sparks(){return [[112,100,5],[208,100,5],[84,150,4.5],[236,150,4.5]].map(p=>sparkle(p[0],p[1],p[2],K.GT,1.1)).join('');}
function clouds2(y){y=y||190;return cloud(76,y,0.95)+cloud(244,y,0.95,true);}
function horizon(y,fill){return sh(`M-40 ${y} L42 ${y} C90 ${y-6} 130 ${y} 160 ${y} C200 ${y} 240 ${y-6} 278 ${y} L360 ${y} L360 400 L-40 400Z`,1.4,fill||K.C);}
function pool(y,rx){return el(160,y,rx||100,18,K.L,K.P,1.6)+gl(`M76 ${y} C90 ${y-4} 104 ${y-4} 118 ${y} C126 ${y+2} 134 ${y+2} 140 ${y} M180 ${y} C186 ${y+2} 194 ${y+2} 202 ${y} C216 ${y-4} 230 ${y-4} 244 ${y}`,1);}
function tufts(){return ln('M50 372 C50 364 48 358 44 354 M54 372 C55 362 58 356 62 352 M270 372 C270 364 272 358 276 354 M266 372 C265 362 262 356 258 352',1.1);}
function crown(x,y,s){return at({x,y,s:s||1},sh('M-12 0 L-14 -14 L-6 -7 L0 -17 L6 -7 L14 -14 L12 0Z',1.4,K.GT)+fl('M2 -12 L6 -7 L14 -14 L12 0 L4 0Z',K.GT2)+ci(0,-17,1.8,K.GT,K.P,1)+ci(-14,-14,1.5,K.GT,K.P,1)+ci(14,-14,1.5,K.GT,K.P,1)+gl('M-11 -3 L11 -3',0.9));}
function scales(x,y,s){return at({x,y,s:s||1},ln('M0 -22 L0 18 M-22 -14 L22 -14 M-6 18 L6 18',1.5)+ln('M-22 -14 L-30 2 M-22 -14 L-14 2 M22 -14 L14 2 M22 -14 L30 2',1)+sh('M-32 2 C-30 9 -14 9 -12 2Z',1.3,K.GT)+sh('M12 2 C14 9 30 9 32 2Z',1.3,K.GT)+ci(0,-22,2.4,K.GT,K.P,1.1));}
function wheel(x,y,r){let s=ci(x,y,r,K.C,K.P,1.6)+ci(x,y,r*0.72,'none',K.G,0.9)+ci(x,y,r*0.16,K.GT,K.P,1.2);for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=ln(`M${(x+r*0.16*Math.cos(a)).toFixed(1)} ${(y+r*0.16*Math.sin(a)).toFixed(1)} L${(x+r*0.72*Math.cos(a)).toFixed(1)} ${(y+r*0.72*Math.sin(a)).toFixed(1)}`,1);}return s;}
function eyeSym(x,y){return sh(`M${x-20} ${y} C${x-10} ${y-12} ${x+10} ${y-12} ${x+20} ${y} C${x+10} ${y+12} ${x-10} ${y+12} ${x-20} ${y}Z`,1.5,K.C)+ci(x,y,7,K.GT,K.P,1.3)+ci(x,y,2.6,K.P);}
function hourglass(x,y){return sh(`M${x-10} ${y-16} L${x+10} ${y-16} C${x+10} ${y-6} ${x+2} ${y-2} ${x+2} ${y} C${x+2} ${y+2} ${x+10} ${y+6} ${x+10} ${y+16} L${x-10} ${y+16} C${x-10} ${y+6} ${x-2} ${y+2} ${x-2} ${y} C${x-2} ${y-2} ${x-10} ${y-6} ${x-10} ${y-16}Z`,1.4,K.C)+fl(`M${x-6} ${y+14} C${x-6} ${y+8} ${x+6} ${y+8} ${x+6} ${y+14}Z`,K.GT);}
function pipRow(fn,n,cx,y,gap){let s='';for(let i=0;i<n;i++)s+=fn(cx+(i-(n-1)/2)*gap,y);return s;}
function arcPips(fn,n,cx,cy,r,a0,a1){let s='';for(let i=0;i<n;i++){const t=n===1?0.5:i/(n-1);const a=(a0+(a1-a0)*t)*Math.PI/180;s+=fn(cx+r*Math.cos(a),cy+r*Math.sin(a));}return s;}
const cupP=(x,y)=>cup(x,y+9,0.55),coinP=(x,y)=>coin(x,y,8),wandP=(x,y)=>wand(x,y+16,x,y-16,true),quillP=(x,y)=>quill(x,y+16,x,y-16,true);
const S2=(m,body,bg)=>()=>({bg:bg||K.C,svg:m+body});

/* ---------- MAJOR ARCANA ---------- */
const MAJOR2=[
/* 0 Fool */S2(medalP(symRose(160,136))+sparks()+starfield(10,60,190,260,250,4),
 pool(352,110)+lilyPad(84,330,22,true)+lilyPad(236,336,20)+lilyPad(118,350,16)+lilyPad(200,356,18)+
 hare({pose:'stand',x:160,y:340,s:1.2,feet:[[-10,0],[16,-10]],arms:[[-22,-30],[26,-80]],hold:p=>stick(p[0]-6,p[1]+14,p[0]+34,p[1]-36)+lanternPaper(p[0]+36,p[1]-14,0.7),acc:[{t:'scarf',c:K.L,flip:true}]})+rose(132,306,1)+lilyPad(160,342,26)),
/* I Magician */S2(medal(lemni(160,136,46))+sparks(),
 horizon(318)+table(160,318,170)+orbitM2()+
 hare({pose:'stand',x:160,y:316,s:1.15,arms:[[-30,-104],[24,-30]],acc:[{t:'band'}]})+wand(124,214,118,176,true)+teacup(170,318,1.3)+starfield(6,150,296,192,302,12)+rose(60,370,1)+rose(80,372,0.8)+rose(240,370,1)+rose(260,372,0.8)),
/* II High Priestess */S2(starfield(12,60,90,260,170,22)+medalP(symTripleMoon(160,136)),
 pillar(72,190,350,24,true,'B')+pillar(248,190,350,24,false,'J')+
 owl({x:160,y:338,s:1.75,acc:[{t:'veil',s:1}],hold:p=>shell(p[0],p[1]+6,1,0,true)})+pool(360,96)+moonC(160,362,8,K.GT)),
/* III Empress */S2(medal(heart(160,140,1.9)+ci(160,131,5.5,'none',K.P,1.4)+ln('M160 136.5 L160 147 M155.5 142 L164.5 142',1.4))+sparks(),
 horizon(318)+wheat(56,330,80)+wheat(66,330,70)+wheat(254,330,82)+wheat(264,330,70)+
 at({x:160,y:356,s:2.9},sh('M-30 0 C-36 -16 -26 -30 -14 -26 C-14 -40 4 -44 10 -32 C20 -40 34 -30 28 -16 C38 -10 34 4 24 4 C12 12 -18 12 -30 0Z',1.6)+sh('M-20 -6 C-26 -16 -16 -26 -6 -22 C0 -32 14 -28 12 -18 C22 -18 22 -4 12 -2 C2 2 -12 2 -20 -6Z',1.3,K.L)+gl('M-26 -4 C-20 -10 -18 -16 -20 -22 M22 -4 C26 -10 26 -16 22 -24 M-6 -30 C-2 -34 2 -34 6 -32',0.9))+
 mouse({x:160,y:316,s:1.8,eyesClosed:true,arms:[[-8,-14],[8,-14]]})+
 at({x:160,y:356,s:2.9},sh('M-24 2 C-18 -8 -10 -6 -4 -2 C2 -8 12 -10 18 -2 C26 -6 32 2 26 6 C10 12 -16 12 -24 2Z',1.3,K.C)+gl('M-14 4 C-10 0 -6 0 -2 3 M6 3 C10 -1 14 -1 18 2',0.7))+
 bee(140,222,1.1)+bee(160,214,1.1,10)+bee(180,222,1.1,20)+gl('M136 230 C148 216 172 216 184 230',0.9)),
/* IV Emperor */S2(medal(crown(160,148,2))+sparks(),
 mountain(72,300,80,70)+mountain(248,300,86,80)+horizon(320)+
 sh('M104 352 L104 214 C104 200 216 200 216 214 L216 352Z',1.7,K.GT)+fl('M190 204 C206 206 216 208 216 214 L216 352 L190 352Z',K.GT2)+ci(116,216,7,K.L,K.P,1.3)+ci(204,216,7,K.L,K.P,1.3)+
 bear({x:160,y:340,s:1.45,arms:[[-14,-28],[20,-22]],acc:[{t:'crown',s:1.1}],hold:p=>scroll(p[0]-8,p[1]-4,1,true)})+
 ram({x:214,y:366,s:0.95,zz:true})),
/* V Hierophant */S2(medal(bell(160,146,1.25))+sparks(),
 pillar(62,190,352,18,false)+pillar(258,190,352,18,false)+horizon(330)+
 tortoise({x:124,y:348,s:1.55})+teapot(176,320,1,-35)+gl('M200 306 C208 312 210 322 210 330',1.1)+teacup(212,342,0.7)+teacup(240,344,0.7)+
 duck(212,318,1.25,true)+duck(244,320,1.15,true)+key(116,370,1.6,-30)+key(204,370,1.6,210)),
/* VI Lovers */S2(medal(symRings(160,136))+starRain(),
 mountain(160,300,90,60)+horizon(318)+tree(64,334,48,0.9)+tree(256,334,48,0.9)+umbrella(160,262,1.5)+
 mouse({x:138,y:344,s:1.75,arms:[[-10,-16],[16,-28]]})+mouse({x:184,y:344,s:1.75,flip:true,arms:[[-10,-16],[6,-24]]})+heart(160,364,0.6)),
/* VII Chariot */S2(medalP(symWingedDisc(160,136))+starfield(16,60,90,260,200,41),
 house(64,286,22,20)+house(88,286,18,16,true)+tower(246,286,22,40)+house(224,286,18,18)+water(290)+
 koi({x:96,y:340,s:0.85,flip:true,fill:K.P})+koi({x:224,y:340,s:0.85,fill:K.C})+gl('M122 336 C140 330 150 322 154 314 M198 336 C180 330 170 322 166 314',1)+
 hare({pose:'stand',x:160,y:306,s:1,arms:[[-22,-40],[26,-74]],acc:[{t:'crown',s:0.8}],hold:p=>wand(p[0]-2,p[1]+28,p[0]+2,p[1]-14,false)+star8(p[0]+2,p[1]-18,6)})+boatPaper(160,318,1.9)),
/* VIII Strength */S2(medal(symPaw(160,138))+sparks(),
 horizon(330)+tigerLie({x:184,y:352,s:1.6})+
 mouse({x:84,y:350,s:1.75,arms:[[-12,-14],[22,-30]],acc:[{t:'flowers',s:0.8}],hold:p=>at({x:p[0]+6,y:p[1]-4,r:-20},sh('M-2 -4 L22 -4 L22 4 L-2 4Z',1.2,K.GT)+ln('M2 4 L2 9 M6 4 L6 9 M10 4 L10 9 M14 4 L14 9 M18 4 L18 9',1))+rays(p[0]+18,p[1]-8,10,18,10,0,360,0.6)})+
 flower(260,370,0.7)+flower(240,374,0.5)),
/* IX Hermit */S2(medalP(lanternSym())+starfield(24,50,84,270,230,9),
 sh('M30 392 L30 336 C90 326 150 280 210 246 C240 230 270 226 290 230 L290 392Z',1.6,K.C)+fl('M210 246 C240 230 270 226 290 230 L290 280 C260 270 230 262 210 246Z',K.L)+
 snail({x:160,y:300,s:1.75,r:-20})+ln('M214 276 L234 200',1.8)+at({x:234,y:206},ln('M0 0 L0 -6',1.1)+sh('M-6 -6 L6 -6 L5 8 L-5 8Z',1.4,K.GT)+ci(0,1,2.5,K.C)+rays(0,1,10,18,14,0,360,0.6))+grass(60,340)+grass(96,334)),
/* X Wheel */S2(medal(wheel(160,136,32))+sparks(),
 clouds2(250)+
 at({x:160,y:262},ci(0,0,54,K.C,K.P,1.8)+ci(0,0,48,'none',K.G,0.9)+capsule(-18,-18,1.4,'#f2e3b3',20)+capsule(14,-26,1.3,'#cddff3',-30)+capsule(24,6,1.4,'#f4cbbf',10)+capsule(-28,12,1.3,'#d5e9d3',-15)+capsule(0,20,1.4,K.W,40)+fl('M28 -34 A44 44 0 0 1 42 10 C38 -4 36 -20 28 -34Z',K.L))+
 at({x:160,y:316},sh('M-44 0 L44 0 L50 60 L-50 60Z',1.8,K.GT)+fl('M22 0 L44 0 L50 60 L26 60Z',K.GT2)+sh('M-52 0 L52 0 L52 -6 L-52 -6Z',1.5,K.GT)+ci(0,26,14,K.C,K.P,1.4)+ci(0,26,3,K.GT,K.P,1.1)+ln('M0 14 L0 38 M-12 26 L12 26',1))+
 ringPlanet(72,262,7)+ringPlanet(248,240,6)+capsule(240,300,0.9,'#cddff3',30)+capsule(78,310,0.9,'#f4cbbf',-20)),
/* XI Justice */S2(medal(scales(160,138,1.2))+sparks(),
 pillar(62,190,352,18,false)+pillar(258,190,352,18,false)+horizon(350)+heronJ2()),
/* XII Hanged One */S2(medalP(eyeSym(160,136)),
 willow(70,262,74)+house(184,300,24,20)+house(210,300,20,16,true)+tower(238,300,20,34)+horizon(302)+water(306)+reflectTown2()+
 hare({pose:'stand',x:150,y:190,s:0.85,r:180,arms:[[-18,-24],[18,-24]],feet:[[-6,0],[10,0]]})+ci(150,284,13,'none',K.G,1)+rays(150,284,15,24,24,0,360,0.6)),
/* XIII Death */S2(medal(butterfly(160,138,2.4))+sparks(),deathScene()),
/* XIV Temperance */S2(medal(symTriSquare(160,136))+sparks(),
 mountain(244,304,70,56)+sh('M30 392 L30 312 C70 308 110 314 140 322 L140 392Z',1.5,K.L)+waves(40,130,338,2,14)+waves(50,120,356,2,14)+sh('M140 392 L140 322 C190 312 240 308 290 312 L290 392Z',1.5,K.C)+irises(224,362)+irises(254,364)+
 cloudSpirit({x:160,y:256,s:1.35})+bowl(96,300,1)+bowl(224,316,1,K.L)+
 `<path d="M104 290 C130 250 186 262 216 306" fill="none" stroke="${K.G}" stroke-width="3.2" stroke-linecap="round"/><path d="M104 290 C130 250 186 262 216 306" fill="none" stroke="${K.L2}" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="6 6"/>`),
/* XV Devil */S2(medalP(pentagram(160,138,26,K.P)),
 sh('M42 392 L42 360 L278 360 L278 392Z',1.4,K.L)+goatPuppet({x:160,y:262,s:1.5})+
 mouse({x:96,y:362,s:1.5,arms:[[-10,-14],[10,-14]]})+mouse({x:224,y:362,s:1.5,flip:true,arms:[[-10,-14],[10,-14]]})+
 ln('M140 292 C126 310 112 322 104 334 C100 338 96 336 96 332 M180 292 C194 310 208 322 216 334 C220 338 224 336 224 332',1.2,K.G)),
/* XVI Tower */S2(medalP(bolt(158,112,1.05)),
 cloud(76,200,1)+cloud(244,196,1,true)+sh('M100 392 C102 368 126 356 160 356 C194 356 218 368 220 392Z',1.6,K.L)+teacupStack2()+
 gl('M158 250 L166 266 L156 280 L164 296',1.4)+bird(232,226,1.4)+birdFly(250,250,1.1)+teacup(70,372,0.7,K.GT)+teacup(250,374,0.65)),
/* XVII Star */S2(medal(star8(160,136,30))+[[160,80],[110,98],[210,98],[84,150],[236,150],[100,206],[220,206]].map(p=>sparkle(p[0],p[1],5,K.GT,1.1)).join(''),
 mountain(76,312,80,44)+horizon(316)+tree(252,320,52,0.95)+bird(250,262,1)+pond(200,352,74,20)+
 hare({x:122,y:352,s:1.3,raise:[40,-50],hold:p=>jug(p[0]+4,p[1]-4,0.8,60)})+streamPour(186,296,198,346,true)+jug(70,350,0.85,-70)+streamPour(60,352,48,372,false)+grass(96,360)),
/* XVIII Moon */S2(medalP(moonC(160,136,26,K.GT,true))+[112,136,160,184,208].map((x,i)=>sh(`M${x} ${198+i%2*8} C${x+3} ${204+i%2*8} ${x+3} ${208+i%2*8} ${x} ${209+i%2*8} C${x-3} ${208+i%2*8} ${x-3} ${204+i%2*8} ${x} ${198+i%2*8}Z`,1,K.GT)).join(''),
 mountain(160,296,120,56)+tower(64,306,24,64)+tower(256,306,24,64)+horizon(306)+
 sh('M150 306 C138 322 172 332 154 352 L176 352 C190 332 158 322 170 306Z',1.2,'#f6f2fb')+mist(318,60,260,7)+
 fox({x:100,y:350,s:0.95,pose:'stand',fill:K.L})+hare({x:226,y:350,s:0.95,flip:true})+
 sh('M42 392 C42 362 100 352 160 352 C220 352 278 362 278 392Z',1.4,K.L)+ripple(100,372,14)+ripple(222,374,14)+crayfish(160,366)),
/* XIX Sun */S2(medal(sunDisc(160,136,22,true)),
 sh('M42 300 L278 300 L278 288 L42 288Z',1.4,K.GT)+ln('M70 288 L70 300 M100 288 L100 300 M130 288 L130 300 M160 288 L160 300 M190 288 L190 300 M220 288 L220 300 M250 288 L250 300',1)+
 sunflower(62,256,0.95,32)+sunflower(98,250,1.05,38)+sunflower(222,250,1.05,38)+sunflower(258,256,0.95,32)+horizon(330)+
 kiteSun(160,222,1)+gl('M160 238 C150 270 134 300 118 318 M160 238 C170 270 186 300 202 318',0.9)+
 hare({pose:'stand',x:112,y:372,s:0.85,arms:[[-18,-30],[20,-70]]})+hare({pose:'stand',x:208,y:372,s:0.85,flip:true,arms:[[-18,-30],[20,-70]]})),
/* XX Judgement */()=>({svg:judgement()}),
/* XXI World */S2(medal(planet(160,136,18))+sparks(),
 wreath(160,286,62,84)+
 hare({pose:'stand',x:160,y:346,s:1,arms:[[-30,-72],[30,-40]],feet:[[-10,0],[12,-12]],hold:p=>wand(p[0]-6,p[1]+16,p[0]+6,p[1]-16,false),acc:[{t:'scarf',c:K.L}]})+wand(124,282,136,252,false)+
 bird(66,240,1)+owl({x:254,y:250,s:0.55})+cat({x:66,y:368,s:0.55,fill:K.GT})+ox({x:256,y:372,s:0.45}))
];
function orbitM2(){return el(160,250,100,22,'none',K.G,0.9)+key(64,250,1.1)+shell(256,252,1)+feather(118,276,70,0.9)+seed(206,228,1.2,30);}
function lanternSym(){return at({x:160,y:140},ln('M0 -22 L0 -16',1.2)+sh('M-10 -16 L10 -16 L8 18 L-8 18Z',1.6,K.GT)+fl('M3 -16 L10 -16 L8 18 L3 18Z',K.GT2)+sh('M-12 -20 L12 -20 L10 -16 L-10 -16Z',1.3,K.P)+star8(0,1,9,K.C)+sh('M-10 18 L10 18 L10 22 L-10 22Z',1.3,K.P));}
function heronJ2(){let s=crane({x:150,y:352,s:1.35,crest:true,fill:K.W});
 s+=sh('M150 282 C128 272 98 272 74 278 C96 282 118 288 146 294Z',1.5,K.W)+sh('M164 282 C188 270 218 270 244 276 C220 282 198 288 168 294Z',1.5,K.W)+gl('M92 278 C108 280 122 284 136 288 M228 276 C212 278 196 282 182 286',0.8)+
 feather(80,276,-80,0.7)+pebble(236,270,1.2);return s;}
function reflectTown2(){return G('translate(0 610) scale(1 -1)',house(184,300,24,20)+house(210,300,20,16,true)+tower(238,300,20,34)).replace(/stroke="#4b2a7a"/g,'stroke="#9d8bbd"');}
function teacupStack2(){let s='';[[356,1.7],[328,1.5],[302,1.32],[279,1.17],[258,1.03],[239,0.92]].forEach(([y,sc],i)=>{s+=teacup(160+(i%2?3:-3)+(i>3?6:0),y,sc,i%2?K.C:K.GT);});return s+bird(178,212,1);}

/* ---------- MINOR ARCANA ---------- */
const symW=(n)=>n===1?wand(160,160,160,112,true)+blossom(160,112,1.2):arcPips((x,y)=>wand(x,y+14,x,y-14,true),Math.min(n,5),160,150,22,200,340);
const symC=()=>cup(160,156,0.95);const symS=()=>quill(160,162,160,110,true);const symP=()=>coin(160,136,22);
/* minor arcana: no medallion; a sunburst radiates from behind the scene and the scene is enlarged to fill the window */
function skyBurst(){let s='';const cx=160,cy=236;for(let k=0;k<48;k++){const a=(k*7.5-90)*Math.PI/180;const long=k%2===0;const r1=26,r2=long?190:150;s+=`<line x1="${(cx+r1*Math.cos(a)).toFixed(1)}" y1="${(cy+r1*Math.sin(a)).toFixed(1)}" x2="${(cx+r2*Math.cos(a)).toFixed(1)}" y2="${(cy+r2*Math.sin(a)).toFixed(1)}" stroke="${K.G}" stroke-width="${long?0.75:0.5}" stroke-linecap="round"/>`;}
 return s+[[88,112,5],[232,112,5],[66,170,4],[254,170,4],[124,92,3.4],[196,92,3.4],[160,84,4.6]].map(p=>sparkle(p[0],p[1],p[2],K.GT,1.1)).join('');}
const MINOR_SCALE=1.08;
const MW=(sym,body,bg)=>()=>({bg:bg||K.C,svg:skyBurst()+G(`translate(160 378) scale(${MINOR_SCALE}) translate(-160 -378)`,body)}),MC=MW;
const WANDS2=[
/* Ace */MW(wand(160,162,160,110,true)+blossom(160,110,1.3),horizon(340)+wand(160,352,160,206,false)+[[154,214],[168,200],[148,240],[172,250],[160,196]].map(p=>blossom(p[0],p[1],1.3)).join('')+leaf(160,280,-140,1.1)+leaf(162,260,-40,1.1,K.L)+fox({x:216,y:366,s:1.05,flip:true,raise:[34,-50]})+blossom(90,360,1)+blossom(106,366,0.7)+tufts()),
/* Two */MW(lanternGlobe(160,136,1.6),bamboo(74,372,196)+bamboo(246,372,196)+roof(42,278,356)+fox({x:160,y:330,s:1.25,raise:[30,-74],hold:p=>ln(`M${p[0]} ${p[1]} L${p[0]} ${p[1]-12}`,1.2)+lanternGlobe(p[0],p[1]-24,1)})+ln('M74 210 C120 230 200 230 246 210',1,K.G)),
/* Three */MW(sailboat(160,152,1.2,RED),water(300)+sailboat(196,300,0.7,RED)+sailboat(234,312,0.85,RED)+sailboat(262,296,0.55,RED)+sh('M30 392 L30 280 C70 276 110 290 128 316 C138 336 140 366 144 392Z',1.6,K.C)+fl('M104 292 C118 304 128 324 132 346 L138 392 L120 392 C118 350 114 316 104 292Z',K.L)+wand(54,330,56,226,true)+wand(76,334,78,232,true)+fox({x:100,y:322,s:1.15})),
/* Four */MW(wreathSmall(),fourWands()),
/* Five */MW(pipRow((x,y)=>wand(x,y+16,x,y-16,false),5,160,136,11),horizon(350)+wand(64,300,236,240)+wand(84,236,256,310)+wand(120,212,186,360)+wand(200,212,124,356)+fox({x:86,y:366,s:0.75})+fox({x:236,y:370,s:0.75,flip:true})+fox({x:160,y:374,s:0.65,pose:'leap'})),
/* Six */MW(at({x:160,y:136},el(0,0,24,12,'none',K.G,2))+wand(160,160,166,110,false),horizon(350)+wand(62,392,72,236,true)+wand(258,392,248,236,true)+wand(92,392,96,262,true)+wand(228,392,224,262,true)+tortoise({x:166,y:362,s:1.6})+fox({x:160,y:318,s:0.95,raise:[30,-60],hold:p=>wand(p[0],p[1]+26,p[0]+6,p[1]-24,false)+el(p[0]+6,p[1]-28,9,4.5,'none',K.G,1.4)})),
/* Seven */MW(wand(160,162,160,110,false),hills(310,30,290,[[160,46]],K.C)+sh('M140 268 A18 13 0 0 1 176 268Z',1.4,K.P)+wand(62,392,92,316)+wand(90,392,112,326)+wand(128,392,136,334)+wand(192,392,184,334)+wand(228,392,208,326)+wand(258,392,232,316)+fox({x:160,y:276,s:1.15,pose:'stand'})+wand(204,272,232,196,false)),
/* Eight */MC(burst(160,136,22)+wand(140,152,180,120,false),[0,1,2,3,4,5,6,7].map(i=>{const x=60+(i%4)*36,y=200+Math.floor(i/4)*36+(i%4)*6;return wand(x,y,x+60,y+34,false)+burst(x-3,y-3,5);}).join('')+horizon(352)+fox({x:160,y:340,s:1.15,pose:'leap',r:-8}),'#f5f0fa'),
/* Nine */MW(sunDisc(160,136,16),fence(52,268,346,8,118)+horizon(346)+wand(219,378,224,222,false)+fox({x:158,y:368,s:1.2,eyesClosed:true,acc:[{t:'bandage',r:10}],raise:[50,-56]})+sh('M215.5 296 C215 291 220 289 224.5 290.5 C228 292 228.5 298 225 301.5 C221 304.5 216 301 215.5 296Z',1.5,K.GT)+ln('M218.6 291.2 C220.6 293.4 222.6 294 224.8 293.6 M217.4 294.6 C219.6 296.8 222.2 297.4 225.6 296.8 M217.2 298 C219.4 299.8 221.8 300.4 224.4 300',1)),
/* Ten */MW(house(160,150,34,24,true),horizon(330)+gl('M140 392 C170 360 200 344 230 330',1).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+house(246,330,26,22,true)+[0,1,2,3,4,5,6,7,8,9].map(i=>wand(90+i*5,330-i*1,150+i*4.5,186-i*0.6,false)).join('')+ln('M106 290 L168 280 M120 240 L176 232',2.2,K.P)+fox({x:128,y:372,s:1.15,pose:'stand',r:-6})),
/* Page */MW(wand(160,162,160,112,false)+leaf(160,112,-70,1,K.L)+leaf(161,114,-110,1),horizon(352)+wand(214,372,212,236,false)+leaf(212,234,-70,0.9,K.L)+leaf(213,236,-110,0.9)+rays(212,228,10,34,22,0,360,0.7)+ci(212,228,5,K.GT,K.P,1.2)+fox({x:136,y:372,s:1.25,acc:[{t:'satchel'},{t:'hat',r:-8,s:0.9}],raise:[34,-48]})),
/* Knight */MW(pyramid(160,156,44),dunes(318)+pyramid(240,300,50)+windLines(48,250)+ostrich({x:154,y:372,s:1.45,fill:RED})+fox({x:116,y:306,s:0.72,acc:[{t:'scarf',c:RED,s:1.4}],raise:[34,-66],hold:p=>wand(p[0],p[1]+30,p[0]+4,p[1]-30,true)})),
/* Queen */MW(crown(160,150,2)+sunflower(160,124,0.6),sunflower(60,254,1,80)+sunflower(260,254,1,80)+sunflower(84,226,0.85,110)+sunflower(236,226,0.85,110)+horizon(350)+fox({x:154,y:370,s:1.3,acc:[{t:'crown'}],raise:[34,-66],hold:p=>wand(p[0],p[1]+50,p[0]+4,p[1]-40,true)})+cat({x:236,y:372,s:0.75,fill:K.P,flip:true})),
/* King */MC(crown(160,150,2)+salamanderRing(160,128,0.5),kingWands(),'#f5f0fa'),
];
const CUPS2=[
/* Ace */MC(doveWafer(160,138),aceCups()),
/* Two */MC(heart(160,138,1.5)+sh('M140 134 C126 120 112 124 104 130 C116 132 126 138 140 142Z',1.2)+sh('M180 134 C194 120 208 124 216 130 C204 132 194 138 180 142Z',1.2),water(326)+otter({x:116,y:352,s:1.45,arms:[[-10,-34],[30,-60]],hold:p=>acornCup(p[0],p[1],1.2,20)})+otter({x:204,y:352,s:1.45,flip:true,arms:[[-10,-34],[30,-60]],hold:p=>acornCup(p[0],p[1],1.2,20)})+water(346)),
/* Three */MC(lanternPaper(160,138,1.4),lanternLine(44,276,196,4)+otter({x:94,y:364,s:1.15,arms:[[-12,-30],[22,-80]],hold:p=>cup(p[0],p[1]+4,0.6)})+otter({x:160,y:356,s:1.25,arms:[[-18,-84],[18,-84]],hold:p=>cup(p[0]-18,p[1]+2,0.6)})+otter({x:226,y:364,s:1.15,flip:true,arms:[[-12,-30],[22,-80]],hold:p=>cup(p[0],p[1]+4,0.6)})+water(350),'#f5f0fa'),
/* Four */MW(lilyPad(160,148,26)+cup(160,146,0.7),water(266)+tree(256,300,70,0.8)+lilyPad(76,300,22)+cup(76,298,0.6)+lilyPad(112,322,20)+cup(112,320,0.6)+lilyPad(70,350,20)+cup(70,348,0.6)+otter({x:186,y:350,s:1.45,pose:'float',eyesClosed:true,arms:[[24,-12],[20,-10]]})+lilyPad(226,248,18)+cup(226,244,0.6)+rays(226,234,14,28,16,0,360,0.6)),
/* Five */MC(moonC(160,136,22,K.GT),cloud(80,206,1)+water(250)+at({x:236,y:250},sh('M-34 0 C-24 -20 24 -20 34 0',1.6,'none')+ln('M-34 0 L-34 8 M34 0 L34 8',1.6))+tower(272,250,14,30)+horizon(306)+cup(214,322,0.75)+cup(246,326,0.75)+otter({x:140,y:354,s:1.3,eyesClosed:true,arms:[[-8,-38],[8,-38]]})+tipCup(66,348,0.75,100)+tipCup(188,350,0.75,80)+tipCup(222,354,0.75,105),'#f5f0fa'),
/* Six */MW(flowerCup(160,158,1.1),sixCups()),
/* Seven */MC(cup(160,160,0.8)+bubble(160,118,13,star8(160,118,7)),sevenCups(),'#f5f0fa'),
/* Eight */MC(moonC(160,136,22,K.GT,true),mountain(214,262,120,60)+water(262)+otter({x:206,y:286,s:0.95,pose:'swim'})+[[60,370],[88,370],[116,370],[144,370],[172,370],[74,336],[102,336],[130,336]].map(p=>cup(p[0],p[1],0.65)).join('')+sh('M42 372 L190 372 L190 378 L42 378Z',1.3,K.GT2),'#f5f0fa'),
/* Nine */MW(cup(160,158,0.9)+rays(160,140,26,36,12,0,360,0.6),sh('M54 290 C54 210 266 210 266 290',1.6,'none')+[...Array(9)].map((_,i)=>{const a=Math.PI*(0.08+i*0.105);return cup((160-104*Math.cos(a)).toFixed(1),(296-80*Math.sin(a)).toFixed(1),0.55);}).join('')+sh('M100 372 C100 340 220 340 220 372Z',1.6,K.GT)+otter({x:160,y:352,s:1.55,eyesClosed:true,arms:[[-4,-36],[4,-34]]})),
/* Ten */MW(rainbow(160,156,30)+cup(160,148,0.5),rainbow(160,300,104)+[...Array(10)].map((_,i)=>{const a=Math.PI*(i/9);return cup((160-98*Math.cos(a)).toFixed(1),(308-98*Math.sin(a)).toFixed(1),0.5);}).join('')+water(316)+otter({x:110,y:350,s:1.1,pose:'float',eyesClosed:true})+otter({x:214,y:352,s:1,pose:'float',eyesClosed:true,flip:true})+otter({x:150,y:336,s:0.6,pose:'float',eyesClosed:true})+otter({x:184,y:338,s:0.55,pose:'float',eyesClosed:true,flip:true})+sh('M52 356 L268 356 L258 374 L62 374Z',1.6,K.GT2)+ln('M84 356 L84 374 M118 356 L118 374 M152 356 L152 374 M186 356 L186 374 M220 356 L220 374',1)),
/* Page */MW(fish(160,138,2.4),water(344)+otter({x:150,y:356,s:1.6,arms:[[18,-46],[26,-44]],hold:p=>cup(p[0]+2,p[1]+10,0.85)+at({x:p[0]+6,y:p[1]-18,r:-60,s:0.7},fish(0,0,1.4))})),
/* Knight */MW(seahorse({x:160,y:146,s:0.9}),water(326)+bigWave(66,350,0.8)+bigWave(256,350,0.75,true)+knightCups()),
/* Queen */MC(crown(160,148,2)+shell(160,128,0.6),coral(62,370,1.4)+coral(258,370,1.5)+sh('M104 372 L104 248 C104 220 216 220 216 248 L216 372Z',1.6,'#f7ddd3')+shell(160,250,1.6)+otter({x:160,y:364,s:1.45,acc:[{t:'crown'}],arms:[[-4,-30],[4,-30]],hold:p=>lidCup(p[0]-4,p[1]+16,0.8)})),
/* King */MC(crown(160,148,2)+cup(160,128,0.45),kingCups())
];
const QB=(x1,y1,x2,y2)=>quill(x1,y1,x2,y2,true);
const symQB=()=>QB(160,164,160,108);
const SWORDS2=[
/* Ace */MW(symQB(),cloud(70,262,1.4)+cloud(250,252,1.4,true)+horizon(356)+QB(160,346,160,206)+crown(160,204,1.1)+sprig(146,208,150,0.6,3)+sprig(174,208,30,0.6,3)+crane({x:104,y:372,s:1.15})),
/* Two */MC(symQB(),moonC(232,214,12,K.GT)+water(318)+rocks(70,330)+rocks(254,334)+crane({x:150,y:360,s:1.5,oneLeg:true,blind:true})+QB(98,332,232,200)+QB(222,332,88,200),'#f5f0fa'),
/* Three */MC(symQB(),cloud(80,206,1.1)+cloud(240,200,1,true)+[70,100,130,190,220,250].map((x,i)=>gl(`M${x} ${226+i%2*6} L${x-6} ${242+i%2*6}`,1)).join('')+heart(126,290,3.2,K.C)+QB(80,252,170,304)+QB(172,252,82,304)+QB(126,226,126,334)+horizon(356)+crane({x:226,y:372,s:1.05,flip:true}),'#f5f0fa'),
/* Four */MW(symQB(),reeds(46,368,6,60,4)+reeds(244,368,6,56,9)+[118,160,202].map(x=>ln(`M${x} 196 L${x} 206`,1)+QB(x,206,x,286)).join('')+horizon(360)+nest(160,346,150)+craneRest(160,342,1.7)+QB(84,364,236,364)),
/* Five */MW(symQB(),cloud(80,206,1.1)+cloud(244,214,1,true)+water(290)+crane({x:228,y:300,s:0.5,flip:true})+crane({x:256,y:296,s:0.45,flip:true})+horizon(318)+QB(56,372,110,360)+QB(200,376,252,384)+crane({x:136,y:372,s:1.3,hold:p=>QB(p[0]-6,p[1]+4,p[0]+30,p[1]-6)+QB(p[0]-6,p[1]+8,p[0]+32,p[1]+8)+QB(p[0]-6,p[1]+12,p[0]+30,p[1]+22)})),
/* Six */MW(symQB(),tree(244,272,30,0.6)+hills(272,170,290,[[246,8]],K.C)+water(272)+boatPaper(138,350,2)+[92,106,120,156,170,184].map(x=>QB(x,350,x+(x-138)*0.08,280)).join('')+crane({x:208,y:344,s:0.95})+ln('M248 256 L272 392',1.8)),
/* Seven */MC(symQB(),moonC(232,212,11,K.GT)+tent(72,322,62)+tent(126,318,48)+horizon(322)+QB(254,376,254,300)+QB(270,376,270,306)+crane({x:196,y:376,s:1.25,r:4})+[0,1,2,3,4].map(k=>QB(146+k*1.5,312+k*7,254,294+k*10)).join('')+sh('M176 300 C192 290 212 296 218 314 C208 328 188 332 174 328Z',1.5,K.W),'#f5f0fa'),
/* Eight */MW(symQB(),hills(290,150,290,[[240,18]],K.C)+tower(240,272,22,40)+water(352)+[...Array(8)].map((_,i)=>{const a=-Math.PI*0.92+i*Math.PI*0.26;const x=160+80*Math.cos(a),y=362+16*Math.sin(a);return QB(x,y,x,y-80);}).join('')+crane({x:160,y:356,s:1.2})),
/* Nine */MC(symQB(),sh('M54 312 L266 312',1,'none')+[...Array(9)].map((_,i)=>QB(66,206+i*11.5,254,206+i*11.5)).join('')+sh('M54 392 L54 330 L266 330 L266 392Z',1.6,K.L)+sh('M50 330 L270 330 L270 322 L50 322Z',1.4,K.GT)+crane({x:140,y:334,s:0.9})+lamp(238,320,1.2),'#ebe3f4'),
/* Ten */MW(symQB(),sunDisc(160,312,24)+rays(160,312,36,120,40,-90,90)+water(316)+horizon(346)+crane({x:176,y:340,s:1.1})+[...Array(10)].map((_,i)=>{const x=58+i*21;return QB(x-12,366-(i%2)*3,x+14,346+(i%2)*4);}).join('')+gl('M128 254 L118 250 M126 238 L116 232 M226 238 L236 232 M224 254 L234 250',1)),
/* Page */MW(symQB(),cloud(80,210,1)+windLines(56,250)+birdFly(236,226,1)+letter(232,262,1.3,-20)+horizon(352)+QB(112,374,118,232)+crane({x:150,y:368,s:0.95,acc:[{t:'scarf',c:K.L}]})+tufts()),
/* Knight */MC(symQB(),knightSwords(),'#ece5f4'),
/* Queen */MW(symQB(),queenSwords(),'#f6f2fa'),
/* King */MC(symQB(),kingSwords(),'#f5f0fa')
];
const PENTS2=[
/* Ace */MW(coin(160,136,24,true),sh('M70 340 L70 290 A90 90 0 0 1 250 290 L250 340',1.6,'none')+[82,100,220,238].map(x=>flower(x,300,0.7)).join('')+mountain(160,336,70,40)+horizon(340)+gl('M160 392 C150 370 170 352 160 340',1).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+heroCoin(212,250,16,true)+cat({x:116,y:376,s:1.35,raise:[34,-60]})),
/* Two */MW(coin(160,136,22),bigWave(76,290,0.9)+bigWave(252,290,0.9,true)+at({x:160,y:356,r:-6},sh('M-70 0 L70 0 L56 20 L-56 20Z',1.6,K.GT2))+water(366)+lemni(160,236,96)+coin(112,236,14)+coin(208,236,14)+cat({x:160,y:346,s:1.4,r:-6,acc:[{t:'hat'}]})),
/* Three */MW(coin(160,136,22),sh('M90 372 L90 226 C90 186 230 186 230 226 L230 372Z',1.6,K.C)+fl('M200 196 C220 206 230 216 230 226 L230 372 L200 372Z',K.L)+coin(160,226,14)+coin(124,256,10)+coin(196,256,10)+ln('M90 290 L230 290',1.2)+ladder(100,372,120,290)+cat({x:116,y:340,s:0.75,fill:K.GT})+cat({x:204,y:376,s:0.95,fill:K.L,stripes:true,raise:[24,-30],hold:p=>scroll(p[0]+6,p[1],0.8,true)})+cat({x:58,y:376,s:0.8,flip:true})),
/* Four */MW(coin(160,136,22),house(62,306,22,28)+tower(86,308,16,40)+house(258,306,22,28)+tower(234,308,16,40)+horizon(312)+coin(134,348,11)+coin(186,348,11)+cat({x:160,y:338,s:1.55,fill:K.GT,stripes:true})+coin(160,220,14)+coin(160,296,15)+ln('M146 292 C150 286 154 286 156 290 M174 292 C170 286 166 286 164 290',1.4)),
/* Five */MC(coin(160,136,22),snow(55)+sh('M180 372 L180 206 L280 206 L280 372Z',1.6,K.L)+door(212,372,34,74,true)+sh('M238 270 L238 232 A16 16 0 0 1 270 232 L270 270Z',1.3,K.GT)+[[254,236],[244,249],[264,249],[248,262],[260,262]].map(p=>coin(p[0],p[1],4.6)).join('')+horizon(352,'#fdfbff')+cat({x:84,y:376,s:0.85,pose:'walk',fill:K.L})+cat({x:150,y:378,s:0.78,pose:'walk',acc:[{t:'scarf',c:K.L}]}),'#eee8f4'),
/* Six */MW(coin(160,136,22),horizon(350)+cat({x:160,y:350,s:1.5,fill:K.GT,acc:[{t:'hat'}],raise:[24,-40],hold:p=>coin(p[0]+6,p[1]-4,6)})+cat({x:84,y:376,s:0.75,raise:[20,-30]})+cat({x:236,y:378,s:0.75,flip:true,raise:[20,-30]})+coin(96,318,7)+coin(224,320,7)+coin(120,300,6)+coin(200,300,6)+coin(196,330,6)),
/* Seven */MW(coin(160,136,22),horizon(360)+coinVine(206,360,170,[[18,-160,9],[-14,-132,9],[20,-110,9],[-18,-86,9],[22,-64,9],[-14,-42,9],[18,-20,9]])+cat({x:110,y:366,s:1.4,fill:K.L,stripes:true})+at({x:58,y:366,s:1},sh('M-10 0 L10 0 L12 -18 L-12 -18Z',1.4,K.GT)+ln('M12 -14 L24 -22',1.6)+ln('M-12 -14 C-20 -14 -20 -4 -12 -4',1.3))),
/* Eight */MW(coin(160,136,22),[60,88,116,204,232,260].map(x=>coin(x,214,11)).join('')+coin(74,246,10)+workbench(160,326,170)+coin(200,318,10)+ci(200,318,3,K.P)+cat({x:126,y:326,s:1.3,acc:[{t:'spect'}],raise:[50,-14],hold:p=>at({x:p[0]+4,y:p[1]-10},sh('M-4 -8 L4 -8 L4 6 L-4 6Z',1.2,K.GT2)+sh('M-8 6 L8 6 L8 12 L-8 12Z',1.2,K.GT))})),
/* Nine */MW(coin(160,136,22),tree(72,320,84,1.05)+tree(248,320,92,1.05)+[[52,-102],[76,-116],[94,-98],[64,-86],[226,-112],[252,-124],[270,-104],[238,-92],[256,-84]].map(([x,y])=>ln(`M${x} ${320+y-12} L${x} ${320+y-7}`,1)+coin(x,320+y,6.5)).join('')+house(160,282,30,20,true)+horizon(320)+cat({x:150,y:372,s:1.4,pose:'walk',acc:[{t:'flowers',s:0.8}]})+bird(196,262,1)),
/* Ten */MW(coin(160,136,22),table(160,334,190)+teapot(160,328,0.7)+teacup(112,330,0.5)+teacup(208,330,0.5)+horizon(366)+cat({x:72,y:330,s:1.15,fill:K.L,acc:[{t:'spect'}]})+cat({x:250,y:330,s:1.15,fill:K.GT,flip:true})+cat({x:196,y:330,s:0.65})+[[78,236],[104,220],[132,210],[160,206],[188,210],[216,220],[242,236],[118,248],[160,240],[202,248]].map(p=>coin(p[0],p[1],8.5)).join('')),
/* Page */MW(coin(160,136,22),mountain(236,306,90,46)+tree(66,320,48,0.85)+tree(258,322,34,0.7)+sunDisc(176,250,15)+fieldRows(320)+flower(70,346,0.7)+flower(250,348,0.7)+cat({x:140,y:358,s:1.45,raise:[22,-56],hold:p=>coin(p[0]+4,p[1]-10,10)+ci(p[0]+4,p[1]-10,2.2,K.C,K.P,1)})),
/* Knight */MW(coin(160,136,22),fieldRows(310)+tree(60,310,40,0.8)+ox({x:156,y:372,s:1.6})+cat({x:140,y:290,s:0.85,raise:[24,-50],hold:p=>coin(p[0]+4,p[1]-6,8)})),
/* Queen */MW(coin(160,136,22),ln('M52 200 L268 200',1.4)+[70,100,220,250].map((x,i)=>ln(`M${x} 200 L${x} ${220+i%2*8}`,1)+leaf(x,224+i%2*8,90,0.8,i%2?K.L:K.C)).join('')+pot(204,354,1.35)+steam(194,318)+horizon(382)+cat({x:110,y:376,s:1.5,patches:true,acc:[{t:'crown'}],raise:[46,-50],hold:p=>ln(`M${p[0]} ${p[1]} L${p[0]+40} ${p[1]+10}`,1.6)})+hare({x:260,y:378,s:0.62,flip:true})+coin(204,354,9)),
/* King */MW(coin(160,136,22),tower(62,310,20,60)+tower(258,310,20,60)+horizon(318)+chest(160,372,2.2)+[[-56,-46],[-36,-68],[36,-70],[56,-46]].map(p=>leaf(160+p[0],372+p[1],p[0]*2,0.9,K.L)).join('')+ln('M102 320 C90 340 100 360 94 372 M218 320 C230 340 220 360 226 372',1.2)+cat({x:160,y:310,s:1.45,fill:K.GT,acc:[{t:'crown',s:1.1}],raise:[24,-40],hold:p=>coin(p[0]+4,p[1]-4,9)}))
];
function snowflake(x,y){let s='';for(let i=0;i<6;i++){const a=i*Math.PI/3;s+=ln(`M${x} ${y} L${(x+22*Math.cos(a)).toFixed(1)} ${(y+22*Math.sin(a)).toFixed(1)}`,1.4)+ln(`M${(x+13*Math.cos(a)).toFixed(1)} ${(y+13*Math.sin(a)).toFixed(1)} L${(x+18*Math.cos(a+0.4)).toFixed(1)} ${(y+18*Math.sin(a+0.4)).toFixed(1)} M${(x+13*Math.cos(a)).toFixed(1)} ${(y+13*Math.sin(a)).toFixed(1)} L${(x+18*Math.cos(a-0.4)).toFixed(1)} ${(y+18*Math.sin(a-0.4)).toFixed(1)}`,1);}return s+ci(x,y,3,K.GT,K.P,1.1);}
const MINOR2=WANDS2.concat(CUPS2,SWORDS2,PENTS2);

/* Judgement: a winged heron herald sounds a conch from the clouds; a hare family rises from open boxes on the sea */
function tritonConch(x,y,s,r){return at({x,y,s:s||1,r:r||0},
 sh('M-34 -2 C-24 -6 -8 -12 6 -14 C14 -15 20 -18 26 -22 C34 -16 36 0 34 14 C30 18 24 18 18 14 C6 10 -16 6 -34 2Z',1.6,K.C)+
 fl('M6 -14 C14 -15 20 -18 26 -22 C34 -16 36 0 34 14 C30 18 24 18 18 14 C24 6 24 -6 6 -14Z',K.GT)+
 sh('M26 -22 C40 -20 46 -4 40 14 C38 20 32 22 28 18 C34 10 36 -6 26 -22Z',1.5,K.GT)+fl('M30 -16 C38 -12 40 2 36 14 C34 16 32 16 31 15 C35 6 35 -6 30 -16Z',K.GT2)+
 ln('M-24 -5 C-22 -2 -22 1 -24 3 M-14 -8 C-11 -4 -11 2 -14 5 M-3 -11 C1 -6 1 3 -3 8 M8 -14 C12 -8 12 4 8 11',1.1)+
 gl('M-18 -1 L-10 -2 M-6 -4 L2 -5',0.8)+sh('M-38 -3 L-34 -2 L-34 2 L-38 3Z',1.2,K.GT));}
function soundWaves(x,y){return gl(`M${x} ${y-10} C${x-8} ${y-4} ${x-8} ${y+4} ${x} ${y+10} M${x-8} ${y-16} C${x-18} ${y-6} ${x-18} ${y+6} ${x-8} ${y+16} M${x-16} ${y-22} C${x-28} ${y-8} ${x-28} ${y+8} ${x-16} ${y+22}`,1.1);}
function herald(){/* frontal winged heron, head turned left, conch at beak */
 let w='';const wing=(f)=>at({x:160,y:150,flip:f},sh('M6 6 C20 -10 40 -30 74 -48 C86 -54 96 -52 96 -44 C94 -36 88 -32 80 -28 C90 -26 92 -18 84 -14 C78 -10 70 -10 64 -10 C70 -6 70 2 62 4 C50 8 30 14 8 18Z',1.7,K.W)+
  fl('M8 18 C30 14 50 8 62 4 C70 2 70 -6 64 -10 C56 -4 40 4 10 10Z',K.L)+gl('M16 2 C34 -12 54 -26 78 -40 M20 8 C40 -2 58 -12 76 -22 M24 12 C42 6 56 -2 66 -6',0.8));
 w+=wing(false)+wing(true);
 w+=sh('M146 150 C144 132 150 120 160 118 C170 120 176 132 174 150 C172 170 166 182 160 184 C154 182 148 170 146 150Z',1.8,K.W)+fl('M160 118 C170 120 176 132 174 150 C172 170 166 182 160 184 C166 170 168 140 160 118Z',K.L);
 w+=sh('M154 122 C150 112 152 102 156 96 L163 96 C160 104 160 114 164 122Z',1.6,K.W)+sh('M150 96 C148 88 154 84 160 85 C165 86 167 91 165 96 C162 99 154 100 150 96Z',1.6,K.W)+el(158,86.5,3.2,1.6,K.G)+eye(155,92,1.2)+sh('M150 93 L136 97 L150 98Z',1.2,K.GT);
 w+=ln('M150 182 L148 196 M170 182 L172 196',1.4);
 w+=tritonConch(112,108,0.9,-150)+soundWaves(72,122);
 w+=at({x:98,y:118},ln('M0 0 L-2 10',1.1)+sh('M-14 10 L10 8 L12 34 L-12 36Z',1.4,K.C)+ln('M-1 13 L0 32 M-9 22 L9 21',1.6,K.G));
 return w;}
function coffin(x,y,s){return at({x,y,s:s||1},sh('M-26 -12 L26 -12 L20 4 L-20 4Z',1.6,K.GT2)+fl('M8 -12 L26 -12 L20 4 L6 4Z',K.GT)+ln('M-24 -7 L24 -7',0.9,K.G)+sh('M24 -12 L36 -26 L40 -24 L28 -10Z',1.4,K.GT2));}
function judgement(){let s=haloRays(160,150,40,112,84)+sparks();
 s+=cloud(76,214,1.2)+cloud(244,214,1.2,true)+cloud(160,226,1.45);
 s+=G('translate(160 168) scale(0.86) translate(-160 -150)',herald());
 s+=mountain(58,316,80,96)+mountain(262,316,80,96)+fl('M46 244 L58 220 L70 244 L64 240 L58 246 L52 240Z',K.C)+fl('M250 244 L262 220 L274 244 L268 240 L262 246 L256 240Z',K.C);
 s+=water(312);
 s+=hare({pose:'stand',x:94,y:346,s:0.62,arms:[[-26,-92],[26,-92]]})+coffin(94,352,1);
 s+=hare({pose:'stand',x:160,y:344,s:0.48,arms:[[-24,-90],[24,-90]]})+coffin(160,350,0.8);
 s+=hare({pose:'stand',x:226,y:346,s:0.62,flip:true,arms:[[-26,-92],[26,-92]]})+coffin(226,352,1);
 s+=ripple(94,368,22)+ripple(160,364,16)+ripple(226,368,22);
 return s;}

/* Knight of Cups: otter sits astride a seahorse, reins in one paw, cup offered forward */
/* a fluid seahorse in profile, facing left: tube snout, coronet, arched back, ridged belly, curled tail */
function seahorseFluid(o){const F=K.GT;let s='';
 const tail='M-1 0 C-6 16 -4 30 6 34 C15 37 22 29 18 22 C15 17 9 19 10 24';
 s+=`<path d="${tail}" fill="none" stroke="${K.P}" stroke-width="9.5" stroke-linecap="round"${NS}/><path d="${tail}" fill="none" stroke="${F}" stroke-width="6.2" stroke-linecap="round"${NS}/>`;
 s+=sh('M19 -46 C29 -48 34 -38 29 -28 C26 -28 22 -29 19 -30Z',1.2,K.L)+ln('M21 -44 L27 -40 M21 -39 L28 -35 M21 -34 L27 -31',0.8,K.P);
 const body='M-40 -77 C-32 -80 -22 -82 -15 -86 C-13 -94 -5 -98 2 -95 C8 -91 10 -83 8 -77 C12 -72 14 -66 12 -60 C20 -50 24 -34 20 -20 C16 -8 8 -1 2 4 L-6 1 C-5 -8 -9 -18 -13 -28 C-21 -36 -22 -49 -15 -58 C-13 -62 -12 -66 -14 -70 C-20 -72 -30 -72 -39 -72 C-41 -73 -41 -76 -40 -77Z';
 s+=sh(body,1.7,F);
 s+=fl('M12 -60 C20 -50 24 -34 20 -20 C16 -8 8 -1 2 4 L-1 3 C8 -6 14 -20 14 -34 C14 -46 11 -54 8 -58Z',K.GT2);
 s+=ln('M-17 -52 C-10 -55 0 -55 12 -52 M-19 -44 C-10 -46 2 -46 16 -43 M-18 -36 C-10 -37 2 -37 17 -34 M-14 -28 C-8 -28 4 -27 15 -25 M-10 -19 C-4 -18 4 -17 11 -16 M-6 -10 C-2 -9 3 -8 7 -7',0.9,K.G);
 s+=ln('M-5 -96 L-3 -101 L0 -96 L3 -101 L5 -94',1.2);
 s+=sh('M-4 -66 C2 -70 8 -66 6 -60 C2 -60 -2 -62 -4 -66Z',1.1,K.L);
 s+=eye(-7,-83,1.5)+ln('M-12 -80 C-10 -78 -6 -78 -4 -80',0.8);
 return at(o,s);}
/* Knight of Cups: otter sits astride a seahorse, reins in one paw, cup offered forward */
function knightCups(){let s='';const SX=170,SY=312,SS=1.6;
 s+=seahorseFluid({x:SX,y:SY,s:SS});
 const hipX=SX+17*SS,hipY=SY-50*SS;
 const ox=hipX,oy=hipY+14;const id=uid('kc');
 s+=at({x:ox,y:oy,s:0.82},`<clipPath id="${id}"><rect x="-40" y="-110" width="80" height="92"/></clipPath><g clip-path="url(#${id})">`+otter({arms:[[-24,-76],[-26,-40]],hold:p=>''})+`</g>`);
 s+=sh(`M${hipX-14} ${hipY+2} C${hipX-8} ${hipY-6} ${hipX+12} ${hipY-6} ${hipX+16} ${hipY+2} C${hipX+12} ${hipY+14} ${hipX+4} ${hipY+20} ${hipX-2} ${hipY+18} C${hipX-10} ${hipY+14} ${hipX-14} ${hipY+8} ${hipX-14} ${hipY+2}Z`,1.5,RED)+gl(`M${hipX-10} ${hipY+4} C${hipX-2} ${hipY} ${hipX+8} ${hipY} ${hipX+12} ${hipY+4}`,0.9);
 s+=limb(hipX-2,hipY+4,hipX-6,hipY+30,3.2,K.L,2,false)+el(hipX-9,hipY+33,5,2.2,K.L,K.P,1.4);
 const snout=[SX-39*SS,SY-75*SS],paw=[ox-26*0.82,oy-40*0.82];
 s+=gl(`M${snout[0]+4} ${snout[1]+2} C${snout[0]+30} ${snout[1]+20} ${paw[0]-20} ${paw[1]+8} ${paw[0]} ${paw[1]}`,1.2);
 s+=cup(ox-24*0.82,oy-76*0.82+4,0.62);
 s+=ci(86,250,3,'none',K.P,1)+ci(94,236,2,'none',K.P,1)+ci(254,262,2.6,'none',K.P,1)+fish(70,300,1.1,true)+fish(250,296,0.9);
 return s;}

/* Four of Wands: four flowering wands hold a garland canopy; two foxes raise bouquets beneath it, castle beyond */
function wreathSmall(){let s=el(160,136,20,20,'none',K.G,1.6);for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=at({x:160+20*Math.cos(a),y:136+20*Math.sin(a),r:a*180/Math.PI+90},sh('M0 0 C2 -3 6 -4 9 -1 C6 1 2 1 0 0Z',0.9,i%2?K.GT:K.L,K.G));}return s+blossom(160,116,1)+blossom(141,146,0.8)+blossom(179,146,0.8);}
function drape(x1,y1,x2,y2,sag,n){let s=gl(`M${x1} ${y1} Q${(x1+x2)/2} ${(y1+y2)/2+sag*2} ${x2} ${y2}`,1.3);for(let k=1;k<n;k++){const t=k/n;const x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2;const y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag*2)+t*t*y2;s+=(k%2?flower(x,y,0.55):leaf(x-6,y,20,0.55,K.L)+blossom(x+2,y+2,0.8));}return s;}
function bouquet(x,y,s){return at({x,y,s:s||1},ln('M0 0 L-3 14 M0 0 L0 15 M0 0 L3 14',1.1)+leaf(-2,-2,-140,0.6,K.L)+leaf(2,-2,-40,0.6)+flower(-5,-6,0.45)+flower(5,-7,0.45)+blossom(0,-12,1));}
function fourWands(){let s='';
 s+=house(74,286,22,20)+tower(98,288,18,46)+house(222,286,24,22,true)+tower(246,288,18,40)+sh('M120 288 L120 260 L200 260 L200 288Z',1.4,K.L)+ln('M120 268 L200 268',0.9,K.G)+tower(160,260,22,30);
 s+=horizon(292);
 /* back pair of wands (further away, shorter) */
 s+=wand(112,330,112,214,true)+wand(208,330,208,214,true);
 s+=drape(112,218,208,218,10,6);
 /* foxes celebrating under the canopy */
 s+=fox({x:112,y:346,s:0.82,raise:[34,-100],hold:p=>bouquet(p[0],p[1],1)});
 s+=fox({x:208,y:346,s:0.82,flip:true,raise:[34,-100],hold:p=>bouquet(p[0],p[1],1)});
 /* front pair of wands (closer, taller) with side garlands linking to the back pair */
 s+=wand(66,378,66,198,true)+wand(254,378,254,198,true);
 s+=drape(66,202,254,202,14,9)+drape(66,204,112,220,4,3)+drape(254,204,208,220,4,3);
 s+=sh('M62 198 C56 206 58 214 64 212Z',1,RED)+sh('M258 198 C264 206 262 214 256 212Z',1,RED);
 s+=flower(100,372,0.6)+flower(220,374,0.6)+grass(160,372);
 return s;}

/* King of Wands: maned fox king on a throne carved with a salamander, flowering wand planted at his side, a lit beacon for the village */
function salamander(x,y,s,r){return at({x,y,s:s||1,r:r||0},sh('M-22 2 C-14 -6 -2 -8 8 -4 C14 -2 18 -4 22 -8 C26 -6 26 -2 22 0 C16 4 8 6 0 6 C-8 6 -16 8 -24 12 C-30 14 -32 10 -28 8 C-26 6 -24 4 -22 2Z',1.4,RED)+ln('M-12 4 L-16 10 M-4 5 L-2 11 M6 4 L10 9 M12 2 L16 -3',1.1)+eye(20,-5,1)+gl('M-10 0 L-6 -1 M0 -1 L4 -2',0.8));}
function salamanderRing(x,y,s){return at({x,y,s:s||1},sh('M0 -20 C14 -20 22 -10 22 0 C22 12 12 20 0 20 C-14 20 -22 10 -22 0 C-22 -8 -16 -14 -10 -16 L-6 -12 C-12 -10 -16 -6 -16 0 C-16 8 -8 14 0 14 C8 14 16 8 16 0 C16 -8 8 -14 0 -14Z',1.4,RED)+eye(-7,-15,1.1));}
function kingWands(){let s='';
 s+=house(226,344,24,22,true)+house(252,340,20,18,true)+tower(272,344,12,32)+house(204,346,18,16,true);
 s+=horizon(350);
 /* beacon on a stone pillar, lit */
 s+=sh('M52 392 L52 300 L88 300 L88 392Z',1.5,K.L)+fl('M76 300 L88 300 L88 392 L76 392Z',K.L2)+ln('M52 320 L88 320 M52 344 L88 344 M70 300 L70 320 M62 320 L62 344 M78 344 L78 368',0.9,K.P)+beacon(70,300,1.05);
 /* throne */
 s+=sh('M108 372 L108 232 C108 210 192 210 192 232 L192 372Z',1.7,K.GT)+fl('M172 214 C186 218 192 224 192 232 L192 372 L172 372Z',K.GT2)+salamanderRing(150,240,0.75)+sh('M100 372 L100 300 L200 300 L200 372Z',1.6,K.GT2);
 /* flowering wand planted at his side, behind the paw */
 s+=wand(214,378,218,214,true)+leaf(218,222,-60,0.8,K.L)+leaf(217,228,-120,0.8);
 s+=fox({x:150,y:370,s:1.25,acc:[{t:'crown',s:1.1},{t:'scarf',c:RED,s:1.3}],raise:[52,-60]});
 s+=salamander(250,366,0.9);
 return s;}

/* Ace of Cups: an otter lifts a great shell chalice; a dove brings a wafer; five streams overflow into the lotus pond */
function doveWafer(x,y){return at({x,y},sh('M-2 -6 C-12 -22 -24 -24 -30 -18 C-22 -16 -14 -10 -8 -4Z',1.3,K.W)+sh('M2 -6 C12 -22 24 -24 30 -18 C22 -16 14 -10 8 -4Z',1.3,K.W)+sh('M-6 -8 C-6 -14 6 -14 6 -8 C6 0 4 6 0 8 C-4 6 -6 0 -6 -8Z',1.4,K.W)+sh('M-2 8 L0 14 L2 8Z',1,K.W)+ci(0,-12,0.9,K.P)+ci(0,22,6,K.C,K.P,1.3)+ln('M0 18 L0 26 M-4 22 L4 22',1,K.G));}
function shellChalice(x,y,s){return at({x,y,s:s||1},
 sh('M-24 -44 C-24 -22 -14 -12 0 -12 C14 -12 24 -22 24 -44Z',1.7,K.GT)+fl('M8 -44 L24 -44 C24 -24 16 -14 4 -12.5 C14 -20 16 -32 8 -44Z',K.GT2)+
 ln('M0 -13 L0 -42 M-8 -14 L-14 -42 M8 -14 L14 -42 M-15 -18 L-22 -40 M15 -18 L22 -40',0.9,K.G)+
 el(0,-44,24,5,K.L,K.P,1.5)+gl('M-18 -44 C-8 -41 8 -41 18 -44',0.9)+
 sh('M-4 -12 L4 -12 L3 -2 L-3 -2Z',1.4,K.GT)+ci(0,-6,3,K.GT,K.P,1.2)+sh('M-14 4 C-14 -2 -6 -3 0 -3 C6 -3 14 -2 14 4Z',1.5,K.GT));}
function aceCups(){let s='';
 s+=pool(352,112)+lotus(68,346,1.05)+lotus(252,350,0.95)+lotus(206,364,0.6)+lilyPad(110,366,16);
 /* five streams pouring over the rim */
 const st=[[138,218,70,340],[142,214,98,346],[178,214,222,346],[182,218,250,340],[160,214,120,360]];
 st.forEach(([x1,y1,x2,y2],k)=>{s+=gl(`M${x1} ${y1} C${x1+(x2-x1)*0.35} ${y1-6} ${x2-(x2-x1)*0.1} ${y1+(y2-y1)*0.4} ${x2} ${y2}`,1.2)+gl(`M${x1+2} ${y1+2} C${x1+2+(x2-x1)*0.35} ${y1-4} ${x2+2-(x2-x1)*0.1} ${y1+(y2-y1)*0.4} ${x2+2} ${y2}`,0.8);});
 s+=otter({x:160,y:372,s:1.15,arms:[[-14,-90],[14,-90]]});
 s+=shellChalice(160,266,1.15);
 s+=[[96,232],[226,236],[84,282],[236,286],[120,252],[200,256]].map(([x,y])=>sh(`M${x} ${y} C${x+2.5} ${y+4} ${x+2.5} ${y+7} ${x} ${y+8} C${x-2.5} ${y+7} ${x-2.5} ${y+4} ${x} ${y}Z`,1,K.GT)).join('');
 return s;}

/* Six of Cups: in an old courtyard a young otter hands a flower-filled cup to an elder; six cups of white star flowers */
function starFlower(x,y,s){let p='';for(let i=0;i<5;i++)p+=`<path d="M0 0 C-2 -3 -1.6 -6 0 -7.5 C1.6 -6 2 -3 0 0Z" transform="rotate(${i*72})" fill="${K.W}" stroke="${K.P}" stroke-width="0.9"${NS}/>`;return at({x,y,s:s||1},p+ci(0,0,1.3,K.GT));}
function flowerCup(x,y,s){return at({x,y,s:s||1},leaf(-6,-32,-150,0.55,K.L)+leaf(6,-32,-30,0.55)+starFlower(-6,-36,1)+starFlower(6,-37,1)+starFlower(0,-42,1.1)+cup(0,0,0.8));}
function sixCups(){let s='';
 s+=house(214,300,34,28,true)+house(248,296,24,20)+tower(270,302,14,40)+sh('M96 306 L96 270 L150 270 L150 306Z',1.4,K.L)+ln('M96 280 L150 280',0.9,K.G)+horizon(306);
 /* pedestal with a cross shield, one cup on top */
 s+=sh('M48 352 L48 296 L86 296 L86 352Z',1.6,K.C)+fl('M74 296 L86 296 L86 352 L74 352Z',K.L)+sh('M44 296 L90 296 L88 290 L46 290Z',1.4,K.GT)+sh('M58 312 L76 312 L76 326 C76 334 67 338 67 338 C67 338 58 334 58 326Z',1.3,K.GT)+ln('M60 314 L74 332 M74 314 L60 332',1.2);
 s+=flowerCup(67,290,0.75);
 /* the young otter offers a cup of flowers to the elder */
 s+=otter({x:120,y:352,s:0.95,arms:[[-8,-24],[24,-44]],hold:p=>flowerCup(p[0]+4,p[1]+10,0.75)});
 s+=otter({x:210,y:350,s:1.3,flip:true,acc:[{t:'spect'}],arms:[[-10,-34],[30,-44]]});
 /* stone ledge in front with four more cups */
 s+=sh('M58 352 L266 352 L266 372 L58 372Z',1.6,K.C)+fl('M58 352 L266 352 L266 357 L58 357Z',K.L)+ln('M110 357 L110 372 M162 357 L162 372 M214 357 L214 372',0.9,K.G);
 s+=[90,134,186,232].map(x=>flowerCup(x,350,0.65)).join('');
 return s;}

/* Seven of Cups: an otter, seen from behind in shadow, faces seven cups on the clouds, each crowned by a dream-bubble */
function otterBack(x,y,s){return at({x,y,s:s||1},sh('M8 -4 C20 -2 30 4 40 2 C34 8 18 8 6 2Z',1.5,K.P)+`<path d="M-13 0 C-19 -16 -18 -40 -12 -56 C-8 -66 8 -66 12 -56 C18 -40 19 -16 13 0 C6 3 -6 3 -13 0Z" fill="${K.P}"/><path d="M-14 -66 C-16 -77 -8 -84 0 -84 C8 -84 16 -77 14 -66 C12 -60 6 -57 0 -57 C-6 -57 -12 -60 -14 -66Z" fill="${K.P}"/><circle cx="-11" cy="-79" r="3.6" fill="${K.P}"/><circle cx="11" cy="-79" r="3.6" fill="${K.P}"/>`+ln('M-14 -46 C-20 -40 -22 -30 -20 -22 M14 -46 C20 -40 22 -30 20 -22',1.2,K.L));}
function snakeIcon(x,y){return ln(`M${x-8} ${y+6} C${x-12} ${y-2} ${x-2} ${y-4} ${x} ${y} C${x+2} ${y+4} ${x+10} ${y+2} ${x+6} ${y-6}`,1.8,K.P)+ci(x+6,y-7,1.8,K.P);}
function veilIcon(x,y){return sh(`M${x} ${y-9} C${x+6} ${y-9} ${x+8} ${y-2} ${x+9} ${y+8} L${x-9} ${y+8} C${x-8} ${y-2} ${x-6} ${y-9} ${x} ${y-9}Z`,1.2,K.W)+rays(x,y,10,14,12,0,360,0.5);}
function gems(x,y){return sh(`M${x-8} ${y} L${x-4} ${y-5} L${x+4} ${y-5} L${x+8} ${y} L${x} ${y+7}Z`,1.2,K.L)+ln(`M${x-8} ${y} L${x+8} ${y} M${x-4} ${y-5} L${x} ${y+7} L${x+4} ${y-5}`,0.8)+ci(x+9,y+5,2,K.GT,K.P,0.9);}
function laurel(x,y){let s='';for(let i=0;i<5;i++){s+=at({x:x-8+i*1,y:y+6-i*3.4,r:-60+i*10,s:0.45},sh('M0 0 C4 -4 12 -5 18 0 C12 5 4 4 0 0Z',1,K.GT,K.G));s+=at({x:x+8-i*1,y:y+6-i*3.4,r:-120-i*10,s:0.45},sh('M0 0 C4 -4 12 -5 18 0 C12 5 4 4 0 0Z',1,K.GT,K.G));}return s;}
function flameIcon(x,y){return sh(`M${x} ${y+8} C${x-8} ${y+6} ${x-8} ${y-2} ${x-3} ${y-6} C${x-2} ${y-2} ${x} ${y-1} ${x+1} ${y-3} C${x+1} ${y-8} ${x+4} ${y-10} ${x+5} ${y-10} C${x+4} ${y-6} ${x+9} ${y-2} ${x+7} ${y+4} C${x+6} ${y+7} ${x+3} ${y+8} ${x} ${y+8}Z`,1.2,K.GT);}
function sevenCups(){let s='';
 s+=cloud(66,280,1.3)+cloud(254,280,1.3,true)+cloud(160,296,1.9)+cloud(92,350,1.3)+cloud(228,350,1.3,true);
 const dreams=[[100,248],[160,240],[220,248],[76,314],[128,322],[192,322],[244,314]];
 const icon=[(x,y)=>moonC(x,y,8,K.GT,true),(x,y)=>veilIcon(x,y),(x,y)=>snakeIcon(x,y),(x,y)=>tower(x,y+8,12,12),(x,y)=>gems(x,y),(x,y)=>laurel(x,y),(x,y)=>flameIcon(x,y)];
 dreams.forEach(([x,y],k)=>{s+=bubble(x,y-34,15,icon[k](x,y-34))+cup(x,y,0.62);});
 s+=otterBack(160,376,1.2);
 return s;}

/* unique Major Arcana medallion symbols */
function symRose(x,y){return at({x,y,s:1.7},leaf(-2,8,150,0.7,K.L)+leaf(2,8,30,0.7,K.L)+ln('M0 6 L0 16',1.3)+sh('M-9 -1 C-11 -9 -5 -14 0 -13 C5 -14 11 -9 9 -1 C7 6 -7 6 -9 -1Z',1.4,K.W)+ln('M-4 -6 C-1 -9 3 -8 4 -4 M-5 -1 C-2 2 3 2 6 -2 M-1 -10 C2 -10 3 -8 2 -6',1));}
function symPomegranate(x,y){return at({x,y,s:1.5},sh('M-14 2 C-14 -10 -6 -16 0 -16 C6 -16 14 -10 14 2 C14 12 6 18 0 18 C-6 18 -14 12 -14 2Z',1.5,RED)+fl('M4 -15 C12 -11 14 -2 13 6 C11 14 5 17 1 18 C8 10 9 -4 4 -15Z','#eab3a4')+sh('M-5 -15 L-4 -21 L-1 -17 L0 -22 L1 -17 L4 -21 L5 -15Z',1.2,RED)+ci(-4,2,1.4,K.GT)+ci(2,6,1.4,K.GT)+ci(-1,10,1.4,K.GT)+ci(4,-2,1.4,K.GT));}
function symRings(x,y){return ci(x-9,y,15,'none',K.P,2.2)+ci(x+9,y,15,'none',K.G,2.2)+ln(`M${x-2} ${y-13.3} A15 15 0 0 1 ${x+2} ${y-13.3}`,2.2,K.P)+sparkle(x,y-24,3,K.GT,0.9);}
function symWingedDisc(x,y){const w=f=>at({x,y,flip:f},sh('M8 -2 C16 -12 28 -16 36 -14 C32 -10 28 -8 24 -7 C30 -6 32 -3 30 -1 C26 0 22 0 18 0 C22 2 22 5 18 6 C14 7 10 5 8 3Z',1.3,K.GT)+gl('M14 -5 L26 -10 M14 -1 L24 -3',0.8));return w(false)+w(true)+ci(x,y,9,K.GT,K.P,1.5)+ci(x,y,4,K.C,K.P,1.1);}
function symPaw(x,y){return at({x,y,s:1.4},sh('M-10 6 C-10 -2 -4 -6 0 -6 C4 -6 10 -2 10 6 C10 12 4 14 0 12 C-4 14 -10 12 -10 6Z',1.4,K.GT)+el(-11,-8,3.6,4.6,K.GT,K.P,1.3)+el(-4,-14,3.6,4.8,K.GT,K.P,1.3)+el(4,-14,3.6,4.8,K.GT,K.P,1.3)+el(11,-8,3.6,4.6,K.GT,K.P,1.3)+blossom(13,8,0.7));}
function symTriSquare(x,y){return sh(`M${x-18} ${y-18} L${x+18} ${y-18} L${x+18} ${y+18} L${x-18} ${y+18}Z`,1.6,K.C)+sh(`M${x} ${y-12} L${x+12} ${y+10} L${x-12} ${y+10}Z`,1.5,K.GT)+ci(x,y+2,2,K.P);}

/* Knight of Swords: a crane charges headlong into the storm, its quill-blade thrust far ahead; wind bends the trees and scatters the birds */
function windTree(x,y,h,s){return at({x,y,s:s||1},ln(`M0 0 C2 -${h*0.4} 10 -${h*0.75} 24 -${h}`,1.8)+ln(`M6 -${h*0.45} C14 -${h*0.55} 22 -${h*0.6} 30 -${h*0.58} M14 -${h*0.78} C22 -${h*0.86} 30 -${h*0.88} 38 -${h*0.84}`,1.2)+leaf(26,-h,10,0.8,K.L)+leaf(32,-h*0.6,20,0.7)+leaf(40,-h*0.86,5,0.7,K.L)+leaf(52,-h*0.7,30,0.6)+leaf(60,-h*0.95,15,0.55,K.L));}
function rain(seed){const R=rng(seed);let s='';for(let i=0;i<22;i++){const x=50+R()*220,y=210+R()*120;s+=gl(`M${x.toFixed(1)} ${y.toFixed(1)} L${(x+6).toFixed(1)} ${(y+12).toFixed(1)}`,0.8);}return s;}
function knightSwords(){let s='';
 s+=cloud(78,206,1.5)+cloud(236,212,1.4,true)+cloud(160,198,1.2)+bolt(250,222,0.55)+rain(7);
 s+=horizon(352)+windTree(46,372,74,1)+windTree(238,370,46,0.8);
 s+=windLines(50,262)+windLines(130,300);
 s+=birdFly(226,300,1.1)+birdFly(250,318,0.9)+birdFly(204,322,0.8);
 s+=crane({x:94,y:276,s:1.25,pose:'fly',r:6,hold:p=>QB(p[0]-4,p[1]+2,p[0]+52,p[1]-34)});
 return s;}

/* King of Swords: crane judge before a tall carved stone throne (crescent moons, butterflies), quill-blade upright, cypresses and birds */
function cypress(x,y,h){return sh(`M${x} ${y-h} C${x+7} ${y-h*0.7} ${x+9} ${y-h*0.3} ${x+6} ${y} L${x-6} ${y} C${x-9} ${y-h*0.3} ${x-7} ${y-h*0.7} ${x} ${y-h}Z`,1.4,K.C)+fl(`M${x} ${y-h} C${x+7} ${y-h*0.7} ${x+9} ${y-h*0.3} ${x+6} ${y} L${x+1} ${y} C${x+3} ${y-h*0.4} ${x+3} ${y-h*0.7} ${x} ${y-h}Z`,K.L)+ln(`M${x} ${y} L${x} ${y+6}`,1.3);}
function kingSwords(){let s='';
 s+=cloud(66,330,1.1)+cloud(256,326,1.1,true)+cypress(64,330,66)+cypress(258,330,72)+birdFly(84,232,1)+birdFly(236,226,1.1);
 /* tall stone throne */
 s+=sh('M104 356 L104 220 C104 186 216 186 216 220 L216 356Z',1.7,K.C)+fl('M194 192 C208 198 216 208 216 220 L216 356 L194 356Z',K.L);
 s+=ln('M114 352 L114 222 C114 196 206 196 206 222 L206 352',0.9,K.G);
 s+=moonC(140,212,8,K.GT)+G('translate(320 0) scale(-1 1)',moonC(140,212,8,K.GT))+sparkle(160,204,4,K.GT,1);
 s+=butterfly(124,262,1.1)+butterfly(196,262,1.1);
 s+=sh('M96 356 L224 356 L224 340 L96 340Z',1.6,K.GT2)+ln('M96 346 L224 346',0.9,K.G);
 /* upright quill-blade, held by the crane's wing */
 s+=QB(196,350,196,206);
 s+=crane({x:146,y:342,s:1.2,acc:[{t:'crown'}]});
 s+=sh('M168 270 C178 268 188 270 194 274 C188 278 178 280 168 278Z',1.3,K.W)+gl('M172 274 L188 274',0.8);
 s+=horizon(362)+mist(366,50,270,31);
 return s;}

/* Queen of Swords: a snow crane queen sits on a butterfly-carved throne above the clouds, quill-blade upright, opening a sealed scroll; one bird high above */
function openScroll(x,y,s){return at({x,y,s:s||1},sh('M-18 -12 L18 -12 L18 14 L-18 14Z',1.4,K.C)+el(-18,1,3,13,K.GT,K.P,1.2)+el(18,1,3,13,K.GT,K.P,1.2)+gl('M-12 -6 L12 -6 M-12 -1 L12 -1 M-12 4 L8 4 M-12 9 L4 9',0.9)+sh('M-6 14 C-8 18 -4 21 -1 19 L0 14Z',1.1,RED)+sh('M1 14 L2 19 C5 21 9 18 7 14Z',1.1,RED));}
function queenSwords(){let s='';
 s+=cloud(70,350,1.4)+cloud(250,350,1.4,true)+cloud(160,362,1.6)+birdFly(236,214,1.2)+cypress(262,330,56);
 /* throne seen from the side, carved with butterflies and a crescent */
 s+=sh('M64 362 L64 214 C64 200 90 196 100 206 L104 362Z',1.7,K.L)+fl('M90 200 C96 202 100 204 100 206 L104 362 L94 362Z',K.L2)+butterfly(82,240,1.2)+butterfly(84,290,1)+moonC(82,218,6,K.GT);
 s+=sh('M60 300 L118 300 L118 310 L60 310Z',1.6,K.GT2)+sh('M66 310 L66 362 L76 362 L76 330 C76 322 106 322 106 330 L106 362 L114 362 L114 310Z',1.5,K.L)+ln('M80 316 L102 316',0.9,K.G);
 /* upright quill-blade */
 s+=QB(124,366,124,212);
 s+=crane({x:156,y:330,s:1.25,acc:[{t:'crown'},{t:'spect'}],hold:p=>openScroll(p[0]+6,p[1]+12,0.85)});
 s+=sh('M128 262 C134 258 140 258 146 262 C140 266 134 266 128 262Z',1.2,K.W);
 return s;}

/* Death: a great night-moth carries the black banner of the white rose over a river at dawn;
   the sun rises between two towers, a crown lies fallen, a small hare bows, a cocoon splits and young moths rise */
function roseEmblem(x,y,r){let p='';for(let i=0;i<5;i++)p+=`<path d="M0 0 C-${r*0.55} -${r*0.35} -${r*0.5} -${r} 0 -${r} C${r*0.5} -${r} ${r*0.55} -${r*0.35} 0 0Z" transform="rotate(${i*72})" fill="${K.W}" stroke="${K.W}" stroke-width="0.6"/>`;return at({x,y},p+ci(0,0,r*0.32,K.GT));}
function blackBanner(x,y){return ln(`M${x} ${y} L${x+6} ${y-118}`,2)+ci(x+6,y-120,2.4,K.GT,K.P,1)+`<path d="M${x+5} ${y-114} C${x+22} ${y-120} ${x+40} ${y-108} ${x+58} ${y-114} L${x+56} ${y-76} C${x+40} ${y-70} ${x+22} ${y-82} ${x+3} ${y-76}Z" fill="${K.P}" stroke="${K.P}" stroke-width="1.4" stroke-linejoin="round"/>`+roseEmblem(x+30,y-95,9);}
function nightMoth(x,y,s){return at({x,y,s:s||1},sh('M0 0 C-10 -18 -30 -24 -36 -10 C-38 0 -18 6 0 2Z',1.6,K.L)+sh('M0 0 C10 -18 30 -24 36 -10 C38 0 18 6 0 2Z',1.6,K.L)+fl('M0 0 C10 -18 30 -24 36 -10 C30 -14 18 -10 2 -2Z',K.L2)+sh('M0 2 C-8 8 -22 14 -22 22 C-12 22 -3 12 0 3Z',1.4,K.C)+sh('M0 2 C8 8 22 14 22 22 C12 22 3 12 0 3Z',1.4,K.C)+ci(-20,-10,4,K.C,K.P,1.1)+ci(20,-10,4,K.C,K.P,1.1)+ci(-20,-10,1.5,K.P)+ci(20,-10,1.5,K.P)+el(0,6,3,11,K.P)+ln('M-1 -4 C-4 -12 -9 -16 -13 -17 M1 -4 C4 -12 9 -16 13 -17',1.1)+gl('M-30 -12 C-22 -16 -12 -12 -4 -4 M30 -12 C22 -16 12 -12 4 -4',0.8));}
function deathScene(){let s='';
 s+=sunDisc(160,300,20)+rays(160,300,30,96,32,-90,90);
 s+=tower(118,300,18,48)+tower(202,300,18,48);
 s+=water(300)+sailboat(236,322,0.55);
 s+=horizon(342);
 /* fallen crown and a bowing hare */
 s+=at({x:92,y:362,r:-24},crown(0,0,1));
 s+=hare({x:228,y:370,s:0.72,flip:true,eyesClosed:true});
 /* cocoon on a branch, young moths rising */
 s+=ln('M42 206 C66 210 84 208 104 200',1.8)+leaf(64,210,40,0.8,K.L)+cocoon(86,236,1,true);
 s+=moth(82,288,0.5,-15,true)+moth(62,264,0.4,10,true);
 /* the great moth carries the black banner of the white rose */
 s+=nightMoth(146,236,1.4)+blackBanner(204,340);
 return s;}

function symTora(x,y){return at({x,y},sh('M-20 -12 L20 -12 L20 12 L-20 12Z',1.5,K.C)+
 sh('M-26 -15 C-30 -15 -30 15 -26 15 C-22 15 -20 12 -20 0 C-20 -12 -22 -15 -26 -15Z',1.5,K.GT)+sh('M26 -15 C30 -15 30 15 26 15 C22 15 20 12 20 0 C20 -12 22 -15 26 -15Z',1.5,K.GT)+
 ln('M-26 -15 L-26 -20 M-26 15 L-26 20 M26 -15 L26 -20 M26 15 L26 20',1.6)+ci(-26,-21,1.8,K.GT,K.P,1)+ci(-26,21,1.8,K.GT,K.P,1)+ci(26,-21,1.8,K.GT,K.P,1)+ci(26,21,1.8,K.GT,K.P,1)+
 `<text x="0" y="4.5" text-anchor="middle" font-family="${FONT_T}" font-size="11" font-weight="600" fill="${K.P}" letter-spacing="1.5">TORA</text>`);}

/* the High Priestess's triple-moon crown: waxing, full, waning */
function symTripleMoon(x,y){return moonC(x-13,y,10,K.GT)+G(`translate(${2*x} 0) scale(-1 1)`,moonC(x-13,y,10,K.GT))+ci(x,y,8,K.GT,K.P,1.5)+ci(x,y,4.4,'none',K.G,0.9);}

/* King of Cups: an otter king on a stone throne set on a block in the open sea; waves roll on either side, a fish leaps, a ship sails behind */
function kingCups(){let s='';
 s+=bigWave(46,316,0.75)+bigWave(276,316,0.7,true);
 s+=water(312);
 s+=sailboat(226,312,0.5);
 s+=at({x:94,y:278,r:-35},fish(0,0,1.3))+gl('M82 310 C84 300 88 294 92 290',1);
 /* throne back with a shell crest */
 s+=sh('M116 300 L116 226 C116 204 204 204 204 226 L204 300Z',1.6,K.L)+fl('M184 210 C198 214 204 220 204 226 L204 300 L184 300Z',K.L2)+shell(160,222,1.3);
 /* stone block rising from the sea */
 s+=sh('M108 300 L212 300 L212 372 L108 372Z',1.6,K.C)+fl('M192 300 L212 300 L212 372 L192 372Z',K.L)+ln('M108 318 L212 318 M140 318 L140 340 M180 318 L180 340 M108 340 L212 340',0.9,K.G);
 s+=ripple(100,322,12)+ripple(222,324,12);
 s+=otter({x:160,y:302,s:1.2,acc:[{t:'crown'},{t:'spect'}],fill:K.L2,arms:[[-20,-28],[22,-42]],hold:p=>cup(p[0],p[1]+8,0.7)});
 return s;}
