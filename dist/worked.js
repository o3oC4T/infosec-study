// Each step keeps a numerical substitution next to its result.
const pow=(x,e)=>`${x}<sup>${e}</sup>`;
const given=(...values)=>`<div class="calc-data">${values.map(v=>`<b>${v}</b>`).join('')}</div>`;
const line=(label,formula,result)=>`<div class="calc-line"><small>${label}</small><div>${formula}</div><strong>${result}</strong></div>`;
const lanes=(...items)=>`<div class="calc-lanes">${items.map(([who,formula,result])=>`<div><b>${who}</b><div>${formula}</div><strong>${result}</strong></div>`).join('')}</div>`;
const note=text=>`<div class="calc-note">${text}</div>`;
const finish=(label,value,check)=>`<div class="calc-finish"><div>${label}<strong>${value}</strong></div><p>✓ ${check}</p></div>`;
const explain=(q,body)=>`<details class="calc-why"><summary>${q}</summary>${body}</details>`;
const mod=(x,p)=>(x%p+p)%p;
function inverse(n,p){
 for(let k=1;k<p;k++)if(n*k%p===1)return k;
 throw new Error('No inverse');
}
function residue(x,e,p){
 return Number(BigInt(x)**BigInt(e)%BigInt(p));
}
function squares(x,e,p){
 const powers=[];
 for(let k=1;k<=e;k*=2)powers.push([k,residue(x,k,p)]);
 const used=powers.filter(([k])=>(e&k)!==0).reverse();
 return explain(`${pow(x,e)} mod ${p} 계산 펼치기`,`<p>${e} = ${used.map(([k])=>k).join(' + ')}. 매번 제곱한 뒤 ${p}로 나눈 나머지만 남겨요.</p>
  <div class="calc-powers">${powers.map(([k,r],i)=>`<span class="${e&k?'used':''}">${pow(x,k)} ≡ ${i?pow(powers[i-1][1],2)+' ≡ ':''}<b>${r}</b></span>`).join('')}</div>
  <p>표시한 값만 곱하면 ${used.map(([,r])=>r).join(' × ')} ≡ <b>${residue(x,e,p)}</b> (mod ${p})</p>`);
}
function phi(large){
 const input=large?720:360;
 return given('n = '+input,'목표 · φ(n)')+line('소인수 분해',input+' = '+(large?'16':'8')+' × 9 × 5',large?'2⁴ × 3² × 5':'2³ × 3² × 5')+
 note('소수의 거듭제곱에서는 그 소수의 배수만 빼요. 서로소인 덩어리의 결과를 곱해요.')+
 lanes([large?'φ(16)':'φ(8)',large?'16 − 8':'8 − 4',large?8:4],['φ(9)','9 − 3',6],['φ(5)','5 − 1',4])+
 finish('세 결과의 곱',large?'8 × 6 × 4 = 192':'4 × 6 × 4 = 96',large?'12와 60은 공약수가 있어 φ(12)φ(60)으로 쪼갤 수 없어요.':'8, 9, 5는 쌍마다 서로소예요.');
}
function inverseExample(){
 return given('법 72','밑 5','지수 49')+line('나눗셈','72 = 14 × 5 + 2','5 = 2 × 2 + 1')+
 line('역대입','1 = 5 − 2(72 − 14 × 5)','1 = 29 × 5 − 2 × 72')+
 line('역원 확인','5 × 29 = 145 = 2 × 72 + 1','5⁻¹ ≡ 29')+
 lanes(['φ 구하기','φ(8) × φ(9)','4 × 6 = 24'],['지수 줄이기','49 = 2 × 24 + 1','나머지 1'])+
 finish('오일러 정리','5⁴⁹ mod 72 = 5','5는 72와 서로소예요. 밑이 6이면 이 방법으로 지수를 줄일 수 없어요.');
}
function fermat(){
 return given('a = 2','지수 n − 1')+note('서로소인 밑으로 검사해요. 나머지가 1이 아니면 바로 합성수예요.')+
 lanes(['n = 15','2⁴ ≡ 1 (mod 15)<br>14 = 4 × 3 + 2<br>2¹⁴ ≡ 1³ × 2²','4 → 탈락'],['n = 341','2¹⁰ ≡ 1 (mod 341)<br>340 = 10 × 34<br>2³⁴⁰ ≡ 1³⁴','1 → 통과'])+
 finish('판정','15는 합성수','341 = 11 × 31도 검사를 통과했어요. 한 번 통과해도 소수로 확정할 수 없어요.');
}
function bag(bits){
 const weights=[18,14,5,21],picked=weights.filter((w,i)=>bits[i]==='1');
 const sum=picked.reduce((a,b)=>a+b);
 const grid=(label,items,active)=>`<div class="calc-bits"><small>${label}</small>${items.map((v,i)=>`<b class="${active&&bits[i]==='1'?'on':''}">${v}</b>`).join('')}</div>`;
 return given('b = (2, 3, 7, 14)','n = 31','r = 7','π = (3, 1, 4, 2)')+
 note('각 항에 7을 곱하고 31로 나눈 뒤 π 순서로 옮겨요. 초록색만 더하세요.')+
 `<div class="calc-matrix">${grid('비밀 수열',[2,3,7,14])}${grid('×7 mod 31',[14,21,18,5])}${grid('읽는 순서',[3,1,4,2])}${grid('공개키',weights,true)}${grid('평문',[...bits],true)}</div>`+
 line('암호화',picked.join(' + '),'s = '+sum)+
 line('역원 곱하기',sum+' × 9 mod 31','s′ = '+(sum*9%31))+
 line('큰 수부터 빼기',bits==='1010'?'21 = 14 + 7':'19 = 14 + 3 + 2',bits==='1010'?'0011':'1101')+
 finish('3 → 1 → 4 → 2 순으로 읽기',bits,'7 × 9 = 63 ≡ 1 (mod 31). 역원 9를 곱하면 원래 수열의 부분합이 나와요.');
}
function rsa(m){
 const c=residue(m,7,77);
 return given('p = 7','q = 11','e = 7','M = '+m)+
 lanes(['암복호화에 쓸 n','7 × 11','77'],['역원에 쓸 φ(n)','6 × 10','60'])+
 line('개인 지수','7 × 43 = 1 + 5 × 60','d = 43')+
 line('암호화',pow(m,7)+' mod 77','C = '+c)+squares(m,7,77)+
 line('복호화',pow(c,43)+' mod 77','M = '+m)+squares(c,43,77)+
 finish('공개키 (77, 7) · 개인키 (77, 43)',m+' → '+c+' → '+m,'복원한 값이 처음 평문과 같아요. d는 mod 60, 암호문과 평문은 mod 77에서 구해요.');
}
function oaep(reverse){
 const xor=(label,a,b)=>`<div class="calc-xor"><b>${label}</b><span>${a} ⊕ ${b}</span><strong>${[...a].map((bit,i)=>bit===b[i]?'0':'1').join('')}</strong></div>`;
 return given('G(01) = 1100','H(0111) = 10')+note('같은 자리끼리 XOR해요. 같으면 0, 다르면 1이에요.')+
 (reverse?
  line('RSA 복호 후','두 블록으로 나누기','0111 ∥ 11')+
  xor('① r = P₂ ⊕ H(P₁)','11','10')+xor('② M = P₁ ⊕ G(r)','0111','1100')+
  finish('메시지 블록','M = 1011','난수 01부터 복원해야 G(01)을 구할 수 있어요. 마지막에 패딩 형식을 확인해요.'):
  line('입력','메시지 블록과 새 난수','M = 1011, r = 01')+
  xor('① P₁ = M ⊕ G(r)','1011','1100')+xor('② P₂ = r ⊕ H(P₁)','01','10')+
  finish('RSA에 넣을 두 블록','0111 ∥ 11','두 블록을 연결한 뒤 RSA로 암호화해요. 난수를 바꾸면 같은 입력도 보통 다른 암호문이 돼요.'));
}
function dh(a,b){
 const A=residue(5,a,23),B=residue(5,b,23),z=residue(B,a,23);
 return given('p = 23','g = 5')+
 lanes(['앨리스 · a = '+a,pow(5,a)+' mod 23','A = '+A],['밥 · b = '+b,pow(5,b)+' mod 23','B = '+B])+
 note('← B = '+B+'　공개값 교환　A = '+A+' →')+
 lanes(['앨리스가 받은 B',pow(B,a)+' mod 23','Z = '+z],['밥이 받은 A',pow(A,b)+' mod 23','Z = '+residue(A,b,23)])+
 finish('두 사람이 계산한 공통 비밀','Z = '+z,'상대 공개값에 내 비밀 지수를 적용해요. 두 식 모두 '+pow(5,a*b)+' mod 23이에요.')+
 squares(5,a,23)+squares(5,b,23)+squares(B,a,23)+squares(A,b,23);
}
function elgamal(p,g,d,r,m){
 const y=residue(g,d,p),c=residue(g,r,p),k=residue(y,r,p),v=m*k%p,t=inverse(k,p);
 return given('p = '+p,'e₁ = '+g,'d = '+d,'r = '+r,'P = '+m)+
 line('공개키 계산',pow(g,d)+' mod '+p,'e₂ = '+y)+
 lanes(['첫 번째 성분',pow(g,r)+' mod '+p,'C₁ = '+c],['앨리스의 공유값',pow(y,r)+' mod '+p,'K = '+k])+
 line('두 번째 성분',m+' × '+k+' mod '+p,'C₂ = '+v)+note('암호문 ('+c+', '+v+')을 밥에게 보내요. 밥은 첫 번째 성분으로 K를 다시 구해요.')+
 lanes(['밥의 공유값',pow(c,d)+' mod '+p,'K = '+residue(c,d,p)],['공유값의 역원',k+' × '+t+' ≡ 1','K⁻¹ = '+t])+
 finish('C₂에 역원 곱하기',v+' × '+t+' mod '+p+' = '+m,'처음 평문과 같아요. 모든 계산의 법은 '+p+'예요.')+
 squares(g,d,p)+squares(g,r,p)+squares(y,r,p)+squares(c,d,p);
}
function ecc(extra=false){
 return given('E₁₃(1, 1)','P = (4, 2)','Q = (10, 6)')+(extra?
 line('앞 단계','2P + Q','(8, 1) + (10, 6)')+
 line('분모의 역원','2 × 7 ≡ 1 (mod 13)','2⁻¹ = 7')+
 line('기울기 λ','(6 − 1) × 7 mod 13','λ = 9')+
 lanes(['x₃','9² − 8 − 10','11'],['y₃','9(8 − 11) − 1','11'])+
 finish('2P + Q','(11, 11)','두 좌표는 모두 13으로 나눈 나머지예요.'):
 note('나눗셈은 분모의 역원을 곱하는 계산으로 바꿔요. 아래 식은 모두 mod 13이에요.')+
 lanes(['P + Q · 두 점','분모 10 − 4 = 6<br>6 × 11 ≡ 1','6⁻¹ = 11'],['2P · 한 점','분모 2 × 2 = 4<br>4 × 10 ≡ 1','4⁻¹ = 10'])+
 lanes(['직선의 기울기','(6 − 2) × 11','λ = 5'],['접선의 기울기','(3 × 4² + 1) × 10','λ = 9'])+
 lanes(['x₃를 먼저 구하기','5² − 4 − 10','x₃ = 11'],['x₃를 먼저 구하기','9² − 4 − 4','x₃ = 8'])+
 lanes(['y₃에 11 대입','5(4 − 11) − 2','y₃ = 2'],['y₃에 8 대입','9(4 − 8) − 2','y₃ = 1'])+
 finish('두 결과','P + Q = (11, 2)　·　2P = (8, 1)','P와 역점 (4, 11)을 더하면 무한원점 O예요. 분모가 0인 경우에는 역원을 구하지 않아요.'));
}
function ecElgamal(small){
 return (small?
 given('E₁₃(1, 1)','C₂ = (11, 11)','d·C₁ = (10, 6)'):
 given('E₆₇(2, 3)','e₁ = (2, 22)','d = 4','r = 2')+
 lanes(['공개점 e₂','4 · (2, 22)','(13, 45)'],['첫 성분 C₁','2 · (2, 22)','(35, 1)'])+
 line('공유점','r·e₂ = d·C₁','(23, 25)')+
 line('두 번째 성분','(24, 26) + (23, 25)','C₂ = (21, 44)'))+
 note('P = C₂ − d·C₁. 공유점의 y좌표만 부호를 바꾼 뒤 C₂와 더해요.')+
 (small?
 line('역점','13 − 6 = 7','(10, 7)')+
 line('기울기','(7 − 11) × (10 − 11)⁻¹','λ = 4')+
 lanes(['x 계산','4² − 11 − 10','8'],['y 계산','4(11 − 8) − 11','1'])+
 finish('복원한 평문점','P = (8, 1)','mod 13에서 (8, 1) + (10, 6) = (11, 11)이에요.'):
 line('역점','67 − 25 = 42','(23, 42)')+
 line('기울기','(42 − 44) × (23 − 21)⁻¹','λ ≡ −1')+
 lanes(['x 계산','1 − 21 − 23','24'],['y 계산','−(21 − 24) − 44','26'])+
 finish('복원한 평문점','P = (24, 26)','mod 67에서 공유점을 더하기 전의 좌표로 돌아왔어요.'));
}
function elSign(p,g,x,z,k){
 const y=residue(g,x,p),gamma=residue(g,k,p),inv=inverse(k,p-1),delta=mod((z-x*gamma)*inv,p-1);
 const left=residue(g,z,p),r1=residue(y,gamma,p),r2=residue(gamma,delta,p);
 return given('p = '+p,'g = '+g,'x = '+x,'z = '+z,'k = '+k)+
 note('① 공개키와 γ는 mod '+p)+
 lanes(['공개키의 y',pow(g,x)+' mod '+p,'y = '+y],['서명의 첫 값',pow(g,k)+' mod '+p,'γ = '+gamma])+
 note('② 역원과 δ는 mod '+(p-1)+'　·　gcd('+k+', '+(p-1)+') = 1')+
 line('역원',k+' × '+inv+' ≡ 1','k⁻¹ = '+inv)+
 line('δ = (z − xγ)k⁻¹','('+z+' − '+x+' × '+gamma+') × '+inv,'δ = '+delta)+
 note('③ 검증은 다시 mod '+p)+
 lanes(['왼쪽 gᶻ',pow(g,z)+' mod '+p,left],['오른쪽 y<sup>γ</sup> · γ<sup>δ</sup>',pow(y,gamma)+' × '+pow(gamma,delta)+'<br>≡ '+r1+' × '+r2,r1*r2%p])+
 finish('서명 (γ, δ)','('+gamma+', '+delta+')','양쪽의 나머지가 '+left+'로 일치해요.')+
 squares(y,gamma,p)+squares(gamma,delta,p);
}
const demos={
 number:[
  ['φ(360)',()=>phi(false)],['모고 1번',()=>phi(true)],['역원 · 2번',inverseExample],
  ['지수 줄이기',()=>given('3¹⁰⁰ mod 7')+line('서로소 확인','gcd(3, 7) = 1','φ(7) = 6')+line('지수 줄이기','100 = 6 × 16 + 4','3¹⁰⁰ ≡ 3⁴')+finish('남은 지수로 계산','81 mod 7 = 4','2⁹ mod 8에서는 gcd(2, 8) ≠ 1이라 같은 방법을 적용할 수 없어요.')]
 ],
 prime:[
  ['페르마 · 4번',fermat],
  ['확률 · 5번',()=>given('고정된 합성수','독립 30회')+lanes(['한 회 최대 1/2','(1/2)³⁰','2⁻³⁰'],['한 회 최대 1/4','(1/4)³⁰','2⁻⁶⁰'])+note('밀러–라빈은 홀수 합성수에 독립·균일한 밑을 쓰면 오른쪽 상한을 적용할 수 있어요. 페르마 검사는 카마이클 수 등에서 왼쪽 가정이 성립하지 않아요.')+finish('상한 2⁻²⁰에 필요한 횟수','20회와 10회','4⁻¹⁰ = (2²)⁻¹⁰ = 2⁻²⁰. 합성수가 모두 통과할 확률을 비교해요.')],
  ['밀러–라빈',()=>given('n = 21','a = 2')+line('n − 1 분해','20 = 2² × 5','s = 2, d = 5')+line('시작','2⁵ mod 21','11')+line('한 번 제곱','11² mod 21','16')+finish('판정','합성수','첫 값이 1이나 20이 아니고, 이후 s−1번의 제곱에서도 20이 나오지 않아요.')]
 ],
 system:[['6명의 키 수',()=>given('6명','모든 두 사람끼리 통신')+lanes(['대칭키를 미리 공유','6 × 5 ÷ 2','15개'],['공개키 쌍을 준비','6명 × 1쌍','6쌍'])+finish('대칭키 개수','n(n−1) ÷ 2','A와 B, B와 A는 같은 한 쌍이라 2로 나눠요. 통신마다 사용하는 세션 키는 별도예요.')]],
 knapsack:[['평문 1010',()=>bag('1010')],['0111 · 모고 7번',()=>bag('0111')]],
 'rsa-key':[['평문 17',()=>rsa(17)],['평문 3 · 모고 8번',()=>rsa(3)]],
 oaep:[['인코딩',()=>oaep(false)],['복원',()=>oaep(true)]],
 dh:[['기본 예제',()=>dh(6,15)],['최종 모고 10번',()=>dh(4,7)]],
 elgamal:[['기본 예제',()=>elgamal(11,2,3,4,7)],['난수 바꾸기',()=>elgamal(11,2,3,3,7)],['모고 12번',()=>elgamal(23,5,6,5,6)]],
 ecc:[['P+Q와 2P · 13·14번',()=>ecc()],['2P+Q',()=>ecc(true)]],
 'ec-elgamal':[['기본 예제',()=>ecElgamal(false)],['최종 모고 15번',()=>ecElgamal(true)]],
 'rsa-sign':[
  ['기본 예제',()=>given('p = 7','q = 11','e = 7','d = 43','z = 9')+
    lanes(['mod 7','43 mod 6 = 1<br>9¹ mod 7','a = 2'],['mod 11','43 mod 10 = 3<br>9³ mod 11','b = 3'])+
    line('역원','11 × 2 = 22 ≡ 1 (mod 7)','11⁻¹ ≡ 2')+
    line('h 계산','(2 − 3) × 2 mod 7','h = 5')+
    line('서명','3 + 11 × 5','S = 58')+
    finish('공개키로 검증','58⁷ mod 77 = 9','메시지 대표값 z = 9와 일치해요.')+squares(58,7,77)],
  ['최종 모고 18번',()=>given('p = 11','q = 13','e = 7','d = 103','z = 17')+lanes(['mod 11','17³ mod 11','a = 7'],['mod 13','17⁷ mod 13','b = 4'])+
    line('h 계산','(7 − 4) × 6 mod 11','h = 7')+line('서명','4 + 13 × 7','S = 95')+finish('공개키로 검증','95⁷ mod 143 = 17','대표값과 같아요.')+squares(95,7,143)]
 ],
 'el-sign':[['기본 예제',()=>elSign(11,2,3,7,3)],['모고 19번',()=>elSign(23,5,6,6,5)],['큰 수 예제',()=>elSign(113,3,42,26,5)]]
};
export const visualRoutes={1:'number/1',2:'number/2',3:'crt/decrypt',4:'prime/0',5:'prime/1',7:'knapsack/1',8:'rsa-key/1',9:'oaep/0',10:'dh/1',12:'elgamal/2',13:'ecc/0',14:'ecc/0',15:'ec-elgamal/1',18:'crt/signature',19:'el-sign/1'};
export function worked(id,variant){
 const tabs=demos[id];
 if(!tabs)return '';
 const index=Number.isInteger(Number(variant))&&tabs[Number(variant)]?Number(variant):0;
 return `<section class="calc-board" data-topic="${id}">
 <h2>숫자로 따라가기</h2>
 ${tabs.length>1?`<div class="calc-tabs" role="group" aria-label="풀이 예제">${tabs.map(([title],i)=>`<button data-example="${i}" aria-pressed="${index===i}">${title}</button>`).join('')}</div>`:''}
 <div class="calc-content" aria-live="polite">${tabs[index][1]()}</div>
 </section>`;
}
export function changeExample(button){
 const root=button.closest('.calc-board');
 const {topic}=root.dataset;
 for(const el of root.querySelectorAll('[data-example]'))el.setAttribute('aria-pressed',String(el===button));
 root.querySelector('.calc-content').innerHTML=demos[topic][Number(button.dataset.example)][1]();
}

