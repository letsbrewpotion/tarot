/* ---------- shared scene helpers ---------- */
const BG={night:'#efe8f7',dawn:'#fbf0d9',day:K.C,mist:'#f5f0f9'};
function lemni(x,y,w){return gl(`M${x} ${y} C${x-w*0.25} ${y-w*0.32} ${x-w*0.5} ${y-w*0.18} ${x-w*0.5} ${y} C${x-w*0.5} ${y+w*0.18} ${x-w*0.25} ${y+w*0.32} ${x} ${y} C${x+w*0.25} ${y-w*0.32} ${x+w*0.5} ${y-w*0.18} ${x+w*0.5} ${y} C${x+w*0.5} ${y+w*0.18} ${x+w*0.25} ${y+w*0.32} ${x} ${y}Z`,1.4);}
function water(y,fill){return sh(`M-40 ${y} L30 ${y} C80 ${y-3} 120 ${y+3} 160 ${y} C200 ${y-3} 240 ${y+3} 290 ${y} L360 ${y} L360 400 L-40 400Z`,1.4,fill||K.L)+waves(20,300,y+12,2.2,16)+waves(70,250,y+26,2,18);}
function streamPour(x1,y1,x2,y2,stars){let s=gl(`M${x1} ${y1} C${x1+(x2-x1)*0.2} ${y1+(y2-y1)*0.35} ${x2-(x2-x1)*0.15} ${y2-(y2-y1)*0.5} ${x2} ${y2}`,1.3)+gl(`M${x1+3} ${y1} C${x1+3+(x2-x1)*0.2} ${y1+(y2-y1)*0.35} ${x2+3-(x2-x1)*0.15} ${y2-(y2-y1)*0.5} ${x2+3} ${y2}`,1.1);if(stars)for(let i=1;i<4;i++){const t=i/4;s+=sparkle(x1+(x2-x1)*t+2,y1+(y2-y1)*t*t+2,2.2,K.GT,0.8);}return s;}
function pillar(x,y1,y2,w,dark,letter){let s=sh(`M${x-w/2} ${y2} L${x-w/2} ${y1} L${x+w/2} ${y1} L${x+w/2} ${y2}Z`,1.6,dark?K.P:K.C)+sh(`M${x-w/2-4} ${y1} L${x+w/2+4} ${y1} L${x+w/2+2} ${y1-6} L${x-w/2-2} ${y1-6}Z`,1.4,K.GT)+sh(`M${x-w/2-4} ${y2} L${x+w/2+4} ${y2} L${x+w/2+4} ${y2-5} L${x-w/2-4} ${y2-5}Z`,1.4,K.GT);if(letter)s+=`<text x="${x}" y="${y1+22}" text-anchor="middle" font-family="${FONT_T}" font-size="12" font-weight="600" fill="${dark?K.GT:K.P}">${letter}</text>`;return s;}
function stick(x1,y1,x2,y2){return ln(`M${x1} ${y1} L${x2} ${y2}`,1.8);}
function teapot(x,y,s,r){return at({x,y,s:s||1,r:r||0},sh('M-14 0 C-18 -14 -10 -22 0 -22 C10 -22 18 -14 14 0Z',1.6,K.GT)+sh('M14 -8 C22 -10 26 -16 30 -22 L32 -20 C28 -12 24 -4 13 -2',1.4,K.GT)+sh('M-14 -14 C-22 -14 -22 -4 -14 -4',1.4,'none')+sh('M-6 -22 C-6 -27 6 -27 6 -22Z',1.3,K.GT)+ci(0,-28,2,K.GT,K.P,1.1)+gl('M-14 -10 L14 -10',0.9));}
function pot(x,y,s){return at({x,y,s:s||1},sh('M-24 -16 C-26 0 -14 10 0 10 C14 10 26 0 24 -16Z',1.7,K.P).replace('fill="'+K.P+'"','fill="'+K.L+'"')+el(0,-16,24,4,K.L2,K.P,1.5)+ln('M-24 -12 C-30 -12 -32 -6 -26 -4 M24 -12 C30 -12 32 -6 26 -4 M-12 9 L-16 16 M12 9 L16 16',1.6));}
function steam(x,y){return gl(`M${x} ${y} C${x-6} ${y-8} ${x+6} ${y-14} ${x} ${y-22} M${x+10} ${y-2} C${x+4} ${y-10} ${x+16} ${y-16} ${x+10} ${y-24}`,1);}
function bolt(x,y,s){return at({x,y,s:s||1},sh('M0 0 L-8 22 L0 20 L-6 42 L12 14 L3 16 L10 0Z',1.4,K.GT));}
function banner_(x,y,s){return at({x,y,s:s||1},ln('M0 0 L0 -60',1.6)+sh('M0 -58 C10 -62 20 -54 30 -58 L30 -36 C20 -32 10 -40 0 -36Z',1.4,K.C)+flower(15,-47,0.55));}
function planet(x,y,r,fill){return ci(x,y,r,fill||'#cddff3',K.P,1.5)+gl(`M${x-r*0.7} ${y-r*0.3} C${x-r*0.2} ${y-r*0.1} ${x+r*0.2} ${y-r*0.5} ${x+r*0.6} ${y-r*0.3} M${x-r*0.5} ${y+r*0.4} C${x} ${y+r*0.2} ${x+r*0.3} ${y+r*0.5} ${x+r*0.7} ${y+r*0.3}`,0.9);}
function ringPlanet(x,y,r){return ln(`M${x-r*1.8} ${y+r*0.2} C${x-r*1.2} ${y-r*0.4} ${x+r*1.2} ${y-r*0.6} ${x+r*1.8} ${y-r*0.2}`,1.2)+ci(x,y,r,K.GT,K.P,1.4)+sh(`M${x-r*1.8} ${y+r*0.2} C${x-r*1.6} ${y+r*0.7} ${x+r*1.4} ${y+r*0.4} ${x+r*1.8} ${y-r*0.2} C${x+r*1.5} ${y+r*0.1} ${x+r*0.8} ${y+r*0.35} ${x+r*0.9} ${y+r*0.3}`,1.2,'none');}
function wreath(cx,cy,rx,ry){let s=el(cx,cy,rx,ry,'none',K.G,1.3);for(let i=0;i<28;i++){const a=i*Math.PI*2/28;const x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);const deg=a*180/Math.PI+90;s+=at({x,y,r:deg+30},sh('M0 0 C2 -3 6 -4 9 -1 C6 1 2 1 0 0Z',0.9,i%2?K.GT:K.L,K.G));}return s;}
function rose(x,y,s){return at({x,y,s:s||1},sh('M-6 0 C-8 -6 -4 -10 0 -9 C4 -10 8 -6 6 0 C4 4 -4 4 -6 0Z',1.2,K.C)+ln('M-2 -4 C0 -6 2 -6 3 -3 M-3 -1 C-1 1 2 1 4 -1',0.9)+ln('M0 3 L0 12',1.2)+leaf(0,8,-30,0.4));}
function irises(x,y){return ln(`M${x} ${y} L${x} ${y-24} M${x+8} ${y} L${x+9} ${y-18}`,1.2)+sh(`M${x} ${y-24} C${x-6} ${y-28} ${x-4} ${y-34} ${x} ${y-32} C${x+4} ${y-34} ${x+6} ${y-28} ${x} ${y-24}Z`,1.1,K.L)+sh(`M${x+9} ${y-18} C${x+4} ${y-22} ${x+6} ${y-27} ${x+9} ${y-25} C${x+12} ${y-27} ${x+14} ${y-22} ${x+9} ${y-18}Z`,1.1,K.L);}
function wheat(x,y,h){let s=ln(`M${x} ${y} C${x} ${y-h*0.5} ${x+2} ${y-h*0.8} ${x+3} ${y-h}`,1.1);for(let i=0;i<4;i++)s+=el(x+1.5+i*0.4,y-h+4+i*5,2,3.6,K.GT,K.P,0.9);return s;}
function pentagram(x,y,r,fill){const p=[];for(let i=0;i<5;i++){const a=(i*144+90)*Math.PI/180;p.push(`${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}`);}return ln('M'+p.join(' L')+'Z',1.2,fill||K.G);}

