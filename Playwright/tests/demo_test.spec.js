const {test,expect} =require ('@playwright/test');
const { text } = require('stream/consumers');



test('@Web First playwright test', async({browser}) =>
{

   const context=await browser.newContext();
   const Page=await context.newPage();
   await Page.goto('https://clinisys.officialbrand.store/');
   console.log(await Page.title());
   await expect(Page).toHaveTitle('Clinisys Officialbrand Store')
   await Page.close();

});


test('@WebSecond test', async({page}) =>
{

   const UserName=page.locator('#username');
   const Signup =page.locator('#signInBtn');
   const Password =page.locator('[type=password]');
   const Namesofproducts = page.locator('.card-body a');

   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
// get the title and add the assertion
   console.log(await page.title());
   await page.locator('#username').fill("Clinisys.com");
   await page.locator('[type=password]').fill('learn');
   await page.locator('#signInBtn').click();
   console.log( await page.locator('[style*=block]').textContent());
   await expect( page.locator('[style*=block]')).toContainText('Incorrect');

   await UserName.fill("");
   await UserName.fill("rahulshettyacademy");
   await Password.fill('');
   await Password.fill('learning')
   await Signup.click();
//   console.log( await page.locator('.card-body a').first().textContent());
//   console.log( await page.locator('.card-body a').nth(1).textContent());
  console.log(await Namesofproducts.allTextContents());
  
});







// How to handle the child windows and Tab

test('child browse handle',async ({browser})=>
{
const context =await browser.newContext();
const page = await context.newPage();
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const doc=page.locator('.blinkingText');

const [newpage] =await Promise.all([
   context.waitForEvent('page'),
   doc.click(),
])
    const text =await newpage.locator('.red').textContent();
    console.log(text);

});
