import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,blueprint,plans} from '../dist/content.js';
import {questions,byId,selectExam} from '../dist/questions.js';
import {defaults,validateState,newExam,finishExam,STORAGE_KEY} from '../dist/store.js';
import {formulaLab} from '../dist/formula-lab.js';

test('semester lessons, formula sheets, plans and study questions form a closed set',()=>{
  assert.equal(lessons.length,13);
  assert.equal(questions.length,52);
  assert.equal(Object.keys(byId).length,questions.length);
  const units=new Map(lessons.map(l=>[l.id,l]));
  assert.equal(units.size,13);
  const sheet=formulaLab('all');
  for(const lesson of lessons){
    assert.ok([8,9,10].includes(lesson.chapter));
    assert.ok(lesson.steps.length>=3);
    assert.ok(sheet.includes(lesson.title));
    assert.ok(selectExam('topic',lesson.id).length>=blueprint[lesson.id]);
    assert.ok(formulaLab(lesson.id).includes(lesson.title));
  }
  for(const question of questions){
    assert.ok(units.has(question.lesson));
    assert.ok(question.prompt&&question.answer&&question.pitfall&&question.rubric.length>=2);
  }
  for(const plan of Object.values(plans))assert.deepEqual(new Set(plan.flatMap(row=>row.ids)),new Set(units.keys()));
  for(let i=0;i<100;i++){
    const ids=selectExam('full');
    assert.equal(ids.length,21);
    assert.equal(new Set(ids).size,21);
    const chapters=ids.map(id=>units.get(byId[id].lesson).chapter);
    assert.deepEqual([8,9,10].map(ch=>chapters.filter(x=>x===ch).length),[3,12,6]);
    for(const [unit,n] of Object.entries(blueprint))assert.equal(ids.filter(id=>byId[id].lesson===unit).length,n);
  }
});
test('semester records do not accept prior backups',()=>{
  assert.notEqual(STORAGE_KEY,'infosec-study-v1');
  const state=defaults();
  state.history=[finishExam(newExam(selectExam('full'),0,'test'))];
  assert.deepEqual(validateState(state),state);
  assert.throws(()=>validateState({...state,term:'mid'}));
  assert.throws(()=>validateState({...state,term:undefined}));
});
test('worked examples round trip using independent integer calculations',()=>{
  const pow=(x,k,p)=>Number(BigInt(x)**BigInt(k)%BigInt(p));
  assert.equal(pow(3,7,143),42);
  assert.equal(pow(42,103,143),3);
  assert.equal(pow(3,103,143),16);
  assert.equal(pow(16,7,143),3);
  assert.equal(pow(8,4,11),pow(5,3,11));
  assert.equal(6*3%11,7);
  assert.equal(23*9%31,14+7);
  assert.equal(pow(2,7,11),pow(8,8,11)*8%11);
  assert.equal(pow(2,2,23)*pow(18,11-7,23)%23,16);
  assert.equal(pow(2,9,23)*pow(18,10,23)%23%11,8);
  for (const [id,value] of [['rsa-key-key','103'],['knapsack-key','23'],['ecc-double','(8,12)'],['elgamal-pair','(11,2,8)'],['ec-elgamal-point','(24,26)'],['dsa-sign','δ=(5+6×8)×4 mod 11=3']])assert.ok(byId[id].answer.includes(value));
});
test('elliptic curve worked examples use valid points and matching shared values',()=>{
  function curve(p,a,b){
    const mod=x=>(x%p+p)%p;
    function add(P,Q) {
      if(!P || !Q)return P||Q;
      const [x,y]=P,[u,v]=Q;
      for(const [i,j] of [P,Q])assert.equal(mod(j*j-i**3-a*i-b),0);
      if(x===u && mod(y+v)===0)return null;
      const [n,d]=x===u?[3*x*x+a,2*y]:[v-y,u-x];
      const m=Array.from({length:p},(_,k)=>k).find(k=>mod(d*k-n)===0);
      const X=mod(m*m-x-u);
      return [X,mod(m*(x-X)-y)];
    }
    return {add,mul:(n,P)=>Array.from({length:n}).reduce(acc=>add(acc,P),null)};
  }
  const c=curve(67,2,3),G=[2,22];
  const pub=c.mul(4,G),first=c.mul(2,G),shared=c.mul(4,first);
  assert.deepEqual(pub,[13,45]);assert.deepEqual(first,[35,1]);
  assert.deepEqual(shared,c.mul(2,pub));assert.deepEqual(shared,[23,25]);
  assert.deepEqual(c.add([24,26],shared),[21,44]);
  assert.deepEqual(c.add([21,44],[23,42]),[24,26]);
  const d=curve(17,2,2),A=[5,1],B=d.mul(3,A);
  assert.deepEqual(d.mul(19,A),null);
  assert.deepEqual(d.add(d.mul(15,A),d.mul(2,B)),[6,3]);
});
test('inequalities are escaped in notes and formulas',()=>{
  assert.match(lessons.find(l=>l.id==='dsa').sections[0].body,/1≤x&lt;q/);
  assert.match(formulaLab('all'),/g<sup>δ<\/sup>/);
});
