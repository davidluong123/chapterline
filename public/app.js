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
 r:['Each chapter shows what it builds on and what it leads to. Open “How it connects” to see why.'],
 q:'You’re stuck on Chapter 5, and it links back to Chapter 2. What should you do?',a:'Revise Chapter 2 first, then try Chapter 5 again.'},
{n:'Make your own map',
 m:[['Step 1','Tap “Make a map” at the top of the page'],['Step 2','Add your files or photos, or paste your notes'],['Step 3','Tap “Build my map” and wait a minute or two']],
 u:['Adding several chapters together lets the app find the links between them.','Adding tutorial questions or learning outcomes helps it choose what belongs in pink.'],
 r:['Your maps are saved in this browser. Switch between them with the menu above the map.'],
 q:'You only add one chapter. Will it still work?',a:'Yes. It splits that chapter into its main topics and links those instead.'},
{n:'Study with your map',
 m:[['I know it, Shaky, No idea','Mark each chapter honestly'],['If you choose “No idea”','The app lists which chapters to go back to, in order'],['Cards and Quiz','Test yourself on one chapter or all of them']],
 u:['Trying to recall an answer before you look helps you remember it better than rereading.','Marking chapters shows you what to revise next, so you don’t keep repeating the easy ones.'],
 r:['“Not sure yet” leaves out the chapters you already know.'],
 q:'Your exam is tomorrow. What’s a quick way to revise?',a:'Open Quiz, choose “Not sure yet”, then go back to the chapters it points out.'},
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

const toMap=(id,title,note,C,L)=>({id,title,note,
 ch:C.map(c=>({n:c.n,q:c.q,a:c.a,it:[...c.m.map(x=>({l:'m',t:x[0],a:x[1]})),...c.u.map(t=>({l:'u',t})),...c.r.map(t=>({l:'r',t}))]})),ln:L.map(l=>[l[0],l[1],l[4]])});
