/* ---------- minor helpers ---------- */
const RED='#f4cbbf',BLUE='#cddff3',GREEN='#d5e9d3';
function roof(x1,x2,y){let s=sh(`M${x1} ${y} L${x1+14} ${y-26} L${x2-14} ${y-26} L${x2} ${y}Z`,1.6,K.L);for(let x=x1+18;x<x2-14;x+=12)s+=ln(`M${x} ${y-26} L${x-6} ${y}`,0.9);return s+ln(`M${x1-4} ${y+2} L${x2+4} ${y+2}`,2);}
function garland(x1,x2,y,sag){let s=gl(`M${x1} ${y} Q${(x1+x2)/2} ${y+sag*2} ${x2} ${y}`,1.1);for(let i=1;i<6;i++){const t=i/6,x=x1+(x2-x1)*t,yy=y+4*sag*t*(1-t)*2*0.5*2;s+=flower(x,yy,0.5);}return s;}
function lanternLine(x1,x2,y,n){let s=ln(`M${x1} ${y} Q${(x1+x2)/2} ${y+18} ${x2} ${y}`,1.1);for(let i=1;i<=n;i++){const t=i/(n+1),x=x1+(x2-x1)*t,yy=y+36*t*(1-t);s+=lanternPaper(x,yy+14,0.6);}return s;}
function dunes(y){return hills(y,30,290,[[80,22],[150,10],[230,26]],K.GT).replace('fill="'+K.GT+'"','fill="#f8eccd"')+gl(`M70 ${y-8} C90 ${y-14} 110 ${y-14} 130 ${y-8} M200 ${y-12} C220 ${y-20} 240 ${y-20} 260 ${y-12}`,0.9);}
function pyramid(x,y,w){return sh(`M${x-w/2} ${y} L${x} ${y-w*0.6} L${x+w/2} ${y}Z`,1.4,K.C)+fl(`M${x} ${y-w*0.6} L${x+w/2} ${y} L${x+w*0.1} ${y}Z`,K.GT);}
function tent(x,y,w){return sh(`M${x-w/2} ${y} L${x} ${y-w*0.8} L${x+w/2} ${y}Z`,1.5,K.L)+sh(`M${x-4} ${y} L${x} ${y-w*0.4} L${x+4} ${y}Z`,1.2,K.P)+ln(`M${x} ${y-w*0.8} L${x} ${y-w*0.8-8}`,1.2)+sh(`M${x} ${y-w*0.8-8} L${x+8} ${y-w*0.8-5} L${x} ${y-w*0.8-2}Z`,1,K.GT);}
function table(x,y,w){return sh(`M${x-w/2} ${y} L${x+w/2} ${y} L${x+w/2} ${y+5} L${x-w/2} ${y+5}Z`,1.5,K.GT)+ln(`M${x-w/2+8} ${y+5} L${x-w/2+10} ${y+30} M${x+w/2-8} ${y+5} L${x+w/2-10} ${y+30}`,1.6);}
function rainbow(cx,cy,r){return ln(`M${cx-r} ${cy} A${r} ${r} 0 0 1 ${cx+r} ${cy}`,1.4)+ln(`M${cx-r+8} ${cy} A${r-8} ${r-8} 0 0 1 ${cx+r-8} ${cy}`,1.1,K.G)+ln(`M${cx-r+16} ${cy} A${r-16} ${r-16} 0 0 1 ${cx+r-16} ${cy}`,1.1);}
function bubble(x,y,r,inner){return ci(x,y,r,'#f8f5fc',K.P,1.3)+gl(`M${x-r*0.6} ${y-r*0.3} A${r*0.7} ${r*0.7} 0 0 1 ${x-r*0.2} ${y-r*0.65}`,1)+(inner||'');}
function coral(x,y,s,fill){return at({x,y,s:s||1},sh('M-4 0 C-4 -14 -12 -20 -14 -32 C-10 -30 -8 -24 -6 -20 C-6 -30 -4 -40 0 -46 C4 -40 4 -30 4 -22 C8 -28 10 -32 14 -34 C14 -24 6 -14 4 0Z',1.5,fill||RED));}
function bigWave(x,y,s,flip){return at({x,y,s:s||1,flip},sh('M-40 0 C-36 -30 -10 -50 14 -46 C30 -44 36 -30 26 -22 C20 -18 12 -22 14 -28 C6 -26 -4 -16 -6 0Z',1.6,K.L)+gl('M-30 -8 C-26 -24 -10 -36 6 -38',1));}
function rocks(x,y){return sh(`M${x-18} ${y} C${x-18} ${y-10} ${x-8} ${y-14} ${x} ${y-10} C${x+8} ${y-14} ${x+18} ${y-8} ${x+16} ${y}Z`,1.4,K.L);}
function persimmon(x,y,h){let s=ln(`M${x} ${y} C${x-2} ${y-h*0.5} ${x+2} ${y-h*0.8} ${x} ${y-h}`,1.8)+sh(`M${x-30} ${y-h+4} C${x-36} ${y-h-12} ${x-20} ${y-h-26} ${x} ${y-h-22} C${x+20} ${y-h-26} ${x+36} ${y-h-12} ${x+30} ${y-h+4} C${x+20} ${y-h+12} ${x-20} ${y-h+12} ${x-30} ${y-h+4}Z`,1.5,K.C);[[-18,-4],[0,-14],[16,-2],[-6,4],[22,-14]].forEach(([dx,dy])=>{s+=ci(x+dx,y-h+dy,4.5,K.GT,K.P,1.2)+ln(`M${x+dx-2} ${y-h+dy-4} L${x+dx+2} ${y-h+dy-4}`,1.2);});return s;}
function coinVine(x,y,h,coins){let s=ln(`M${x} ${y} C${x+12} ${y-h*0.3} ${x-14} ${y-h*0.6} ${x+4} ${y-h}`,1.6);coins.forEach(([dx,dy,r])=>{s+=ln(`M${x+dx*0.5} ${y+dy} L${x+dx} ${y+dy}`,1)+coin(x+dx,y+dy,r||8);});return s+leaf(x+2,y-h*0.5,-140,0.8)+leaf(x+4,y-h*0.75,-30,0.8,K.L);}
function workbench(x,y,w){return sh(`M${x-w/2} ${y} L${x+w/2} ${y} L${x+w/2} ${y+6} L${x-w/2} ${y+6}Z`,1.5,K.GT2)+ln(`M${x-w/2+6} ${y+6} L${x-w/2+6} ${y+30} M${x+w/2-6} ${y+6} L${x+w/2-6} ${y+30}`,1.8);}
function door(x,y,w,h,open){return sh(`M${x-w/2} ${y} L${x-w/2} ${y-h+w/2} A${w/2} ${w/2} 0 0 1 ${x+w/2} ${y-h+w/2} L${x+w/2} ${y}Z`,1.6,K.GT)+(open?rays(x,y-h*0.5,w*0.7,w*1.3,14,180,360,0.6):'');}
function snow(seed){const R=rng(seed);let s='';for(let i=0;i<40;i++)s+=ci((50+R()*220).toFixed(1),(80+R()*280).toFixed(1),(0.8+R()*1.2).toFixed(1),K.C,K.P,0.6);return s;}
function fieldRows(y){let s=ground(y);for(let i=0;i<5;i++)s+=gl(`M40 ${y+8+i*9} C120 ${y+4+i*9} 200 ${y+10+i*9} 280 ${y+6+i*9}`,1);return s;}
function ladder(x1,y1,x2,y2){let s=ln(`M${x1} ${y1} L${x2} ${y2} M${x1+10} ${y1} L${x2+10} ${y2}`,1.4);for(let t=0.15;t<1;t+=0.17)s+=ln(`M${x1+(x2-x1)*t} ${y1+(y2-y1)*t} L${x1+10+(x2-x1)*t} ${y1+(y2-y1)*t}`,1.2);return s;}
function lamp(x,y,s){return at({x,y,s:s||1},sh('M-8 0 C-8 -6 8 -6 8 0Z',1.3,K.GT)+sh('M-4 -5 C-6 -14 6 -14 4 -5Z',1.2,K.C)+sh('M0 -14 C-3 -18 0 -22 0 -24 C2 -21 3 -18 0 -14Z',1,K.GT)+rays(0,-16,10,22,16,0,360,0.6));}
function heroCoin(x,y,r,leafy){return rays(x,y,r+6,r+26,30,0,360,0.7)+coin(x,y,r,leafy);}
function heroCup(x,y,s){return rays(x,y-14*s,22*s,46*s,30,0,360,0.7)+cup(x,y,s);}
function lidCup(x,y,s){return at({x,y,s:s||1},cup(0,0,1)+sh('M-12 -30 C-12 -38 12 -38 12 -30Z',1.4,K.GT)+ci(0,-38,2.6,K.C,K.P,1.1)+ci(-6,-22,1.6,K.C,K.P,0.8)+ci(6,-22,1.6,K.C,K.P,0.8));}
function acornCup(x,y,s,r){return at({x,y,s:s||1,r:r||0},sh('M-7 -10 C-7 -2 -4 2 0 2 C4 2 7 -2 7 -10Z',1.3,K.GT2)+sh('M-8 -10 C-8 -14 8 -14 8 -10Z',1.2,K.GT)+gl('M-6 -12 L6 -12',0.7));}
function tipCup(x,y,s,r){return at({x,y,s:s||1,r:r||90},cup(0,0,1))+gl(`M${x+8} ${y+2} C${x+16} ${y+4} ${x+22} ${y+3} ${x+28} ${y+5}`,1);}
function stoneSeat(x,y,w,h){return sh(`M${x-w/2} ${y} L${x-w/2} ${y-h} L${x+w/2} ${y-h} L${x+w/2} ${y}Z`,1.6,K.L)+sh(`M${x-w/2-4} ${y-h} L${x+w/2+4} ${y-h} L${x+w/2+2} ${y-h-6} L${x-w/2-2} ${y-h-6}Z`,1.4,K.C)+butterfly(x,y-h*0.5,0.9);}
function beacon(x,y,s){return at({x,y,s:s||1},sh('M-10 0 L10 0 L14 -14 L-14 -14Z',1.5,K.GT)+sh('M-8 -14 C-12 -24 -4 -30 -2 -38 C0 -30 4 -34 4 -40 C10 -30 12 -22 8 -14Z',1.3,K.GT2)+sh('M-3 -14 C-5 -20 -1 -24 0 -28 C2 -24 4 -20 3 -14Z',1,K.C)+rays(0,-24,18,36,18,0,360,0.6));}
function windLines(x,y){return gl(`M${x} ${y} C${x+20} ${y-6} ${x+40} ${y+4} ${x+60} ${y-2} M${x+10} ${y+10} C${x+30} ${y+4} ${x+46} ${y+12} ${x+70} ${y+6}`,1);}
function nest(x,y,w){return sh(`M${x-w/2} ${y} C${x-w/2} ${y+14} ${x+w/2} ${y+14} ${x+w/2} ${y}Z`,1.5,K.GT2)+ln(`M${x-w/2+4} ${y+4} L${x+w/2-4} ${y+2} M${x-w/2+6} ${y+8} L${x+w/2-8} ${y+6}`,0.9,K.G);}
function craneRest(x,y,s){return at({x,y,s:s||1},sh('M-30 0 C-34 -14 -18 -26 2 -24 C20 -22 30 -12 28 0Z',1.7,K.W)+sh('M-30 -4 C-40 -2 -44 6 -40 10 C-34 6 -30 4 -26 2Z',1.4,K.P)+gl('M-20 -10 C-10 -16 4 -16 14 -12',0.9)+sh('M12 -20 C18 -30 28 -30 30 -24 C32 -18 26 -14 20 -16Z',1.5,K.W)+el(24,-29,3,1.5,K.G)+closedEye(25,-23,2)+sh('M30 -23 L40 -18 L29 -19Z',1.1,K.GT));}