/* ---------- MAJOR ARCANA ---------- */
const MAJOR_=[
/* 0 Fool */()=>({bg:BG.night,svg:starfield(26,50,82,270,250,4)+moonC(226,118,17,K.GT,true)+water(300)+lilyPad(85,322,24,true)+lilyPad(212,346,26)+lilyPad(150,302,18)+lilyPad(254,300,14)+
 gl('M88 312 C110 270 140 262 158 290',0.9).replace('stroke-width','stroke-dasharray="2 4" stroke-width')+
 hare({pose:'stand',x:154,y:296,s:1,feet:[[-10,0],[16,-8]],arms:[[-20,-28],[26,-74]],hold:p=>stick(p[0]-4,p[1]+12,p[0]+40,p[1]-40)+lanternPaper(p[0]+42,p[1]-16,0.85)+'',acc:[{t:'scarf',c:K.L,flip:true}]})+rose(132,270,0.9)+
 sparkle(70,180,3)+sparkle(252,210,3.4)}),
/* I Magician */()=>({svg:rays(160,184,60,112,40,0,360)+orbitM()+lemni(160,96,26)+
 at({x:160,y:330},sh('M-60 0 L60 0 L56 34 L-56 34Z',1.6,K.GT)+fl('M30 0 L60 0 L56 34 L28 34Z',K.GT2)+ln('M-60 6 L60 6',1.1))+
 hare({pose:'stand',x:160,y:304,s:1,arms:[[-30,-100],[22,-28]],acc:[{t:'band'}],hold:p=>''})+wand(130,212,124,172,true)+
 teacup(168,322,1.2)+fl('M152 307 C160 303 172 303 184 307 L184 309 C172 306 160 306 152 309Z',K.P)+starfield(5,152,302,184,309,12)+
 gl('M180 290 C176 300 172 304 168 308',1)+
 rose(60,368,1)+rose(78,370,0.8)+rose(242,368,1)+rose(262,370,0.8)}),
/* II High Priestess */()=>({bg:BG.night,svg:starfield(14,60,90,260,170,22)+pillar(78,110,330,26,true,'B')+pillar(242,110,330,26,false,'J')+
 sh('M96 120 C120 108 200 108 224 120 L224 320 L96 320Z',1.2,K.L)+dots(18,104,126,216,300,31,1.6).replace(/fill="#b08a2e"/g,'fill="'+K.GT2+'"')+
 owl({x:160,y:300,s:1.25,acc:[{t:'veil',s:1}],hold:p=>shell(p[0],p[1]+6,1.1,0,true)})+moonC(160,108,10,K.GT)+
 water(328,K.L)+moonC(160,352,10,K.GT)+ripple(120,345,14)+ripple(206,350,12)}),
/* III Empress */()=>({bg:BG.dawn,svg:rays(160,170,48,110,44,0,360)+wheat(60,330,90)+wheat(70,330,80)+wheat(250,330,92)+wheat(262,330,78)+
 hills(330,30,290,[[90,18],[160,8],[230,20]],K.C)+
 at({x:160,y:310,s:2.4},sh('M-30 0 C-36 -16 -26 -30 -14 -26 C-14 -40 4 -44 10 -32 C20 -40 34 -30 28 -16 C38 -10 34 4 24 4 C12 12 -18 12 -30 0Z',1.6))+
 mouse({x:160,y:280,s:1.25,eyesClosed:true,arms:[[-8,-14],[8,-14]]})+
 at({x:160,y:310,s:2.4},sh('M-24 2 C-18 -8 -10 -6 -4 -2 C2 -8 12 -10 18 -2 C26 -6 32 2 26 6 C10 12 -16 12 -24 2Z',1.3,K.L)+gl('M-14 4 C-10 0 -6 0 -2 3 M6 3 C10 -1 14 -1 18 2',0.7))+
 bee(136,214,1)+bee(160,204,1,10)+bee(184,214,1,20)+gl('M134 220 C146 206 174 206 186 220',0.9)+heart(250,358,0.7)+gl('M250 352 L250 344 M246 348 L254 348',1)+leaf(50,360,-30,1)+leaf(230,366,-150,0.9)}),
/* IV Emperor */()=>({svg:mountain(76,290,90,80)+mountain(246,290,96,96)+
 sh('M100 340 L100 172 C100 160 220 160 220 172 L220 340Z',1.6,K.GT)+fl('M190 166 C206 167 220 169 220 172 L220 340 L190 340Z',K.GT2)+ci(112,178,7,K.L,K.P,1.3)+ci(208,178,7,K.L,K.P,1.3)+sh('M106 172 C100 166 102 160 108 162',1.3,'none')+sh('M214 172 C220 166 218 160 212 162',1.3,'none')+
 bear({x:160,y:318,s:1.2,arms:[[-14,-28],[20,-22]],acc:[{t:'crown',s:1.1}],hold:p=>scroll(p[0]-8,p[1]-4,1.1,true)+gl(`M${p[0]-18} ${p[1]-6} L${p[0]-6} ${p[1]-2} L${p[0]+2} ${p[1]-8}`,0.9)})+
 ground(340)+ram({x:200,y:358,s:0.8,zz:true})+grass(70,352)+grass(250,350)}),
/* V Hierophant */()=>({svg:ln('M70 92 L250 92',2)+ln('M160 92 L160 104',1.4)+bell(160,134,1.3)+pillar(64,120,340,18,false)+pillar(256,120,340,18,false)+
 ground(330)+at({x:160,y:330},sh('M-70 0 L70 0 L66 10 L-66 10Z',1.5,K.GT))+
 tortoise({x:118,y:330,s:1.1})+teapot(160,320,0.9,-30)+gl('M184 306 C192 310 196 316 198 324',1.1)+teacup(204,330,0.6)+teacup(226,330,0.6)+
 duck(204,300,1.1,true)+duck(234,302,1,true)+key(112,362,1.4,-30)+key(208,362,1.4,210)}),
/* VI Lovers */()=>({svg:sunDisc(160,112,20,true)+rays(160,112,32,58,24,0,360)+starRain()+mountain(160,300,90,70)+
 tree(66,330,46,0.9)+tree(254,330,46,0.9)+
 hills(330,30,290,[[160,22]])+umbrella(160,252,1.25)+
 mouse({x:140,y:312,s:1.3,arms:[[-10,-16],[14,-26]]})+mouse({x:182,y:312,s:1.3,flip:true,arms:[[-10,-16],[6,-24]]})+heart(160,354,0.5)}),
/* VII Chariot */()=>({bg:BG.night,svg:starfield(20,60,90,260,180,41)+gl('M88 120 C120 106 200 106 232 120',1)+sparkle(110,118,4)+sparkle(160,110,4.6)+sparkle(210,118,4)+
 house(70,272,22,20)+house(96,272,18,16,true)+tower(244,272,22,40)+house(222,272,18,18)+
 water(272)+koi({x:100,y:322,s:0.7,flip:true,fill:K.P})+koi({x:220,y:322,s:0.7,fill:K.C})+
 gl('M120 318 C140 312 150 304 156 296 M200 318 C180 312 170 304 164 296',1)+
 hare({pose:'stand',x:160,y:290,s:0.9,arms:[[-22,-40],[26,-70]],acc:[{t:'crown',s:0.9}],hold:p=>wand(p[0]-2,p[1]+28,p[0]+2,p[1]-14,false)+star8(p[0]+2,p[1]-18,6)})+
 boatPaper(160,300,1.6)}),
/* VIII Strength */()=>({svg:rays(150,150,40,96,36,0,360)+lemni(118,140,24)+hills(338,30,290,[[200,14]])+
 tigerLie({x:180,y:334,s:1.35})+
 mouse({x:96,y:326,s:1.3,arms:[[-12,-14],[20,-30]],acc:[{t:'flowers',s:0.8}],hold:p=>at({x:p[0]+6,y:p[1]-4,r:-20},sh('M-2 -4 L22 -4 L22 4 L-2 4Z',1.2,K.GT)+ln('M2 4 L2 9 M6 4 L6 9 M10 4 L10 9 M14 4 L14 9 M18 4 L18 9',1))+rays(p[0]+18,p[1]-8,10,18,10,0,360,0.6)})+
 flower(70,360,0.7)+flower(250,362,0.6)+flower(118,364,0.5)}),
/* IX Hermit */()=>({bg:BG.night,svg:starfield(30,50,84,270,230,9)+moonC(98,124,14,K.GT)+
 sh('M30 372 L30 300 C80 290 150 230 210 196 C240 180 270 178 290 182 L290 372Z',1.6,K.C)+fl('M210 196 C240 180 270 178 290 182 L290 230 C260 220 230 214 210 196Z',K.L)+gl('M80 300 C120 280 150 262 180 240',0.9).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+
 ln('M206 220 L230 152',1.8)+at({x:230,y:162},ln('M0 0 L0 -8',1.1)+sh('M-8 -8 L8 -8 L6 12 L-6 12Z',1.5,K.GT)+star8(0,2,7,K.C)+sh('M-9 -12 L9 -12 L8 -8 L-8 -8Z',1.2,K.P)+rays(0,2,13,24,16,0,360,0.6))+
 snail({x:176,y:240,s:1.25,r:-24})+ci(118,206,1.6,K.GT)+ci(140,190,1.2,K.GT)+grass(60,300)+grass(100,290)}),
/* X Wheel */()=>({svg:cloud(80,150,1.1)+cloud(240,170,1,true)+cloud(70,300,0.9)+cloud(252,290,0.9,true)+
 at({x:160,y:200},ci(0,0,58,K.C,K.P,1.8)+ci(0,0,52,'none',K.G,0.9)+capsule(-20,-20,1.4,'#f2e3b3',20)+capsule(14,-28,1.3,'#cddff3',-30)+capsule(26,6,1.4,'#f4cbbf',10)+capsule(-30,14,1.3,'#d5e9d3',-15)+capsule(0,20,1.4,K.W,40)+capsule(-4,-4,1.2,'#f2e3b3',-60)+fl('M30 -36 A46 46 0 0 1 44 10 C40 -4 38 -22 30 -36Z',K.L))+
 at({x:160,y:262},sh('M-48 0 L48 0 L54 70 L-54 70Z',1.8,K.GT)+fl('M24 0 L48 0 L54 70 L28 70Z',K.GT2)+sh('M-56 0 L56 0 L56 -6 L-56 -6Z',1.5,K.GT)+ci(0,28,20,K.C,K.P,1.5)+ci(0,28,4,K.GT,K.P,1.2)+ln('M0 8 L0 48 M-20 28 L20 28 M-14 14 L14 42 M14 14 L-14 42',1)+
 `<text x="0" y="13" text-anchor="middle" font-family="${FONT_T}" font-size="7" fill="${K.P}">T</text><text x="17" y="31" text-anchor="middle" font-family="${FONT_T}" font-size="7" fill="${K.P}">A</text><text x="0" y="48" text-anchor="middle" font-family="${FONT_T}" font-size="7" fill="${K.P}">R</text><text x="-17" y="31" text-anchor="middle" font-family="${FONT_T}" font-size="7" fill="${K.P}">O</text>`+sh('M-12 58 L12 58 L12 66 L-12 66Z',1.3,K.C))+
 ringPlanet(80,104,7)+ringPlanet(236,98,6)+planet(258,232,7,K.GT)+capsule(250,130,0.9,'#cddff3',30)+capsule(70,228,0.9,'#f4cbbf',-20)+starfield(10,60,90,260,140,51)}),
/* XI Justice */()=>({svg:pillar(70,110,340,18,false)+pillar(250,110,340,18,false)+sh('M80 110 L240 110 L240 340 L80 340Z',1.2,K.L)+fl('M80 110 L240 110 L240 340 L80 340Z',K.L)+
 quill(160,124,160,82,true)+heronJ()+ground(342)+pebble(100,360)+grass(230,356)}),
/* XII Hanged One */()=>({svg:willow(70,250,150)+house(176,286,24,20)+house(204,286,20,16,true)+tower(232,286,20,34)+house(256,286,18,14)+hills(288,30,290,[[90,8],[200,12]],K.C)+
 water(292)+reflectTown()+
 hare({pose:'stand',x:150,y:100,s:0.95,r:180,arms:[[-18,-24],[18,-24]],feet:[[-6,0],[10,0]]})+ci(150,206,16,'none',K.G,1)+rays(150,206,18,28,24,0,360,0.6)}),
/* XIII Death */()=>({bg:BG.dawn,svg:sunDisc(160,262,26)+rays(160,262,40,120,40,-90,90)+tower(108,276,20,56)+tower(212,276,20,56)+water(276)+
 ln('M60 100 C100 110 150 104 200 96',2)+leaf(120,106,40,0.9)+leaf(170,100,-30,0.8)+cocoon(178,140,1.25,true)+
 moth(120,190,1,-10,true)+moth(204,220,0.8,15,true)+moth(240,150,0.7,5,true)+moth(84,250,0.6,-20,true)+banner_(70,348,0.8)+grass(240,346)}),
/* XIV Temperance */()=>({bg:BG.dawn,svg:mountain(240,268,80,70)+sunDisc(240,196,12)+gl('M140 300 C170 290 200 280 226 262',1.2).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+
 sh('M30 372 L30 290 C70 286 110 292 140 300 L140 372Z',1.5,K.L)+waves(40,130,316,2,14)+waves(50,120,336,2,14)+sh('M140 372 L140 300 C190 290 240 286 290 290 L290 372Z',1.5,K.C)+irises(220,336)+irises(250,340)+
 cloudSpirit({x:160,y:170,s:1.15})+bowl(98,206,0.9)+bowl(222,228,0.9,K.L)+
 `<path d="M106 196 C130 160 180 170 214 220" fill="none" stroke="${K.G}" stroke-width="3.2" stroke-linecap="round"/><path d="M106 196 C130 160 180 170 214 220" fill="none" stroke="${K.L2}" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="6 6"/>`+sparkle(150,168,3)+sparkle(186,186,2.6)+gl('M150 240 L160 224 L170 240Z',1.2)}),
/* XV Devil */()=>({bg:'#f3ecf8',svg:pentagram(160,104,14)+ln('M40 340 L280 340',1.4)+sh('M100 340 L100 312 L220 312 L220 340Z',1.6,K.L)+
 goatPuppet({x:160,y:214,s:1.4})+
 mouse({x:110,y:338,s:1.1,arms:[[-10,-14],[10,-14]]})+mouse({x:212,y:338,s:1.1,flip:true,arms:[[-10,-14],[10,-14]]})+
 ln('M140 240 C126 260 118 280 112 300 C110 304 106 306 104 302 M180 240 C194 260 204 280 210 300 C212 306 218 306 218 300',1.2,K.G)+
 ln('M104 302 C100 296 96 298 98 304 M218 300 C224 296 226 300 222 304',1.1,K.G)+sparkle(84,140,3)+sparkle(240,150,3)}),
/* XVI Tower */()=>({bg:'#f1ebf6',svg:cloud(110,108,1.2)+cloud(214,98,1,true)+bolt(176,112,1.2)+
 sh('M110 372 C112 352 130 340 160 340 C190 340 208 352 210 372Z',1.6,K.L)+teacupStack()+
 gl('M158 218 L166 236 L156 250 L164 268',1.4)+birdFly(234,170,1.1)+bird(220,150,1.2)+
 sparkle(92,200,3)+sparkle(238,240,3)+sparkle(100,280,2.4)+teacup(84,350,0.6,K.GT)+teacup(242,356,0.55)}),
/* XVII Star */()=>({bg:BG.night,svg:star8(160,128,34)+rays(160,128,40,64,32,0,360)+[[96,98],[224,98],[72,160],[248,160],[100,214],[220,214],[160,76]].map(p=>sparkle(p[0],p[1],5)).join('')+
 mountain(80,296,90,40)+ground(300)+tree(250,300,44,0.8)+bird(246,252,0.8)+pond(196,336,70,20)+
 hare({x:124,y:318,s:1,raise:[40,-50],hold:p=>jug(p[0]+4,p[1]-4,0.8,60)})+streamPour(176,272,196,330,true)+jug(84,328,0.7,-70)+streamPour(74,330,60,352,false)+grass(60,320)}),
/* XVIII Moon */()=>({bg:BG.night,svg:rays(160,138,46,100,40,0,360)+ci(160,138,38,K.C,K.P,1.6)+moonC(160,138,30,K.GT,true)+[110,134,160,186,210].map((x,i)=>sh(`M${x} ${196+i%2*8} C${x+3} ${202+i%2*8} ${x+3} ${206+i%2*8} ${x} ${207+i%2*8} C${x-3} ${206+i%2*8} ${x-3} ${202+i%2*8} ${x} ${196+i%2*8}Z`,1,K.GT)).join('')+
 mountain(160,270,110,50)+tower(66,280,22,58)+tower(254,280,22,58)+ground(280,K.C)+
 sh('M150 280 C140 300 170 312 156 340 L176 340 C186 312 158 300 170 280Z',1.2,K.L).replace('fill="'+K.L+'"','fill="#f6f2fb"')+mist(292,60,260,7)+
 fox({x:110,y:322,s:0.62,pose:'stand',fill:K.L})+hare({x:214,y:324,s:0.6,flip:true})+
 sh('M40 372 C40 350 100 342 160 342 C220 342 280 350 280 372Z',1.4,K.L)+crayfish(160,362)}),
/* XIX Sun */()=>({svg:rays(160,118,30,100,44,0,360)+kiteSun(160,118,1.4)+gl('M160 140 C150 190 130 230 118 268 M160 140 C170 190 190 230 208 268',0.9)+
 sh('M30 300 L290 300 L290 288 L30 288Z',1.4,K.GT)+ln('M60 288 L60 300 M90 288 L90 300 M120 288 L120 300 M150 288 L150 300 M180 288 L180 300 M210 288 L210 300 M240 288 L240 300 M270 288 L270 300',1)+
 sunflower(60,262,0.9,30)+sunflower(96,256,1,36)+sunflower(226,258,1,34)+sunflower(262,264,0.85,28)+ground(330)+
 hare({pose:'stand',x:118,y:350,s:0.7,arms:[[-18,-30],[20,-80]]})+hare({pose:'stand',x:206,y:350,s:0.7,flip:true,arms:[[-18,-30],[20,-80]]})+flower(160,356,0.6)+flower(60,350,0.5)+flower(264,352,0.5)}),
/* XX Judgement */()=>({svg:rays(160,130,30,110,40,0,360)+cloud(100,152,1.1)+cloud(224,152,1.1,true)+conch(160,128,1.4,-20)+gl('M196 110 C206 104 212 96 214 88 M204 120 C216 116 224 108 228 98 M198 126 C214 128 226 124 236 118',1)+
 at({x:136,y:146},ln('M0 0 L0 30',1.2)+sh('M0 2 L22 2 L22 18 L0 18Z',1.2)+ln('M11 4 L11 16 M5 10 L17 10',1.2,K.G))+
 mountain(66,290,70,80)+mountain(254,290,70,80)+water(290)+
 lanternPaper(118,270,0.9)+lanternPaper(160,250,1)+lanternPaper(204,272,0.9)+lanternPaper(140,310,0.7,false)+lanternPaper(186,318,0.7,false)+ripple(140,336,12)+ripple(186,344,12)}),
/* XXI World */()=>({svg:wreath(160,226,70,112)+planet(160,300,12)+
 hare({pose:'stand',x:160,y:288,s:0.95,arms:[[-30,-72],[30,-40]],feet:[[-10,0],[12,-12]],hold:p=>wand(p[0]-6,p[1]+16,p[0]+6,p[1]-16,false),acc:[{t:'scarf',c:K.L}]})+wand(124,226,136,196,false)+
 cloud(98,142,0.7)+cloud(222,142,0.7,true)+cloud(74,342,0.7)+cloud(246,342,0.7,true)+bird(98,130,0.8)+owl({x:222,y:138,s:0.45})+cat({x:74,y:334,s:0.42,fill:K.GT})+ox({x:252,y:340,s:0.38})})
];
function orbitM(){return el(160,184,96,26,'none',K.G,0.9)+key(68,184,1)+shell(252,186,0.9)+feather(120,212,70,0.9)+seed(206,160,1.1,30);}
function starRain(){let s='';const R=rng(77);for(let i=0;i<14;i++){const x=70+R()*180,y=150+R()*90;s+=sparkle(x.toFixed(1),y.toFixed(1),2+R()*2,K.GT,0.8);}return s;}
function heronJ(){let s=crane({x:150,y:330,s:1.2,crest:true,fill:K.W});
 s+=sh('M150 268 C128 258 102 258 80 264 C100 268 120 274 146 280Z',1.5,K.W)+sh('M164 268 C186 256 212 256 238 262 C216 268 196 274 168 280Z',1.5,K.W)+gl('M96 264 C110 266 124 270 136 274 M222 262 C208 264 194 268 182 272',0.8)+
 feather(86,262,-80,0.6)+pebble(230,256,1);return s;}
