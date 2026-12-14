// Keep the practice and final examples on the same key so only the input changes.
export const examples=[
 ['복호화',72],['서명 생성',3],['복호화',98],['서명 생성',17]
];
export function solveCRT(index){
 const [mode,x]=examples[index];
 const signing=index%2===1;
 const u=x%11,v=x%13,a=u**3%11,b=v**7%13,h=((a-b)*6%11+11)%11,y=b+13*h;
 return {mode,x,signing,u,v,a,b,h,y};
}
const fork=`<svg aria-hidden="true" class="crt-fork" viewBox="0 0 100 28" preserveAspectRatio="none">
 <path d="M50 0 V6 Q50 14 48 14 H27 Q25 14 25 22 V28" stroke="#6d72d3"/>
 <path d="M50 0 V6 Q50 14 52 14 H73 Q75 14 75 22 V28" stroke="#219585"/></svg>`;
function power(base,exp){return `${base}<sup>${exp}</sup>`;}
function branch(letter,divisor,exp,r,value){
 const isP=letter==='p', name=isP?'a':'b';
 return `<div class="crt-lane ${letter}"><b>${letter} = ${divisor}</b>
  <div><small>지수 줄이기</small>
  <span>103 mod ${divisor-1} = <strong>${exp}</strong></span></div>
  <div><small>밑 줄이기</small>
  <span>${r.input} mod ${divisor} = <strong>${r.base}</strong></span></div>
  <div><small>거듭제곱 후 나머지</small><span>${power(r.base,exp)} mod ${divisor} = <strong>${value}</strong></span></div>
  <div class="crt-rem">${name} = ${value}</div></div>`;
}
export function crtBoard(i=0){
 const {x,signing,u,v,a,b,h,y}=solveCRT(i);
 const input=signing?'z':'C',output=signing?'S':'M';
 const sq=v*v%13,four=sq*sq%13;
 const other=i<2?0:2;
 const ladder=Array.from({length:h+1},(_,j)=>b+13*j).join(' → ');
 return `<div class="crt-switch" role="group" aria-label="계산 종류">
 ${[0,1].map(n=>`<button data-crt="${other+n}" aria-pressed="${i===other+n}">${examples[n][0]}</button>`).join('')}
 </div>
 <div class="crt-sample" role="group" aria-label="숫자 선택">
 ${[0,2].map(n=>`<button data-crt="${n+i%2}" aria-pressed="${other===n}">${n?'최종 모고 '+(signing?'18':'3')+'번':'기본 예제'} · ${input} = ${examples[n+i%2][1]}</button>`).join('')}
 </div>
 <section class="crt-board" aria-label="CRT 계산 흐름">
 <div class="crt-key">주어진 값 &nbsp; <b>p = 11</b><b>q = 13</b><b>d = 103</b><b>e = 7</b><b>n = 143</b></div>
 <div class="crt-start"><span>${signing?'메시지 대표값':'암호문'} <b>${input} = ${x}</b></span><i>→</i><span>목표 <b>${power(x,103)} mod 143</b></span></div>
 ${fork}
 <div class="crt-lanes">${branch('p',11,3,{input:x,base:u},a)}${branch('q',13,7,{input:x,base:v},b)}</div>
 <div class="crt-join">${fork}</div>
 <div class="crt-mix">
 <h2>두 나머지 합치기</h2>
 <div class="crt-line"><small>① 역원</small><div>13<sup>−1</sup> mod 11 = <b>6</b><em>13 × 6 = 78 = 11 × 7 + 1</em></div></div>
 <div class="crt-line"><small>② h 계산</small><div>h = (<b class="crt-a">${a}</b> − <b class="crt-b">${b}</b>) × 6 mod 11 = <b>${h}</b><em>두 나머지의 차이에 역원 6을 곱해요.</em></div></div>
 <div class="crt-line crt-result"><small>③ ${signing?'서명':'평문'}</small><div>${output} = <b class="crt-b">${b}</b> + 13 × ${h} = <strong>${y}</strong></div></div>
 </div>
 <div class="crt-check" role="status"><b>✓ 검산</b><span>${y} mod 11 = ${a}</span><span>${y} mod 13 = ${b}</span><span>${power(y,7)} mod 143 = ${x}</span></div>
 </section>
 <details class="crt-help"><summary>${power(v,7)} mod 13이 왜 ${b}일까요?</summary>
 <p>7 = 4 + 2 + 1로 나눠요. 제곱할 때마다 13으로 나눈 나머지만 남겨요.</p>
 <ol><li>${power(v,2)} mod 13 = ${sq}</li><li>${power(v,4)} mod 13 = ${power(sq,2)} mod 13 = ${four}</li><li>${power(v,7)} mod 13 = (${four} × ${sq} × ${v}) mod 13 = <b>${b}</b></li></ol></details>
 <details class="crt-help"><summary>왜 ${b}에서 시작해 13씩 더할까요?</summary>
 <p>${b}에 13을 몇 번 더해도 13으로 나눈 나머지는 ${b}예요. 그중에서 11로 나눈 나머지가 ${a}인 값을 찾아요.</p>
 <p><b>${ladder}</b></p><p>13을 ${h}번 더했을 때 조건을 만족하므로 h = ${h}예요.</p></details>`;
}

export function crtLesson(index){
 return `<div class="crt-lesson">
 <div class="crt-controls">${crtBoard(index)}</div>
 <details class="crt-help"><summary>왜 103을 10과 12로 나눌까요?</summary>
 <p>밑이 소수 p와 서로소이면 페르마 소정리에 따라 p−1제곱이 1과 합동이에요. 그래서 지수를 p−1로 나눈 나머지만 써요. 11 쪽에서는 103 = 10 × 10 + 3이라서 3, 13 쪽에서는 103 = 12 × 8 + 7이라서 7이에요.</p>
 <p>밑이 그 소수의 배수인 경우에도 여기서는 줄인 지수가 양수라 두 결과 모두 0이에요. 밑은 p, q로 나누고 지수는 p−1, q−1로 나눠요.</p></details>
 <div class="crt-practice"><a class="btn primary" href="#/lab/crt">숫자 가리고 풀기 →</a><a class="text-link" href="#/cram">기말 벼락치기 →</a></div>
 </div>`;
}
export function switchCRT(button){
 const root=button.closest('.crt-controls');
 const index=Number(button.dataset.crt);
 const selector=button.closest('.crt-switch')?'.crt-switch':'.crt-sample';
 const open=[...root.querySelectorAll('details')].map(item=>item.open);
 root.innerHTML=crtBoard(index);
 root.querySelectorAll('details').forEach((item,i)=>item.open=open[i]);
 root.querySelector(selector+' [aria-pressed=true]').focus({preventScroll:true});
}