const demo=toMap('guide','How this app works','This guide is laid out like a real map. Tap any box to learn more.',C,L);
const example=toMap('example-circuits','Circuit theory','An example written by hand to show what a finished map looks like.',[
{n:'Ohm’s law and power',x:50,y:9,
 m:[['Ohm’s law','V = I × R'],['Power, three forms','P = V × I = I²R = V²/R'],['What 1 amp and 1 volt mean','1 A = 1 coulomb per second, 1 V = 1 joule per coulomb']],
 u:['Voltage is measured between two points. Current flows through one point.','If the voltage stays the same and R doubles, both current and power halve.','Conventional current points the opposite way to electron flow.'],
 r:['The history of Georg Ohm','Resistor colour codes, which you can look up','Resistivity tables for different metals'],
 q:'A 4 Ω resistor has 12 V across it. Find the current and the power.',a:'I = 12 / 4 = 3 A. P = 12 × 3 = 36 W.'},
{n:'Kirchhoff’s laws',x:21,y:31,
 m:[['Current law (KCL)','Total current into a node = total current out'],['Voltage law (KVL)','Voltages around any closed loop add up to 0'],['Sign rule for a resistor','Moving with the current, the voltage drops by I × R']],
 u:['KCL works because charge can’t pile up at a node.','KVL works because energy is conserved around a loop.','A negative answer means the current really flows the other way. It isn’t a mistake.'],
 r:['How the laws come from Maxwell’s equations','Why they start to fail at very high frequencies'],
 q:'5 A flows into a node. One of the two branches out carries 2 A. What does the other carry?',a:'KCL: 5 = 2 + I, so I = 3 A.'},
{n:'Series and parallel',x:79,y:38,
 m:[['Resistors in series','R = R₁ + R₂ + …'],['Two resistors in parallel','R = R₁R₂ / (R₁ + R₂)'],['Voltage divider, output across R₂','Vout = Vin × R₂ / (R₁ + R₂)'],['Current divider, current in R₁','I₁ = I × R₂ / (R₁ + R₂)']],
 u:['Series parts share the same current. Parallel parts share the same voltage.','A parallel total is always smaller than the smallest resistor in it.','Connecting a load across R₂ pulls the divider’s output voltage down.'],
 r:['Long resistor ladder examples','Everyday uses such as volume knobs'],
 q:'10 V is across 2 kΩ and 3 kΩ in series. Find the voltage across the 3 kΩ.',a:'10 × 3 / (2 + 3) = 6 V.'},
{n:'Nodal analysis',x:21,y:60,
 m:[['The four steps','Choose ground, label node voltages, write KCL at each node, solve'],['Current from A to B through R','I = (VA − VB) / R'],['How many equations','Number of nodes − 1, if there are no voltage sources']],
 u:['Any node can be ground, because only voltage differences matter.','Choosing the node with the most connections as ground usually means less algebra.','If a voltage source joins two non-ground nodes, treat them together as a supernode.'],
 r:['The matrix form of the equations','How circuit simulators use the same idea'],
 q:'A node connects to 10 V through 2 Ω and to ground through 3 Ω. Find its voltage.',a:'(10 − V) / 2 = V / 3, so 30 − 3V = 2V and V = 6 V.'},
{n:'Thévenin and Norton',x:78,y:69,
 m:[['Thévenin voltage','Vth = open-circuit voltage at the two terminals'],['Thévenin resistance','Rth = resistance seen with independent sources off'],['Turning sources off','Voltage source becomes a wire, current source becomes a gap'],['Norton current','IN = Vth / Rth'],['Maximum power','RL = Rth, and Pmax = Vth² / (4Rth)']],
 u:['The load can’t tell the real circuit from its Thévenin version.','At maximum power, only half the power reaches the load.','It saves time when the load changes but the rest of the circuit stays the same.'],
 r:['The formal proof of the theorem','Who discovered it and when'],
 q:'Vth = 12 V and Rth = 4 Ω. Which load gets the most power, and how much?',a:'RL = 4 Ω. Pmax = 12² / (4 × 4) = 9 W.'},
{n:'Capacitors and RC',x:40,y:91,
 m:[['Time constant','τ = R × C'],['Charging from 0 V','v = Vs(1 − e^(−t/τ))'],['Discharging','v = V₀ e^(−t/τ)'],['Numbers to know','About 63% charged after 1τ, over 99% after 5τ'],['Capacitor current','i = C × dv/dt']],
 u:['A capacitor’s voltage can’t jump instantly, but its current can.','With steady DC, a fully charged capacitor acts like a gap in the circuit.','A larger R or C makes charging slower.'],
 r:['Types of capacitor and how they are made','Tables of dielectric constants'],
 q:'R = 10 kΩ and C = 100 µF. Find τ and roughly how long full charging takes.',a:'τ = 10 000 × 0.0001 = 1 s. Full charge takes about 5τ = 5 s.'}
],[
[0,1,50,24,'You need V = IR to turn a voltage loop into an equation you can solve.'],
[0,2,74,16,'V = IR on each resistor is how the series and parallel formulas are found.'],
[0,3,56,42,'Each branch current is written as a voltage difference divided by R.'],
[1,2,50,29,'KVL is why series voltages add. KCL is why parallel currents add.'],
[1,3,12,46,'Nodal analysis is KCL written at every node.'],
[2,4,88,54,'You combine series and parallel resistors to find Rth.'],
[3,4,50,58,'Nodal analysis is a reliable way to find the open-circuit voltage.'],
[1,5,60,58,'KVL around the loop gives the charging equation.'],
[4,5,68,88,'The R in τ = RC is the Thévenin resistance the capacitor sees.']
]);
const fixed=[demo,example],isFixed=m=>fixed.includes(m);
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const K='module-map-v1',T={know:'I know it',shaky:'Shaky',lost:'No idea'},LN={m:'Memorise',u:'Understand',r:'Just read'};
const LD={m:'Know these without looking.',u:'Be able to explain these in your own words.',r:'Read once. Don’t memorise.'};
let closed=false,s={maps:[],cur:'demo',conf:{},draft:{},miss:{}},sel=0,hide=false,scope='all',edit=false,open=new Set(),files=[],ctl=null; const MAXIMG=8;
try{const o=JSON.parse(localStorage.getItem(K));if(o&&Array.isArray(o.maps))s={...s,...o}}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s));return true}catch(e){return false}};
const M=()=>[...fixed,...s.maps].find(m=>m.id===s.cur)||demo;
const cf=()=>s.conf[M().id]||(s.conf[M().id]={});
const say=t=>$('status').textContent=t;

