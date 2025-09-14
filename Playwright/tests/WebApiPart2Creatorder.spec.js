const {test,expect,request} =require('@playwright/test');
const path = require('path');
const LoginPayload ={userEmail: "abcdfghijkl@gmail.com", userPassword: "Enjoythe@game1"};
const OrderPayload={orders: [{country: "Cuba", productOrderedId: "68a961719320a140fe1ca57c"}]};
let token;
let OrderId;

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
//   console.log(LoginResponseJson);
  token=LoginResponseJson.token;
  console.log(token);




// Create order using API calls 

    const OrderResponse= await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
        {
            data:OrderPayload,
            headers:{
            'authorization' :token,
            'content-type' :'application/json'
            },
            ignoreHTTPSErrors:true
        })
        const OrderResponseJson=await OrderResponse.json();
        console.log(OrderResponseJson);
        OrderId = OrderResponseJson.orders[0];


});

test('@API End to end automation test',async({page})=>
{

    const cardNumber ='Credit Card Number'

    
    await page.addInitScript(value=>{
      window.localStorage.setItem('token',value)
     },token);

    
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