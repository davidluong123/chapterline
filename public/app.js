{
const C=[
{n:'What this app does',
 m:[['The idea in one line','Read everything once. Memorise only the pink.'],['What you give it','Your own notes: PDF, slides, Word, photos or pasted text'],['What you get back','A map of your whole module, like this one']],
 u:['When you study something new, you read all of it, but you don’t have to memorise all of it.','This app shows you where to spend your effort, and how the chapters fit together.'],
 r:['This page is a guide made in the same style as a real map. Tap the other boxes to learn how it works.'],
 q:'Do you still need to read your notes?',a:'Yes. Read them once first. The map then shows what to remember and what to revise.'},
{n:'The three colours',
 m:[['Pink','Memorise. Know it without looking, like a formula or definition.'],['Yellow','Understand. Be able to explain it in your own words.'],['Grey','Just read. Once is enough.']],
 u:['Memorising an idea you don’t understand rarely helps in an exam, so pink and yellow work together.','Keeping the pink list short is what saves you time.'],
 r:['Every chapter in a real map is sorted into these same three boxes.'],
 q:'Your notes tell the story of who discovered a law. Which colour is that?',a:'Usually grey. The law itself would be pink, and why it works would be yellow.'},
{n:'How chapters connect',
 m:[['A line between two boxes','One chapter uses an idea from the other'],['Pink lines','The links for the chapter you tapped']],
 u:['If a chapter feels impossible, the real problem is often an earlier one it depends on.','Seeing the whole module at once helps you remember where each idea belongs.'],
 r:['Scroll down in any chapter to see “You need these first” and “This helps you with”. Each link says why.'],
 q:'You’re stuck on Chapter 5, and it links back to Chapter 2. What should you do?',a:'Revise Chapter 2 first, then try Chapter 5 again.'},
{n:'Make your own map',
 m:[['Step 1','Tap “Make a map” at the top of the page'],['Step 2','Add your files or photos, or paste your notes'],['Step 3','Tap “Build my map” and wait a minute or two']],
 u:['Adding several chapters together lets the app find the links between them.','Adding tutorial questions or learning outcomes helps it choose what belongs in pink.'],
 r:['Your maps are saved in this browser. Switch between them with the menu above the map.'],
 q:'You only add one chapter. Will it still work?',a:'Yes. It splits that chapter into its main topics and links those instead.'},
{n:'Study with your map',
 m:[['I know it, Shaky, No idea','Mark each chapter honestly'],['If you choose “No idea”','The app lists which chapters to go back to, in order'],['Hide answers','Test yourself on the pink list below the map']],
 u:['Trying to recall an answer before you look helps you remember it better than rereading.','Marking chapters shows you what to revise next, so you don’t keep repeating the easy ones.'],
 r:['“Only chapters I’m unsure of” hides the ones you already know.'],
 q:'Your exam is tomorrow. What’s a quick way to revise?',a:'Hide the answers, turn on “Only chapters I’m unsure of”, and say each one aloud before you check.'},
{n:'Check and fix it',
 m:[['Before an exam','Check your map against your own notes'],['Something in the wrong box?','Tap “Fix it” in that chapter, then move or remove it']],
 u:['AI makes the map, so it can miss things or get them wrong.','You know what your lecturer cares about, so your changes make the map better.'],
 r:['Checking the map is also a good way to revise.'],
 q:'The app put a formula in grey, but your lecturer said to learn it. What do you do?',a:'Tap “Fix it” and move it to Memorise. It then joins your pink list.'}
];
const L=[
[0,1,0,0,'The three colours are how the app shows what to memorise and what to only read.'],
[0,2,0,0,'The other half of the idea is seeing how the whole module fits together.'],
[1,3,0,0,'Once you know the colours, you’ll understand what your own map shows.'],
[2,3,0,0,'Links come from your notes, so adding more chapters gives you a fuller map.'],
[1,4,0,0,'The pink box is the list you test yourself on.'],
[2,4,0,0,'“No idea” follows the lines back to the chapters you should revise first.'],
[3,5,0,0,'Once your map is built, check it before you rely on it.'],
[4,5,0,0,'Testing yourself is when you notice something in the wrong box.']
];

const demo={id:'guide',title:'How this app works',note:'This guide is laid out like a real map. Tap any box to learn more.',
 ch:C.map(c=>({n:c.n,q:c.q,a:c.a,it:[...c.m.map(x=>({l:'m',t:x[0],a:x[1]})),...c.u.map(t=>({l:'u',t})),...c.r.map(t=>({l:'r',t}))]})),ln:L.map(l=>[l[0],l[1],l[4]])};
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const K='module-map-v1',T={know:'I know it',shaky:'Shaky',lost:'No idea'},LN={m:'Memorise',u:'Understand',r:'Just read'};
const LD={m:'Know these without looking.',u:'Be able to explain these in your own words.',r:'Read once. Don’t memorise.'};
let s={maps:[],cur:'demo',conf:{},draft:{}},sel=0,hide=false,weak=false,edit=false,open=new Set(),files=[],ctl=null; const MAXIMG=8;
try{const o=JSON.parse(localStorage.getItem(K));if(o&&Array.isArray(o.maps))s={...s,...o}}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s));return true}catch(e){return false}};
const M=()=>s.maps.find(m=>m.id===s.cur)||demo;
const cf=()=>s.conf[M().id]||(s.conf[M().id]={});
const say=t=>$('status').textContent=t;

