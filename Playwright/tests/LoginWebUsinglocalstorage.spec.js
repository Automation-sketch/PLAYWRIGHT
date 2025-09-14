const {test,expect} =require('@playwright/test');
const path = require('path');
const { title } = require('process');

let webContext;

test.beforeAll(async({browser})=>
{
    const context = await browser.newContext()
    const page = await context.newPage();


    const EmailId=page.locator('[type="email"]');
    const password =page.locator('#userPassword');


    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await EmailId.fill('abcdfghijkl@gmail.com');
    await password.fill('Enjoythe@game1');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');


    await context.storageState({path:'state.json'});
    webContext = await  browser.newContext({storageState:'state.json'});

})


test('End to end automation tes',async()=>
{

    const email='abcdfghijkl@gmail.com'
    const cardNumber ='Credit Card Number'
    const productName='ADIDAS ORIGINAL';

    const page= await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const products=page.locator('.card-body');
    console.log(await page.locator('.card-body').allTextContents());
    console.log(title)
    const count =await products.count();
    for(let i=0; i < count; ++i)
    {
    if (await products.nth(i).locator('b').textContent() ===productName)
      {
       await products.nth(i).locator('text= Add To Cart').click();
        break;
      }

    }
    await page.locator('[routerlink="/dashboard/cart"]').click();
    const bool =page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    await page.locator('div li').first().waitFor();
    expect(bool).toBeTruthy();
    
    // await page.locator('text=Checkout').isVisible();
    await page.locator('text=Checkout').click();
    

    // card details

    await expect(page.locator('text=Credit Card Number')).toHaveText(cardNumber);
    await page.locator('.input').nth(4).fill('230');
    await page.locator('.input').nth(5).fill('Clinisys.com');
  
   await expect(page.locator('.user__name [type=text]').first()).toHaveText(email);

    await page.locator('[placeholder="Select Country"]').pressSequentially('ind');
    const dropdown= page.locator('.ta-results');
    await dropdown.waitFor();
    const optionscount =await dropdown.locator('button').count();
    for(let i=0;i<optionscount; i++)
    {
      const text =await dropdown.locator('button').nth(i).textContent();
      if (text===' India'){
        await dropdown.locator('button').nth(i).click();
        break;
      }
    }
    await page.locator('text=Place Order ').click();

    await expect (page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    const OrderId = await page.locator('.box .em-spacer-1').last().textContent();
    console.log('Your order id is :',OrderId);

    await page.locator('[routerlink="/dashboard/myorders"]').first().click();

    
    // validate the Orders history 
    await expect(page.locator('h1.ng-star-inserted')).toHaveText('Your Orders');
    await page.locator('tbody').waitFor();

    const rows =page.locator('tbody tr');
    const rowscount =await rows.count();
    for(let i=0; i<rowscount; i++)
    {
      const roworderid= await rows.nth(i).locator('th').textContent()
      if (OrderId.includes(roworderid)){
        await rows.nth(i).locator('.btn-primary').first().click();
        break;
      }
    }
    const orderiddetails =await page.locator(".col-text").textContent();
    expect(OrderId.includes(orderiddetails)).toBeTruthy();

    console.log('order verified suucessfully')
    
});  




test('Second test',async()=>
{

    const email='abcdfghijkl@gmail.com'
    const cardNumber ='Credit Card Number'
    const productName='ADIDAS ORIGINAL';

    const page= await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const products=page.locator('.card-body');
    console.log(await page.locator('.card-body').allTextContents());
    console.log(title);


});