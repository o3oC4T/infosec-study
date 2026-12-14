import {guides} from './quick-steps.js';
import {memoryKey} from './cram.js';
import {loadPublicFinal} from './final.js';
import {notation} from './formula-text.js';
import {visualRoutes} from './worked.js';

const draftKey='infosec-cram-written-v1';
const read=(k,backup)=>{try{return JSON.parse(localStorage.getItem(k))??backup;}catch{return backup;}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
const asList=value=>Array.isArray(value)?value:[];
const glyphs={
 quiz:'M4 5h9M4 5v15h15v-8M9 15l1-4L19 2l3 3-9 9z',
 book:'M12 6C8 3 4 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-2-10 1v14',
 graph:'M8 3h8v5H8zM3 16h7v5H3zM14 16h7v5h-7zM12 8v4M6 16v-4h12v4',
 again:'M4 5v5h5M4 10a8 8 0 1 1 0 5M12 7v5l3 2',
 list:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',
 hide:'M2 12c5-8 15-8 20 0-5 8-15 8-20 0M9 12a3 3 0 1 1 6 0 3 3 0 1 1-6 0M3 3l18 18',
 keys:'M2 5h20v14H2zM6 9h.5M10 9h.5M14 9h.5M18 9h.5M6 12h.5M10 12h.5M14 12h.5M18 12h.5M8 15h8'
};
const icon=name=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`;
const bolt='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M14 1 3 14h8l-2 9 12-14h-9z"/></svg>';
const sketch=`<svg class="quick-sketch" viewBox="0 0 86 64" aria-hidden="true" stroke="#372e23" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none">
 <path d="M6 53q8-4 18 1t19-1m3 5 16-3m-47-29h8m-4-4v8M73 37h7m-3-3v7"/>
 <g transform="rotate(29 50 32)"><rect x="35" y="7" rx="6" width="31" height="40" fill="#ffa37d"/><rect x="32" y="6" rx="6" width="30" height="40" fill="#ffcc49"/>
 <rect x="36" y="11" rx="2" width="22" height="13" fill="#fffef8"/><path d="M42 15v2m10-2v2m-7 2q2 3 5 0M37 30h3m6 0h3m6 0h2M37 37h3m6 0h3m6 0h2M38 46v5h-5m23-5v5h5"/>
 <path d="M32 31q-7 1-8-5m42 1q7 0 7-7"/></g><path d="m22 11 5 5m4-10 2 5M68 9l3-4"/></svg>`;
export function quickHeader(view){
 const count=asList(read(draftKey,{})?.flags).length;
 const link=(url,label,symbol)=>`<a href="#/${url}" ${url===view?'aria-current="page"':''}>${icon(symbol)}${label}</a>`;
 return `<div class="quick-top"><a href="#/home" class="quick-brand"><i>${bolt}</i>기말 벼락치기</a>
 <nav aria-label="벼락치기 메뉴">${link('cram','문제 풀기','quiz')}${link('cram/notes','요약 노트','book')}${link('visual','그림 풀이','graph')}${link('cram/review',`다시 보기 <small id="quick-count">${count}</small>`,'again')}</nav>
 <a href="#/home" class="quick-exit">단원 목록 ↗</a></div>`;
}

const pad=n=>String(n).padStart(2,'0');
const groups=['핵심 서술','짧은 계산','긴 계산'];
const chapter=id=>id<=5?'8장 RSA 수학':id<=15?'9장 공개키 암호':'10장 전자서명';
const lines=value=>notation(value).replace(/ (?=[㉠㉡])/gu,'<br>');
const paragraph=value=>value.split(/(?<=\.) /).map(s=>`<p>${notation(s)}</p>`).join('');

export function mountQuick(root,rounds,review){
 const controller=new AbortController();
 const {signal}=controller;
 root.innerHTML='<p role="status">서술형 문제를 불러오는 중…</p>';
 loadPublicFinal(signal).then(({questions})=>{
   if(!signal.aborted)setup(root,rounds,review,questions,signal);
 }).catch(()=>{
   if(!signal.aborted)root.innerHTML='<p role="alert">문제를 열지 못했어요. <a class="text-link" href="#/cram/notes">요약 노트로 복습하기 →</a></p>';
 });
 return ()=>controller.abort();
}

function setup(root,rounds,review,questions,signal){
 const all=rounds.flatMap((round,group)=>round[3].map(([id])=>({id,group})));
 const saved=read(draftKey,{});
 const drafts={},marks={};
 for(const {id} of all){
   drafts[id]=typeof saved?.drafts?.[id]==='string'?saved.drafts[id]:'';
   marks[id]=questions[id-1].rubric.map((_,i)=>saved?.marks?.[id]?.[i]===true);
 }
 const remembered=new Set(asList(read(memoryKey,[])));
 const flags=new Set(asList(saved?.flags));
 let ordered=saved?.ordered===true,hidden=saved?.hidden===true,expanded=false;
 const pool=()=>{
   const items=all.filter(q=>!review||flags.has(q.id));
   return ordered?items.sort((a,b)=>a.id-b.id):items;
 };
 let id=pool().find(q=>q.id===saved?.id)?.id||pool()[0]?.id;
 const $=selector=>root.querySelector(selector);
 function write(){
   const ok=save(draftKey,{id:review?saved?.id:id,ordered,hidden,drafts,marks,flags:[...flags]});
   if($('#quick-save'))$('#quick-save').textContent=ok?'이 브라우저에 저장됨':'저장 공간을 확인해 주세요';
 }
 function entry(q){
   const known=remembered.has(String(q.id)),flag=flags.has(q.id);
   return `<button class="quick-entry ${known?'good':flag?'flag':''}" data-qid="${q.id}" ${id===q.id?'aria-current="step"':''}><span>${pad(q.id)}</span><b>${guides[q.id][0]}</b><i>${known?'✓':flag?'★':''}</i></button>`;
 }
 function draw(){
  const list=pool(),index=list.findIndex(q=>q.id===id);
  document.getElementById('quick-count').textContent=flags.size;
  if(index<0){
   root.innerHTML='<section class="quick-empty"><h1>다시 볼 문제가 없어요</h1><p>문제에서 ‘다시 보기’를 누르면 여기에 모여요.</p><a href="#/cram">문제 풀기로 돌아가기 →</a></section>';return;
  }
  const {group}=list[index];
  const {prompt,answer,rubric,pitfall,topic}=questions[id-1];
  const [title,cue,...steps]=guides[id];
  const done=q=>remembered.has(String(q.id));
  const completed=all.filter(done).length;
  const inGroup=list.filter(q=>q.group===group);
  const details=visualRoutes[id]?`<a href="#/study/${visualRoutes[id]}">그림 풀이 ↗</a>`:`<a href="#/study/${topic}">개념 보기 ↗</a>`;
  const scrolled=$('.quick-scroll')?.scrollTop||0;
  const sectionList=ordered?list.map(entry).join(''):groups.map((label,g)=>{
   const rows=list.filter(q=>q.group===g);
   return rows.length?`<h3>${label}<span>${rounds[g][0]}</span></h3>${rows.map(entry).join('')}`:'';
  }).join('');
  root.innerHTML=`<aside class="quick-side ${expanded?'expanded':''}">
   <button class="quick-menu" data-act="menu" aria-expanded="${expanded}">${icon('list')}${review?'다시 볼 문제':'문제 유형'} 목록 <span>${completed} / 21　${expanded?'⌃':'⌄'}</span></button>
   <div class="quick-topside"><div><strong>학습 진도</strong><span><b>${completed}</b> / 21문제</span></div>
   <progress max="21" value="${completed}" aria-label="기억한 문제"></progress>
   <div class="quick-order"><button data-act="easy" aria-pressed="${!ordered}">쉬운 순</button><button data-act="order" aria-pressed="${ordered}">모고 번호순</button></div></div>
   <div class="quick-scroll">${sectionList}</div></aside>
   <div class="quick-work">
   <div class="quick-heading"><div><div class="quick-meta"><b>최종 모고 ${pad(id)}번</b>　·　${chapter(id)}</div><h1>${title}</h1></div>
    <div class="quick-order quick-steps">${groups.map((l,g)=>`<button data-group="${g}" aria-pressed="${g===group}" ${list.some(q=>q.group===g)?'':'disabled'}>${l}</button>`).join('')}</div></div>
   <div class="quick-panels"><div class="quick-center">
    <article class="quick-question">
      <div class="quick-cap"><b>Q　서술형</b><span>${groups[group]} ${inGroup.filter(done).length}/${inGroup.length} 완료</span><button data-act="flag" aria-pressed="${flags.has(id)}">${flags.has(id)?'★':'☆'} 다시 보기</button></div>
      <p class="quick-prompt">${lines(prompt)}</p>
      <div class="quick-label"><label for="quick-answer">내 답안</label><small id="quick-save">이 브라우저에 자동 저장</small></div>
      <textarea id="quick-answer" rows="5" maxlength="12000" placeholder="답과 근거를 적어 보세요. 계산 문제는 중간 식도 함께 써 보세요."></textarea>
      <details class="quick-solution"><summary>모범 답안과 채점 기준</summary>
       <div class="quick-model"><h3>모범 답안</h3>${paragraph(answer)}</div>
       <h3>내 답안에 포함한 내용</h3>
       ${rubric.map((r,i)=>`<label><input type="checkbox" data-mark="${i}" ${marks[id][i]?'checked':''}><span>${notation(r)}</span></label>`).join('')}
      </details>
    </article>
    <div class="quick-nav"><button data-act="prev" ${index===0?'disabled':''}>← 이전</button><span>${index+1} / ${list.length}</span>
      ${index===list.length-1?`<a href="#/${review?'cram':'cram/notes'}">${review?'문제 풀기':'요약 노트'} →</a>`:'<button data-act="next">다음 문제 →</button>'}</div>
    <div class="quick-remember"><label><input type="checkbox" data-remember ${remembered.has(String(id))?'checked':''}> 기억했어요</label><a href="#/lab/${topic}">공식 연습 ↗</a></div>
    <div class="quick-keys">${icon('keys')} ← → 문제 이동　 H 빠른 풀이　 A 모범 답안</div>
   </div>
   <aside class="quick-hint">
    <div class="quick-hint-head"><h2>${bolt}빠른 풀이</h2><button data-act="hint" aria-expanded="${!hidden}">${icon('hide')}${hidden?'보기':'가리기'}</button></div>
    <div class="quick-guide" ${hidden?'hidden':''}>
     <div class="quick-cue"><strong>${cue}</strong>${sketch}</div>
     ${steps.map(([label,...rows],i)=>`<div class="quick-apply"><h3>${label} ${i===1?details:''}</h3>${rows.map(row=>`<p>${notation(row)}</p>`).join('')}</div>`).join('')}
     <div class="quick-trap"><h3>⚠ 헷갈리기 쉬운 부분</h3><p>${notation(pitfall)}</p></div>
    </div>
   </aside></div></div>`;
  $('#quick-answer').value=drafts[id];
  const scroller=$('.quick-scroll');scroller.scrollTop=scrolled;
  const active=$('.quick-entry[aria-current]');
  if(active.offsetTop<scroller.scrollTop||active.offsetTop+active.offsetHeight>scroller.scrollTop+scroller.clientHeight)scroller.scrollTop=active.offsetTop-scroller.clientHeight/2;
 }
 function go(n){
  if(!n)return;
  id=n;expanded=false;draw();write();window.scrollTo(0,0);
 }
 function act(action){
  const list=pool(),idx=list.findIndex(q=>q.id===id);
  if(idx<0)return;
  if(action==='prev'||action==='next'){go(list[idx+(action==='prev'?-1:1)]?.id);return;}
  const opened=$('.quick-solution').open;
  if(action==='model'){$('.quick-solution').open=!opened;return;}
  if(action==='hint'){
    hidden=!hidden;
    $('.quick-guide').hidden=hidden;
    const b=$('[data-act=hint]');
    b.setAttribute('aria-expanded',String(!hidden));
    b.innerHTML=icon('hide')+(hidden?'보기':'가리기');
    write();return;
  }
  if(action==='easy'||action==='order')ordered=action==='order';
  if(action==='menu')expanded=!expanded;
  if(action==='flag'){
    if(flags.has(id))flags.delete(id);else flags.add(id);
    if(review){go(pool()[idx]?.id||pool()[idx-1]?.id);if(flags.size)return;}
  }
  draw();write();
  if($('.quick-solution'))$('.quick-solution').open=opened;
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.qid)go(Number(b.dataset.qid));
  if(b.dataset.group!=null)go(pool().find(q=>q.group===Number(b.dataset.group))?.id);
  if(b.dataset.act)act(b.dataset.act);
 };
 root.oninput=e=>{
  if(e.target.id!=='quick-answer')return;
  drafts[id]=e.target.value;write();
 };
 root.onchange=e=>{
  if(e.target.hasAttribute('data-remember')){
    if(e.target.checked)remembered.add(String(id));else remembered.delete(String(id));
    const ok=save(memoryKey,[...remembered]);
    act('remember');
    if(!ok)$('#quick-save').textContent='체크를 저장하지 못했어요';
  }else if(e.target.dataset.mark!=null){
    marks[id][Number(e.target.dataset.mark)]=e.target.checked;write();
  }
 };
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.isComposing||e.target.matches('input,select,textarea,[contenteditable]'))return;
  const action={ArrowLeft:'prev',ArrowRight:'next',h:'hint',a:'model'}[e.key.length===1?e.key.toLowerCase():e.key];
  if(action){e.preventDefault();act(action);}
 },{signal});
 draw();
}
