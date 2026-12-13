import {cases,methods,goals,classify} from './semester-questions.js';

const flows={
 system:[
  ['밥','키 쌍 생성','개인키는 보관하고 공개키만 배포'],
  ['앨리스','세션 키 K 생성','밥의 공개키를 확인한 뒤 K를 암호화'],
  ['앨리스 → 밥','암호문 두 개 전송','공개키로 보호한 K와 K로 보호한 본문'],
  ['밥','키 복원 → 본문 복호화','개인키로 K를 얻고 K로 본문을 열기']
 ],
 dh:[
  ['앨리스 → 밥','A = gᵃ mod p','비밀 a는 앨리스만 보관'],
  ['밥 → 앨리스','B = gᵇ mod p','비밀 b는 밥만 보관'],
  ['양쪽','Bᵃ = Aᵇ mod p','상대의 공개값을 자기 지수로 계산'],
  ['인증','상대와 교환 내용 확인','누구의 공개값인지 검증']
 ],
 signature:[
  ['앨리스','개인키로 서명','문서에 대한 서명 S 생성'],
  ['앨리스 → 밥','밥의 공개키로 키 보호','세션 키로 문서와 서명을 함께 보호'],
  ['밥','개인키로 키 복원','세션 키로 문서와 서명 복호화'],
  ['밥','앨리스의 공개키로 검증','받은 문서의 해시로 서명 확인']
 ]
};
const practiceLinks={crt:'복호화와 서명 계산',dh:'공유값 계산',ecc:'덧셈과 두 배 계산',forgery:'위조 유형 판별','el-sign':'서명 생성과 검증',elgamal:'암호화와 복호화','rsa-sign':'CRT 서명 계산'};
export function lessonVisual(id){
 const flow=flows[id];
 return (flow?`<ol class="key-flow" aria-label="키의 흐름">${flow.map(([actor,step,note])=>`<li><small>${actor}</small><b>${step}</b><span>${note}</span></li>`).join('')}</ol>`:'')+
 (practiceLinks[id]?`<a class="text-link exercise-link" href="#/lab/${id}">${practiceLinks[id]} 연습하기 →</a>`:'');
}

