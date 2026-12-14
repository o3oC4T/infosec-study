import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,blueprint,plans} from '../dist/content.js';
import {questions,byId,selectExam} from '../dist/questions.js';
import {defaults,validateState,newExam,finishExam,STORAGE_KEY} from '../dist/store.js';
import {formulaLab} from '../dist/formula-lab.js';

test('semester lessons, formula sheets, plans and study questions form a closed set',()=>{
  assert.equal(lessons.length,15);
  assert.equal(questions.length,63);
  assert.equal(Object.keys(byId).length,questions.length);
  const units=new Map(lessons.map(l=>[l.id,l]));
  assert.equal(units.size,15);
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
    assert.equal(new Set(ids.map(id=>byId[id].slot)).size,21);
    const chapters=ids.map(id=>units.get(byId[id].lesson).chapter);
    assert.deepEqual([8,9,10].map(ch=>chapters.filter(x=>x===ch).length),[5,10,6]);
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
  assert.equal(pow(19,6,23),pow(8,15,23));
  assert.equal(pow(19,6,23),2);
  assert.equal(pow(17,4,23),pow(4,7,23));
  assert.equal(pow(17,4,23),8);
  assert.equal(pow(3,26,113),pow(69,17,113)*pow(17,64,113)%113);
  for(const [id,value] of [['rsa-1','103'],['bag-1','23'],['curve-double-1','(8,12)'],['pair-1','(11,2,8)'],['points-1','(24,26)'],['el-signature-2','19']])assert.ok(byId[id].answer.includes(value));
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
  const d=curve(13,1,1),A=[4,2],B=[10,6];
  assert.deepEqual(d.add(A,B),[11,2]);
  assert.deepEqual(d.mul(2,A),[8,1]);
  assert.deepEqual(d.add(d.mul(2,A),B),[11,11]);
});
test('inequalities are escaped in notes and formulas',()=>{
  assert.match(lessons.find(l=>l.id==='rsa-key').sections[0].body,/1&lt;e&lt;φ/);
  assert.match(formulaLab('all'),/γ<sup>δ<\/sup>/);
});
test('the final review follows the same lessons and distribution with its own 21 prompts',()=>{
  const exam=JSON.parse(readFileSync(new URL('../dist/final.json',import.meta.url)));
  assert.deepEqual(exam.scope,lessons.map(({id,title,chapter,steps,summary})=>({
    id,title:chapter+'장 · '+title,points:[...steps.map(([label,formula])=>label+'  ·  '+formula),summary]
  })));
  assert.equal(exam.questions.length,21);
  for(const [unit,n] of Object.entries(blueprint))assert.equal(exam.questions.filter(q=>q.topic===unit).length,n);
  assert.equal(new Set([...questions,...exam.questions].map(q=>q.prompt)).size,84);
  const modPow=(a,e,p)=>Number(BigInt(a)**BigInt(e)%BigInt(p));
  for(const [topic,a,e,p,result] of [['crt',98,103,143,32],['rsa-sign',17,103,143,95],['el-sign',5,6,23,8],['elgamal',5,5,23,20]]){
    assert.equal(modPow(a,e,p),result);
    assert.ok(exam.questions.find(q=>q.topic===topic).answer.includes(String(result)));
  }
  assert.equal(modPow(95,7,143),17);
  assert.equal(modPow(8,20,23)*modPow(20,8,23)%23,8);
});

test('cram review covers the fixed final once, with links to the matching lessons',async()=>{
 const {rounds}=await import('../dist/cram.js');
 const exam=JSON.parse(readFileSync(new URL('../dist/final.json',import.meta.url)));
 const rows=rounds.flatMap(round=>round[3]);
 assert.deepEqual(rounds.map(r=>r[3].length),[7,7,7]);
 assert.equal(new Set(rows.map(row=>row[0])).size,21);
 for(const [number,topic,...body] of rows){
  assert.equal(topic,exam.questions[number-1].topic);
  assert.equal(body.length,5);
  assert.ok(body.every(field=>field.trim()));
 }
});
test('CRT diagrams reconstruct both residues and verify with the public exponent',async()=>{
 const {solveCRT}=await import('../dist/crt.js');
 for(const [i,result] of [84,16,32,95].entries()){
  const {x,y,a,b,h}=solveCRT(i);
  assert.equal(y,result);
  assert.equal(y%11,a);assert.equal(y%13,b);
  assert.equal(y,b+13*h);
  assert.equal(Number(BigInt(y)**7n%143n),x);
 }
});
test('worked diagrams match final practice results and render every calculation topic',async()=>{
 const {worked}=await import('../dist/worked.js');
 for(const lesson of lessons.filter(l=>l.tag.endsWith('계산')&&l.id!=='crt'))assert.ok(worked(lesson.id));
 for(const [id,i,answer] of [['number',1,'192'],['number',2,'5⁴⁹ mod 72 = 5'],['prime',1,'20회와 10회'],['knapsack',1,'s = 40'],['rsa-key',1,'3 → 31 → 3'],['dh',1,'Z = 8'],['elgamal',2,'4 × 13 mod 23 = 6'],['ecc',0,'2P = (8, 1)'],['ec-elgamal',1,'P = (8, 1)'],['rsa-sign',1,'95⁷ mod 143 = 17'],['el-sign',1,'(20, 8)']]){
  assert.ok(worked(id,i).includes(answer),id);
 }
});

test('every written final prompt has a short guide in the cram view',async()=>{
 const {guides}=await import('../dist/quick-steps.js');
 const {questions}=JSON.parse(readFileSync(new URL('../dist/final.json',import.meta.url)));
 assert.equal(Object.keys(guides).length,questions.length);
 for(const [i,question] of questions.entries()){
  const [title,cue,...steps]=guides[i+1];
  assert.equal(question.id,'review-'+String(i+1).padStart(2,'0'));
  assert.ok(title&&cue);
  assert.equal(steps.length,2);
  for(const step of steps)assert.ok(step.length>=2&&step.every(s=>s.trim()));
 }
});