/* ---------- WANDS (foxes) ---------- */
const WANDS=[
/* Ace */()=>({svg:rays(150,180,40,120,44,0,360)+ground(330)+wand(150,334,152,140,false)+[[146,170],[160,152],[140,200],[164,214],[152,138],[136,236],[168,188]].map(p=>blossom(p[0],p[1],1.1)).join('')+leaf(150,250,-140,1)+leaf(154,226,-40,1,K.L)+
 fox({x:214,y:344,s:0.8,flip:true,raise:[34,-50]})+grass(70,340)+grass(260,348)+blossom(100,346,0.8)+blossom(116,352,0.6)}),
/* Two */()=>({bg:BG.dawn,svg:sunDisc(240,150,14)+water(250)+sailboat(90,262,0.8)+hills(250,30,290,[[70,10]],K.C)+bamboo(82,330,142)+bamboo(238,330,142)+roof(40,280,340)+
 fox({x:160,y:316,s:0.95,raise:[30,-74],hold:p=>ln(`M${p[0]} ${p[1]} L${p[0]} ${p[1]-14}`,1.2)+lanternGlobe(p[0],p[1]-28,1)})+ln('M82 160 C110 172 140 176 168 174',0.9,K.G)}),
/* Three */()=>({bg:BG.dawn,svg:sunDisc(220,128,12)+water(220)+sailboat(170,238,0.6,RED)+sailboat(214,252,0.75,RED)+sailboat(256,232,0.5,RED)+
 sh('M30 372 L30 240 C60 236 100 250 120 280 C130 300 132 340 136 372Z',1.6,K.C)+fl('M100 254 C112 266 124 286 128 310 L136 372 L116 372 C114 330 110 290 100 254Z',K.L)+
 wand(54,300,58,190,true)+wand(76,302,80,196,true)+wand(118,306,118,206,true)+fox({x:90,y:286,s:0.9})}),
/* Four */()=>({svg:sh('M60 280 L60 240 L74 240 L74 230 L84 230 L84 240 L96 240 L96 280Z',1.3,K.L)+tower(230,280,22,50)+ground(280)+
 wand(66,350,70,170,false)+wand(254,350,250,170,false)+wand(104,360,106,196,false)+wand(216,360,214,196,false)+garland(70,250,176,14)+garland(106,214,198,10)+
 fox({x:128,y:344,s:0.62,pose:'stand',r:-8,acc:[{t:'scarf',c:RED}]})+fox({x:200,y:350,s:0.62,pose:'stand',flip:true,r:-6})+flower(160,320,0.7)+flower(148,330,0.5)+flower(172,330,0.5)}),
/* Five */()=>({svg:ground(330)+wand(70,250,230,170)+wand(90,180,250,260)+wand(120,140,180,330)+wand(200,140,110,320)+wand(60,210,260,214)+
 fox({x:90,y:330,s:0.55})+fox({x:230,y:336,s:0.55,flip:true})+fox({x:160,y:350,s:0.5,pose:'leap'})+fox({x:118,y:280,s:0.42,pose:'stand',r:20})+fox({x:214,y:282,s:0.42,pose:'stand',flip:true,r:-15})+sparkle(160,110,4)+sparkle(120,120,3)+sparkle(200,118,3)}),
/* Six */()=>({svg:rays(160,150,30,90,30,0,360)+ground(340)+wand(70,372,80,200,true)+wand(96,372,100,220,true)+wand(224,372,220,220,true)+wand(250,372,240,200,true)+wand(120,372,126,240,true)+
 ln('M80 200 C90 210 98 218 100 222',1,K.G)+sh('M78 204 C70 212 72 220 80 218Z',1,RED)+sh('M242 204 C250 212 248 220 240 218Z',1,RED)+
 tortoise({x:166,y:340,s:1.3})+fox({x:160,y:300,s:0.68,raise:[30,-60],hold:p=>wand(p[0],p[1]+26,p[0]+6,p[1]-24,false)+el(p[0]+6,p[1]-28,8,4,'none',K.G,1.4)})}),
/* Seven */()=>({svg:hills(286,30,290,[[160,42]],K.C)+sh('M140 252 A16 12 0 0 1 172 252Z',1.4,K.P)+
 wand(70,372,98,300)+wand(96,372,118,310)+wand(130,372,138,318)+wand(190,372,184,318)+wand(222,372,206,312)+wand(250,372,226,302)+
 fox({x:160,y:256,s:0.9,pose:'stand',raise:null})+wand(196,252,222,176,false)+ci(206,228,4,K.GT,K.P,1.2)}),
/* Eight */()=>({bg:BG.night,svg:starfield(20,50,84,270,200,8)+[0,1,2,3,4,5,6,7].map(i=>{const x=96-i*5+(i%2)*26,y=92+i*21;return wand(x,y,x+76,y+46,false)+burst(x-3,y-3,6);}).join('')+
 hills(330,30,290,[[90,20],[230,14]],K.C)+fox({x:150,y:300,s:0.95,pose:'leap',r:-10})}),
/* Nine */()=>({svg:sunDisc(220,130,12)+fence(60,262,330,8,110)+ground(330)+
 fox({x:150,y:346,s:0.95,eyesClosed:true,acc:[{t:'bandage',r:10}],raise:[24,-70],hold:p=>wand(p[0],p[1]+40,p[0]+4,p[1]-50,false)})}),
/* Ten */()=>({bg:BG.dawn,svg:sunDisc(84,150,12)+house(232,292,30,26,true)+house(258,292,20,18)+ground(296)+gl('M140 372 C170 340 200 320 226 300',1).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+
 [0,1,2,3,4,5,6,7,8,9].map(i=>wand(100+i*4.4,300-i*1,150+i*4,140-i*0.8,false)).join('')+ln('M114 252 L166 244 M126 210 L172 202',2.2,K.P)+fox({x:130,y:340,s:0.9,pose:'stand',r:-6})}),
/* Page */()=>({svg:ground(332)+cloud(90,132,0.9)+cloud(236,150,0.8,true)+wand(200,340,196,200,false)+leaf(196,198,-70,0.8,K.L)+leaf(197,200,-110,0.8)+rays(196,192,10,40,22,0,360,0.7)+ci(196,192,5,K.GT,K.P,1.2)+
 fox({x:132,y:342,s:1,acc:[{t:'satchel'},{t:'hat',r:-8,s:0.9}],raise:[34,-48]})+pyramid(70,280,40).replace(/<path/,'<path')+grass(250,340)+flower(240,352,0.6)}),
/* Knight */()=>({bg:BG.dawn,svg:sunDisc(90,140,12)+pyramid(220,280,60)+pyramid(266,280,40)+dunes(300)+windLines(50,190)+
 ostrich({x:150,y:340,s:1.2,fill:RED})+fox({x:118,y:286,s:0.58,acc:[{t:'scarf',c:RED,s:1.4,flip:false}],raise:[34,-66],hold:p=>wand(p[0],p[1]+30,p[0]+4,p[1]-30,true)})}),
/* Queen */()=>({svg:rays(160,150,40,110,40,0,360)+sunflower(70,250,1,90)+sunflower(98,218,1.1,120)+sunflower(222,218,1.1,120)+sunflower(252,252,0.95,90)+ground(338)+
 fox({x:156,y:340,s:1.15,acc:[{t:'crown'}],raise:[34,-66],hold:p=>wand(p[0],p[1]+50,p[0]+4,p[1]-40,true)})+cat({x:236,y:356,s:0.6,fill:K.P,flip:true})+sunflower(176,302,0.6)}),
/* King */()=>({bg:BG.night,svg:starfield(20,60,84,260,170,17)+house(204,330,26,22,true)+house(236,326,22,20,true)+house(262,332,18,16)+tower(180,326,16,40)+hills(340,30,290,[[230,12]],K.C)+
 beacon(86,240,1.1)+sh('M64 372 L64 250 L108 250 L108 372Z',1.5,K.L)+
 fox({x:140,y:346,s:1.15,acc:[{t:'crown',s:1.1},{t:'scarf',c:RED,s:1.3}],raise:[-10,-60],hold:p=>wand(p[0]-6,p[1]+40,p[0]-20,p[1]-60,false)+sh(`M${p[0]-24} ${p[1]-60} C${p[0]-30} ${p[1]-72} ${p[0]-18} ${p[1]-80} ${p[0]-18} ${p[1]-90} C${p[0]-10} ${p[1]-78} ${p[0]-8} ${p[1]-68} ${p[0]-16} ${p[1]-60}Z`,1.2,K.GT)})})
];

