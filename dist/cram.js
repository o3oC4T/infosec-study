import {visualRoutes} from './worked.js';
import {notation} from './formula-text.js';
// The numbers refer to the fixed practice exam. Keep the order of that exam intact.
export const rounds=[
 ['15분','말로 답하는 7문제','조건을 읽고 답을 두 문장으로 말해 보세요.',[
  [20,'forgery','위조 방법은 정보, 목적은 목표','공개키만 → 키 단독 · 기존 문서와 서명 쌍 → 알려진 메시지 · 직접 고른 문서의 서명 요청 가능 → 선택 메시지.','아무 새 문서 한 건이면 존재적 위조, 미리 지정된 문서면 선택적 위조. 두 기준을 따로 쓴다.','공개키만 있고 아무 문서나 가능하다면?','키 단독 공격 + 존재적 위조. 직접 서명을 요청할 수 있고 특정 계약서가 목표라면 선택 메시지 공격 + 선택적 위조.'],
  [21,'forgery','목표만 바뀌면 방법은 그대로','기존 서명 쌍을 받았고 문서를 고를 수 없다면 알려진 메시지 공격이다.','“고를 수 있다”가 서명 요청을 뜻하면 방법, 최종 문서를 뜻하면 목적을 본다.','기존 문서와 서명 쌍을 받았다. 아무 새 문서에서 특정 증명서로 목표를 바꾸면?','알려진 메시지 공격은 그대로다. 존재적 위조에서 선택적 위조로 목적만 바뀐다.'],
  [17,'signature','서명만 하면 빠지는 것은 기밀성','서명은 무결성·메시지 인증을 제공하고 적절한 키 관리 아래 부인방지를 뒷받침한다. 원문은 그대로 읽힌다.','앨리스 개인키로 서명 → 밥 공개키로 세션 키 보호 → 밥 개인키로 키 복원 → 앨리스 공개키로 검증.','밥만 읽게 하려면 세션 키로 무엇을 암호화하나?','문서와 서명을 함께 암호화한다. 밥은 세션 키를 복원하고 둘을 복호화한 뒤 서명을 검증한다.'],
  [16,'signature','먼저 해시하는 이유 두 가지','효율은 길이를 줄이는 것, 안전성은 같은 해시를 가진 다른 문서를 찾기 어렵게 하는 것.','종이는 서명 모양을 대조한다. 전자서명은 문서의 해시를 개인키로 서명하고, 공개키로 검증해 참·거짓을 얻는다.','누가 어떤 키로 무엇을 검증하나?','검증자는 문서의 해시를 다시 구하고 서명자의 진짜 공개키로 서명을 검증한다. 충돌 저항성과 적절한 인코딩이 중요하다.'],
  [6,'system','키 전달은 밥의 키 생성부터','① 밥이 키 쌍 생성 → ② 공개키 배포·앨리스가 확인 → ③ 앨리스가 세션 키 K 생성.','④ K는 밥 공개키로, 본문은 K로 암호화해 둘 다 전송 → ⑤ 밥이 개인키로 K 복원 → ⑥ K로 본문 복호화.','공개키와 대칭키를 같이 쓰는 이유는?','공개키로 처음에 비밀키를 전달하는 문제를 해결하고, 긴 본문은 빠른 대칭키 암호로 처리한다.'],
  [11,'dh','DH는 키 합의, 신원은 별도 확인','기본 DH는 공개값의 주인을 확인하지 않아 두 사람이 각각 중간자와 다른 비밀을 공유할 수 있다.','인증서로 신원과 공개키의 연결을 확인한다. 그 키로 양쪽 DH 공개값이 담긴 교환 기록의 서명을 검증한다.','소수와 비밀 지수를 크게 하면 중간자 문제도 해결될까?','아니다. 수학적 계산을 어렵게 해도 상대방의 신원이 확인되는 것은 아니다.'],
  [9,'oaep','OAEP는 새 난수, 복원은 난수부터','기본 RSA는 같은 키와 같은 입력이면 암호문이 반복된다. OAEP는 매번 새 난수 r로 인코딩한 뒤 RSA를 적용한다.','두 블록 모형에서 P₁=M⊕G(r), P₂=r⊕H(P₁). 복호화 후 r=P₂⊕H(P₁), M=P₁⊕G(r) 순으로 구하고 형식을 검사한다.','P₁=1100, P₂=10, H(P₁)=11, G(01)=0101이면?','XOR은 다르면 1, 같으면 0이다. r=10⊕11=01, M=1100⊕0101=1001.']
 ]],
 ['20분','짧은 계산 7문제','나머지는 곱할 때마다 줄이고, 역원은 곱해서 1이 되는지 확인하세요.',[
  [1,'number','φ는 같은 소인수끼리 묶기','φ(n)은 1부터 n까지 n과 서로소인 정수의 수. φ(pᵏ)=pᵏ−pᵏ⁻¹이고 서로소인 덩어리끼리만 곱한다.','φ(72)=φ(8)φ(9)=(8−4)(9−3)=24. 6과 12는 공약수가 있어 따로 곱할 수 없다.','φ(2⁴×3²×5)는?','(16−8)×(9−3)×(5−1)=8×6×4=192.'],
  [5,'prime','독립 30회는 지수만 곱하기','한 회 통과율이 최대 1/2이면 2⁻³⁰, 최대 1/4이면 4⁻³⁰=2⁻⁶⁰. 고정된 합성수가 모두 통과할 확률의 상한이다.','밀러–라빈은 홀수 합성수에서 독립·균일한 밑을 쓴다. 페르마는 카마이클 수 때문에 1/2을 항상 보장하지 않는다.','밀러–라빈에서 상한을 2⁻²⁰으로 만들려면?','4⁻ᵗ=2⁻²ᵗ이므로 10회. 통과한 수가 합성수일 확률과 구분한다.'],
  [4,'prime','페르마는 한 번 실패하면 끝','RSA에 필요한 큰 소수는 √n까지 나눠 보기엔 비싸다. 무작위 후보를 뽑아 합성수의 증거가 나오면 버린다.','소수 n에서 gcd(a,n)=1이면 aⁿ⁻¹≡1 (mod n). 1이 아니면 합성수, 1이면 이번 회만 통과한다.','n=15, a=2이면 2¹⁴ mod 15는?','2⁴=16≡1. 14=4×3+2이므로 2¹⁴≡1³×2²=4. 따라서 합성수.'],
  [7,'knapsack','배낭은 1인 자리만 더하기','b=(2,3,7,14), n=31, r=7. 초증가 수열이며 31>26, gcd(7,31)=1. 7b mod 31=(14,21,18,5).','π=(3,1,4,2) 순으로 공개키 a=(18,14,5,21). 복호화는 r⁻¹을 곱하고 큰 항부터 뺀 뒤 π 순으로 읽는다.','0111을 암호화하고 7⁻¹≡9로 복원하면?','14+5+21=40. 40×9 mod 31=19=14+3+2. b 순서로 1101, 3·1·4·2번을 읽으면 0111.'],
  [2,'number','역원은 곱해서 나머지 1','작은 수는 법의 배수에 1을 더해 나눠 본다. 법 72에서 2×72+1=145=5×29라서 5⁻¹≡29.','역대입은 72=14×5+2, 5=2×2+1에서 1=5−2(72−14×5)=29×5−2×72.','φ(72)=24일 때 5⁴⁹ mod 72는? 6도 똑같이 풀까?','5와 72는 서로소라 49를 24로 나눈 나머지 1로 줄인다. 답은 5. 6은 72와 서로소가 아니므로 오일러 정리를 바로 쓸 수 없다.'],
  [10,'dh','DH는 상대 공개값에 내 지수','A=gᵃ, B=gᵇ, Z=Bᵃ=Aᵇ (mod p). 한 사람이 정한 키를 보내는 키 전달과 달리 양쪽이 같은 비밀을 계산한다.','p=23, g=5, a=4, b=7. 5²≡2, 5⁴≡4라서 A=4, B≡4×2×5≡17.','A=4, B=17에서 각자 구한 Z는?','앨리스는 17²≡13, 17⁴≡13²≡8. 밥은 4⁷≡4⁴×4²×4≡3×16×4≡8.'],
  [8,'rsa-key','RSA는 d를 구할 때 φ(n), 암복호화는 n','n=pq, φ(n)=(p−1)(q−1), ed≡1 (mod φ(n)). 공개키 (n,e), 개인키 (n,d). C=Mᵉ mod n, M=Cᵈ mod n.','p=7, q=11, e=7이면 n=77, φ=60. 7×43=301=5×60+1이므로 d=43. n을 인수분해하면 φ와 d를 구할 수 있다.','M=3이면 C는? 왜 복호화될까?','3⁴≡4 (mod 77)이므로 3⁷≡4×9×3≡31. gcd(3,77)=1이고 ed=1+5φ이므로 3ᵉᵈ≡3.']
 ]],
 ['25분','긴 계산 7문제','시간이 짧으면 각 항목의 첫 식과 대입할 값부터 적어 보세요.',[
  [12,'elgamal','ElGamal은 공유값으로 곱하고 역원으로 풀기','공개키 (p,e₁,e₂), e₂=e₁ᵈ. C₁=e₁ʳ, K=e₂ʳ=C₁ᵈ, C₂=PK, P=C₂K⁻¹ (모두 mod p).','p=23, e₁=5, d=6, r=5이면 e₂=8, C₁=20, K=16. DLP는 e₁과 e₂에서 지수 d를 찾는 문제. 새 r로 반복을 감춘다.','P=6, K=16일 때 C₂와 복원한 P는?','C₂=6×16 mod 23=4. 16×13=208≡1이므로 P=4×13 mod 23=6.'],
  [3,'crt','CRT 복호화는 X에 암호문 C','a=X^(d mod (p−1)) mod p, b=X^(d mod (q−1)) mod q. h=(a−b)q⁻¹ mod p, 결과=b+qh.','p=11, q=13, d=103이면 줄인 지수는 3과 7. 13≡2 (mod 11)이므로 13⁻¹≡6.','C=98이면 a=10, b=6이다. 평문은?','98≡−1 (mod 11), 98≡7 (mod 13). h=(10−6)×6 mod 11=2, M=6+13×2=32. 공개 지수 7로 검산하면 32⁷ mod 143=98.'],
  [18,'rsa-sign','CRT 서명은 X에 대표값 z','같은 CRT 식에 메시지 대표값 z를 넣어 S=zᵈ mod n을 구한다. 검증은 Sᵉ mod n과 z를 비교한다.','p=11, q=13, d=103, e=7, z=17. a=17³ mod 11=7, b=17⁷ mod 13=4, 13⁻¹ mod 11=6.','h와 S를 구하고 검증하면?','h=(7−4)×6 mod 11=7. S=4+13×7=95. 95²≡16, 95⁴≡113이므로 95⁷≡113×16×95≡17 (mod 143).'],
  [19,'el-sign','ElGamal 서명에서 k의 역원과 δ는 mod (p−1)','y=gˣ, γ=gᵏ (mod p). gcd(k,p−1)=1인 새 비밀 난수 k를 고른다. δ=(z−xγ)k⁻¹ mod (p−1).','p=23, g=5, x=6, z=6, k=5. y=8, γ=20. 5×9=45≡1 (mod 22).','δ와 검증식은?','δ=(6−6×20)×9 mod 22=8. 서명은 (20,8). gᶻ≡y^γ·γ^δ (mod p)에서 5⁶≡8²⁰×20⁸≡8 (mod 23).'],
  [13,'ecc','ECC 덧셈은 y 차이 ÷ x 차이','λ=(y₂−y₁)(x₂−x₁)⁻¹. x₃=λ²−x₁−x₂, y₃=λ(x₁−x₃)−y₁. 모두 mod p.','E₁₃(1,1)의 P=(4,2), Q=(10,6). 6⁻¹=11이므로 λ≡4×11≡5. 실수 그림에서는 직선의 세 번째 교점을 x축에 대칭한다.','P+Q와 P+(−P)는?','x₃=25−4−10=11, y₃=5(4−11)−2≡2. 합은 (11,2). −P=(4,11)이므로 P+(−P)는 무한원점 O.'],
  [14,'ecc','ECC 두 배는 기울기만 교체','2P는 접선 기울기 λ=(3x₁²+a)(2y₁)⁻¹을 쓰고 x₂=x₁로 둔다. Q=kP에서 k를 찾는 문제가 ECDLP다.','E₁₃(1,1), P=(4,2). 4⁻¹≡10, λ≡(3×16+1)×10≡9. 같은 고전적 보안 수준에서 ECC는 키가 짧다.','2P의 좌표는?','x₃=9²−2×4≡8, y₃=9(4−8)−2≡1. 따라서 2P=(8,1).'],
  [15,'ec-elgamal','EC ElGamal은 공유점의 y만 부호 변경','e₂=d·e₁, C₁=r·e₁, C₂=P+r·e₂. d·C₁=r·e₂이므로 P=C₂+(−d·C₁).','E₁₃(1,1)에서 C₂=(11,11), d·C₁=(10,6). 공유점의 역점은 (10,13−6)=(10,7).','(11,11)+(10,7)을 구하면?','λ=(7−11)×(10−11)⁻¹≡4. x=16−11−10≡8, y=4(11−8)−11=1. 복원한 평문점은 (8,1).']
 ]]
];
export function cramPage(){
 const cards=rounds.map(([time,title,hint,rows],group)=>`<section class="cram-group" id="round-${group}">
 <h2><span>${time}</span>${title}</h2><p>${hint}</p>
 ${rows.map(([num,topic,name,rule,example,question,answer],i)=>`<article class="cram-card">
 <div class="cram-id">${String(group*7+i+1).padStart(2,'0')}</div>
 <div><header><h3>${name}</h3><small>최종 모고 ${num}번</small></header>
 <p class="cram-rule">${notation(rule)}</p><p>${notation(example)}</p>
 <details><summary>${notation(question)}</summary><p>${notation(answer)}</p></details>
 <div class="cram-actions"><label><input type="checkbox" data-cram-check="${num}"> 기억했어요</label>${visualRoutes[num]?`<a href="#/study/${visualRoutes[num]}">그림 풀이</a>`:`<a href="#/study/${topic}">개념</a>`}<a href="#/lab/${topic}">연습 →</a></div></div></article>`).join('')}</section>`).join('');
 return `<div class="cram"><div class="cram-title"><h1>요약 노트</h1><a class="text-link" href="#/cram">문제 풀기 →</a></div>
 <p>최종 모고 21문항의 핵심을 쉬운 순서로 모았어요. 질문을 누르면 풀이가 열려요.</p>
 <a class="text-link calc-back" href="#/visual">계산 그림 풀이 전체 보기 →</a>
 <div class="cram-jump">${['서술 15분','짧은 계산 20분','긴 계산 25분'].map((x,i)=>`<button data-cram-jump="${i}">${x}</button>`).join('')}</div>
 <div class="cram-bar"><b id="cram-count" aria-live="polite"></b><button data-cram="left" aria-pressed="false">남은 것만</button><button data-cram="solutions">풀이 모두 열기</button></div>
 <div class="cram-finished" hidden>21개를 모두 확인했어요. ‘전체 보기’를 누르면 다시 볼 수 있어요.</div>
 ${cards}<div class="cram-end"><button class="btn" data-cram-jump="0">처음부터 보기 ↑</button><a class="btn primary" href="#/final">최종 모고 열기 →</a></div></div>`;
}
export const memoryKey='infosec-cram-8-10-v1';
export function mountCram(root){
 const known=new Set();
 const checks=[...root.querySelectorAll('[data-cram-check]')];
 const filter=root.querySelector('[data-cram=left]');
 const solutions=root.querySelector('[data-cram=solutions]');
 try{for(const n of JSON.parse(localStorage.getItem(memoryKey)||'[]'))known.add(n);}catch{}
 const update=()=>{
   const only=filter.ariaPressed==='true';
   let done=0;
   for(const input of checks){
    input.checked=known.has(input.dataset.cramCheck);
    if(input.checked)done++;
    input.closest('article').hidden=only&&input.checked;
   }
   root.querySelector('#cram-count').textContent=done+' / 21 완료';
   root.querySelector('.cram-finished').hidden=!only||done!==21;
   filter.textContent=only?'전체 보기':'남은 것만';
   for(const section of root.querySelectorAll('.cram-group')){
     section.hidden=!section.querySelector('article:not([hidden])');
     root.querySelector('[data-cram-jump="'+section.id.slice(-1)+'"]').disabled=section.hidden;
   }
 };
 root.onchange=event=>{
   const id=event.target.dataset.cramCheck;
   if(!id)return;
   if(event.target.checked)known.add(id);else known.delete(id);
   try{localStorage.setItem(memoryKey,JSON.stringify([...known]));}catch{}
   update();
 };
 filter.onclick=()=>{filter.ariaPressed=String(filter.ariaPressed!=='true');update();};
 solutions.onclick=()=>{
   const open=!!root.querySelector('details:not([open])');
   for(const item of root.querySelectorAll('details'))item.open=open;
 };
 root.addEventListener('toggle',()=>{solutions.textContent=root.querySelector('details:not([open])')?'풀이 모두 열기':'풀이 모두 닫기';},true);
 for(const b of root.querySelectorAll('[data-cram-jump]'))b.onclick=()=>{
   if(b.closest('.cram-end')){filter.ariaPressed='false';update();}
   root.querySelector('#round-'+b.dataset.cramJump).scrollIntoView();
 };
 update();
}