const pos=(i,n)=>({x:n<3?50:i===0?50:i===n-1&&n%2===0?50:i%2?22:78,y:(i+.5)/n*100});
const drawMap=()=>{
 const m=M(),n=m.ch.length,hit=l=>l[0]===sel||l[1]===sel,near=new Set(m.ln.filter(hit).flatMap(l=>[l[0],l[1]]));
 $('map').style.height=n*98+'px';
 const path=l=>{const a=pos(l[0],n),b=pos(l[1],n),same=Math.abs(a.x-b.x)<5,far=l[1]-l[0]>1,cx=same?(a.x>60?46:a.x<40?54:a.x+(far?46:0)):(a.x+b.x)/2+(far?(b.x>a.x?-10:10):0);return `<path class="${hit(l)?'hit':''}" d="M${a.x} ${a.y}Q${cx} ${(a.y+b.y)/2} ${b.x} ${b.y}"/>`};
 $('map').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+[...m.ln].sort((a,b)=>hit(a)-hit(b)).map(path).join('')+'</svg>'+m.ch.map((c,i)=>{const p=pos(i,n),k=cf()[i];return `<button class="node ${i===sel?'sel':near.has(i)?'near':''}" id="n${i}" data-go="${i}" aria-pressed="${i===sel}" style="left:${p.x}%;top:${p.y}%"><b>${i+1}. ${esc(c.n)}</b><span>${k?T[k]:c.it.filter(x=>x.l==='m').length+' to memorise'}</span></button>`}).join('');
 $('mapnote').textContent=m.note;$('del').hidden=m===demo;$('del').textContent='Delete this map';
};
const links=(ls,k)=>'<ul class="links">'+ls.map(l=>`<li><button data-go="${l[k]}"><strong>${l[k]+1}. ${esc(M().ch[l[k]].n)}</strong><br>${esc(l[2])}</button></li>`).join('')+'</ul>';
const drawPanel=()=>{
 const m=M(),c=m.ch[sel],k=cf()[sel],pre=m.ln.filter(l=>l[1]===sel),post=m.ln.filter(l=>l[0]===sel),need=new Set(),walk=i=>m.ln.forEach(l=>{if(l[1]===i&&!need.has(l[0])){need.add(l[0]);walk(l[0])}});walk(sel);
 const b=[...need].sort((x,y)=>x-y).filter(i=>cf()[i]!=='know');
 const item=(x,j)=>`<li>${esc(x.t)}${x.a?`<b>${esc(x.a)}</b>`:''}${x.w?`<small>Why: ${esc(x.w)}</small>`:''}${edit?`<div class="row"><select id="mv${j}" data-mv="${j}" aria-label="Move this point">${Object.keys(LN).map(l=>`<option value="${l}" ${l===x.l?'selected':''}>${LN[l]}</option>`).join('')}</select><button data-rm="${j}">Remove</button></div>`:''}</li>`;
 $('panel').innerHTML=`<div><h2>${sel+1}. ${esc(c.n)}</h2><div class="row" style="margin-top:12px" role="group" aria-label="How well do you know this chapter?">${Object.keys(T).map(t=>`<button id="c-${t}" data-conf="${t}" class="${k===t?'on':''}" aria-pressed="${k===t}">${T[t]}</button>`).join('')}</div>${k==='lost'?`<p style="margin-top:12px"><b>Lost? </b>${b.length?'Go back in this order: '+b.map(i=>(i+1)+'. '+esc(m.ch[i].n)).join(', then ')+'.':'Start with the pink list below.'}</p>`:''}</div>`+
 ['m','u','r'].map(l=>{const its=c.it.map((x,j)=>[x,j]).filter(o=>o[0].l===l);return its.length?`<div class="layer ${l}"><h3>${LN[l]}</h3><p>${LD[l]}</p><ul>${its.map(o=>item(...o)).join('')}</ul></div>`:''}).join('')+
 (m===demo?'':`<div class="row"><button id="edit" class="${edit?'on':''}">${edit?'Done fixing':'Something in the wrong box? Fix it'}</button></div>`)+
 (c.q?`<details><summary>Check yourself: ${esc(c.q)}</summary><p>${esc(c.a)}</p></details>`:'')+
 (pre.length?`<div><h3 style="margin-bottom:10px">You need these first</h3>${links(pre,0)}</div>`:'')+(post.length?`<div><h3 style="margin-bottom:10px">This helps you with</h3>${links(post,1)}</div>`:'')+'<button id="back">Back to map</button>';
};
const drawCards=()=>{
 const all=M().ch.flatMap((c,i)=>c.it.map((x,j)=>({i,k:i+'-'+j,x})).filter(o=>o.x.l==='m')),show=all.filter(o=>!weak||cf()[o.i]!=='know');
 $('count').textContent=all.length+(all.length===1?' thing':' things')+' to memorise in '+(M()===demo?'this guide':M().title);
 $('hide').textContent=hide?'Show answers':'Hide answers';$('weak').className=weak?'on':'';$('weak').setAttribute('aria-pressed',weak);
 $('cards').innerHTML=show.length?show.map(o=>{const h=hide&&o.x.a&&!open.has(o.k);return `<button class="card ${h?'hid':''}" id="k${o.k}" data-card="${o.k}"><small>Chapter ${o.i+1}</small>${esc(o.x.t)}${o.x.a?`<b>${h?'Tap to check':esc(o.x.a)}</b>`:''}</button>`}).join(''):'<p>Nothing here right now.</p>';
};
const draw=()=>{sel=Math.min(sel,M().ch.length-1);$('pick').innerHTML=[demo,...s.maps].map(m=>`<option value="${m.id}" ${m===M()?'selected':''}>${m===demo?'Guide: ':''}${esc(m.title)}</option>`).join('');document.body.classList.toggle('returning',s.maps.length>0);drawMap();drawPanel();drawCards();save()};
const to=e=>e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});

