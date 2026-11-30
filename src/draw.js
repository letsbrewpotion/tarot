/* ---------- card draw ---------- */
let pile=[],state='deck',busy=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
const INTRO='Take a breath, hold your question in mind, then draw.';
function backSvg(){return cardBack({});}
function shuffle(){pile=drawIds();for(let i=pile.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pile[i],pile[j]]=[pile[j],pile[i]];}}
function drawStack(){const n=Math.min(6,Math.max(1,Math.ceil(pile.length/13)));const svg=backSvg();let h='';for(let k=0;k<n;k++){const off=(n-1-k);h+=`<div class="c" style="transform:translate(${off*1.2}px,${off*1.6}px)">${svg}</div>`;}$('stack').innerHTML=h;$('drawnBack').innerHTML=svg;}
const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
async function draw(){if(busy)return;busy=true;$('drawBtn').disabled=true;
 const d=$('drawn');
 if(state==='shown'){d.classList.remove('turned');await wait(650);d.classList.remove('out');d.hidden=true;await wait(120);}
 shuffle();
 if(!pile.length){$('reading').textContent='There are no cards in the draw. Open the deck studio to add some.';$('drawBtn').disabled=false;busy=false;return;}
 const st=$('stack');st.classList.remove('shuffle');void st.offsetWidth;st.classList.add('shuffle');await wait(560);st.classList.remove('shuffle');
 const id=pile[Math.floor(Math.random()*pile.length)];
 $('drawnFront').innerHTML=frontSvg(id);d.hidden=false;
 drawStack();
 await wait(30);d.classList.add('out');await wait(260);d.classList.add('turned');await wait(900);
 const c=getCard(id);$('reading').textContent='';$('sr').textContent=`You drew ${c.title}. ${c.meaning} ${c.message}`;
 $('drawBtn').textContent='Redraw';$('drawBtn').disabled=false;$('resetBtn').hidden=false;state='shown';busy=false;$('drawBtn').focus();}
async function reset(){if(busy||state!=='shown')return;busy=true;$('drawBtn').disabled=true;$('resetBtn').hidden=true;const d=$('drawn');d.classList.remove('turned');await wait(650);d.classList.remove('out');d.hidden=true;shuffle();drawStack();state='deck';$('sr').textContent='';$('reading').textContent=INTRO;$('drawBtn').textContent='Draw a card';$('drawBtn').disabled=false;busy=false;$('drawBtn').focus();}
function boot(){shuffle();drawStack();$('drawn').hidden=true;
 $('drawBtn').addEventListener('click',draw);$('resetBtn').addEventListener('click',reset);
 $('stage').addEventListener('click',()=>{if(!busy)draw();});
 if(typeof studioBoot==='function')studioBoot();}
let booted=false;function go(){if(booted)return;booted=true;_mctx=null;boot();}
(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(go);
