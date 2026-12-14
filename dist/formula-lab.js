import {drill} from './practice.js';
import {lessons} from './content.js';
import {current} from './term.js';

import {equation,notation} from './formula-text.js';
const groups = current ? [[8,'RSA 수학'],[9,'공개키 암호'],[10,'전자서명']] : [[9,'공개키 암호'],[10,'전자서명'],[8,'RSA 수학']];
function printExamples(chapter){
  if(!current || chapter===9)return '';
  return `<div class="sheet-examples"><h3>풀이와 서술 예시</h3>${lessons.filter(unit=>unit.chapter===chapter).map(unit=>
    `<div><b>${unit.title}</b>${unit.sections.at(-1).body}</div>`).join('')}</div>`;
}
const link = unit => '#/lab/'+unit.id;

export function formulaLab(id) {
  const all = id === 'all';
  const unit = lessons.find(item=>item.id===id) || lessons[0];
  const ordered=groups.flatMap(([ch])=>lessons.filter(item=>item.chapter===ch));
  const index = ordered.indexOf(unit);
  const next = ordered[(index+1)%ordered.length];
  const prev = ordered[(index+ordered.length-1)%ordered.length];
  const title = all?'전체 공식표':'공식 연습';

  const header = `<div class="page-heading"><h1>${title}</h1>
    <div class="drill-actions">${all?'<a class="btn" href="#/lab">가리고 연습하기</a><button class="btn primary" data-action="print">인쇄</button>':'<a class="btn" href="#/lab/all">전체 공식표 보기 →</a>'}</div></div>`;
  if(all) return header+`<div class="chips sheet-filter" role="group" aria-label="공식 필터">${[[0,'전체'],...groups].map(([ch,name])=>`<button class="chip ${!ch?'active':''}" data-action="sheet" data-id="${ch}" aria-pressed="${!ch}">${name}</button>`).join('')}</div>`+groups.map(([ch,name])=>`<section class="sheet" data-chapter="${ch}"><h2>${ch}장 · ${name}</h2>
    ${lessons.filter(item=>item.chapter===ch).map(item=>`<article class="panel"><div class="section-heading"><h3>${item.title}</h3><a href="${link(item)}" class="text-link">연습 →</a></div>
    <div class="formula-row">${item.steps.map(([label,formula])=>`<div><b>${label}</b>${equation(formula)}</div>`).join('')}</div></article>`).join('')}${printExamples(ch)}</section>`).join('');
  return header+`<section class="panel practice"><div class="drill-top">
    <label><select id="unit-select" aria-label="연습할 항목">${groups.map(([ch,name])=>`<optgroup label="${ch}장 · ${name}">${lessons.filter(item=>item.chapter===ch).map(item=>`<option value="${item.id}" ${unit===item?'selected':''}>${item.title}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <div class="drill-actions"><a class="btn small" aria-label="이전 항목" href="${link(prev)}">←</a><a class="btn small" aria-label="다음 항목" href="${link(next)}">→</a></div></div>
    ${current&&!['signature','forgery'].includes(unit.id)?`<a class="text-link calc-back" href="#/study/${unit.id}">숫자로 따라가는 그림 풀이 →</a>`:''}
    ${current?drill(unit.id):''}
    <div class="section-heading"><div><h2>${unit.title}</h2><p>식이나 핵심 문장을 적고 정답을 확인하세요. 연습 칸은 화면을 나가면 비워집니다.</p></div>
    <button class="btn secondary small" data-action="drill" data-toggle-all>모두 펼치기</button></div>
    <div class="drill-list">${unit.steps.map(([label,formula,detail],i)=>`<article><label for="formula-${i}"><span>0${i+1}</span>${label}</label>
      <textarea id="formula-${i}" rows="2" spellcheck="false" placeholder="식이나 설명을 써 보세요."></textarea>
      <button class="text-link" data-action="drill" aria-controls="solution-${i}" aria-expanded="false">정답 확인 ↓</button>
      <div id="solution-${i}" hidden>${equation(formula)}<p>${notation(detail)}</p></div></article>`).join('')}</div>
    <details class="worked"><summary>예제와 해설</summary>${unit.sections.at(-1).body}</details>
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
    b.textContent=expand?'정답 가리기 ↑':'정답 확인 ↓';
  }
  all.textContent=buttons.every(b=>b.ariaExpanded==='true')?'모두 가리기':'모두 펼치기';
}
