import {test,expect} from '@playwright/test';

const key='infosec-semester-final-progress-v3';

test('the final review and all 21 questions are public, with local resume, grading and restart',async({page})=>{
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/#/final');
  await expect(page.locator('h1')).toHaveText('최종 준비실');
  await expect(page.locator('input[type=password]')).toHaveCount(0);
  await expect(page.locator('.summary-item')).toHaveCount(15);
  await page.getByRole('button',{name:'공식 모두 펼치기'}).click();
  await expect(page.locator('.summary-steps:visible')).toHaveCount(15);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  await page.getByRole('button',{name:'공식 모두 접기'}).click();
  await expect(page.locator('.summary-steps:visible')).toHaveCount(0);
  await page.locator('#final-duration').selectOption('0');
  await page.getByRole('button',{name:'최종 모의고사 시작'}).click();
  await expect(page.locator('.final-question-grid button')).toHaveCount(21);
  await expect(page.locator('#final-timer')).toHaveText('시간 제한 없음');
  await expect(page.locator('.model-answer')).toHaveCount(0);
  await page.locator('#final-answer').fill('복원할 답안');
  await page.reload();
  await expect(page.locator('#final-answer')).toHaveValue('복원할 답안');
  await page.getByRole('link',{name:'저장하고 나가기'}).click();
  await page.getByRole('link',{name:'이어서 풀기'}).click();
  await expect(page.locator('#final-answer')).toHaveValue('복원할 답안');
  await page.getByRole('button',{name:'최종 답안 제출하기'}).click();
  await page.getByRole('button',{name:'제출하고 채점하기'}).click();
  await expect(page.locator('.final-graded')).toHaveCount(21);
  await page.locator('.final-graded').first().getByRole('button',{name:'모든 기준 충족'}).click();
  await page.reload();
  await expect(page.locator('#final-score')).toContainText('21 / 21문항');
  await page.getByRole('button',{name:'같은 21문항 다시 풀기'}).click();
  await page.locator('#final-dialog').getByRole('button',{name:'다시 풀기'}).click();
  await expect(page.locator('#final-start-form')).toBeVisible();
  await page.reload();
  await expect(page.locator('#final-start-form button')).toBeEnabled();
  expect(errors).toEqual([]);
});
test('public summary deep link, expired timer and independent midterm lock',async({page})=>{
  await page.goto('/#/final/summary');
  await expect(page.locator('.summary-item')).toHaveCount(15);
  await page.getByRole('button',{name:'최종 모의고사 시작'}).click();
  await page.locator('#final-answer').fill('종료 전 답안');
  await page.evaluate(k=>{
    const data=JSON.parse(localStorage.getItem(k));
    data.deadline=Date.now()-1;
    localStorage.setItem(k,JSON.stringify(data));
  },key);
  await page.reload();
  await expect(page.locator('#final-score')).toContainText('시간 종료로 자동 제출');
  await expect(page.locator('.submitted-answer').first()).toContainText('종료 전 답안');
  await page.goto('/?term=mid#/final');
  await expect(page.locator('#final-password')).toBeVisible();
  await expect(page.locator('.submitted-answer')).toHaveCount(0);
});
test('home shortcuts open the printable chapter sheet, practice and quick exam directly',async({page})=>{
  await page.goto('/');
  await expect(page.locator('nav a')).toHaveCount(5);
  await page.locator('.shortcut[href="#/lab/all"]').click();
  await page.locator('[data-action=sheet][data-id="10"]').click();
  await expect(page.locator('.sheet:visible')).toHaveCount(1);
  await expect(page.locator('.sheet:visible')).toHaveAttribute('data-chapter','10');
  await page.locator('nav a[href="#/home"]').click();
  await page.locator('a[href="#/lab/oaep"]').click();
  await expect(page.locator('#unit-select')).toHaveValue('oaep');
  await page.locator('nav a[href="#/home"]').click();
  await page.locator('.shortcut[data-action=quick]').click();
  await expect(page.locator('.question-grid button')).toHaveCount(5);
  await page.locator('#answer-input').fill('답안');
  await page.locator('nav a[href="#/home"]').click();
  await page.locator('.shortcut[href="#/exam"]').click();
  await expect(page.locator('#answer-input')).toHaveValue('답안');
});

test('only a saved legacy attempt offers optional import, without gating public material',async({page})=>{
  const {createAttempt}=await import('../../dist/final-model.js');
  const {encryptProgress}=await import('../../dist/final-vault.js');
  const legacy='infosec-semester-final-progress-v1';
  const password='test-only-import';
  await page.goto('/?term=previous#/final');
  const content=await (await page.request.get('/previous/final.json')).json();
  const attempt=createAttempt(content,0);
  attempt.answers[0]='이전 기록';
  // Derivation parameters from the retired public envelope, with a synthetic password.
  const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
  const testKey=await crypto.subtle.deriveKey({
    name:'PBKDF2',hash:'SHA-256',salt:Buffer.from('KAQBYkFloNSkmLzkK0AarA==','base64'),iterations:600000
  },material,{name:'AES-GCM',length:256},false,['encrypt']);
  const record=JSON.stringify(await encryptProgress(attempt,testKey,content.revision));
  await page.evaluate(([k,value])=>localStorage.setItem(k,value),[legacy,record]);
  await page.reload();
  await expect(page.locator('.summary-item')).toHaveCount(13);
  await expect(page.locator('#final-start-form button')).toBeEnabled();
  await expect(page.locator('input[type=password]')).toBeHidden();
  await page.locator('.legacy-record summary').click();
  await page.locator('#restore-form input').fill(password);
  await page.locator('#restore-form button').click();
  await expect(page.locator('#final-answer')).toHaveValue('이전 기록');
  await page.reload();
  await expect(page.locator('#final-answer')).toHaveValue('이전 기록');
  expect(await page.evaluate(k=>localStorage.getItem(k),legacy)).toBe(record);
});
