/* ---------- deck studio: edit any card's words, add your own cards, choose what's in the draw ----------
   Saving rebuilds this very page with the new deck data inside it:
   - inside Claude (artifact, editor access): the page republishes itself;
   - anywhere else: you download a new index.html to replace the old one / upload to your website. */
const DRAFT_KEY='potion-tarot-studio-draft';
const SUIT_LABEL={major:'Major Arcana',wands:'Wands',cups:'Cups',swords:'Swords',pentacles:'Pentacles'};
let stFilter='all',stOpen=null,stDirty=false,stObserver=null,stArt=null,stArtChecked=false,stDelArm=false;

function buildDoc(head){return head+SHELL+'\n<script type="application/json" id="deck-data">'+deckJSON()+'<\/script>\n<script>'+PAGE_SRC+'<\/script>\n</body></html>\n';}
async function artifactNs(){if(stArtChecked)return stArt;stArtChecked=true;try{if(window.claude&&claude.use)stArt=await claude.use('artifact');}catch(e){stArt=null;}return stArt;}

/* ---------- who sees the Edit button ---------- */
async function canEditHere(){if(location.protocol==='file:'||/(^|[#&])edit\b/.test(location.hash.slice(1)))return true;
 try{if(window.claude&&claude.use){const u=await claude.use('user');if(u&&await u.canEdit())return true;}}catch(e){}return false;}
async function studioBoot(){const btn=$('editBtn');btn.addEventListener('click',openStudio);
 const show=async()=>{btn.hidden=!(await canEditHere());if(/(^|[#&])edit\b/.test(location.hash.slice(1))&&$('studio').hidden)openStudio();};
 show();window.addEventListener('hashchange',show);
 $('stClose').onclick=closeStudio;$('stAdd').onclick=addCard;$('stSave').onclick=save;$('stDownload').onclick=()=>downloadPage();
 $('stDraftUse').onclick=()=>{try{DECK=normDeck(JSON.parse(localStorage.getItem(DRAFT_KEY)));}catch(e){}$('stDraft').hidden=true;markDirty();renderGrid();};
 $('stDraftDrop').onclick=()=>{clearDraft();$('stDraft').hidden=true;};
 $('stGrid').addEventListener('click',e=>{const t=e.target.closest('.tile');if(!t)return;if(t.dataset.add)addCard();else openEditor(idFrom(t.dataset.id));});
 $('stChips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;stFilter=b.dataset.f;renderChips();renderGrid();});
 $('sted').addEventListener('click',e=>{if(e.target.id==='sted')closeEditor();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(stOpen!==null)closeEditor();}});
 window.addEventListener('beforeunload',e=>{if(stDirty){e.preventDefault();e.returnValue='';}});}

async function openStudio(){$('studio').hidden=false;document.body.style.overflow='hidden';
 const art=await artifactNs();$('stSave').textContent=art?'Save':'Save file';$('stDownload').hidden=!art;
 let draft=null;try{draft=localStorage.getItem(DRAFT_KEY);}catch(e){}
 $('stDraft').hidden=!(draft&&draft!==deckJSON()&&!stDirty);
 renderChips();renderGrid();setNote();$('stAdd').focus();}
function closeStudio(){if(stOpen!==null)closeEditor();$('studio').hidden=true;document.body.style.overflow='';shuffle();drawStack();$('editBtn').focus();}

/* ---------- grid ---------- */
const FILTERS=[['all','All'],['yours','Your cards'],['major','Major Arcana'],['wands','Wands'],['cups','Cups'],['swords','Swords'],['pentacles','Pentacles'],['off','Not in the draw']];
function renderChips(){$('stChips').innerHTML=FILTERS.map(([f,l])=>`<button class="chip" data-f="${f}" aria-pressed="${f===stFilter}">${l}</button>`).join('');}
function visibleIds(){return allIds().filter(id=>{const c=getCard(id);if(stFilter==='all')return true;if(stFilter==='yours')return isCustom(id);if(stFilter==='off')return !inDraw(id);return c.suit===stFilter;});}
function countLine(){const n=DECK.custom.length;$('stCount').textContent=`${BRIEF.length} original cards · ${n} of yours · ${drawIds().length} in the draw`;}
function tileHtml(id){const c=getCard(id);const off=!inDraw(id);
 return `<button class="tile${off?' off':''}" data-id="${esc(String(id))}" aria-label="Edit ${esc(c.title)}"><span class="art" data-art="1"></span><span class="cap"><span>${esc(c.title)}</span>${isCustom(id)?'<span class="tag">Yours</span>':''}${off?'<span class="tag off">Not in draw</span>':''}</span></button>`;}
function renderGrid(){countLine();const ids=visibleIds();
 let h=(stFilter==='all'||stFilter==='yours')?`<button class="tile add-tile" data-add="1"><span class="art">+ New card</span><span class="cap">Add your own card</span></button>`:'';
 h+=ids.map(tileHtml).join('');$('stGrid').innerHTML=h||'<p class="st-note">No cards here yet.</p>';lazyArt();}
function lazyArt(){if(stObserver)stObserver.disconnect();const fill=el=>{const t=el.closest('.tile');if(t&&!el.dataset.done){el.innerHTML=frontSvg(idFrom(t.dataset.id));el.dataset.done='1';}};
 const arts=[...document.querySelectorAll('#stGrid .tile[data-id] .art')];
 if(!('IntersectionObserver' in window)){arts.forEach(fill);return;}
 stObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fill(e.target);stObserver.unobserve(e.target);}}),{root:$('studio'),rootMargin:'400px'});arts.forEach(a=>stObserver.observe(a));}
function refreshTile(id){const t=document.querySelector(`#stGrid .tile[data-id="${CSS.escape(String(id))}"]`);if(!t)return renderGrid();const d=document.createElement('div');d.innerHTML=tileHtml(id);const n=d.firstElementChild;n.querySelector('.art').innerHTML=frontSvg(id);n.querySelector('.art').dataset.done='1';t.replaceWith(n);countLine();}

/* ---------- changes ---------- */
function markDirty(){stDirty=true;try{localStorage.setItem(DRAFT_KEY,deckJSON());}catch(e){}setNote();}
function clearDraft(){try{localStorage.removeItem(DRAFT_KEY);}catch(e){}}
function setNote(msg,warn){const n=$('stNote');if(msg){n.textContent=msg;n.classList.toggle('warn',!!warn);return;}
 n.classList.toggle('warn',stDirty);n.textContent=stDirty?'You have unsaved changes. Press Save to keep them.':'Tap a card to edit its words, or add a new card.';$('stSave').disabled=!stDirty;}
function setBuiltin(i,k,v){const e=Object.assign({},DECK.edits[i]||{});if(v===BRIEF[i][k])delete e[k];else e[k]=v;if(Object.keys(e).length)DECK.edits[i]=e;else delete DECK.edits[i];}
function setField(id,k,v){if(isCustom(id)){const c=DECK.custom.find(x=>x.id===id);if(c)c[k]=v;}else setBuiltin(id,k,v);markDirty();}
function setInDraw(id,on){DECK.hidden=DECK.hidden.filter(h=>h!==id);if(!on)DECK.hidden.push(id);markDirty();}
function addCard(){const id='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 DECK.custom.push({id,suit:'major',title:'New card',meaning:'Hope, courage, beginnings.',message:'Write the message you want people to read when they draw this card.',art:{kind:'scene',ref:17}});
 markDirty();if(stFilter!=='all'&&stFilter!=='yours'){stFilter='yours';renderChips();}renderGrid();openEditor(id,true);}
function deleteCard(id){DECK.custom=DECK.custom.filter(c=>c.id!==id);DECK.hidden=DECK.hidden.filter(h=>h!==id);markDirty();closeEditor(true);renderGrid();}

/* ---------- card editor ---------- */
function sceneOptions(sel){return BRIEF.map((c,i)=>`<option value="${i}"${i===Number(sel)?' selected':''}>${esc(c.title)}</option>`).join('');}
function openEditor(id,isNew){stOpen=id;stDelArm=false;$('sted').hidden=false;fillEditor(isNew);setTimeout(()=>{const f=$('f-name');f&&(f.focus(),isNew&&f.select());},30);}
function closeEditor(deleted){const id=stOpen;stOpen=null;$('sted').hidden=true;if(!deleted&&id!==null){refreshTile(id);const t=document.querySelector(`#stGrid .tile[data-id="${CSS.escape(String(id))}"]`);t&&t.focus();}}
function preview(){if(stOpen!==null)$('stedPrev').innerHTML=frontSvg(stOpen);}
function fillEditor(isNew){const id=stOpen,c=getCard(id),t=splitTitle(c.title),mine=isCustom(id);const art=c.art||{};
 const edited=!mine&&DECK.edits[id]&&Object.keys(DECK.edits[id]).length;
 $('stedForm').innerHTML=`<h2 id="stedTitle">${isNew?'New card':esc(t.name||'Untitled')}</h2>
 <p class="meta">${mine?'Your card':'Original card'} · ${SUIT_LABEL[c.suit]||'Major Arcana'}</p>
 ${mine?`<label class="fld">Card style<select id="f-suit">${SUIT_ORDER.map(s=>`<option value="${s}"${s===c.suit?' selected':''}>${SUIT_LABEL[s]}</option>`).join('')}</select><span class="hint">Sets the window shape, corner symbols and badge colour.</span></label>`:''}
 <div class="two"><label class="fld">Number<input type="text" id="f-num" value="${esc(t.num)}" maxlength="6" autocomplete="off"></label>
 <label class="fld">Name<input type="text" id="f-name" value="${esc(t.name)}" maxlength="40" autocomplete="off"></label></div>
 <span class="hint" style="margin-top:-8px">Number is the Roman numeral in the top badge, e.g. XXII. Leave it blank to show the suit symbol. Names starting Ace to Ten get I–X automatically.</span>
 <label class="fld">Meaning<input type="text" id="f-meaning" value="${esc(c.meaning)}" maxlength="70"><span class="hint">Three short words or phrases, e.g. “Hope, renewal, faith.”</span></label>
 <label class="fld">Message<textarea id="f-message" rows="3" maxlength="200">${esc(c.message)}</textarea><span class="hint">About 1 to 3 sentences. Longer text is set smaller to fit.</span></label>
 ${mine?`<fieldset><legend>Illustration</legend>
  <label class="radio"><input type="radio" name="f-artkind" value="scene"${art.kind!=='image'?' checked':''}> Use one of the deck's illustrations</label>
  <select id="f-scene" aria-label="Illustration to use"${art.kind==='image'?' disabled':''}>${sceneOptions(art.ref??17)}</select>
  <label class="radio"><input type="radio" name="f-artkind" value="image"${art.kind==='image'?' checked':''}> Upload my own image</label>
  <input type="file" id="f-file" accept="image/png,image/jpeg,image/webp,image/svg+xml"${art.kind!=='image'?' disabled':''}>
  <label class="fld">Placement<select id="f-fit"${art.kind!=='image'?' disabled':''}><option value="fill"${art.fit!=='fit'?' selected':''}>Fill the window (photos, full scenes)</option><option value="fit"${art.fit==='fit'?' selected':''}>Fit inside, keep transparent background (line art)</option></select></label>
  <span class="hint">PNG with a transparent background, or SVG, matches the deck's line-art style best. Large images are resized to keep the page light.</span>
 </fieldset>`:''}
 <label class="check"><input type="checkbox" id="f-draw"${inDraw(id)?' checked':''}> Include this card in the draw</label>
 <div class="sted-actions"><button class="sbtn primary" id="f-done">Done</button><button class="sbtn quiet" id="f-svg">Download SVG</button>
 ${mine?'<button class="sbtn danger" id="f-del">Delete card</button>':`<button class="sbtn quiet" id="f-restore"${edited?'':' disabled'}>Restore original words</button>`}</div>
 <p class="sted-note" id="f-note" aria-live="polite"></p>`;
 preview();
 const title=()=>setField(id,'title',joinTitle($('f-num').value,$('f-name').value)||'Untitled');
 $('f-num').addEventListener('input',()=>{title();preview();});$('f-name').addEventListener('input',()=>{title();preview();$('stedTitle').textContent=$('f-name').value||'Untitled';});
 $('f-meaning').addEventListener('input',e=>{setField(id,'meaning',e.target.value);preview();});
 $('f-message').addEventListener('input',e=>{setField(id,'message',e.target.value);preview();});
 $('f-draw').addEventListener('change',e=>setInDraw(id,e.target.checked));
 $('f-done').onclick=()=>closeEditor();$('f-svg').onclick=()=>downloadSvg(id);
 if(mine){$('f-suit').addEventListener('change',e=>{setField(id,'suit',e.target.value);preview();document.querySelector('#stedForm .meta').textContent='Your card · '+SUIT_LABEL[e.target.value];});
  const kinds=document.querySelectorAll('input[name="f-artkind"]');
  kinds.forEach(r=>r.addEventListener('change',()=>{const img=r.value==='image'&&r.checked;$('f-scene').disabled=img;$('f-file').disabled=!img;$('f-fit').disabled=!img;
   const cur=getCard(id).art||{};if(!img){setField(id,'art',{kind:'scene',ref:Number($('f-scene').value)});preview();}else if(cur.src){setField(id,'art',Object.assign({},cur,{kind:'image'}));preview();}else $('f-file').click();}));
  $('f-scene').addEventListener('change',e=>{const cur=getCard(id).art||{};setField(id,'art',Object.assign({},cur,{kind:'scene',ref:Number(e.target.value)}));preview();});
  $('f-fit').addEventListener('change',e=>{const cur=getCard(id).art||{};setField(id,'art',Object.assign({},cur,{fit:e.target.value}));preview();});
  $('f-file').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;$('f-note').textContent='Adding image…';
   try{const src=await readImage(f);const cur=getCard(id).art||{};setField(id,'art',Object.assign({},cur,{kind:'image',src,fit:$('f-fit').value}));preview();$('f-note').textContent='Image added.';}
   catch(err){$('f-note').textContent=typeof err==='string'?err:'That image couldn’t be read. Try a PNG, JPG or SVG.';}});
  $('f-del').onclick=()=>{if(!stDelArm){stDelArm=true;$('f-del').textContent='Tap again to delete';return;}deleteCard(id);};}
 else $('f-restore').onclick=()=>{delete DECK.edits[id];markDirty();fillEditor();};}

function readImage(file){return new Promise((res,rej)=>{if(file.size>20e6)return rej('That image is over 20 MB. Please use a smaller one.');
 const fr=new FileReader();fr.onerror=()=>rej();fr.onload=()=>{const url=String(fr.result);
  if(file.type==='image/svg+xml'){if(url.length>3e6)return rej('That SVG is very large. Please simplify it or export a PNG.');return res(url);}
  const img=new Image();img.onerror=()=>rej();img.onload=()=>{const max=1200;const s=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   const w=Math.round(img.naturalWidth*s),h=Math.round(img.naturalHeight*s);const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(img,0,0,w,h);
   const out=file.type==='image/jpeg'?cv.toDataURL('image/jpeg',0.86):cv.toDataURL('image/png');res(out.length<url.length?out:url);};img.src=url;};fr.readAsDataURL(file);});}

/* ---------- saving ---------- */
async function giveFile(name,blob){let dl=null;try{if(window.claude&&claude.use)dl=await claude.use('downloads');}catch(e){}
 if(dl){await dl.save({filename:name,data:blob});return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);}
async function downloadPage(){try{await giveFile('index.html',new Blob([buildDoc(HEAD_STANDALONE)],{type:'text/html'}));return true;}
 catch(e){setNote(e&&e.code==='declined'?'Download cancelled.':'Couldn’t download the file here.',true);return false;}}
async function save(){const b=$('stSave');b.disabled=true;setNote('Saving…');
 const art=await artifactNs();
 if(art){try{clearDraft();stDirty=false;await art.publish(buildDoc(HEAD_ARTIFACT));setNote('Saved. The page is reloading with your changes.');return;}
  catch(e){stDirty=true;try{localStorage.setItem(DRAFT_KEY,deckJSON());}catch(x){}
   if(e&&e.code==='conflict'){setNote('Someone else saved at the same time. The page is reloading; your changes are kept as a draft to restore.',true);return;}
   if(!(e&&['not_writer','not_granted'].includes(e.code))){setNote('Couldn’t save just now. Try again in a moment.',true);b.disabled=false;return;}}}
 const ok=await downloadPage();if(ok){stDirty=false;clearDraft();setNote('Downloaded index.html. Replace your old file with it, then upload it to your website if you have one.');}else b.disabled=false;}
async function downloadSvg(id){const svg=frontSvg(id).replace(/(<svg[^>]*>)/,`$1<style>@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600&amp;family=Cormorant+Garamond:ital,wght@0,500;1,500&amp;display=swap');</style>`);
 const name=(getCard(id).title.replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'card')+'.svg';
 try{await giveFile(name,new Blob([svg],{type:'image/svg+xml'}));$('f-note').textContent='Downloaded '+name;}catch(e){$('f-note').textContent='Couldn’t download here.';}}