function reflectTown(){return G('translate(0 584) scale(1 -1)',house(176,286,24,20)+house(204,286,20,16,true)+tower(232,286,20,34)+house(256,286,18,14)).replace(/stroke="#4b2a7a"/g,'stroke="#9d8bbd"');}
function teacupStack(){let s='';[[340,1.5],[316,1.35],[293,1.2],[272,1.05],[253,0.95],[236,0.85],[220,0.75]].forEach(([y,sc],i)=>{s+=teacup(160+(i%2?3:-3)+(i>3?6:0),y,sc,i%2?K.C:K.GT);});return s+bird(176,200,0.9);}
function crayfish(x,y){return at({x,y,s:0.8},sh('M-5 -6 C-6 4 -3 10 0 12 C3 10 6 4 5 -6 C3 -10 -3 -10 -5 -6Z',1.3,K.GT)+sh('M-5 -6 C-12 -10 -14 -18 -10 -22 C-8 -18 -6 -14 -4 -12Z',1.2,K.GT)+sh('M5 -6 C12 -10 14 -18 10 -22 C8 -18 6 -14 4 -12Z',1.2,K.GT)+ln('M-3 -2 L-10 0 M-3 2 L-10 5 M3 -2 L10 0 M3 2 L10 5',1)+ci(-2,-6,1,K.P)+ci(2,-6,1,K.P));}

const MAJOR=MAJOR_.slice();MAJOR[17]=SAMPLE_STAR;MAJOR[18]=SAMPLE_MOON;
