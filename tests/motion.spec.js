const {test,expect}=require('@playwright/test');
test.use({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
test('first Design entrance, sequence and revisit',async({page})=>{
 await page.goto('/design/');
 await expect(page.locator('html')).toHaveClass(/js-type/);
 await expect(page.locator('.navbar')).not.toHaveClass(/navbar--static/);
 await expect(page.locator('.hero__display .c.on').first()).toBeVisible({timeout:6000});
 await expect(page.locator('#since')).toHaveClass(/is-writing/,{timeout:15000});
 await expect(page.locator('html')).toHaveClass(/hero-done/,{timeout:15000});
 await expect(page.locator('.footer')).not.toHaveClass(/footer--in|footer--pre/);
 await page.locator('.home-cards .reveal').first().scrollIntoViewIfNeeded();
 await expect(page.locator('.home-cards .reveal').first()).toHaveClass(/is-in/,{timeout:6000});
 await page.reload();
 await expect(page.locator('.navbar')).toHaveClass(/navbar--static/);
 await expect(page.locator('html')).not.toHaveClass(/js-type/);
 await expect(page.locator('.hero__display')).toBeVisible();
 await page.goto('/en/design/');
 await expect(page.locator('.navbar')).toHaveClass(/navbar--static/);
});
test('reduced motion shows all content',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/design/');
 await expect(page.locator('.navbar')).toHaveClass(/navbar--static/);
 await expect(page.locator('.hero__display')).toBeVisible();
 await expect(page.locator('.home-cards .reveal').first()).toBeVisible();
});
test('direct case entry and subsequent navigation',async({page})=>{
 await page.goto('/design/trabalhos/hotmart/');
 await expect(page.locator('.navbar')).not.toHaveClass(/navbar--static/);
 await expect.poll(()=>page.evaluate(()=>RLMotion.seen('navbar:design')),{timeout:6000}).toBe(true);
 await page.goto('/design/trabalhos/devopness/');
 await expect(page.locator('.navbar')).toHaveClass(/navbar--static/);
});
