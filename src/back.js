const FONT_LOGO="'Quicksand', 'Nunito', 'Varela Round', system-ui, sans-serif";
/* ---------- card back (rotationally symmetric so reversals stay hidden) ---------- */
function cardBack(opts){opts=opts||{};const inv=!!opts.invert,lite=!!opts.light;const BGc=inv?'#fdf9f0':lite?'#C8B2F0':'#341a58',Gd=inv?'#4b2a7a':lite?'#17101f':'#d9b65a',Gs=inv?'#b08a2e':lite?'#3a2a4f':'#b08a2e',Lv=inv?'#ece3f5':lite?'#dccdf6':'#5a3a86';
const g=(d,w)=>`<path d="${d}" fill="none" stroke="${Gd}" stroke-width="${w||1}" stroke-linecap="round" stroke-linejoin="round"/>`;
const gf=(d,f,w)=>`<path d="${d}" fill="${f}" stroke="${Gd}" stroke-width="${w||1}" stroke-linejoin="round"/>`;
const spk=(x,y,r)=>{x=+x;y=+y;r=+r;const k=r*0.22;return gf(`M${x} ${y-r} Q${x+k} ${y-k} ${x+r} ${y} Q${x+k} ${y+k} ${x} ${y+r} Q${x-k} ${y+k} ${x-r} ${y} Q${x-k} ${y-k} ${x} ${y-r}Z`,Gd,0.5);};
const moonPh=(x,y,r,ph)=>{/* ph: -1..1 */let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="${BGc}" stroke="${Gd}" stroke-width="1"/>`;if(ph===0)return s.replace(`fill="${BGc}"`,`fill="${Gd}"`);const sw=ph>0?1:0;const rx=Math.abs(ph)*r;s+=`<path d="M${x} ${y-r} A${r} ${r} 0 0 ${sw} ${x} ${y+r} A${rx} ${r} 0 0 ${Math.abs(ph)<0.5?1-sw:sw} ${x} ${y-r}Z" fill="${Gd}"/>`;return s;};
let half='';
/* top band: moon phases */
[[-1,-0.6],[-0.6,-0.6],[-0.25,-0.6],[0,0],[0.25,0.6],[0.6,0.6],[1,0.6]].forEach(([t,ph],i)=>{const x=160+t*86,y=96+Math.abs(t)*10;half+=moonPh(x,y,i===3?9:6.5,i===3?0:(t<0?0.55-Math.abs(t)*0.3:-(0.55-Math.abs(t)*0.3)));});
half+=g('M70 118 C110 128 210 128 250 118',0.9);
/* corner florals */
const corner=(x,y,sx,sy)=>`<g transform="translate(${x} ${y}) scale(${sx} ${sy})">`+g('M0 0 C14 2 26 10 30 24 M0 0 C2 14 10 26 24 30',1)+[0,1,2,3,4,5].map(i=>`<ellipse cx="0" cy="-6" rx="2.8" ry="4.6" transform="translate(14 14) rotate(${i*60})" fill="${BGc}" stroke="${Gd}" stroke-width="1"/>`).join('')+`<circle cx="14" cy="14" r="2.6" fill="${Gd}"/>`+g('M30 24 C34 20 40 20 44 24 C40 26 34 27 30 24Z M24 30 C20 34 20 40 24 44 C26 40 27 34 24 30Z',0.9)+`</g>`;
half+=corner(30,30,1,1)+corner(290,30,-1,1);
/* stars */
const R=rng(19);for(let i=0;i<18;i++){const x=40+R()*240,y=60+R()*130;const dx=x-160,dy=y-265;if(Math.hypot(dx,dy)<120)continue;half+=R()<0.4?spk(x.toFixed(1),y.toFixed(1),2+R()*2.4):`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.7+R()*0.8).toFixed(1)}" fill="${Gd}"/>`;}
/* side vines */
half+=g('M34 150 C44 170 40 190 46 210 C50 226 46 240 50 255',1)+g('M286 150 C276 170 280 190 274 210 C270 226 274 240 270 255',1);
[[40,172,-30],[44,200,30],[47,232,-30],[280,172,30],[276,200,-30],[273,232,30]].forEach(([x,y,r])=>{half+=`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C3 -4 9 -5 13 -1 C9 2 3 2 0 0Z" fill="${Lv}" stroke="${Gd}" stroke-width="0.9"/></g>`;});
/* top star */
half+=spk(160,148,9)+g('M146 148 L128 148 M174 148 L192 148',0.9);
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 548.57" width="320" height="548.57" class="tcard">`;
s+=`<rect x="1.5" y="1.5" width="317" height="545.57" rx="15" fill="${BGc}" stroke="${K.P}" stroke-width="3"/>`;
s+=`<rect x="9" y="9" width="302" height="530.57" rx="9" fill="none" stroke="${Gd}" stroke-width="1"/><rect x="14" y="14" width="292" height="520.57" rx="7" fill="none" stroke="${Gs}" stroke-width="0.6"/>`;
s+='<g transform="translate(160 274.29) scale(1) translate(-160 -265)">';
s+=`<path d="M20 70 L20 460 M300 70 L300 460" stroke="${Gd}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0 7"/>`;
s+=half+`<g transform="rotate(180 160 265)">${half}</g>`;
/* medallion */
let rays_='';for(let i=0;i<64;i++){const a=i*Math.PI/32;const r1=80,nearH=Math.min(Math.abs(Math.sin(a)),1)<0.22,r2=nearH?(i%2?92:98):(i%2?100:122);rays_+=`<line x1="${(160+r1*Math.cos(a)).toFixed(1)}" y1="${(265+r1*Math.sin(a)).toFixed(1)}" x2="${(160+r2*Math.cos(a)).toFixed(1)}" y2="${(265+r2*Math.sin(a)).toFixed(1)}" stroke="${Gd}" stroke-width="${i%2?0.6:0.9}" stroke-linecap="round"/>`;}
s+=rays_+`<circle cx="160" cy="265" r="76" fill="${BGc}" stroke="${Gd}" stroke-width="2"/><circle cx="160" cy="265" r="70" fill="none" stroke="${Gd}" stroke-width="0.8"/><circle cx="160" cy="265" r="64" fill="none" stroke="${Gd}" stroke-width="1.4" stroke-dasharray="0 5" stroke-linecap="round"/>`;
/* crescent pair flanking medallion */
s+=`<path d="M48 252 A13 13 0 1 0 48 278 A15.5 15.5 0 0 1 48 252Z" fill="${Gd}"/><path d="M272 252 A13 13 0 1 1 272 278 A15.5 15.5 0 0 0 272 252Z" fill="${Gd}"/>`;
/* the client's cauldron logo, unaltered except for colour */
{const lw=108,lh=lw*LOGO_AR;s+=`<image href="${inv?LOGO_SRC_P:lite?LOGO_SRC_K:LOGO_SRC}" x="${160-lw/2}" y="${(262-lh/2).toFixed(1)}" width="${lw}" height="${lh.toFixed(1)}" preserveAspectRatio="xMidYMid meet"/>`;}
s+=`<text x="160" y="401" text-anchor="middle" font-family="${FONT_B}" font-style="italic" font-size="13" font-weight="500" fill="${Gd}">${esc(opts.tagline||'brewed for the soul')}</text>`;
s+='</g>';
s+='</svg>';return s;}