const key='p=11, q=13, e=7, d=103';
const rsaFields=['d mod 10','d mod 12','a (mod 11)','b (mod 13)','h = (a−b)·13⁻¹ mod 11'];
const sign=['서명 생성',key+'이고 대표값 z=3입니다. CRT로 서명하세요.',[...rsaFields,'서명 S'],[3,7,5,3,1,16],'3³≡5 (mod 11), 3⁷≡3 (mod 13)입니다. 13⁻¹≡6 (mod 11)이므로 h=2×6 mod 11=1입니다. S=3+13×1=16이고 16⁷ mod 143=3입니다.'];
const decrypt=['복호화',key+'이고 암호문 C=72입니다. CRT로 평문을 구하세요.',[...rsaFields,'평문 M'],[3,7,7,6,6,84],'72³≡7 (mod 11), 72⁷≡6 (mod 13)입니다. 13⁻¹≡6 (mod 11)이므로 h=(7−6)×6 mod 11=6입니다. M=6+13×6=84입니다.'];
const curve='E₁₃(1,1)에서 P=(4,2), Q=(10,6)입니다. ';
const pointFields=['분모의 역원','λ','x₃','y₃'];
const problems={
 crt:[decrypt,sign],
 'rsa-sign':[sign,decrypt],
 ecc:[
   ['P + Q',curve+'서로 다른 두 점을 더하세요.',pointFields,[11,5,11,2],'6⁻¹≡11, λ=4×11≡5입니다. x₃=25−4−10=11, y₃=5(4−11)−2≡2입니다.'],
   ['2P',curve+'P의 두 배를 구하세요.',pointFields,[10,9,8,1],'4⁻¹≡10, λ=49×10≡9입니다. x₃=81−8≡8, y₃=9(4−8)−2≡1입니다.'],
   ['2P + Q',curve+'2P=(8,1)에 Q를 더하세요.',pointFields,[7,9,11,11],'2⁻¹≡7, λ=5×7≡9입니다. x₃=81−8−10≡11, y₃=9(8−11)−1≡11입니다.']
 ],
 dh:[
  ['키 합의','p=23, g=5, a=6, b=15입니다. 두 사람이 얻은 값을 각각 계산하세요.',['A','B','Bᵃ mod p','Aᵇ mod p'],[8,19,2,2],'5⁶≡8, 5¹⁵≡19입니다. 19⁶과 8¹⁵은 모두 5⁹⁰과 합동이어서 나머지가 2로 같습니다.']
 ],
 elgamal:[
  ['암복호화','p=11, e₁=2, d=3, P=7, r=4입니다. 두 성분을 구한 뒤 평문을 복원하세요.',['e₂','C₁','공유값 K','C₂','K⁻¹','복원한 P'],[8,5,4,6,3,7],'e₂=8, C₁=5입니다. 8⁴≡5³≡4이므로 C₂=7×4 mod 11=6입니다. 6×3 mod 11=7입니다.']
 ],
 'el-sign':[
  ['서명 검산','p=11, g=2, x=3, k=3, z=7입니다. 서명과 검증 결과를 구하세요.',['y','k⁻¹ mod 10','γ','δ','왼쪽 gᶻ','오른쪽 y^γ·γ^δ'],[8,7,8,1,7,7],'3×7≡1 (mod 10)입니다. δ=(7−3×8)×7 mod 10=1이고 두 변이 모두 7입니다.']
 ]
};
const options=values=>'<option value="">선택하세요</option>'+values.map((v,i)=>`<option value="${i}">${v}</option>`).join('');
export function drill(id,index=0){
 const choice=id==='forgery';
 const rows=choice?cases:problems[id];
 if(!rows)return '';
 const [title,question,fields]=rows[index];
 const form=choice?`<label>공격 방법<select>${options(methods)}</select></label><label>위조 목적<select>${options(goals)}</select></label>`:
  fields.map(label=>`<label>${label}<input type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="값 입력"></label>`).join('');
 return `<section class="drill-quiz" data-unit="${id}" data-number="${index}">
  <div><h2>${choice?'서명 사례 판별':title+' 계산'}</h2>${rows.length>1?`<small>${index+1} / ${rows.length}</small>`:''}</div>
  <p>${choice?title+' · ':''}${question}</p>
  <form class="number-drill">
   <div class="drill-fields ${choice?'choice':''}">${form}</div>
   <div class="drill-controls"><button class="btn primary small" type="submit">채점하기</button>
   <button class="text-link" type="button" data-drill="solution">풀이 보기</button>
   ${rows.length>1?`<button class="text-link" type="button" data-drill="next">${rows.length===index+1?'처음부터':'다음 문제'} →</button>`:''}</div>
   <p class="feedback" role="status"></p>
  </form>
 </section>`;
}
export function handleQuiz(root,action){
 const id=root.dataset.unit,index=Number(root.dataset.number);
 const choice=id==='forgery';
 const rows=choice?cases:problems[id];
 const row=rows[index];
 if(action==='next'){
  const host=root.parentElement;
  root.outerHTML=drill(id,(index+1)%rows.length);
  host.querySelector('.drill-fields :is(input,select)').focus({preventScroll:true});
  return;
 }
 const feedback=root.querySelector('.feedback');
 if(action==='solution'){
  feedback.textContent=choice?classify(row):row[4];
  return;
 }
 const answers=choice?row.slice(2):row[3];
 const inputs=[...root.querySelectorAll('input,select')];
 const misses=[];
 inputs.forEach((el,i)=>{
  const ok=/^\d+$/.test(el.value.trim())&&Number(el.value)===answers[i];
  el.setAttribute('aria-invalid',String(!ok));
  if(!ok)misses.push(el.parentElement.firstChild.textContent);
 });
 feedback.textContent=misses.length?`${inputs.length-misses.length} / ${inputs.length}개 정답 · ${misses.join(', ')} 항목을 다시 확인하세요.`:
   '모두 맞았습니다. '+(choice?classify(row):row[4]);
}