const wide=matchMedia('(min-width:900px)');
const pos=(i,n)=>({x:n<3?50:i===0?50:i===n-1&&n%2===0?50:i%2?22:78,y:(i+.5)/n*100});
const drawMap=()=>{
 const m=M(),n=m.ch.length,hit=l=>l[0]===sel||l[1]===sel,near=new Set(m.ln.filter(hit).flatMap(l=>[l[0],l[1]]));
 const row=wide.matches?Math.max(76,Math.min(98,(innerHeight-300)/n)):Math.max(76,Math.min(98,(innerHeight-250)/n));$('map').style.height=n*row+'px';$('map').classList.toggle('tight',row<94);
 const path=l=>{const a=pos(l[0],n),b=pos(l[1],n),same=Math.abs(a.x-b.x)<5,far=l[1]-l[0]>1,cx=same?(a.x>60?46:a.x<40?54:a.x+(far?46:0)):(a.x+b.x)/2+(far?(b.x>a.x?-10:10):0);return `<path class="${hit(l)?'hit':''}" d="M${a.x} ${a.y}Q${cx} ${(a.y+b.y)/2} ${b.x} ${b.y}"/>`};
 $('map').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+[...m.ln].sort((a,b)=>hit(a)-hit(b)).map(path).join('')+'</svg>'+m.ch.map((c,i)=>{const p=pos(i,n),k=cf()[i];return `<button class="node ${i===sel?'sel':near.has(i)?'near':''}" id="n${i}" data-go="${i}" aria-pressed="${i===sel}" style="left:${p.x}%;top:${p.y}%"><b>${i+1}. ${esc(c.n)}</b><span class="${k||''}">${k?T[k]:c.it.filter(x=>x.l==='m').length+' to memorise'}</span></button>`}).join('');
 const kn=m.ch.filter((_,i)=>cf()[i]==='know').length;$('known').innerHTML=`<span>${kn} of ${n} ${n===1?'chapter':'chapters'} known</span><progress max="${n}" value="${kn}" aria-label="Chapters known"></progress>`;
 $('mapnote').textContent=m.note;$('del').hidden=isFixed(m);$('del').textContent='Delete this map';
};
const ans=a=>{const p=listParts(a);return p?`<span class="set">${p.map(x=>`<span>${esc(x)}</span>`).join(' ')}</span>`:esc(a)};
const chips=(t,ls,k)=>ls.length?`<p class="chips"><span>${t}</span>${ls.map(l=>`<button data-go="${l[k]}">${l[k]+1}. ${esc(M().ch[l[k]].n)}</button>`).join('')}</p>`:'';
const drawPanel=()=>{
 const m=M(),c=m.ch[sel],k=cf()[sel],pre=m.ln.filter(l=>l[1]===sel),post=m.ln.filter(l=>l[0]===sel),need=new Set(),walk=i=>m.ln.forEach(l=>{if(l[1]===i&&!need.has(l[0])){need.add(l[0]);walk(l[0])}});walk(sel);
 const b=[...need].sort((x,y)=>x-y).filter(i=>cf()[i]!=='know');
 const item=(x,j)=>`<li class="${x.a?'pair':''}"><span class="t">${esc(x.t)}</span>${x.a||x.w||x.e?`<div>${x.a?`<b>${ans(x.a)}</b>`:''}${x.w?`<small>${esc(x.w[0].toUpperCase()+x.w.slice(1))}</small>`:''}${x.e?`<small class="proof">From your material: “${esc(x.e)}”</small>`:''}</div>`:''}${edit?`<div class="row"><select id="mv${j}" data-mv="${j}" aria-label="Move this point">${Object.keys(LN).map(l=>`<option value="${l}" ${l===x.l?'selected':''}>${LN[l]}</option>`).join('')}</select><button data-rm="${j}">Remove</button></div>`:''}</li>`;
 const its=l=>c.it.map((x,j)=>[x,j]).filter(o=>o[0].l===l),ul=l=>`<ul>${its(l).map(o=>item(...o)).join('')}</ul>`;
 const box=l=>its(l).length?`<section class="layer ${l}"><header><h3>${LN[l]}</h3><p>${LD[l]}</p></header>${ul(l)}</section>`:'';
 const near=(i,d)=>m.ch[i]?`<button data-go="${i}" class="${d}" aria-label="${d==='prev'?'Previous':'Next'} chapter: ${esc(m.ch[i].n)}"><small>${d==='prev'?'← Back':'Next →'}</small><span>${i+1}. ${esc(m.ch[i].n)}</span></button>`:'<i></i>';
 $('panel').innerHTML=`<div class="title"><h2>${sel+1}. ${esc(c.n)}</h2><div class="row conf" role="group" aria-label="How well do you know this chapter?">${Object.keys(T).map(t=>`<button id="c-${t}" data-conf="${t}" class="${k===t?'on':''}" aria-pressed="${k===t}">${T[t]}</button>`).join('')}</div></div>${pre.length+post.length?`<div class="flow">${chips('Builds on',pre,0)+chips('Leads to',post,1)}</div>`:''}${k==='lost'?`<p><b>Lost? </b>${b.length?'Go back in this order: '+b.map(i=>(i+1)+'. '+esc(m.ch[i].n)).join(', then ')+'.':'Start with the pink list below.'}</p>`:''}`+
 box('m')+box('u')+(its('r').length?`<details class="layer r" ${edit?'open':''}><summary>Just read: ${its('r').length===1?'1 point':its('r').length+' points'}</summary>${ul('r')}</details>`:'')+
 (c.q?`<details><summary>Check yourself: ${esc(c.q)}</summary><p>${esc(c.a)}</p></details>`:'')+
 (pre.length+post.length?`<details><summary>How it connects</summary><ul class="why">${[...pre.map(l=>[l[0],l[2]]),...post.map(l=>[l[1],l[2]])].map(l=>`<li><b>${l[0]+1}. ${esc(m.ch[l[0]].n)}</b><br>${esc(l[1])}</li>`).join('')}</ul></details>`:'')+
 (isFixed(m)?'':`<div class="row"><button id="edit" class="${edit?'on':''}">${edit?'Done fixing':'Something in the wrong box? Fix it'}</button></div>`)+
 `<div class="pager">${near(sel-1,'prev')}<button id="quizthis" class="go">Quiz this chapter</button>${near(sel+1,'next')}</div>`;
};
const miss=()=>s.miss[M().id]||(s.miss[M().id]=[]);
const mark=(t,ok)=>{const l=miss().filter(x=>x!==t);if(!ok)l.push(t);s.miss[M().id]=l;save()};
let mode='map',P=null,Ps={},stamp='';
const inScope=i=>scope==='one'?i===sel:scope==='weak'?cf()[i]!=='know':true;
// Cards and quizzes keep their place while the student looks something up.
const start=(only,fresh)=>{
 if(mode!=='flash'&&mode!=='quiz')return P=null;
 const m=M(),key=[stamp,scope,scope==='one'?sel:''].join('|');
 if(!only&&!fresh&&Ps[mode]?.key===key)return P=Ps[mode];
 if(mode==='flash'){let d=study.points(m,only?undefined:inScope);if(only)d=d.filter(p=>only.includes(p.t));d=study.order(d,miss());P={deck:d,total:d.length,got:0,flip:false,wrong:[]}}
 else P={qs:study.quiz(m,{chapters:inScope,missed:miss()}),n:0,pick:null,right:0,wrong:[]};
 P.key=key;Ps[mode]=P;
};
const tip=()=>{
 const m=M(),a=study.advise(m,P.wrong.map(p=>p.i),cf());if(!a)return '<p>Nothing missed. Try again in a few days to check it stays.</p>';
 const ids=[...new Set(P.wrong.map(p=>p.i))].sort((x,y)=>x-y);
 return `<div class="tip"><h3>What to do next</h3><p>${a.first===a.worst?`Go back to <b>${a.worst+1}. ${esc(m.ch[a.worst].n)}</b>.`:`Start with <b>${a.first+1}. ${esc(m.ch[a.first].n)}</b>, then <b>${a.worst+1}. ${esc(m.ch[a.worst].n)}</b>, because it builds on it.${a.why?' '+esc(a.why):''}`}</p><div class="row"><button class="go" data-see="${a.first}">Open chapter ${a.first+1}</button><button data-shaky="${ids.join()}">Mark ${ids.length===1?'chapter '+(ids[0]+1):'these chapters'} as shaky</button></div></div>
 <h3>Points to go over</h3><ul class="over">${[...new Map(P.wrong.map(p=>[p.t,p])).values()].map(p=>`<li><small>Chapter ${p.i+1}</small>${esc(p.t)}<b>${esc(p.a)}</b></li>`).join('')}</ul>`;
};
const proof=p=>(p.w?`<small>Why: ${esc(p.w)}</small>`:'')+(p.e?`<small>From your material: “${esc(p.e)}”</small>`:'');
const drawPlay=(focus)=>{
 const b=$('play');b.hidden=!P;if(!P)return b.innerHTML='';
 if(mode==='flash'){
  if(!P.total)b.innerHTML='<p>No cards here. Choose “All chapters”.</p>';
  else if(!P.deck.length)b.innerHTML=`<h3 class="big" role="status">All ${P.total} ${P.total===1?'card':'cards'} done</h3>${tip()}<div class="row"><button data-again="1" class="${P.wrong.length?'':'go'}">Go again</button>${P.wrong.length?'<button data-again="miss">Only the ones I missed</button>':''}</div>`;
  else{const c=P.deck[0];b.innerHTML=`<p class="soft small" role="status">${P.got} of ${P.total} known</p><progress max="${P.total}" value="${P.got}" aria-label="Cards known"></progress>
   <button id="flip" class="flash ${P.flip?'back':''}" ${P.flip?'disabled':''}><small>Chapter ${c.i+1}: ${esc(c.chapter)}</small><span class="q">${esc(c.t)}</span>${P.flip?`<b>${ans(c.a)}</b>${proof(c)}`:'<em>Tap to see the answer</em>'}</button>
   ${P.flip?'<div class="two"><button id="no">Not yet</button><button id="yes" class="go">I knew it</button></div>':''}`}
 }else{
  if(!P.qs.length)b.innerHTML='<p>There aren’t enough points here for a quiz. Choose “All chapters”.</p>';
  else if(P.n>=P.qs.length)b.innerHTML=`<h3 class="big" role="status">You got ${P.right} out of ${P.qs.length}</h3>${tip()}<div class="row"><button data-again="1" class="${P.wrong.length?'':'go'}">New quiz</button>${P.wrong.length?'<button data-again="miss">Practise what I missed</button>':''}</div>`;
  else{const q=P.qs[P.n],done=P.pick!==null,good=done&&q.options[P.pick]===q.a;
   b.innerHTML=`<p class="soft small">Question ${P.n+1} of ${P.qs.length}</p><progress max="${P.qs.length}" value="${P.n}" aria-label="Quiz progress"></progress>
   <div class="ask"><small>Chapter ${q.i+1}: ${esc(q.chapter)}</small><h3>${esc(q.t)}</h3></div>
   <div class="opts">${q.options.map((o,j)=>{const r=done&&o===q.a,w=done&&j===P.pick&&!r;return `<button data-opt="${j}" ${done?'disabled':''} class="${r?'right':w?'wrong':''}">${esc(o)}${r?'<i>✓ Correct answer</i>':w?'<i>✕ Your answer</i>':''}</button>`}).join('')}</div>
   <div role="status">${done?`<p class="res"><b>${good?'Correct.':'Not quite.'}</b>${proof(q)}</p>`:''}</div>${done?`<button id="next" class="go">${P.n+1<P.qs.length?'Next question':'See my result'}</button>`:''}`}
 }
 if(focus)(b.querySelector(focus)||b.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
};
const drawCards=()=>{
 const learn=mode==='learn'||mode==='map';
 document.body.dataset.mode=mode;
 for(const b of document.querySelectorAll('[data-mode]')){if(b===document.body)continue;const on=b.dataset.mode===mode||(wide.matches&&learn&&b.dataset.mode==='learn');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
 for(const b of document.querySelectorAll('[data-scope]')){const on=b.dataset.scope===scope;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(b.dataset.scope==='one')b.textContent='Chapter '+(sel+1)}
 $('panel').hidden=!learn;$('tools').hidden=learn;$('hide').hidden=$('cards').hidden=mode!=='list';
 if(mode!=='list')return $('cards').innerHTML='';
 const show=M().ch.flatMap((c,i)=>c.it.map((x,j)=>({i,k:i+'-'+j,x})).filter(o=>o.x.l==='m')).filter(o=>inScope(o.i));
 $('hide').textContent=hide?'Show answers':'Hide answers';$('hide').className=hide?'on':'';
 $('cards').innerHTML=show.length?show.map(o=>{const h=hide&&o.x.a&&!open.has(o.k);return `<button class="card ${h?'hid':''}" id="k${o.k}" data-card="${o.k}"><small>Chapter ${o.i+1}</small>${esc(o.x.t)}${o.x.a?`<b>${h?'Tap to check':ans(o.x.a)}</b>`:''}</button>`}).join(''):'<p>Nothing here right now.</p>';
};
const setMode=(x,only)=>{mode=x;start(only);drawCards();drawPlay()};
const goTo=i=>{sel=+i;edit=false;mode='learn';draw();up()};
const draw=()=>{sel=Math.min(sel,M().ch.length-1);$('pick').innerHTML=[...fixed,...s.maps].map(m=>`<option value="${m.id}" ${m===M()?'selected':''}>${m===demo?'Guide: ':m===example?'Example: ':''}${esc(m.title)}</option>`).join('');document.body.classList.toggle('returning',s.maps.length>0);drawMap();drawPanel();const st=M().id+JSON.stringify(M().ch.map(c=>c.it.map(x=>x.l+x.t)));if(st!==stamp){stamp=st;Ps={}}start();drawPlay();drawCards();save()};
const to=e=>e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
// Bring the top of the study area back only when it has scrolled out of view.
const up=()=>{const t=$('side').getBoundingClientRect().top;if(t<(wide.matches?60:-4)||t>innerHeight*.6)$('side').scrollIntoView({behavior:'instant',block:'start'})};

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

const tidy=(d,name,cut,notes,exam)=>{
 const str=(x,n=400)=>typeof x==='string'||typeof x==='number'?String(x).trim().slice(0,n):'',arr=x=>Array.isArray(x)?x:[],ids={};
 const ch=[];arr(d?.chapters).slice(0,8).forEach((c,i)=>{const it=[...arr(c?.memorise).map(x=>({l:'m',t:str(x?.t),a:str(x?.a),w:str(x?.w,160),from:str(x?.from,200)})).map(({from,...x})=>({...x,...evidence({...x,from},notes,exam)})),...arr(c?.understand).map(t=>({l:'u',t:str(t)})),...arr(c?.read).map(t=>({l:'r',t:str(t)}))].filter(x=>x.t);if(!it.length||!str(c?.name))return;ids[i+1]=ch.length;ch.push({n:str(c.name,60),it,q:str(c.check?.q),a:str(c.check?.a,800)})});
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
 const d=readAnswer(all);if(!d)throw {code:'incomplete'};return d;
};
const build=async()=>{
 if(closed)return say('Map building isn’t open yet. Try the example map for now.');
 const notes=$('notes').value.trim(),exam=$('exam').value.trim().slice(0,30000),name=$('name').value.trim(),max=MAXIMG,allImg=files.flatMap(f=>f.imgs||[]),imgs=allImg.slice(0,max);
 let text=files.filter(f=>f.text).map(f=>'=== '+f.name+' ===\n'+f.text).join('\n\n')+(notes?'\n\n=== Pasted notes ===\n'+notes:'');
 if(text.trim().length<80&&!imgs.length)return say('Add a file or paste a few paragraphs of notes first.');
 const cut=[text.length>75000?'Only the first part of your notes was used because they were very long.':'',allImg.length>max?`Only the first ${max} photos or scanned pages were used.`:''].filter(Boolean).join(' ');
 text=text.slice(0,75000);ctl=new AbortController();$('build').disabled=true;$('stop').hidden=false;say('Reading your notes. This can take a minute or two…');
 try{
  const d=await askServer({name,exam,notes:text,images:await Promise.all(imgs.map(b64))},ctl.signal,t=>{const n=(t.match(/"name"\s*:/g)||[]).length;if(n)say(`Building your map. ${n} ${n===1?'chapter':'chapters'} so far…`)});
  const m=tidy(d,name,cut,text,exam);if(!m)return say('I couldn’t find enough in those notes to make a map. Try adding more.');
  s.maps.unshift(m);s.cur=m.id;sel=0;edit=false;open.clear();files=[];s.draft={};$('form').reset();drawFiles();draw();say('');if(!save())$('mapnote').textContent+=' This browser couldn’t save it, so it will be gone when you close the page.';document.body.classList.remove('making');mode=wide.matches?'learn':'map';drawCards();to($('work'));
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
 if(d.go)goTo(d.go);
 else if(d.scope){scope=d.scope;start();drawCards();drawPlay()}
 else if(b.id==='quizthis'){scope='one';setMode('quiz');up()}
 else if(b.id==='shut')document.body.classList.remove('making')
 else if(d.conf){const c=cf();c[sel]===d.conf?delete c[sel]:c[sel]=d.conf;draw();$('c-'+d.conf).focus({preventScroll:true})}
 else if(d.rm){M().ch[sel].it.splice(d.rm,1);open.clear();draw()}
 else if(d.mode){setMode(d.mode);up()}
 else if(b.id==='flip'){P.flip=true;drawPlay('#yes')}
 else if(b.id==='yes'||b.id==='no'){const c=P.deck.shift(),ok=b.id==='yes';if(ok){P.got++;if(!P.wrong.includes(c))mark(c.t,true)}else{mark(c.t,false);if(!P.wrong.includes(c))P.wrong.push(c);P.deck.splice(Math.min(3,P.deck.length),0,c)}P.flip=false;drawPlay('#flip');up()}
 else if(d.opt){const q=P.qs[P.n];P.pick=+d.opt;const ok=q.options[P.pick]===q.a;ok?P.right++:P.wrong.push(q);mark(q.t,ok);drawPlay('#next')}
 else if(b.id==='next'){P.n++;P.pick=null;drawPlay('.opts button');up()}
 else if(d.again){if(d.again==='miss')setMode('flash',P.wrong.map(p=>p.t));else{start(null,true);drawPlay()}up()}
 else if(d.see)goTo(d.see)
 else if(d.shaky){for(const i of d.shaky.split(','))cf()[i]='shaky';draw();b.textContent='Marked on your map';b.disabled=true}
 else if(d.drop){files.splice(d.drop,1);drawFiles()}
 else if(d.card){if(hide){open.has(d.card)?open.delete(d.card):open.add(d.card);drawCards();$('k'+d.card).focus({preventScroll:true})}}
 else if(b.id==='stop')ctl?.abort();
 else if(b.id==='edit'){edit=!edit;drawPanel();$('edit').focus({preventScroll:true})}
 else if(b.id==='hide'){hide=!hide;open.clear();drawCards()}
 else if(b.id==='del'){if(b.textContent!=='Tap again to delete')b.textContent='Tap again to delete';else{const m=M();s.maps=s.maps.filter(x=>x!==m);delete s.conf[m.id];delete s.miss[m.id];s.cur='demo';sel=0;draw()}}
});
draw();
fetch('/api/map').then(r=>r.json()).then(d=>{closed=d.ready===false;$('soon').hidden=!closed}).catch(()=>{});
$('try').addEventListener('click',()=>{s.cur=example.id;sel=4;edit=false;open.clear();draw();to($('work'))});
for(const a of document.querySelectorAll('a[href="#make"]'))a.addEventListener('click',()=>document.body.classList.add('making'));
wide.addEventListener('change',()=>draw());addEventListener('resize',()=>drawMap());
}
