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
