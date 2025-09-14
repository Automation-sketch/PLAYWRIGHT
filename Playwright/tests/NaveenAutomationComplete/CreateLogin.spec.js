const {test,expect}=require ('@playwright/test');



test('NaveenAutomationLabTest',async({browser})=>
{
    const context = await browser.newContext();
    const Page=await context.newPage();



    await  Page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await  Page.locator('a.btn').click();
    await  Page.locator('#input-firstname').fill('Abc');
    await  Page.locator('#input-lastname').fill('def');
    await  Page.locator('[type="email"]').fill('mahammedboxer1@gmail.com');
    await  Page.locator('[placeholder="Telephone"]').fill('9892889340');
    await  Page.locator('#input-password').fill('Enjoylife@1infinite');
    await  Page.locator('#input-confirm').fill('Enjoylife@1infinite');
    await  Page.locator('[type="checkbox"]').check();
    await  Page.locator('[type="submit"]').click();


    await  Page.locator('.list-group-item').first().click();
    

    await Page.locator('#input-email').fill('mahammedboxer1@gmail.com');
    await Page.locator('#input-password').fill('Enjoylife@1infinite');
    await Page.locator('[type="submit"]').click();
    await Page.pause();


});
