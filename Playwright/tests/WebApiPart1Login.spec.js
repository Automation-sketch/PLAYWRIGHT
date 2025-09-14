const {test,expect,request} =require('@playwright/test');
const path = require('path');
const LoginPayload ={userEmail: "abcdfghijkl@gmail.com", userPassword: "Enjoythe@game1"}
let token;

test.beforeAll(async ()=>
{

  const apiContext =await request.newContext();
  const LoginResponse=await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
  {
    data: LoginPayload,
    ignoreHTTPSErrors :true
  })

  expect( LoginResponse.ok()).toBeTruthy();
  const LoginResponseJson=await LoginResponse.json();
  console.log(LoginResponseJson);
  token=LoginResponseJson.token;
  console.log(token);
});




test('@API End to end automation test',async({page})=>
{

    // const email='abcdfghijkl@gmail.com'
    const cardNumber ='Credit Card Number'
    // const EmailId=page.locator('[type="email"]');
    // const password =page.locator('#userPassword');
    
    await page.addInitScript(value=>{
      window.localStorage.setItem('token',value)
     },token);

    
    const productName='ADIDAS ORIGINAL';
    const products=page.locator('.card-body');
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.waitForLoadState('networkidle');
    console.log(await page.locator('.card-body').allTextContents());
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
  
  //  await expect(page.locator('.user__name [type=text]').first()).toHaveText(email);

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
    await page.pause();
});  