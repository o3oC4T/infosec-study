import {lessons} from './semester.js';

import {equation,plain} from './formula-text.js';
const groups = [[9,'공개키 암호'],[10,'전자서명'],[8,'RSA 수학']];
const link = unit => '#/lab/'+unit.id;

export function formulaLab(id) {
  const all = id === 'all';
  const unit = lessons.find(item=>item.id===id) || lessons[0];
  const index = lessons.indexOf(unit);
  const next = lessons[(index+1)%lessons.length];
  const prev = lessons[(index+lessons.length-1)%lessons.length];
  const title = all?'공식 한눈에 보기':'공식 연습실';
  const description = all?'각 방식에서 쓰는 키와 연산 순서를 비교해 보세요.':'먼저 식을 적고 단계별로 정답을 펼쳐 보세요. 연습 칸은 화면을 떠나면 비워집니다.';
  const header = `<div class="page-heading"><div><div class="eyebrow">FORMULA LAB · 8–10장</div><h1>${title}</h1><p>${description}</p></div>
    <div class="drill-actions">${all?'<a class="btn" href="#/lab">가리고 연습하기</a><button class="btn primary" data-action="print">인쇄</button>':'<a class="btn" href="#/lab/all">전체 공식표 보기 →</a>'}</div></div>`;
  if(all) return header+groups.map(([ch,name])=>`<section class="sheet"><h2>${ch}장 · ${name}</h2>
    ${lessons.filter(item=>item.chapter===ch).map(item=>`<article class="panel"><div class="section-heading"><h3>${item.title}</h3><a href="${link(item)}" class="text-link">연습 →</a></div>
    <div class="formula-row">${item.steps.map(([label,formula])=>`<div><b>${label}</b>${equation(formula)}</div>`).join('')}</div></article>`).join('')}</section>`).join('');
  return header+`<section class="panel practice"><div class="drill-top">
    <label>연습할 항목<select id="unit-select">${groups.map(([ch,name])=>`<optgroup label="${ch}장 · ${name}">${lessons.filter(item=>item.chapter===ch).map(item=>`<option value="${item.id}" ${unit===item?'selected':''}>${item.title}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <div class="drill-actions"><a class="btn small" href="${link(prev)}">← 이전</a><a class="btn small" href="${link(next)}">다음 항목 →</a></div></div>
    <div class="section-heading"><div><span class="badge">${unit.tag}</span><h2>${unit.title}</h2><p>${unit.subtitle}</p></div>
    <button class="btn secondary small" data-action="drill" data-toggle-all>모두 펼치기</button></div>
    <div class="drill-list">${unit.steps.map(([label,formula,detail],i)=>`<article><label for="formula-${i}"><span>0${i+1}</span>${label}</label>
      <textarea id="formula-${i}" rows="2" spellcheck="false" placeholder="기억나는 식과 조건을 써 보세요."></textarea>
      <button class="text-link" data-action="drill" aria-controls="solution-${i}" aria-expanded="false">공식 확인 ↓</button>
      <div id="solution-${i}" hidden>${equation(formula)}<p>${plain(detail)}</p></div></article>`).join('')}</div>
    <details class="worked"><summary>계산 예시와 해설</summary>${unit.sections.at(-1).body}</details>
    <div class="drill-bottom"><a class="text-link" href="#/study/${unit.id}">관련 개념 보기 →</a><button class="btn primary" data-action="topic-exam" data-id="${unit.id}">이 단원 문제 풀기 →</button></div>
    </section>`;
}
export function handleDrill(button) {
  const root=button.closest('.practice');
  const all=root.querySelector('[data-toggle-all]');
  const buttons=[...root.querySelectorAll('[aria-controls]')];
  const expand=button===all ? buttons.some(b=>b.ariaExpanded==='false') : button.ariaExpanded==='false';
  for (const b of buttons) {
    if(button!==all && b!==button) continue;
    root.querySelector('#'+b.getAttribute('aria-controls')).hidden=!expand;
    b.setAttribute('aria-expanded',String(expand));
    b.textContent=expand?'공식 가리기 ↑':'공식 확인 ↓';
  }
  all.textContent=buttons.every(b=>b.ariaExpanded==='true')?'모두 가리기':'모두 펼치기';
}