/* ---------- CUPS (otters) ---------- */
const CUPS=[
/* Ace */()=>({svg:rays(160,130,30,100,40,0,360)+bird(160,90,1)+water(300)+lotus(84,316,0.9)+lotus(232,320,0.8)+lilyPad(120,340,18)+lilyPad(208,350,16)+
 otter({x:160,y:300,s:1,arms:[[-12,-104],[12,-104]],hold:p=>shell(p[0]-12,p[1]-8,1.3)})+gl('M136 120 C126 150 120 200 118 300 M184 120 C194 150 200 200 204 300',1.1)+[[124,180],[198,200],[120,250],[202,260]].map(p=>sparkle(p[0],p[1],2.4,K.GT,0.8)).join('')}),
/* Two */()=>({svg:heart(160,130,1.1)+sh('M140 126 C126 112 112 116 104 122 C116 124 126 130 140 134Z',1.2)+sh('M180 126 C194 112 208 116 216 122 C204 124 194 130 180 134Z',1.2)+
 otter({x:118,y:318,s:1.05,arms:[[-10,-34],[30,-60]],hold:p=>acornCup(p[0],p[1],1.2,20)})+otter({x:202,y:318,s:1.05,flip:true,arms:[[-10,-34],[30,-60]],hold:p=>acornCup(p[0],p[1],1.2,20)})+
 sparkle(160,232,4)+water(300)}),
/* Three */()=>({bg:BG.night,svg:starfield(12,60,120,260,190,61)+lanternLine(44,276,110,5)+
 otter({x:96,y:330,s:0.9,arms:[[-12,-30],[22,-80]],hold:p=>cup(p[0],p[1]+4,0.6)})+otter({x:160,y:320,s:0.95,arms:[[-18,-84],[18,-84]],hold:p=>cup(p[0]-18,p[1]+2,0.6)})+otter({x:224,y:330,s:0.9,flip:true,arms:[[-12,-30],[22,-80]],hold:p=>cup(p[0],p[1]+4,0.6)})+
 water(320)+gl('M120 248 L116 240 M200 248 L204 240 M160 222 L160 212',1)+ci(130,236,1.6,'none',K.G,1)+ci(190,236,1.6,'none',K.G,1)}),
/* Four */()=>({svg:tree(250,300,70,0.9)+water(270)+lilyPad(80,300,22)+cup(80,298,0.6)+lilyPad(116,320,20)+cup(116,318,0.6)+lilyPad(76,346,20)+cup(76,344,0.6)+
 otter({x:178,y:322,s:1.15,pose:'float',eyesClosed:true,arms:[[24,-12],[20,-10]]})+
 lilyPad(240,240,18)+cup(240,236,0.6)+rays(240,226,14,28,16,0,360,0.6)+gl('M236 256 C230 270 222 280 214 290',0.9).replace('stroke-width','stroke-dasharray="2 4" stroke-width')}),
/* Five */()=>({bg:'#f3eef7',svg:cloud(96,120,1)+cloud(230,110,0.9,true)+at({x:230,y:220},sh('M-40 0 C-30 -24 30 -24 40 0',1.6,'none')+ln('M-40 0 L-40 10 M40 0 L40 10',1.6))+tower(260,214,16,30)+water(226)+ground(300)+
 otter({x:116,y:330,s:1.1,eyesClosed:true,arms:[[-8,-38],[8,-38]]})+tipCup(160,344,0.7,100)+tipCup(190,352,0.7,80)+tipCup(222,342,0.7,110)+cup(70,330,0.65)+cup(238,310,0.65)}),
/* Six */()=>({svg:house(234,292,40,36,true)+house(76,290,30,24)+ground(296)+cup(150,350,0.7)+flower(150,326,0.5)+cup(196,350,0.7)+flower(196,326,0.5)+
 otter({x:118,y:330,s:0.7,arms:[[-8,-24],[22,-46]],hold:p=>cup(p[0],p[1]+10,0.55)+flower(p[0],p[1]-12,0.4)+flower(p[0]-6,p[1]-8,0.3)})+otter({x:206,y:324,s:1.05,flip:true,acc:[{t:'spect'}],arms:[[-10,-34],[26,-40]]})}),
/* Seven */()=>({svg:cloud(160,340,1.5)+[[110,152,'castle'],[160,132,'crown'],[210,152,'heart'],[78,208,'star'],[242,208,'coin'],[94,266,'moon'],[226,266,'flower']].map(([x,y,k])=>bubble(x,y,22,{castle:tower(x,y+12,16,18),crown:at({x,y:y+6,s:1.2},sh('M-8 0 L-9 -9 L-4 -4 L0 -11 L4 -4 L9 -9 L8 0Z',1.3,K.GT)),heart:heart(x,y,0.7),star:star8(x,y,12),coin:coin(x,y,10),moon:moonC(x,y,10),flower:flower(x,y,1)}[k])).join('')+
 otter({x:160,y:350,s:0.95,arms:[[-14,-30],[14,-30]]})}),
/* Eight */()=>({bg:BG.night,svg:starfield(16,60,84,260,170,88)+moonC(220,124,16,K.GT,true)+mountain(210,240,120,60)+water(240)+gl('M150 250 C180 244 210 236 236 232',1)+
 otter({x:200,y:262,s:0.8,pose:'swim'})+[[60,350],[86,350],[112,350],[138,350],[164,350],[74,316],[100,316],[126,316]].map(p=>cup(p[0],p[1],0.6)).join('')+sh('M44 352 L180 352 L180 358 L44 358Z',1.3,K.GT2)}),
/* Nine */()=>({svg:rays(160,180,50,110,40,0,360)+sh('M60 230 C60 150 260 150 260 230',1.6,'none')+[...Array(9)].map((_,i)=>{const a=Math.PI*(0.1+i*0.1);return cup((160-96*Math.cos(a)).toFixed(1),(232-82*Math.sin(a)).toFixed(1),0.55)+rays(160-96*Math.cos(a),222-82*Math.sin(a),10,16,8,0,360,0.5);}).join('')+
 sh('M110 360 C110 330 210 330 210 360Z',1.6,K.GT)+otter({x:160,y:340,s:1.25,eyesClosed:true,arms:[[-4,-36],[4,-34]]})}),
/* Ten */()=>({svg:rainbow(160,250,110)+[...Array(10)].map((_,i)=>{const a=Math.PI*(i/9);return cup((160-104*Math.cos(a)).toFixed(1),(258-104*Math.sin(a)).toFixed(1),0.5);}).join('')+water(290)+house(80,290,20,16,true)+
 otter({x:112,y:330,s:0.95,pose:'float',eyesClosed:true})+otter({x:212,y:332,s:0.85,pose:'float',eyesClosed:true,flip:true})+otter({x:146,y:318,s:0.5,pose:'float',eyesClosed:true})+otter({x:184,y:320,s:0.45,pose:'float',eyesClosed:true,flip:true})+sh('M56 334 L264 334 L254 352 L66 352Z',1.6,K.GT2)+ln('M86 334 L86 352 M118 334 L118 352 M150 334 L150 352 M182 334 L182 352 M214 334 L214 352 M244 334 L244 352',1)}),
/* Page */()=>({svg:water(320)+cloud(90,130,1)+cloud(234,150,0.8,true)+
 otter({x:150,y:330,s:1.25,arms:[[18,-46],[26,-44]],hold:p=>cup(p[0]+2,p[1]+10,0.85)+at({x:p[0]+6,y:p[1]-18,r:-60,s:0.7},fish(0,0,1.4))})+sparkle(214,222,3)+sparkle(230,250,2.4)}),
/* Knight */()=>({svg:water(270)+bigWave(70,300,0.8)+bigWave(252,300,0.7,true)+rays(160,150,40,96,30,0,360)+
 seahorse({x:150,y:300,s:2.1})+otter({x:150,y:236,s:0.62,arms:[[-12,-34],[34,-56]],hold:p=>cup(p[0]+4,p[1]+4,0.8)})}),
/* Queen */()=>({svg:coral(64,330,1.3)+coral(100,334,0.9,K.L)+coral(250,330,1.4)+coral(222,336,0.9,K.L)+
 sh('M108 344 L108 220 C108 192 212 192 212 220 L212 344Z',1.6,RED)+fl('M190 200 C206 206 212 214 212 220 L212 344 L190 344Z','#eab3a4')+shell(160,220,1.6)+
 otter({x:160,y:332,s:1.15,acc:[{t:'crown'}],arms:[[-4,-30],[4,-30]],hold:p=>lidCup(p[0]-4,p[1]+16,0.75)})+water(344)}),
/* King */()=>({svg:bigWave(70,300,1.2)+bigWave(250,300,1.2,true)+sailboat(232,210,0.5)+fish(82,220,1)+water(330)+
 sh('M114 340 L114 240 L206 240 L206 340Z',1.6,K.L)+sh('M110 240 L210 240 L206 232 L114 232Z',1.4,K.C)+
 otter({x:160,y:326,s:1.2,acc:[{t:'crown'},{t:'spect'}],fill:K.L2,arms:[[-18,-30],[20,-40]],hold:p=>cup(p[0],p[1]+8,0.7)})+gl('M146 262 L138 266 M174 262 L182 266',0.8)})
];