export function visualIndex(){
 const groups=[
 ['가벼운 계산부터',[
 ['number/1','φ 함수','소인수끼리 묶기'],['number/2','역원과 오일러 정리','역대입과 지수 줄이기'],['prime/0','소수 판정','페르마 · 확률 · 밀러–라빈'],['system/0','키 개수','6명이 통신할 때'],['oaep/0','RSA-OAEP','XOR과 복원 순서'],['knapsack/1','배낭 암호','1인 자리만 더하기']]],
 ['공개키 암호와 서명',[
 ['dh/1','디피–헬먼','앨리스와 밥의 공통 비밀'],['rsa-key/1','RSA','키 생성 → 암호화 → 복호화'],['crt','CRT','두 나머지에서 평문 구하기'],['elgamal/2','ElGamal 암호','공유값과 역원'],['rsa-sign/1','RSA 서명','CRT로 서명하고 검증하기'],['el-sign/1','ElGamal 서명','p와 p−1 구분하기']]],
 ['타원곡선 계산',[
 ['ecc/0','ECC 덧셈과 두 배','P + Q와 2P 비교'],['ecc/1','ECC 연속 덧셈','2P + Q'],['ec-elgamal/1','EC ElGamal','공유점의 역점 더하기']]]
 ];
 return `<section class="visual-index"><div class="cram-title"><h1>계산 그림 풀이</h1><a href="#/cram" class="text-link">벼락치기 →</a></div>
 <p>먼저 숫자를 따라가고, 헷갈리는 공식은 풀이 아래에서 펼쳐 보세요.</p>
 ${groups.map(([label,items])=>`<h2>${label}</h2><div>${items.map(([id,title,desc])=>`<a href="#/study/${id}"><b>${title}</b><span>${desc}</span></a>`).join('')}</div>`).join('')}</section>`;
}
