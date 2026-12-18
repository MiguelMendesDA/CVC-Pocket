import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const records=JSON.parse(readFileSync(new URL('../src/data/content.json',import.meta.url),'utf8'));
test('navigation, theme persistence and empty search',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'Cuidado seguro começa em cada acesso.'})).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Manutenção',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Manutenção',exact:true})).toBeVisible();
 await page.getByPlaceholder('Pesquisar tema, procedimento ou dispositivo').fill('teste');
 await expect(page.getByRole('heading',{name:'Sem resultados'})).toBeVisible();
 await page.getByRole('button',{name:'Alternar tema'}).click();await page.reload();
 await expect(page.locator('main')).toHaveClass('app dark');
});
test('service worker supports offline reload',async({page,context})=>{
 await page.goto('/');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await page.reload();
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 await context.setOffline(true);await page.reload();
 await expect(page.getByRole('heading',{name:'Cuidado seguro começa em cada acesso.'})).toBeVisible();
});
test('mobile layout fits viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
test('mobile menu has readable labels and closes after navigation and Escape',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 const menu=page.locator('.mobile-menu');
 await menu.locator('summary').click();
 const target=page.getByRole('navigation',{name:'Navegação móvel'}).getByRole('button',{name:'Conhecer os acessos',exact:true});
 await expect(target).toBeVisible();expect(await target.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(14);
 await target.click();await expect(page.getByRole('heading',{name:'Conhecer os acessos',exact:true})).toBeVisible();
 await expect(menu).not.toHaveAttribute('open','');
 await menu.locator('summary').click();await page.keyboard.press('Escape');await expect(menu).not.toHaveAttribute('open','');
 await expect(menu.locator('summary')).toBeFocused();
 await page.evaluate(()=>document.fonts.ready);
 expect(await page.evaluate(()=>document.fonts.check('16px "Inter Variable"'))).toBe(true);
});
test('educational mode exposes all topics with content',async({page})=>{
 await page.goto('/#Manutenção');
 const hygiene=page.locator('button.card').filter({hasText:'Higiene das mãos'}).first();
 await expect(hygiene).toBeVisible();
 await hygiene.click();
 await expect(page.locator('.topic-reading').getByText(/Agrupar tarefas/)).toBeVisible();
 await expect(page.locator('.topic-dialog')).toBeVisible();
 await expect(page.getByRole('button',{name:'Abrir numa nova aba'})).toHaveCount(0);
 await page.getByRole('button',{name:'Fechar'}).click();
 await expect(page.locator('.topic-dialog')).not.toBeVisible();
});
test('approved version contains every topic with explicit audience',async({page})=>{
 await page.goto('/');
 await expect(page.getByText('Enfermagem em pediatria oncológica',{exact:true})).toBeVisible();
 await expect(page.getByText(/rascunho|pendente de revisão clínica/i)).toHaveCount(0);
 expect(records).toHaveLength(83);
 expect(records.every((record:{details:string[];clinicalApproval:{reviewer:string;date:string;version:string}|null;publication:boolean;validation:string;version:string})=>record.details.length>=3&&!!record.clinicalApproval?.reviewer&&!!record.clinicalApproval?.date&&record.clinicalApproval.version===record.version&&record.publication===true&&record.validation==='revisto-clinicamente'&&record.version==='1.2.0')).toBe(true);
 await expect(page.getByRole('navigation').getByRole('button',{name:'Formação',exact:true})).toHaveCount(0);
});
test('all 83 chapters render their specific text and references',async({page})=>{
 test.setTimeout(120000);
 for(const record of records){
  await page.goto('/?section='+encodeURIComponent(record.category)+'&topic='+record.id);
  const article=page.locator('.topic-content');
  await expect(article.getByRole('heading',{name:record.title,exact:true})).toBeVisible();
  const firstBody=record.details[0].split(' — ').slice(1).join(' — ')||record.details[0];
  await expect(article.locator('.topic-reading p').first()).toContainText(firstBody.slice(1));
  await article.locator('.topic-references summary').click();
  expect(await article.locator('a').count()).toBe(record.references.length);
  await expect(article).not.toContainText(/manual fornecido|de acordo com o fabricante|texto ainda por redigir/i);
 }
});
test('changing section closes a topic carried in the URL',async({page})=>{
 await page.goto('/?section=Conhecer%20os%20acessos&topic=A-12');
 await expect(page.locator('.topic-dialog')).toBeVisible();
 await page.getByRole('navigation').getByRole('button',{name:'Manutenção',exact:true}).click();
 await expect(page.locator('.topic-dialog')).not.toBeVisible();
 await page.locator('button.card').filter({hasText:'Higiene das mãos'}).first().click();
 await expect(page.locator('.topic-content h2')).toHaveText('Higiene das mãos');
});