/* ---------- SWORDS (cranes) ---------- */
const SWORDS=[
/* Ace */()=>({bg:'#f6f2fa',svg:cloud(80,210,1.4)+cloud(246,200,1.4,true)+cloud(90,300,1.1)+cloud(232,290,1.1,true)+rays(160,150,30,110,44,0,360)+
 at({x:160,y:96,s:1.1},sh('M-8 0 L-9 -9 L-4 -4 L0 -11 L4 -4 L9 -9 L8 0Z',1.3,K.GT))+sprig(150,104,150,0.7,3)+sprig(170,104,30,0.7,3)+
 crane({x:120,y:360,s:1.05,hold:p=>''})+quill(164,264,164,110,true).replace(/rotate\(-?[\d.]+\)/,'rotate(-90)')}),
/* Two */()=>({bg:BG.night,svg:moonC(232,118,14,K.GT)+starfield(14,60,84,260,170,23)+water(300)+rocks(80,312)+rocks(250,318)+
 crane({x:150,y:322,s:1.25,oneLeg:true,blind:true})+reed(110,300,230,170)+reed(210,300,96,178)}),
/* Three */()=>({bg:'#f2edf6',svg:cloud(90,110,1.1)+cloud(230,104,1,true)+[70,100,130,190,220,250].map((x,i)=>gl(`M${x} ${130+i%2*6} L${x-6} ${146+i%2*6}`,1)).join('')+heart(160,200,3.4,K.C)+gl('M136 200 C150 206 170 206 184 200',1).replace('stroke-width','stroke-dasharray="3 3" stroke-width')+
 quill(110,170,190,214)+quill(214,166,128,222)+quill(160,140,160,240).replace(/rotate\(-?[\d.]+\)/,'rotate(90)')+ground(340)+
 crane({x:212,y:352,s:0.85,flip:true,hold:p=>gl(`M${p[0]} ${p[1]} C${p[0]+20} ${p[1]+20} ${p[0]+50} ${p[1]+10} ${p[0]+70} ${p[1]-20}`,1)})}),
/* Four */()=>({bg:'#f6f2fa',svg:sh('M100 300 L100 160 A60 60 0 0 1 220 160 L220 300Z',1.4,K.L)+ln('M160 104 L160 300 M100 200 L220 200',1)+ci(160,150,14,'none',K.G,1)+
 reeds(56,340,8,70,4)+reeds(224,340,8,66,9)+ground(340)+nest(160,338,110)+craneRest(160,334,1.4)+
 [80,124,196,240].map(x=>quill(x,346,x,280,false).replace(/rotate\(-?[\d.]+\)/,'rotate(-90)')).join('')}),
/* Five */()=>({bg:'#f6f2f6',svg:cloud(96,110,1.1)+cloud(230,124,1,true)+water(270)+crane({x:226,y:276,s:0.42,flip:true})+crane({x:256,y:270,s:0.38,flip:true})+ground(296)+
 quill(70,350,110,342)+quill(196,350,240,358)+crane({x:140,y:350,s:1.05,hold:p=>quill(p[0]-4,p[1]+6,p[0]+28,p[1]+4)+quill(p[0]-2,p[1]+10,p[0]+26,p[1]+16)})}),
/* Six */()=>({bg:BG.dawn,svg:sunDisc(240,170,12)+tree(240,250,34,0.6)+hills(250,150,290,[[240,8]],K.C)+water(250)+
 boatPaper(140,320,1.6)+[100,112,124,156,168,180].map(x=>reed(x,320,x+(x-140)*0.1,250)).join('')+
 crane({x:200,y:316,s:0.75,hold:p=>''})+ln('M232 238 L262 372',1.8)}),
/* Seven */()=>({svg:tent(84,300,60)+tent(140,296,46)+ground(300)+quill(250,346,250,290).replace(/rotate\(-?[\d.]+\)/,'rotate(-90)')+quill(270,346,270,296).replace(/rotate\(-?[\d.]+\)/,'rotate(-90)')+
 crane({x:200,y:352,s:1,r:4})+quill(150,300,244,276)+quill(152,306,246,296)+quill(154,312,244,314)+sh('M178 280 C192 272 210 278 214 294 C206 306 188 310 176 306Z',1.5,K.W)+gl('M184 288 C194 284 204 286 210 292',0.9)}),
/* Eight */()=>({bg:'#f4f0f8',svg:tower(228,236,22,40)+hills(240,150,290,[[230,16]],K.C)+ground(300)+water(330)+
 [...Array(8)].map((_,i)=>{const a=-Math.PI*0.95+i*Math.PI*0.27;return reed(160+70*Math.cos(a),330+18*Math.sin(a)+4,160+76*Math.cos(a),226+18*Math.sin(a));}).join('')+crane({x:160,y:330,s:0.95})}),
/* Nine */()=>({bg:'#ebe3f4',svg:[...Array(9)].map((_,i)=>{const s=0.5+i*0.06;return feather(76+i*22,190-i*2,(i%2?14:-10),s*1.4,K.L2);}).join('')+
 sh('M60 372 L60 300 L260 300 L260 372Z',1.6,K.L)+sh('M56 300 L264 300 L264 292 L56 292Z',1.4,K.GT)+sh('M70 300 C90 280 230 280 250 300Z',1.4,K.C)+
 crane({x:150,y:310,s:0.85})+lamp(236,288,1.1)}),
/* Ten */()=>({bg:BG.dawn,svg:sunDisc(160,262,26)+rays(160,262,40,130,40,-90,90)+water(270)+ground(318)+
 [...Array(10)].map((_,i)=>feather(64+i*20,350+(i%2)*6,80+i*3,0.6)).join('')+crane({x:178,y:324,s:0.95})+gl('M130 230 L120 226 M128 214 L118 208 M222 214 L232 208 M220 230 L230 226',1)}),
/* Page */()=>({svg:cloud(94,130,1)+cloud(226,118,0.9,true)+birdFly(230,170,1)+birdFly(250,190,0.8)+windLines(60,200)+letter(214,226,1.2,-20)+ground(330)+
 crane({x:140,y:330,s:0.72,acc:[{t:'scarf',c:K.L}]})+feather(178,304,40,0.4)+grass(80,336)+grass(240,340)}),
/* Knight */()=>({bg:'#e9e1f2',svg:cloud(80,110,1.3)+cloud(230,118,1.2,true)+bolt(226,140,0.8)+windLines(50,230)+windLines(150,290)+[70,90,250,270].map((x,i)=>gl(`M${x} ${140+i*12} L${x-6} ${156+i*12}`,1)).join('')+
 crane({x:150,y:250,s:1.2,pose:'fly',r:20,hold:p=>quill(p[0]-6,p[1]+2,p[0]+30,p[1]+2,true)})+hills(350,30,290,[[90,14],[220,10]],K.C)}),
/* Queen */()=>({bg:'#f6f2fa',svg:cloud(80,250,1)+cloud(246,240,1,true)+butterfly(90,150,1.2)+butterfly(234,160,1)+
 stoneSeat(126,350,60,90)+crane({x:156,y:344,s:1.15,acc:[{t:'crown'},{t:'spect'}],hold:p=>scroll(p[0]-4,p[1]+30,1.2,true)+ci(p[0]+12,p[1]+44,3,K.P)})+quill(84,346,84,180,true).replace(/rotate\(-?[\d.]+\)/,'rotate(-90)')}),
/* King */()=>({bg:'#f3eff8',svg:mist(300,50,270,31)+mist(330,50,270,32)+cloud(80,170,1)+cloud(240,150,1,true)+
 sh('M110 300 L110 200 L210 200 L210 300Z',1.6,K.L)+sh('M104 200 L216 200 L212 190 L108 190Z',1.4,K.C)+butterfly(132,224,1)+butterfly(188,224,1)+moonC(160,170,10,K.GT)+
 crane({x:150,y:300,s:1.1,acc:[{t:'crown'}]})+quill(232,330,232,180,true).replace(/rotate\(-?[\d.]+\)/,'rotate(-90)')+sh('M60 372 C80 340 120 320 160 316 C200 320 240 340 260 372Z',1.5,K.L)})
];

