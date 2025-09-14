const {test,expect,request} =require('@playwright/test');
const path = require('path');
const {ApiUtils} = require ('../Utils/ApiUtils');
const LoginPayload ={userEmail: "abcdfghijkl@gmail.com", userPassword: "Enjoythe@game1"};
const OrderPayload={orders: [{country: "Cuba", productOrderedId: "68a961719320a140fe1ca57c"}]};
const Fakeresponsepayload ={data:[],message:"No Orders"};

let response;
let apiContext;
test.beforeAll(async ()=>
{

  apiContext =await request.newContext({ignoreHTTPSErrors:true})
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

    page.on('request',request=>console.log(request.url()));
    page.on('response',response=>console.log(response.url(),response.status()));


    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.waitForLoadState('networkidle');

    //  Abort
    //  page.route('**/*.{jpeg,png,jpg}',route=>route.abort());

// Fullfill
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',


    // Intercept response and mock the orders API response
    async route=>
    {
        
        const response = await apiContext.fetch(route.request());    // fetching api calls using request
        let body =JSON.stringify(Fakeresponsepayload);              // took from Empty request payload
        route.fulfill(                              // Existing body will be fullfilled to overide we need to provide the Empty body and resposne as in next line
        {
            response,
            body,
            // Intercepting the response : Api response >>>  Fake the reponse using playwright(Hijack the response)  >>> browser >>> data render on screen
        })
    }
);
    await page.locator('[routerlink="/dashboard/myorders"]').first().click();
    // await page.pause();
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
    console.log(await page.locator('.mt-4').textContent());
    
});  