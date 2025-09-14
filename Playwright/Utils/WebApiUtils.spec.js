const {test,expect,request} =require('@playwright/test');
const path = require('path');
const {ApiUtils} = require('Utils/ApiUtils');
const LoginPayload ={userEmail: "abcdfghijkl@gmail.com", userPassword: "Enjoythe@game1"};
const OrderPayload={orders: [{country: "Cuba", productOrderedId: "68a961719320a140fe1ca57c"}]};

let response;

test.beforeAll(async ()=>
{

  const apiContext =await request.newContext();
  const apiutils = new ApiUtils(apiContext,LoginPayload);
  response =await apiutils.createOrder(OrderPayload);

});

test('End to end automation test',async({page})=>
{

    const cardNumber ='Credit Card Number'

    
    await page.addInitScript(value=>{
      window.localStorage.setItem('token',value)
     },response.token);

    
    const productName='ADIDAS ORIGINAL';
    const products=page.locator('.card-body');
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.waitForLoadState('networkidle');
    await page.locator('[routerlink="/dashboard/myorders"]').first().click();

    
    // validate the Orders history 
    await expect(page.locator('h1.ng-star-inserted')).toHaveText('Your Orders');
    await page.locator('tbody').waitFor();

    const rows =page.locator('tbody tr');
    const rowscount =await rows.count();
    for(let i=0; i<rowscount; i++)
    {
      const roworderid= await rows.nth(i).locator('th').textContent()
      if (response.OrderId.includes(roworderid)){
        await rows.nth(i).locator('.btn-primary').first().click();
        break;
      }
    }
    const orderiddetails =await page.locator(".col-text").textContent();
    expect(response.OrderId.includes(orderiddetails)).toBeTruthy();

    console.log('order verified suucessfully')
    await page.pause();
});  