const lib=u=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${u}"]`))return ok();const x=document.createElement('script');x.src=u;x.onload=ok;x.onerror=()=>{x.remove();no(Error('load'))};document.head.append(x)});
const shrink=async(b,max=1400)=>{const k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',.72))};
const b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
const readPdf=async f=>{
 await lib('lib/pdf.min.js');await lib('lib/pdf.worker.min.js');
 const d=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise,out=[];let len=0;
 for(let i=1;i<=d.numPages&&len<150000;i++){const t=(await(await d.getPage(i)).getTextContent()).items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('');out.push('[page '+i+'] '+t);len+=t.length}
 if(len/d.numPages>60)return {text:out.join('\n'),info:d.numPages+' pages'};
 const max=Math.min(d.numPages,MAXIMG),imgs=[];
 for(let i=1;i<=max;i++){const p=await d.getPage(i),v0=p.getViewport({scale:1}),v=p.getViewport({scale:1400/Math.max(v0.width,v0.height)}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise;imgs.push(await shrink(c))}
 if(!imgs.length)throw Error('scan');
 return {text:out.join('\n'),imgs,info:max<d.numPages?`handwritten or scanned, first ${max} of ${d.numPages} pages`:max+' scanned pages'};
};
const readZip=async(f,pp)=>{
 await lib('lib/jszip.min.js');const z=await JSZip.loadAsync(await f.arrayBuffer());
 const names=Object.keys(z.files).filter(n=>pp?/^ppt\/slides\/slide\d+\.xml$/.test(n):n==='word/document.xml').sort((a,b)=>(a.match(/\d+/)||[0])[0]-(b.match(/\d+/)||[0])[0]),out=[];
 for(const n of names){const x=new DOMParser().parseFromString(await z.files[n].async('string'),'application/xml');out.push((pp?'[slide '+n.match(/\d+/)[0]+'] ':'')+[...x.getElementsByTagName(pp?'a:p':'w:p')].map(p=>[...p.getElementsByTagName(pp?'a:t':'w:t')].map(t=>t.textContent).join('')).filter(Boolean).join('\n'))}
 const text=out.join('\n');if(text.length<30)throw Error('empty');return {text,info:pp?names.length+' slides':'Word file'};
};
const drawFiles=()=>$('files').innerHTML=files.map((f,i)=>`<li><span>${esc(f.name)} <span class="small soft">${esc(f.info)}</span></span><button type="button" data-drop="${i}">Remove</button></li>`).join('');
const addFiles=async list=>{
 $('build').disabled=true;const bad=[];
 for(const f of list){say('Reading '+f.name+'…');
  try{let r;const n=f.name.toLowerCase();
   if(f.size>40e6)throw Error('big');
   if(n.endsWith('.pdf'))r=await readPdf(f);else if(n.endsWith('.pptx'))r=await readZip(f,true);else if(n.endsWith('.docx'))r=await readZip(f,false);
   else if(/^image\/(jpeg|png|webp)$/.test(f.type)){r={text:'',imgs:[await shrink(await createImageBitmap(f))],info:'photo'}}
   else if(/\.(txt|md)$/.test(n))r={text:await f.text(),info:'text'};else throw Error('type');
   files.push({name:f.name,...r});
  }catch(e){bad.push(f.name+': '+({big:'over 40 MB',scan:'no pages found',empty:'no text found',type:'this file type isn’t supported',load:'the file reader didn’t load, try again'}[e.message]||'couldn’t be opened'))}
 }
 drawFiles();$('build').disabled=!!ctl;say(bad.length?'Not added. '+bad.join('. ')+'.':'');
};

const tidy=(d,name,cut)=>{
 const str=(x,n=400)=>typeof x==='string'||typeof x==='number'?String(x).trim().slice(0,n):'',arr=x=>Array.isArray(x)?x:[],ids={};
 const ch=[];arr(d?.chapters).slice(0,8).forEach((c,i)=>{const it=[...arr(c?.memorise).map(x=>({l:'m',t:str(x?.t),a:str(x?.a),w:str(x?.w,160)})),...arr(c?.understand).map(t=>({l:'u',t:str(t)})),...arr(c?.read).map(t=>({l:'r',t:str(t)}))].filter(x=>x.t);if(!it.length||!str(c?.name))return;ids[i+1]=ch.length;ch.push({n:str(c.name,60),it,q:str(c.check?.q),a:str(c.check?.a,800)})});
 if(!ch.length)return null;const seen=new Set();
 const ln=arr(d.links).map(l=>[ids[l?.from],ids[l?.to],str(l?.why)]).filter(l=>l[0]!==undefined&&l[1]!==undefined&&l[0]<l[1]&&!seen.has(l[0]+'-'+l[1])&&seen.add(l[0]+'-'+l[1]));
 return {id:'m'+Date.now(),title:name||str(d.title,80)||'My module',note:'Made by AI from your notes. It can be wrong, so check it before an exam.'+(cut?' '+cut:''),ch,ln};
};
const askServer=async(data,signal,onText)=>{
 const payload=JSON.stringify(data);if(payload.length>4200000)throw {code:'too_big'};
 const r=await fetch('/api/map',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,signal});
 if(!r.ok)throw {code:(await r.json().catch(()=>({}))).error||(r.status===413?'too_big':'')};
 const rd=r.body.getReader(),dec=new TextDecoder();let buf='',all='',done=false;
 for(;;){const x=await rd.read();if(x.done)break;buf+=dec.decode(x.value,{stream:true});const ls=buf.split('\n');buf=ls.pop();for(const l of ls){if(!l)continue;const o=JSON.parse(l);if(o.error)throw {code:o.error};if(o.t){all+=o.t;onText(all)}if(o.done)done=true}}
 if(!done)throw {code:'incomplete'};
 try{return JSON.parse(all.slice(all.indexOf('{'),all.lastIndexOf('}')+1))}catch(e){throw {code:'incomplete'}}
};
const build=async()=>{
 const notes=$('notes').value.trim(),exam=$('exam').value.trim().slice(0,30000),name=$('name').value.trim(),max=MAXIMG,allImg=files.flatMap(f=>f.imgs||[]),imgs=allImg.slice(0,max);
 let text=files.filter(f=>f.text).map(f=>'=== '+f.name+' ===\n'+f.text).join('\n\n')+(notes?'\n\n=== Pasted notes ===\n'+notes:'');
 if(text.trim().length<80&&!imgs.length)return say('Add a file or paste a few paragraphs of notes first.');
 const cut=[text.length>75000?'Only the first part of your notes was used because they were very long.':'',allImg.length>max?`Only the first ${max} photos or scanned pages were used.`:''].filter(Boolean).join(' ');
 text=text.slice(0,75000);ctl=new AbortController();$('build').disabled=true;$('stop').hidden=false;say('Reading your notes. This can take a minute or two…');
 try{
  const d=await askServer({name,exam,notes:text,images:await Promise.all(imgs.map(b64))},ctl.signal,t=>{const n=(t.match(/"name"\s*:/g)||[]).length;if(n)say(`Building your map. ${n} ${n===1?'chapter':'chapters'} so far…`)});
  const m=tidy(d,name,cut);if(!m)return say('I couldn’t find enough in those notes to make a map. Try adding more.');
  s.maps.unshift(m);s.cur=m.id;sel=0;edit=false;open.clear();files=[];s.draft={};$('form').reset();drawFiles();draw();say('');if(!save())$('mapnote').textContent+=' This browser couldn’t save it, so it will be gone when you close the page.';to($('left'));
 }catch(e){say(e?.name==='AbortError'?'Stopped.':{person_limit:'You’ve made all your maps for today. Come back tomorrow.',day_limit:'Today’s free maps are all used up. Come back tomorrow.',busy:'It’s busy right now. Try again in a minute.',too_big:'That’s too much at once. Remove a few photos and try again.',too_short:'Add a bit more to your notes first.',refused:'Those notes couldn’t be used. Try different ones.',incomplete:'The map came back incomplete. Try again, or add fewer notes.',not_set_up:'Map building isn’t switched on yet.'}[e?.code]||'Something went wrong. Your notes are still here, so try again.')}
 finally{ctl=null;$('build').disabled=false;$('stop').hidden=true}
};
$('form').addEventListener('submit',e=>{e.preventDefault();if(!ctl)build()});
for(const t of['dragover','dragleave','drop'])$('filebtn').addEventListener(t,e=>{e.preventDefault();$('filebtn').classList.toggle('drag',t==='dragover');if(t==='drop'&&!ctl)addFiles([...e.dataTransfer.files])});
$('file').addEventListener('change',async e=>{const l=[...e.target.files];await addFiles(l);e.target.value=''});
for(const i of['name','notes','exam']){$(i).value=s.draft[i]||'';$(i).addEventListener('input',()=>{s.draft[i]=$(i).value;save()})}
$('pick').addEventListener('change',e=>{s.cur=e.target.value;sel=0;edit=false;open.clear();draw()});
$('panel').addEventListener('change',e=>{const j=e.target.dataset.mv;if(j){M().ch[sel].it[j].l=e.target.value;open.clear();draw()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go){sel=+d.go;const n=b.classList.contains('node');draw();if(innerWidth<880||!n)to($('panel'))}
 else if(d.conf){const c=cf();c[sel]===d.conf?delete c[sel]:c[sel]=d.conf;draw();$('c-'+d.conf).focus({preventScroll:true})}
 else if(d.rm){M().ch[sel].it.splice(d.rm,1);open.clear();draw()}
 else if(d.drop){files.splice(d.drop,1);drawFiles()}
 else if(d.card){if(hide){open.has(d.card)?open.delete(d.card):open.add(d.card);drawCards();$('k'+d.card).focus({preventScroll:true})}}
 else if(b.id==='stop')ctl?.abort();
 else if(b.id==='edit'){edit=!edit;drawPanel();$('edit').focus({preventScroll:true})}
 else if(b.id==='back')to($('left'));
 else if(b.id==='hide'){hide=!hide;open.clear();drawCards()}
 else if(b.id==='weak'){weak=!weak;drawCards()}
 else if(b.id==='del'){if(b.textContent!=='Tap again to delete')b.textContent='Tap again to delete';else{const m=M();s.maps=s.maps.filter(x=>x!==m);delete s.conf[m.id];s.cur='demo';sel=0;draw()}}
});
draw();
}
