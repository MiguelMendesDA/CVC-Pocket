import {test,expect} from '@playwright/test';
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
test('review mode exposes draft topics with their status',async({page})=>{
 await page.goto('/#Manutenção');
 await expect(page.getByRole('button',{name:'Higiene das mãos'})).toBeVisible();
 await page.getByRole('button',{name:'Higiene das mãos'}).click();
 await expect(page.getByText('RASCUNHO · PENDENTE DE REVISÃO CLÍNICA')).toBeVisible();
 await expect(page.getByText('Consulta detalhada e fundamentação')).toBeVisible();
});
