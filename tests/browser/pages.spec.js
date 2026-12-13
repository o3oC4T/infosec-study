import {test,expect} from '@playwright/test';

test('the release entry uses fresh paths for all learning resources and keeps earlier progress',async({page})=>{
  test.skip(process.env.SERVE_PAGES!=='1','Checks the GitHub Pages build');
  const loads=[];
  page.on('request',r=>{
    if(['stylesheet','script','fetch'].includes(r.resourceType()))loads.push(new URL(r.url()).pathname);
  });
  await page.goto('/?term=previous#/home');
  await expect(page.locator('.unit-line')).toHaveCount(13);
  await page.locator('.lesson-card[href="#/study/elgamal"]').click();
  await expect(page.locator('h1')).toContainText('ElGamal');
  const saved=await page.evaluate(()=>localStorage.getItem('infosec-study-semester-v1'));
  expect(JSON.parse(saved).lastLesson).toBe('elgamal');
  for(const url of ['/final-15/#/home','/?v=5ca0a30#/home']){
    await page.goto(url);
    await expect(page.locator('.unit-line')).toHaveCount(15);
    await expect(page.locator('.focus-links')).toBeVisible();
    await page.locator('nav a[href="#/final"]').click();
    await expect(page.locator('.summary-item')).toHaveCount(15);
    await page.locator('.term-picker a').first().click();
    await expect(page.locator('.course-heading')).toContainText('중간고사');
    await page.locator('.term-picker a').last().click();
    await expect(page.locator('.unit-line')).toHaveCount(15);
    expect(await page.evaluate(()=>localStorage.getItem('infosec-study-semester-v1'))).toBe(saved);
  }
  const entry=loads.find(path=>path.endsWith('/app.js'));
  expect(entry).toMatch(/^\/assets\/[a-f0-9]{16}\/app\.js$/);
  const folder=entry.slice(0,-'app.js'.length);
  for(const path of loads)expect(path.startsWith(folder),path).toBeTruthy();
  for(const file of ['semester.js','semester-questions.js','final.json','layout.css'])expect(loads).toContain(folder+file);
});
