/* Kursmotor: routing, editor, Python-körning, kort, övningar, självtest, labbar, dugga, PWA */
{
const C = window.COURSE;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {get(k,d){try{const v=localStorage.getItem('pyk_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('pyk_'+k,JSON.stringify(v))}catch(e){}}};
const fmt = (x,d=0) => x.toLocaleString('sv-SE',{maximumFractionDigits:d,minimumFractionDigits:d});
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- syntax highlight ---------- */
const KW='def|return|if|elif|else|while|for|in|is|break|continue|pass|and|or|not|True|False|None|import|from|as|class|try|except|finally|raise|with|yield|lambda|global|assert|print|range|len|type|int|float|str|list|dict|set|abs|round|input|open|sum|min|max|sorted|enumerate|self';
const HLR=new RegExp(`(#.*$)|("(?:[^"\\n\\\\]|\\\\.)*"|'(?:[^'\\n\\\\]|\\\\.)*')|\\b(\\d+\\.?\\d*(?:e-?\\d+)?)\\b|\\b(${KW})\\b|([&<>])`,'gm');
const hl = src => src.replace(HLR,(m,c,s,n,k,e)=>c?`<span class="c">${esc(c)}</span>`:s?`<span class="s">${esc(s)}</span>`:n?`<span class="n">${n}</span>`:k?`<span class="k">${k}</span>`:esc(e));

/* ---------- Python ---------- */
let W=null,pyReady=false,pyFail=false,job=null,jid=0,timer=null;
function setSt(cls,txt){const e=$('#pyst');e.className='pyst '+cls;e.lastElementChild.textContent=txt}
function startPy(){
  pyReady=false;pyFail=false;setSt('','Python laddas');
  try{W=new Worker('py-worker.js')}catch(e){pyFail=true;setSt('bad','Python saknas');return}
  W.onmessage=e=>{const d=e.data;
    if(d.t==='ready'){pyReady=true;setSt('ok','Python klar');if(job&&!job.sent)send()}
    else if(d.t==='st'){setSt('',d.m)}
    else if(d.t==='fail'){pyFail=true;setSt('bad','Python kunde inte laddas');if(job){const j=job;job=null;j.res({out:'',err:'Python kunde inte laddas. Kontrollera nätverket och ladda om sidan. Kunskapskollerna fungerar ändå.',tests:[]})}}
    else if(d.t==='done'&&job&&d.id===job.id){clearTimeout(timer);const j=job;job=null;j.res(d.r)}};
  W.onerror=()=>{if(!pyReady){pyFail=true;setSt('bad','Python kunde inte laddas')}};
}
function send(){job.sent=true;W.postMessage({id:job.id,src:job.src,test:job.test,stdin:job.stdin});
  timer=setTimeout(()=>{const j=job;job=null;W.terminate();startPy();j.res({out:'',err:'Koden stoppades efter 12 sekunder. Det är troligen en oändlig loop: kontrollera att villkoret i while till slut blir falskt.',tests:[]})},12000)}
function runPy(src,test,stdin){return new Promise(res=>{
  if(job){res({out:'',err:'Vänta, en annan körning pågår.',tests:[],busy:1});return}
  if(pyFail){res({out:'',err:'Python kunde inte laddas i den här webbläsaren.',tests:[]});return}
  job={id:++jid,src,test,stdin:stdin||'',res,sent:false};if(pyReady)send()})}
const HINTS=[['EOFError','Programmet vill läsa mer indata än det finns. Lägg till fler rader i rutan Indata.'],['IndentationError','Indraget stämmer inte. Rader i samma block ska ha lika många mellanslag, och raden efter ett kolon ska dras in.'],['SyntaxError','Python förstår inte raden. Kontrollera kolon efter if/while/for/def, parenteser och citattecken.'],['NameError','Ett namn används innan det fått ett värde, eller så är det felstavat. Python skiljer på stora och små bokstäver.'],['TypeError','En operation används på fel typ, till exempel sträng + tal, fel antal argument eller ett försök att ändra en sträng.'],['ZeroDivisionError','Division med noll.'],['ValueError','Värdet har rätt typ men går inte att använda, till exempel int("tjugo").'],['IndexError','Indexet ligger utanför strängen eller listan. Första index är 0 och sista är len − 1.'],['KeyError','Nyckeln finns inte i ordlistan. Använd in eller get() för att kontrollera först.'],['FileNotFoundError','Filen finns inte. Kontrollera filnamnet: ordrar.csv, temperaturer.csv eller synpunkter.txt.'],['AttributeError','Objektet saknar attributet eller metoden. Kontrollera stavning och att den definierats i klassen.']];
function showOut(el,r,pending){
  if(pending){el.innerHTML=`<span class="m">${pyReady?'Kör …':'Väntar på att Python ska laddas …'}</span>`;return}
  let h=r.out?esc(r.out):'';
  if(r.err){const hint=HINTS.find(x=>r.err.includes(x[0]));h+=`<span class="e">${esc(r.err.trim())}</span>`+(hint?`\n<span class="m">Tips: ${esc(hint[1])}</span>`:'')}
  if(!h)h='<span class="m">(Programmet körde utan utskrift.)</span>';
  el.innerHTML=h}

/* ---------- editor ---------- */
function editor(host,o){
  const saved=store.get('code_'+o.key,null),sIn=store.get('in_'+o.key,null);
  const hasIn=o.stdin!==undefined;
  host.innerHTML=`<div class="ed"><div class="edbar"><span>${esc(o.file||'program.py')}</span><span>Ctrl+Enter ${o.test?'testar':'kör'}</span></div>
  <textarea class="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Kodeditor"></textarea>
  ${hasIn?`<div class="stdin"><label>Indata, en rad per input()</label><textarea rows="3" spellcheck="false" aria-label="Indata"></textarea></div>`:''}
  <div class="edbtn row"><button class="pri" data-a="run">Kör</button>${o.test?'<button class="go" data-a="test">Testa</button>':''}${o.hint?'<button data-a="hint">Ledtråd</button>':''}${o.sol?'<button data-a="sol">Lösningsförslag</button>':''}<button data-a="reset">Återställ</button></div>
  <div class="hint"></div><div class="res"></div><pre class="out"><span class="m">Utdata visas här.</span></pre></div>`;
  const ta=host.querySelector('textarea.code'),inp=host.querySelector('.stdin textarea'),out=host.querySelector('.out'),res=host.querySelector('.res'),hint=host.querySelector('.hint');
  ta.value=saved!=null?saved:o.starter;if(inp)inp.value=sIn!=null?sIn:o.stdin;
  const fit=()=>{ta.rows=Math.min(30,Math.max(o.minRows||8,ta.value.split('\n').length+1))};fit();
  let tmo;ta.addEventListener('input',()=>{fit();clearTimeout(tmo);tmo=setTimeout(()=>store.set('code_'+o.key,ta.value),300)});
  if(inp)inp.addEventListener('input',()=>store.set('in_'+o.key,inp.value));
  ta.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();act(o.test?'test':'run');return}
    if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();ta.setRangeText('    ',ta.selectionStart,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'));return}
    if(e.key==='Enter'){const v=ta.value,p=ta.selectionStart,ls=v.lastIndexOf('\n',p-1)+1,line=v.slice(ls,p);let ind=line.match(/^ */)[0];if(/:\s*(#.*)?$/.test(line))ind+='    ';e.preventDefault();ta.setRangeText('\n'+ind,p,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'))}
  });
  async function act(a){
    if(a==='hint'){hint.classList.toggle('on');hint.innerHTML=`<b>Ledtråd:</b> ${o.hint}`;return}
    if(a==='sol'){hint.classList.add('on');hint.innerHTML=`<b>Lösningsförslag</b>${o.solNote?' – '+o.solNote:''}<pre class="cd" style="margin:8px 0">${hl(o.sol)}</pre><button data-a="use">Lägg in i editorn</button>`;return}
    if(a==='use'){ta.value=o.sol;ta.dispatchEvent(new Event('input'));return}
    if(a==='reset'){ta.value=o.starter;ta.dispatchEvent(new Event('input'));if(inp){inp.value=o.stdin;store.set('in_'+o.key,o.stdin)}res.className='res';hint.className='hint';out.innerHTML='<span class="m">Utdata visas här.</span>';return}
    const isT=a==='test';showOut(out,null,true);res.className='res';
    const r=await runPy(ta.value,isT?o.test:'',inp?inp.value:'');showOut(out,r);
    if(isT&&!r.busy){
      if(r.err){res.className='res on';res.innerHTML='Koden gav ett fel, se utdata nedan. Rätta felet och testa igen.'}
      else if(!r.tests.length){res.className='res on';res.textContent='Inga kontroller kördes.'}
      else{const fails=r.tests.filter(t=>!t[0]);
        if(o.steps){res.className='res on'+(fails.length?'':' pass');res.innerHTML=`<b>${r.tests.length-fails.length} av ${r.tests.length} kontroller klarade.</b><ul>${r.tests.map(t=>`<li class="${t[0]?'ok':''}">${t[0]?'✓':'✗'} ${esc(t[1])}</li>`).join('')}</ul>`;o.onTests&&o.onTests(r.tests);if(!fails.length)o.onPass&&o.onPass();return}
        if(!fails.length){res.className='res on pass';res.textContent=`Godkänt! Alla ${r.tests.length} kontroller klarades.`;o.onPass&&o.onPass()}
        else{res.className='res on';res.innerHTML=`<b>${r.tests.length-fails.length} av ${r.tests.length} kontroller klarade.</b><ul>${fails.map(f=>`<li>${esc(f[1])}</li>`).join('')}</ul>`}}}
  }
  host.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b)act(b.dataset.a)});
}

/* körbara kodexempel i teorin */
function runbox(code,stdin){return `<div class="runbox"><pre class="cd">${hl(code)}</pre><div class="row"><button data-run>Kör exemplet</button></div><pre class="out"></pre><textarea hidden data-src>${esc(code)}</textarea>${stdin!=null?`<textarea hidden data-in>${esc(stdin)}</textarea>`:''}</div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-run]');if(!b)return;const box=b.closest('.runbox'),o=box.querySelector('.out');o.classList.add('on');showOut(o,null,true);
  const i=box.querySelector('[data-in]');showOut(o,await runPy(box.querySelector('[data-src]').value,'',i?i.value:''))});

/* ---------- progress ---------- */
const MODS=C.modules.map(m=>m.id);
const passes=()=>store.get('pass',{});
function markPass(key){const p=passes();p[key]=1;store.set('pass',p);prog();document.querySelectorAll(`[data-extag="${key}"]`).forEach(t=>{if(!t.classList.contains('done')){t.classList.add('done');t.textContent+=' ✓ godkänd'}})}
function modExDone(m){const p=passes();return m.exercises.filter((x,i)=>p[m.id+'_'+i]).length}
function prog(){const d=store.get('done',{});const n=MODS.filter(k=>d[k]).length;$('#prog').textContent=`${n} av ${MODS.length} moduler klara`;
  renderMenu();
  C.modules.forEach(m=>{const b=$('#done-'+m.id);if(!b)return;b.textContent=d[m.id]?'Klar ✓ (klicka för att ångra)':'Markera modulen som klar';const sc=$('#score-'+m.id);sc.dataset.ex=`Kodövningar godkända: ${modExDone(m)} av ${m.exercises.length}.`;sc.textContent=[sc.dataset.q,sc.dataset.ex].filter(Boolean).join(' ')});
  const r=$('#routeA');if(r)renderRoute()}

/* ---------- uppläsning ---------- */
let speaking=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;
  try{const ss=window.speechSynthesis;if(!ss)throw 0;
    if(speaking===b){ss.cancel();speaking=null;b.textContent='▶ Läs upp';return}
    ss.cancel();document.querySelectorAll('[data-say]').forEach(x=>x.textContent='▶ Läs upp');
    const u=new SpeechSynthesisUtterance(document.getElementById(b.dataset.say).innerText);u.lang='sv-SE';
    const v=ss.getVoices().find(v=>/^sv/i.test(v.lang));if(v)u.voice=v;
    u.onend=()=>{b.textContent='▶ Läs upp';speaking=null};speaking=b;b.textContent='■ Stoppa';ss.speak(u);
  }catch(x){b.textContent='Uppläsning stöds inte här'}});

/* ---------- förutsäg-kort ---------- */
function checks(el,key,Cs){
  const saved=store.get('c_'+key,{});
  el.innerHTML=Cs.map((c,i)=>`<div class="card"><h3>${c.h}</h3>${c.code?`<pre class="cd">${hl(c.code)}</pre>`:''}${c.stdin!=null?`<p class="note">Indata: ${c.stdin.split('\n').map(x=>`<code>${esc(x)}</code>`).join(' ')}</p>`:''}<p class="qq">${c.q}</p>
    <div>${c.o.map((o,j)=>`<label class="opt"><input type="radio" name="${key}c${i}" value="${j}" ${saved[i]===j?'checked':''}> <span>${c.mono?`<code>${esc(o)}</code>`:esc(o)}</span></label>`).join('')}</div>
    <div class="row"><button class="pri" data-c="${i}">Kontrollera</button>${c.run!==false&&c.code?`<button data-r="${i}">Kör koden</button>`:''}</div>
    <div class="fb" id="${key}cf${i}"></div><pre class="out" id="${key}cr${i}" style="display:none;border:1px solid var(--line);border-radius:8px"></pre></div>`).join('');
  const fb=i=>{const s=store.get('c_'+key,{});if(s[i]==null)return;const ok=s[i]===Cs[i].a,f=$('#'+key+'cf'+i);f.className='fb on '+(ok?'r':'w');f.textContent=(ok?'Rätt. ':'Inte riktigt. ')+Cs[i].w};
  Cs.forEach((c,i)=>{if(saved[i]!=null)fb(i)});
  el.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.c!=null){const i=+b.dataset.c,v=el.querySelector(`input[name=${key}c${i}]:checked`);
      if(!v){const f=$('#'+key+'cf'+i);f.className='fb on w';f.textContent='Välj ett alternativ först. Gissningen är halva poängen.';return}
      const s=store.get('c_'+key,{});s[i]=+v.value;store.set('c_'+key,s);fb(i)}
    if(b.dataset.r!=null){const i=+b.dataset.r,o=$('#'+key+'cr'+i);o.style.display='block';showOut(o,null,true);showOut(o,await runPy(Cs[i].code,'',Cs[i].stdin||''))}});
}
function quiz(el,key,Q,scoreEl){
  const saved=store.get('q_'+key,{});
  el.innerHTML=Q.map((q,i)=>`<div class="q"><p>${i+1}. ${q.q}</p>${q.o.map((o,j)=>`<label class="opt"><input type="radio" name="${key}q${i}" value="${j}" ${saved[i]===j?'checked':''}> <span>${esc(o)}</span></label>`).join('')}<div class="fb" id="${key}qf${i}"></div></div>`).join('');
  const upd=()=>{const s=store.get('q_'+key,{});let r=0,n=0;Q.forEach((q,i)=>{if(s[i]!=null){n++;const ok=s[i]===q.a;if(ok)r++;const f=$('#'+key+'qf'+i);f.className='fb on '+(ok?'r':'w');f.textContent=(ok?'Rätt. ':'Inte riktigt. ')+q.w}});
    scoreEl.dataset.q=n?`Självtest: ${r} av ${Q.length} rätt.`:'';scoreEl.textContent=[scoreEl.dataset.q,scoreEl.dataset.ex].filter(Boolean).join(' ')};
  el.addEventListener('change',e=>{const m=e.target.name.match(/q(\d+)$/);const s=store.get('q_'+key,{});s[+m[1]]=+e.target.value;store.set('q_'+key,s);upd()});upd();
}

/* ---------- modulvy ---------- */
function sectionHTML(m,s,i){const id=`t-${m.id}-${i}`;
  const right=s.code?runbox(s.code,s.stdin):s.side||'';
  return `<div class="band sec"><div class="wrap"><div class="sechead"><h2>${m.nr}.${i+1} ${s.h}</h2><button class="say" data-say="${id}">▶ Läs upp</button></div>
  <div class="${right?'grid2e':''}"><div id="${id}">${s.html}</div>${right?`<div>${right}</div>`:''}</div></div></div>`}
function toolHTML(m){const t=m.tool||{};
  if(t.type==='stepper')return `<div class="grid2"><div class="panel" style="background:var(--code);border-color:#253045"><div class="stepcode" id="stepCode"></div><pre class="out" id="stepOut" style="border-radius:8px;margin-top:12px;background:#0b1220;color:#e6edf7;border:1px solid #253045"></pre></div>
    <div class="panel"><div class="row" style="margin-bottom:12px"><button id="sPrev">◀ Föregående</button><button class="pri" id="sNext">Nästa steg ▶</button><button id="sPlay">Spela</button><button id="sReset">Börja om</button></div>
    <p id="sCond" style="min-height:1.6em"></p><dl class="vars" id="sVars"></dl>
    <div class="stats"><div class="stat"><b id="sStep">1 / 1</b><span>Steg</span></div><div class="stat"><b id="sLoop">0</b><span>Varv i loopen</span></div></div>
    <div class="ctl"><label for="sR">Ränta <output id="oR"></output></label><input type="range" id="sR" min="2" max="30" step="1" value="10"></div>
    <div class="ctl"><label for="sM">Mål <output id="oM"></output></label><input type="range" id="sM" min="1100" max="3000" step="100" value="1500"></div></div></div>`;
  if(t.type==='bisect')return `<div class="grid2"><div class="panel"><div class="fig"><svg id="bis" aria-label="Sökintervallet för varje gissning i bisektion"></svg></div><p class="note">Varje rad är en gissning. Den blå stapeln är intervallet där svaret måste ligga, punkten är gissningen i mitten.</p></div>
    <div class="panel"><div class="ctl"><label for="bX">Sök kubikroten ur <output id="oX"></output></label><input type="range" id="bX" min="2" max="1000" step="1" value="27"></div>
    <div class="ctl"><label>Noggrannhet epsilon</label><div class="seg" role="group" aria-label="Epsilon"><button data-eps="0.1" aria-pressed="false">0,1</button><button data-eps="0.01" aria-pressed="true">0,01</button><button data-eps="0.001" aria-pressed="false">0,001</button></div></div>
    <div class="stats"><div class="stat"><b id="bN">–</b><span>Gissningar med bisektion</span></div><div class="stat"><b id="bA">–</b><span>Med approximation, steg epsilon²</span></div><div class="stat"><b id="bG">–</b><span>Svar</span></div></div><p class="note" id="bMsg"></p></div></div>`;
  return `<div class="grid2"><div id="tool-${m.id}"></div><div class="panel">${t.side||''}</div></div>`}
function renderModule(m){
  const i=C.modules.indexOf(m),prev=C.modules[i-1],next=C.modules[i+1];
  const v=document.createElement('section');v.className='view';v.id='v-'+m.id;
  v.innerHTML=`<div class="band"><div class="wrap"><div class="kick">Del ${m.del} · Modul ${m.nr} av ${C.modules.length} · Läs: ${m.read}</div><h1>${m.title}</h1><p class="lead">${m.lead}</p>${toolHTML(m)}</div></div>
  ${m.sections.map((s,j)=>sectionHTML(m,s,j)).join('')}
  <div class="band sec"><div class="wrap"><h2>Förutsäg utskriften</h2><p>Välj ett svar och kontrollera. Kör sedan koden och se den riktiga utskriften.</p><div class="cards" id="chk-${m.id}"></div></div></div>
  <div class="band sec"><div class="wrap"><h2>Kodövningar</h2><div id="ex-${m.id}"></div></div></div>
  <div class="band sec"><div class="wrap"><h2>Självtest</h2><div class="grid2e" id="quiz-${m.id}"></div>
    <div class="done"><button class="pri" id="done-${m.id}">Markera modulen som klar</button><span class="note" id="score-${m.id}"></span></div>
    <div class="pager" style="margin-top:28px">${prev?`<a class="btn" href="#${prev.id}">◀ Modul ${prev.nr}: ${prev.short}</a>`:'<a class="btn" href="#oversikt">◀ Översikt</a>'}${next?`<a class="btn pri" href="#${next.id}">Modul ${next.nr}: ${next.short} ▶</a>`:'<a class="btn pri" href="#lab2">Laboration 2 ▶</a>'}</div></div></div>`;
  $('#main').appendChild(v);
  const t=m.tool||{};
  if(t.type==='sandbox')editor($('#tool-'+m.id),{key:'tool_'+m.id,file:t.file,starter:t.code,stdin:t.stdin,minRows:9});
  if(t.type==='stepper')initStepper();
  if(t.type==='bisect')initBisect();
  checks($('#chk-'+m.id),m.id,m.checks);
  const ex=$('#ex-'+m.id),p=passes();
  ex.innerHTML=m.exercises.map((x,j)=>`<div class="ex grid2e"><div><span class="tag${p[m.id+'_'+j]?' done':''}" data-extag="${m.id}_${j}">Övning ${m.nr}.${j+1}${p[m.id+'_'+j]?' ✓ godkänd':''}</span><h3>${x.h}</h3>${x.d}</div><div id="ed-${m.id}-${j}"></div></div>`).join('');
  m.exercises.forEach((x,j)=>editor($(`#ed-${m.id}-${j}`),{key:m.id+'_'+j,file:x.file,starter:x.s,stdin:x.stdin,test:x.t,hint:x.hint,sol:x.sol,solNote:x.sn,onPass:()=>markPass(m.id+'_'+j)}));
  quiz($('#quiz-'+m.id),m.id,m.quiz,$('#score-'+m.id));
  $('#done-'+m.id).addEventListener('click',()=>{const d=store.get('done',{});d[m.id]=!d[m.id];store.set('done',d);prog()});
  return v}

/* ---------- stegare (modul 2) ---------- */
function initStepper(){let T=[],I=0,play=null;
  function build(){const r=+$('#sR').value/100,mal=+$('#sM').value,k0=1000;$('#oR').textContent=fmt(r*100)+' %';$('#oM').textContent=fmt(mal)+' kr';
    const code=[`kapital = ${k0}`,`ar = 0`,`while kapital < ${mal}:`,`    kapital = kapital * ${(1+r).toFixed(2)}`,`    ar = ar + 1`,`print(ar, round(kapital))`];
    $('#stepCode').innerHTML=code.map(l=>`<div>${hl(l)}</div>`).join('');
    T=[];let k=k0,ar=0,v=0;const vs=()=>({kapital:k,ar});
    T.push({l:0,v:{kapital:k},c:`kapital binds till ${k0}.`,ch:'kapital'});T.push({l:1,v:vs(),c:'ar binds till 0.',ch:'ar'});
    for(;;){const ok=k<mal;T.push({l:2,v:vs(),c:`Villkoret: ${fmt(k,2)} < ${fmt(mal)} är ${ok?'True, kör ett varv':'False, loopen avslutas'}.`,loop:v,cond:ok});if(!ok)break;
      k=k*(1+r);T.push({l:3,v:vs(),c:`kapital räknas om till ${fmt(k,2)}.`,ch:'kapital',loop:v});ar++;v++;T.push({l:4,v:vs(),c:`ar ökar till ${ar}.`,ch:'ar',loop:v})}
    T.push({l:5,v:vs(),c:'Utskrift.',out:`${ar} ${Math.round(k)}`,loop:v});I=0;show()}
  function show(){const s=T[I];document.querySelectorAll('#stepCode div').forEach((d,i)=>d.classList.toggle('cur',i===s.l));
    $('#sCond').innerHTML=s.cond===undefined?esc(s.c):`<span style="color:var(${s.cond?'--ok':'--hot'});font-weight:600">${esc(s.c)}</span>`;
    $('#sVars').innerHTML=Object.entries(s.v).map(([n,v])=>`<dt>${n}</dt><dd class="${s.ch===n?'chg':''}">${n==='kapital'?fmt(v,2):v}</dd>`).join('');
    $('#sStep').textContent=`${I+1} / ${T.length}`;$('#sLoop').textContent=s.loop||0;
    $('#stepOut').innerHTML=s.out?esc(s.out):'<span style="color:#8a94a6">Utdata</span>';$('#sPrev').disabled=I===0;$('#sNext').disabled=I===T.length-1}
  const stop=()=>{clearInterval(play);play=null;$('#sPlay').textContent='Spela'};
  $('#sNext').onclick=()=>{if(I<T.length-1){I++;show()}};$('#sPrev').onclick=()=>{if(I>0){I--;show()}};$('#sReset').onclick=()=>{stop();I=0;show()};
  $('#sPlay').onclick=()=>{if(play){stop();return}if(I>=T.length-1)I=0;$('#sPlay').textContent='Pausa';play=setInterval(()=>{if(I<T.length-1){I++;show()}else stop()},RM?1200:650)};
  ['#sR','#sM'].forEach(s=>$(s).addEventListener('input',()=>{stop();build()}));build()}

/* ---------- bisektion (modul 9) ---------- */
function initBisect(){let eps=.01;const s=$('#bis');
  function draw(){const W=s.clientWidth,H=s.clientHeight;const x=+$('#bX').value;$('#oX').textContent=fmt(x);
    let lo=0,hi=x,g=(lo+hi)/2,n=0;const rows=[[lo,hi,g]];
    while(Math.abs(g**3-x)>=eps&&n<200){if(g**3<x)lo=g;else hi=g;g=(lo+hi)/2;n++;rows.push([lo,hi,g])}
    const root=Math.cbrt(x),step=eps*eps,approx=Math.round(root/step);
    $('#bN').textContent=fmt(n);$('#bA').textContent='≈ '+fmt(approx);$('#bG').textContent=fmt(g,4);
    $('#bMsg').textContent=`Bisektion behöver ${n} gissningar, approximation med steget ${fmt(step,6)} ungefär ${fmt(approx)}, alltså ${fmt(Math.round(approx/Math.max(n,1)))} gånger fler. Med tio gånger mindre epsilon växer approximationen hundrafalt men bisektionen bara med några gissningar.`;
    if(!W)return;const nar=W<520,L=nar?30:40,R=nar?12:90,T=18,B=28,w=W-L-R,h=H-T-B;const X=v=>L+v/x*w;
    const rh=Math.min(22,h/rows.length);let o='';
    (nar?[0,x]:[0,x/4,x/2,3*x/4,x]).forEach(t=>{o+=`<line x1="${X(t)}" x2="${X(t)}" y1="${T}" y2="${T+h}" stroke="var(--line)"/><text x="${X(t)}" y="${H-8}" text-anchor="middle">${fmt(t,t%1?1:0)}</text>`});
    o+=`<line x1="${X(root)}" x2="${X(root)}" y1="${T-6}" y2="${T+h}" stroke="var(--ok)" stroke-dasharray="4 4"/><text x="${X(root)}" y="${T-6}" text-anchor="${X(root)>W-80?'end':'middle'}" style="fill:var(--ok);font-weight:600">∛${fmt(x)}</text>`;
    rows.forEach((r,i)=>{const y=T+4+i*rh,bh=Math.max(3,rh*.55);
      o+=`<rect x="${X(r[0])}" y="${y}" width="${Math.max(2,X(r[1])-X(r[0]))}" height="${bh}" rx="${Math.min(3,bh/2)}" fill="var(--water)" opacity=".85"/><circle cx="${X(r[2])}" cy="${y+bh/2}" r="${Math.max(2.5,Math.min(5,bh/2+1))}" fill="var(--hot)"/>`;
      if(rh>=13){o+=`<text x="${L-6}" y="${y+bh/2+4}" text-anchor="end">${i+1}</text>`;if(!nar)o+=`<text x="${L+w+8}" y="${y+bh/2+4}">${fmt(r[2],3)}</text>`}});
    s.innerHTML=o}
  $('#bX').addEventListener('input',draw);
  document.querySelectorAll('[data-eps]').forEach(b=>b.addEventListener('click',()=>{eps=+b.dataset.eps;document.querySelectorAll('[data-eps]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}));
  const ro=new ResizeObserver(draw);ro.observe(s);draw()}

/* ---------- översikt ---------- */
const OUTCOMES=[['Kunskap','Förklara sambandet mellan källkod, tolk och hårdvara','m1'],['Färdighet','Strukturera små program med iteration, funktioner, moduler, klasser och metoder','m2 m3 m8'],['Färdighet','Skriva läsbar och väldokumenterad kod','m3 m10'],['Färdighet','Göra grundläggande dataanalys på stora text- och talfiler','m7 lab2'],['Färdighet','Uttrycka matematiska formler och algoritmer i kod','m9'],['Färdighet','Skriva interaktiva program med textbaserat gränssnitt','m10 lab1'],['Färdighet','Använda textredigerare, kommandorad och IDE','m1'],['Färdighet','Använda standardbiblioteket och följa god praxis','m3 m10'],['Värdering','Bedöma svårighetsgrad och resursbehov för typiska programmeringsuppgifter','m9']];
const nameOf=id=>{const m=C.modules.find(x=>x.id===id);if(m)return `Modul ${m.nr}`;const l=C.labs.find(x=>x.id===id);return l?l.short:id};
function renderOverview(){
  const v=document.createElement('section');v.className='view';v.id='v-oversikt';
  v.innerHTML=`<div class="hero band"><div class="wrap herogrid"><div>
    <div class="kick" style="color:#9fc0ff">Grundnivå · 4,5 hp · Python 3</div>
    <h1>Introduktion till programmering i Python</h1>
    <p class="lead">Programmering är en grundläggande färdighet för fortsatta studier och arbetsliv. Kursen lär dig skriva små program för vetenskapliga, tekniska och verksamhetsnära uppgifter, och förstå principerna bakom datorer och programmering. Python körs direkt i sidan, i webbläsaren eller som app i mobilen.</p>
    <div class="facts"><div><b>10</b><span>moduler</span></div><div><b>2</b><span>laborationer</span></div><div><b>${C.modules.reduce((a,m)=>a+m.exercises.length,0)}</b><span>kodövningar med rättning</span></div><div><b>≈ 120 h</b><span>studietid</span></div></div>
    <div class="row"><a class="btn pri" href="#m1">Börja med modul 1</a><button class="install" id="instBtn">Installera som app</button><a class="btn" href="#app" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)">Om appen</a></div></div>
    <div><div class="flow"><div><b>Källkod</b><span>Text du skriver i en editor</span></div><div><b>Tolken</b><span>Python översätter till bytekod</span></div><div><b>Virtuell maskin</b><span>Bytekoden körs steg för steg</span></div><div><b>Hårdvara</b><span>Processor och minne gör jobbet</span></div></div>
    <p class="note" style="color:#cfdcff;margin-top:12px">Sambandet mellan källkod, tolk och hårdvara är kursens första lärandemål, och modul 1 visar det med riktig bytekod.</p></div></div></div>
  <div class="band"><div class="wrap">
    <h2>Kursens upplägg</h2><p>Kursen följer kursplanens två läsperioder. Varje modul har teori, korta kunskapskoller, kodövningar och ett självtest. Laborationerna motsvarar kursens obligatoriska programmeringsuppgifter, och övningsduggan tränar inför den digitala salstentamen.</p>
    <div id="routeA"></div></div></div>
  <div class="band sec"><div class="wrap"><h2>Lärandemål</h2><div class="tbl"><table><thead><tr><th>Typ</th><th>Efter kursen ska du kunna</th><th>Tränas i</th></tr></thead><tbody>
    ${OUTCOMES.map(o=>`<tr><td>${o[0]}</td><td>${o[1]}</td><td>${o[2].split(' ').map(id=>`<a href="#${id}">${nameOf(id)}</a>`).join(', ')}</td></tr>`).join('')}</tbody></table></div></div></div>
  <div class="band sec"><div class="wrap grid2e"><div><div class="sechead"><h2>Så arbetar du</h2><button class="say" data-say="how">▶ Läs upp</button></div><div id="how">
    <p><b>Förutsäg först, kör sedan.</b> Varje modul har korta kodexempel där du gissar vad som skrivs ut innan du kör koden. Att gissa fel och se varför är det snabbaste sättet att bygga en korrekt bild av hur Python fungerar.</p>
    <p><b>Kodövningar med automatisk rättning.</b> Du skriver koden i sidan och trycker Testa. Testerna kör din kod med flera olika värden, så det räcker inte att skriva in svaret. Ledtrådar och lösningsförslag finns när du kör fast.</p>
    <p><b>Indata.</b> Program som använder input() läser från rutan Indata, en rad per anrop. Så kan du testa interaktiva program även i mobilen.</p>
    <p><b>Datafiler.</b> I modul 7 och laboration 2 finns tre filer att analysera: ordrar.csv med 5 000 ordrar, temperaturer.csv med dygnsvärden för ett år och synpunkter.txt med 2 000 kundsynpunkter.</p></div></div>
    <div><h2>Examination i originalkursen</h2><div class="tbl"><table><thead><tr><th>Moment</th><th>Omfattning</th><th>Här</th></tr></thead><tbody>
      <tr><td>Dugga, digital salstentamen</td><td>2,5 hp, U/G</td><td><a href="#dugga">Övningsdugga</a> med slumpade frågor ur alla moduler</td></tr>
      <tr><td>Laboration, obligatoriska programmeringsuppgifter</td><td>2 hp, U/G</td><td><a href="#lab1">Laboration 1</a> och <a href="#lab2">Laboration 2</a></td></tr></tbody></table></div>
      <p class="note" style="margin-top:10px">Kurslitteratur enligt kursplanen: Zelle, <i>Python Programming: An Introduction to Computer Science</i>, 4:e uppl. Läsanvisningarna i varje modul hänvisar till ungefärliga kapitel.</p></div></div></div>
  <div class="band sec" id="app"><div class="wrap grid2e"><div><h2>Kursen som app</h2>
    <p>Kursen fungerar i alla moderna webbläsare och kan installeras som app på mobil och dator. När den väl har laddats fungerar den även utan nätverk, inklusive Python.</p>
    <ul><li><b>Android och Chrome/Edge på dator:</b> tryck på Installera som app ovan, eller välj Installera i webbläsarens meny.</li><li><b>iPhone och iPad:</b> öppna sidan i Safari, tryck på Dela och välj Lägg till på hemskärmen.</li><li><b>Framsteg</b> och din kod sparas i den enhet du använder.</li></ul></div>
    <div><h2>Fortsätt på egen dator</h2><p>Allt i kursen fungerar också i en vanlig Python-installation. Installera Python 3 från python.org och välj en editor, till exempel Thonny för nybörjare eller VS Code. Modul 1 visar hur du kör ett program från kommandoraden. Datafilerna kan du skapa själv med koden i modul 7.</p>
    <div class="row"><button id="resetAll">Nollställ mina framsteg</button></div><p class="note" id="resetMsg"></p></div></div></div>`;
  $('#main').appendChild(v);renderRoute();
  $('#resetAll').addEventListener('click',e=>{const b=e.target;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Klicka igen för att radera allt';return}
    try{Object.keys(localStorage).filter(k=>k.startsWith('pyk_')).forEach(k=>localStorage.removeItem(k))}catch(x){}$('#resetMsg').textContent='Framstegen är nollställda. Ladda om sidan.';b.textContent='Nollställt'});
  setupInstall();return v}
function renderRoute(){const d=store.get('done',{}),p=passes();
  const card=m=>`<a class="st${d[m.id]?' done':''}" href="#${m.id}"><div class="n">${m.nr}</div><h3>${m.short}</h3><p>${modExDone(m)} av ${m.exercises.length} övningar${d[m.id]?' · klar':''}</p></a>`;
  const lab=l=>`<a class="st lab${p[l.id]?' done':''}" href="#${l.id}"><div class="n">L${l.nr}</div><h3>${l.short}</h3><p>${p[l.id]?'Godkänd':'Obligatorisk uppgift'}</p></a>`;
  const best=store.get('dugga',{});
  const part=(del,lp,mods,l)=>`<div class="parthead"><h3>Del ${del}, läsperiod ${lp}</h3><span>${mods.length} moduler, ${l.short.toLowerCase()} och dugga del ${del==='A'?1:2}</span></div><div class="route">${mods.map(card).join('')}${lab(l)}<a class="st lab" href="#dugga"><div class="n">D${del==='A'?1:2}</div><h3>Övningsdugga</h3><p>${best[del]!=null?`Bästa: ${best[del]} %`:'15 frågor, 45 min'}</p></a></div>`;
  $('#routeA').innerHTML=part('A',3,C.modules.filter(m=>m.del==='A'),C.labs[0])+part('B',4,C.modules.filter(m=>m.del==='B'),C.labs[1])}

/* ---------- laborationer ---------- */
function renderLab(l){const v=document.createElement('section');v.className='view';v.id='v-'+l.id;const p=passes();
  const other=C.labs.find(x=>x!==l);
  v.innerHTML=`<div class="band"><div class="wrap"><div class="kick">Laboration ${l.nr} · efter modul ${l.after} · obligatorisk uppgift i originalkursen</div><h1>${l.title}</h1><p class="lead">${l.lead}</p>
    <div class="grid2e"><div><h2>Uppgiften</h2>${l.intro}<ol class="steps" id="steps-${l.id}">${l.steps.map(s=>`<li>${s}</li>`).join('')}</ol><p class="note">Testa när som helst. Testerna visar vilka steg som är klara, så du kan bygga programmet stegvis. Labben är godkänd när alla kontroller klaras.</p>
    <p><span class="tag${p[l.id]?' done':''}" data-extag="${l.id}">${p[l.id]?'Laborationen är godkänd ✓':'Inte godkänd ännu'}</span></p></div><div id="lab-ed-${l.id}"></div></div>
    <div class="pager" style="margin-top:28px"><a class="btn" href="#${other.id}">${other.short}</a><a class="btn pri" href="#dugga">Övningsduggan ▶</a></div></div></div>`;
  $('#main').appendChild(v);
  editor($('#lab-ed-'+l.id),{key:l.id,file:l.file,starter:l.s,stdin:l.stdin,test:l.t,hint:l.hint,steps:1,minRows:22,
    onTests:t=>{const lis=document.querySelectorAll(`#steps-${l.id} li`);lis.forEach((li,i)=>{const mine=t.filter(x=>x[1].startsWith(`Steg ${i+1}`));li.classList.toggle('ok',mine.length>0&&mine.every(x=>x[0]))})},
    onPass:()=>{const pp=passes();pp[l.id]=1;store.set('pass',pp);const tg=v.querySelector(`[data-extag="${l.id}"]`);tg.classList.add('done');tg.textContent='Laborationen är godkänd ✓';prog()}});
  return v}

/* ---------- dugga ---------- */
function renderDugga(){const v=document.createElement('section');v.className='view';v.id='v-dugga';
  v.innerHTML=`<div class="band"><div class="wrap"><div class="kick">Övningsdugga · ersätter inte kursens examination</div><h1>Övningsdugga</h1><p class="lead">Femton slumpade frågor ur kunskapskollerna och självtesten. Svara på alla och lämna in, så får du resultatet med förklaringar. Gränsen för godkänt är 60 procent, och tidsgränsen 45 minuter är frivillig.</p>
  <div id="dStart" class="panel"><h2>Välj del</h2><div class="seg" role="group" aria-label="Del" id="dDel"><button data-d="A" aria-pressed="true">Del 1: modul 1–5</button><button data-d="B" aria-pressed="false">Del 2: modul 6–10</button><button data-d="AB" aria-pressed="false">Hela kursen</button></div>
  <p class="note" id="dBest" style="margin-top:10px"></p><button class="pri" id="dGo">Starta duggan</button></div>
  <div id="dRun" hidden><div class="row" style="justify-content:space-between;position:sticky;top:64px;background:var(--bg);padding:8px 0;z-index:2;border-bottom:1px solid var(--line)"><span class="timer" id="dTime">45:00</span><span id="dCount" class="pill"></span><button class="pri" id="dSubmit">Lämna in</button></div><div id="dQs" style="margin-top:14px"></div></div>
  <div id="dRes" hidden></div></div></div>`;
  $('#main').appendChild(v);
  let del='A',qs=[],t0=0,tick=null;
  const best=()=>{const b=store.get('dugga',{});$('#dBest').textContent=['A','B','AB'].filter(k=>b[k]!=null).map(k=>`${k==='A'?'Del 1':k==='B'?'Del 2':'Hela kursen'}: bästa ${b[k]} %`).join(' · ')||'Inget resultat ännu.'};best();
  v.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>{del=b.dataset.d;v.querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
  $('#dGo').addEventListener('click',()=>{
    const pool=[];C.modules.filter(m=>del.includes(m.del)).forEach(m=>{m.checks.forEach(c=>pool.push({...c,m:m.nr}));m.quiz.forEach(q=>pool.push({...q,m:m.nr}))});
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
    qs=pool.slice(0,15);
    $('#dQs').innerHTML=qs.map((q,i)=>`<div class="q"><p>${i+1}. ${q.h?`<span class="note">${q.h} · modul ${q.m}</span><br>`:`<span class="note">Modul ${q.m}</span><br>`}${q.q}</p>${q.code?`<pre class="cd" style="margin-bottom:8px">${hl(q.code)}</pre>`:''}${q.stdin!=null?`<p class="note">Indata: ${q.stdin.split('\n').map(x=>`<code>${esc(x)}</code>`).join(' ')}</p>`:''}
      ${q.o.map((o,j)=>`<label class="opt"><input type="radio" name="dq${i}" value="${j}"> <span>${q.mono?`<code>${esc(o)}</code>`:esc(o)}</span></label>`).join('')}<div class="fb" id="dfb${i}"></div></div>`).join('');
    $('#dStart').hidden=true;$('#dRes').hidden=true;$('#dRun').hidden=false;t0=Date.now();count();
    clearInterval(tick);tick=setInterval(()=>{const left=Math.max(0,2700-Math.floor((Date.now()-t0)/1000));$('#dTime').textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;$('#dTime').style.color=left<300?'var(--hot)':'';if(!left)clearInterval(tick)},1000);
    window.scrollTo(0,v.offsetTop)});
  const count=()=>{$('#dCount').textContent=`${qs.filter((q,i)=>v.querySelector(`input[name=dq${i}]:checked`)).length} av ${qs.length} besvarade`};
  $('#dQs').addEventListener('change',count);
  $('#dSubmit').addEventListener('click',()=>{const un=qs.length-qs.filter((q,i)=>v.querySelector(`input[name=dq${i}]:checked`)).length;const b=$('#dSubmit');
    if(un&&!b.dataset.sure){b.dataset.sure=1;b.textContent=`${un} obesvarade, lämna in ändå?`;return}delete b.dataset.sure;b.textContent='Lämna in';clearInterval(tick);
    let r=0;qs.forEach((q,i)=>{const s=v.querySelector(`input[name=dq${i}]:checked`);const ok=s&&+s.value===q.a;if(ok)r++;const f=$('#dfb'+i);f.className='fb on '+(ok?'r':'w');f.textContent=(ok?'Rätt. ':s?'Fel. ':'Obesvarad. ')+(ok?'':`Rätt svar: ${q.o[q.a]}. `)+q.w;v.querySelectorAll(`input[name=dq${i}]`).forEach(x=>x.disabled=true)});
    const pct=Math.round(100*r/qs.length),mins=Math.round((Date.now()-t0)/60000),bs=store.get('dugga',{});if(bs[del]==null||pct>bs[del]){bs[del]=pct;store.set('dugga',bs)}
    const miss={};qs.forEach((q,i)=>{const s=v.querySelector(`input[name=dq${i}]:checked`);if(!(s&&+s.value===q.a))miss[q.m]=(miss[q.m]||0)+1});
    const ms=Object.keys(miss).sort((a,b)=>miss[b]-miss[a]);
    $('#dRes').hidden=false;$('#dRes').innerHTML=`<div class="panel" style="margin-bottom:18px"><div class="row" style="gap:18px"><span class="big">${pct} %</span><div><span class="pill ${pct>=60?'ok':'no'}">${pct>=60?'Godkänd nivå':'Inte godkänd nivå'}</span><p style="margin:.4em 0 0">${r} av ${qs.length} rätt på ${mins} minuter.${ms.length?` Repetera främst ${ms.slice(0,3).map(m=>`<a href="#m${m}">modul ${m}</a>`).join(', ')}.`:''}</p></div></div><div class="row" style="margin-top:12px"><button class="pri" id="dAgain">Ny dugga</button></div></div>`;
    $('#dSubmit').disabled=true;$('#dRes').scrollIntoView({behavior:RM?'auto':'smooth'});
    $('#dAgain').addEventListener('click',()=>{$('#dRun').hidden=true;$('#dRes').hidden=true;$('#dStart').hidden=false;$('#dSubmit').disabled=false;best();renderRoute()});renderRoute()});
  return v}

/* ---------- meny & routing ---------- */
function renderMenu(){const d=store.get('done',{}),cur=location.hash.slice(1);
  $('#menuList').innerHTML=['A','B'].map(del=>`<h4>Del ${del}, läsperiod ${del==='A'?3:4}</h4>`+C.modules.filter(m=>m.del===del).map(m=>`<a href="#${m.id}" ${cur===m.id?'aria-current="page"':''}><b>${m.nr}</b><span>${m.short}</span><span class="ck">${d[m.id]?'✓':''}</span></a>`).join('')).join('')+`<h4>Övrigt</h4>${C.labs.map(l=>`<a href="#${l.id}"><b>L${l.nr}</b><span>${l.short}</span></a>`).join('')}<a href="#dugga"><b>D</b><span>Övningsdugga</span></a>`}
const built={};
function route(){let v=location.hash.slice(1);if(v==='app')v='oversikt';
  const ids=['oversikt','dugga',...MODS,...C.labs.map(l=>l.id)];if(!ids.includes(v))v='oversikt';
  if(!built[v]){built[v]=v==='oversikt'?renderOverview():v==='dugga'?renderDugga():MODS.includes(v)?renderModule(C.modules.find(m=>m.id===v)):renderLab(C.labs.find(l=>l.id===v))}
  if(!built._p){built._p=1}else if(MODS.includes(v))prog();
  document.querySelectorAll('#main>.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
  document.querySelectorAll('.tabs>a').forEach(a=>{const on=a.dataset.v===v||(a.dataset.v==='lab1'&&v.startsWith('lab'));if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#menu').classList.toggle('cur',MODS.includes(v));$('#menu').open=false;
  const m=C.modules.find(x=>x.id===v);document.title=m?`Modul ${m.nr}: ${m.short} · Python`:'Programmering i Python';
  try{speechSynthesis.cancel()}catch(e){}renderMenu();
  if(location.hash==='#app')requestAnimationFrame(()=>$('#app').scrollIntoView())}
window.addEventListener('hashchange',()=>{route();if(location.hash!=='#app')window.scrollTo(0,0)});
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('#menu').open=false});

/* ---------- PWA ---------- */
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;const b=$('#instBtn');if(b)b.classList.add('on')});
function setupInstall(){const b=$('#instBtn');if(deferred)b.classList.add('on');b.addEventListener('click',async()=>{if(!deferred)return;deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;b.classList.remove('on')})}
if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}

/* ---------- start ---------- */
$('#v-laddar').remove();route();prog();setTimeout(startPy,150);
}
