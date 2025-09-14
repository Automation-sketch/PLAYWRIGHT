const {test,expect}= require('@playwright/test');


test.only('Hidden screen validation, Screenshor and Visual test',async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    
// How to validate the hidden elements 
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#displayed-text').screenshot({path:'partialscreenshot.png'});
    await page.locator('#hide-textbox').click();
    
    // await page.screenshot({path:'screenshot.png'})
    await expect(page.locator('#displayed-text')).toBeHidden();


// How to validate the java alerts and Hoverover elements 
// await page.pause();
page.on('dialog',dialog => dialog.accept());
await page.locator('#confirmbtn').click();
await page.locator('#mousehover').hover();
// How to handle the iframes, splitting  in playwright and
const iframelocator=page.frameLocator('#courses-iframe'); 
await iframelocator.locator('li a.new-navbar-highlighter').first().click();
const textcheck=await iframelocator.locator('.text h2').textContent();
console.log( textcheck.split(' ')[1]);

});


test.only('Visual test',async({page})=>{


    await page.goto('https://google.com');
    expect(await page.screenshot()).toMatchSnapshot('frontpage.png');
})