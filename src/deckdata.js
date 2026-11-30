/* ---------- deck model: the 78 built-in cards + your text edits + your own cards ----------
   Everything you change is stored in the page itself, in <script id="deck-data" type="application/json">:
   { version, edits: {index: {title, meaning, message}}, hidden: [ids not in the draw], custom: [your cards] }
   A custom card: { id:"c…", suit:"major|wands|cups|swords|pentacles", title, meaning, message,
                    art: {kind:"scene", ref: 0-77}  or  {kind:"image", src:"data:…", fit:"fill|fit"} } */
const PAGE_SRC=(document.currentScript&&document.currentScript.text)||'';
const SCENES=MAJOR2.concat(MINOR2);
const SUIT_ORDER=['major','wands','cups','swords','pentacles'];
function blankDeck(){return {version:1,edits:{},hidden:[],custom:[]};}
function normDeck(d){d=d&&typeof d==='object'?d:{};return {version:1,edits:d.edits&&typeof d.edits==='object'?d.edits:{},hidden:Array.isArray(d.hidden)?d.hidden:[],custom:Array.isArray(d.custom)?d.custom.filter(c=>c&&c.id):[]};}
function readDeck(){try{const el=document.getElementById('deck-data');return normDeck(JSON.parse(el.textContent));}catch(e){return blankDeck();}}
let DECK=readDeck();
function deckJSON(d){return JSON.stringify(d||DECK).replace(/</g,'\\u003c');}

function splitTitle(t){const m=String(t||'').match(/^\s*([0IVXL]+)\s*[·.\-:]\s*(.*)$/);return m?{num:m[1],name:m[2]}:{num:'',name:String(t||'')};}
function joinTitle(num,name){num=String(num||'').trim().toUpperCase();name=String(name||'').trim();return num?`${num} · ${name}`:name;}
const isCustom=id=>typeof id==='string';
function idFrom(v){return /^\d+$/.test(String(v))?Number(v):String(v);}
function allIds(){return BRIEF.map((_,i)=>i).concat(DECK.custom.map(c=>c.id));}
function getCard(id){if(isCustom(id)){const c=DECK.custom.find(x=>x.id===id);return c?Object.assign({},c):null;}return Object.assign({},BRIEF[id],DECK.edits[id]||{},{id});}
function inDraw(id){return !DECK.hidden.some(h=>h===id);}
function drawIds(){return allIds().filter(inDraw);}

/* an uploaded picture placed in the arched window (scene space: 320 wide, ground at y≈372) */
function imageScene(art){const fill=art.fit!=='fit';const b=fill?{x:-4,y:76,w:328,h:298}:{x:22,y:96,w:276,h:276};
 return {svg:`<image href="${esc(art.src)}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" preserveAspectRatio="${fill?'xMidYMid slice':'xMidYMax meet'}"/>`,bg:null,noRays:fill};}
const _sceneCache={};
function builtinScene(i){i=Math.max(0,Math.min(SCENES.length-1,Number(i)||0));return _sceneCache[i]||(_sceneCache[i]=SCENES[i]());}
function sceneFor(id,card){if(!isCustom(id))return builtinScene(id);const a=card.art||{};return a.kind==='image'&&a.src?imageScene(a):builtinScene(a.ref);}
function frontSvg(id){const c=getCard(id);if(!c)return '';const sc=sceneFor(id,c);const t=splitTitle(c.title);
 return cardFrame(Object.assign({},c,t,{suit:SUIT_ORDER.includes(c.suit)?c.suit:'major'}),sc.svg,{bg:sc.bg,noRays:sc.noRays});}