/* ---------- PENTACLES (cats) ---------- */
const PENTS=[
/* Ace */()=>({svg:heroCoin(160,160,30,true)+sh('M70 300 L70 250 A90 90 0 0 1 250 250 L250 300',1.6,'none')+[80,98,222,240].map(x=>flower(x,262,0.6)).join('')+mountain(160,300,70,40)+ground(302)+
 gl('M160 372 C150 350 170 330 160 302',1).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+cat({x:108,y:356,s:0.95,raise:[30,-50]})}),
/* Two */()=>({svg:bigWave(80,250,0.8)+bigWave(250,250,0.8,true)+sailboat(110,236,0.5)+sailboat(220,228,0.45)+
 at({x:160,y:330,r:-6},sh('M-60 0 L60 0 L48 18 L-48 18Z',1.6,K.GT2))+water(340)+lemni(160,150,96)+coin(112,150,14)+coin(208,150,14)+
 cat({x:160,y:320,s:1,r:-6,acc:[{t:'hat'}]})}),
/* Three */()=>({svg:sh('M90 340 L90 180 C90 140 230 140 230 180 L230 340Z',1.6,K.C)+fl('M200 150 C220 160 230 170 230 180 L230 340 L200 340Z',K.L)+coinHole(160,180,14)+coinHole(124,214,10)+coinHole(196,214,10)+ln('M90 250 L230 250',1.2)+
 ladder(100,340,120,250)+cat({x:116,y:300,s:0.55,fill:K.GT})+cat({x:200,y:350,s:0.7,fill:K.L,stripes:true,raise:[24,-30],hold:p=>scroll(p[0]+6,p[1],0.8,true)})+cat({x:62,y:350,s:0.6,flip:true})+ground(344)}),
/* Four */()=>({svg:house(66,280,24,30)+tower(92,282,18,44)+house(232,280,26,28)+tower(258,282,16,40)+ground(286)+
 cat({x:160,y:338,s:1.3,fill:K.GT,stripes:true})+coin(160,240,13)+coin(160,302,15)+coin(138,346,11)+coin(182,346,11)+ln('M140 300 C146 292 150 290 154 296 M180 300 C174 292 170 290 166 296',1.4)}),
/* Five */()=>({bg:'#eee8f4',svg:snow(55)+sh('M180 320 L180 150 L280 150 L280 320Z',1.6,K.L)+door(214,320,34,70,true)+sh('M240 220 L240 180 A16 16 0 0 1 272 180 L272 220Z',1.3,K.GT)+[[256,186],[248,198],[264,198],[250,210],[262,210]].map(p=>ci(p[0],p[1],3,K.GT2,K.P,0.8)).join('')+
 ground(330,'#fdfbff')+cat({x:96,y:354,s:0.62,pose:'walk',fill:K.L})+cat({x:150,y:356,s:0.56,pose:'walk',acc:[{t:'scarf',c:K.L}]})}),
/* Six */()=>({svg:rays(160,160,30,90,30,0,360)+ground(330)+
 cat({x:160,y:330,s:1.15,fill:K.GT,acc:[{t:'hat'}],raise:[24,-40],hold:p=>coin(p[0]+6,p[1]-4,6)})+at({x:136,y:250},ln('M0 0 L0 -14 M-14 -14 L14 -14',1.2)+sh('M-18 -14 C-18 -8 -10 -6 -10 -14Z',1,K.GT)+sh('M10 -14 C10 -8 18 -6 18 -14Z',1,K.GT))+
 cat({x:90,y:360,s:0.5,raise:[20,-30]})+cat({x:232,y:362,s:0.5,flip:true,raise:[20,-30]})+coin(100,300,6)+coin(220,302,6)+coin(186,318,5)}),
/* Seven */()=>({svg:sunDisc(240,130,12)+ground(340)+coinVine(196,340,180,[[18,-170,9],[-14,-140,9],[20,-120,9],[-18,-96,9],[22,-74,9],[-14,-52,9],[18,-30,9]])+
 cat({x:104,y:346,s:1,fill:K.L,stripes:true})+at({x:58,y:346,s:0.9},sh('M-10 0 L10 0 L12 -18 L-12 -18Z',1.4,K.GT)+ln('M12 -14 L24 -22',1.6)+ln('M-12 -14 C-20 -14 -20 -4 -12 -4',1.3))}),
/* Eight */()=>({svg:sh('M50 200 L270 200',1.4,'none')+[60,88,116,204,232,260].map(x=>coin(x,180,11)).join('')+coin(74,214,10)+coin(246,214,10)+
 workbench(160,300,150)+coin(196,292,10)+ci(196,292,3,K.P)+coin(220,294,8)+
 cat({x:130,y:300,s:0.95,acc:[{t:'spect'}],raise:[50,-14],hold:p=>at({x:p[0]+4,y:p[1]-10},sh('M-4 -8 L4 -8 L4 6 L-4 6Z',1.2,K.GT2)+sh('M-8 6 L8 6 L8 12 L-8 12Z',1.2,K.GT))})}),
/* Nine */()=>({svg:sunDisc(160,120,11)+tree(80,300,84,1.05)+tree(244,300,92,1.05)+[[60,-104],[84,-118],[100,-98],[70,-90],[224,-114],[250,-126],[262,-104],[236,-96]].map(([x,y])=>ci(x,300+y,4.2,K.GT,K.P,1.2)+ln(`M${x-1.5} ${296+y} L${x+1.5} ${296+y}`,1.2)).join('')+house(160,246,30,20,true)+ground(300)+gl('M150 300 C146 284 156 266 160 252',1).replace('stroke-width','stroke-dasharray="3 4" stroke-width')+
 coinVine(64,300,90,[[10,-80,7],[-8,-60,7],[12,-40,7],[-10,-20,7]])+coinVine(262,300,90,[[-10,-80,7],[8,-60,7],[-12,-40,7],[10,-20,7],[-8,-6,7]])+
 cat({x:150,y:346,s:1.05,pose:'walk',acc:[{t:'flowers',s:0.8}]})+bird(178,256,0.9)}),
/* Ten */()=>({svg:[[160,96],[136,118],[184,118],[160,138],[136,160],[184,160],[160,182],[136,204],[184,204],[160,226]].map(p=>coin(p[0],p[1],10)).join('')+ln('M160 106 L160 216 M136 128 L136 194 M184 128 L184 194',0.8,K.G)+
 table(160,312,180)+teapot(160,306,0.6)+teacup(116,308,0.45)+teacup(204,308,0.45)+
 cat({x:78,y:300,s:0.85,fill:K.L,acc:[{t:'spect'}]})+cat({x:244,y:300,s:0.85,fill:K.GT,flip:true})+cat({x:200,y:300,s:0.5})+ground(344)}),
/* Page */()=>({svg:sunDisc(204,150,16)+rays(204,150,26,70,30,0,360)+fieldRows(300)+flower(80,312,0.6)+flower(240,316,0.6)+
 cat({x:132,y:330,s:0.95,raise:[44,-110],hold:p=>coinHole(p[0]+4,p[1]-6,10)})}),
/* Knight */()=>({bg:BG.dawn,svg:sunDisc(240,130,12)+fieldRows(300)+tree(66,300,40,0.8)+
 ox({x:150,y:344,s:1.3})+cat({x:136,y:276,s:0.62,raise:[24,-50],hold:p=>coin(p[0]+4,p[1]-6,8)})}),
/* Queen */()=>({svg:ln('M60 110 L260 110',1.4)+[80,110,210,240].map((x,i)=>ln(`M${x} 110 L${x} ${130+i%2*8}`,1)+leaf(x,134+i%2*8,90,0.8,i%2?K.L:K.C)).join('')+
 pot(196,330,1.2)+steam(186,300)+sh('M170 352 C180 346 212 346 222 352 L216 360 L176 360Z',1.4,K.GT2)+[0,1,2].map(i=>sh(`M${182+i*10} 360 C${178+i*10} 350 ${188+i*10} 348 ${186+i*10} 356`,1,K.GT)).join('')+ground(360)+
 cat({x:112,y:356,s:1.1,patches:true,acc:[{t:'crown'}],raise:[46,-50],hold:p=>ln(`M${p[0]} ${p[1]} L${p[0]+40} ${p[1]+10}`,1.6)})+hare({x:250,y:356,s:0.5,flip:true})+coin(196,330,8)}),
/* King */()=>({svg:tower(70,280,20,60)+tower(250,280,20,60)+house(100,280,22,18)+ground(290)+
 chest(160,346,1.9)+[[-46,-40],[-30,-60],[30,-62],[48,-40],[0,-66]].map(p=>leaf(160+p[0],346+p[1],p[0]*2,0.8,K.L)).join('')+ln('M112 300 C100 320 110 340 104 350 M208 300 C220 320 210 340 216 350',1.2)+ci(104,340,4,K.L2,K.P,1)+ci(110,346,4,K.L2,K.P,1)+ci(216,340,4,K.L2,K.P,1)+
 cat({x:160,y:288,s:1.2,fill:K.GT,acc:[{t:'crown',s:1.1}],raise:[24,-40],hold:p=>coin(p[0]+4,p[1]-4,9)})})
];
const MINOR=WANDS.concat(CUPS,SWORDS,PENTS);
