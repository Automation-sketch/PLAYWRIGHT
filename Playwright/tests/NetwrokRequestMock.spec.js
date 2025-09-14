const { test,expect} = require('@playwright/test');



test('Request Mock with Api', async ({page}) => 
    {


    const EmailId=page.locator('[type="email"]');
    const password =page.locator('#userPassword');


    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await EmailId.fill('abcdfghijkl@gmail.com');
    await password.fill('Enjoythe@game1');
    await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');
    await page.locator('.card-body').first().waitFor();
    console.log(await page.locator('.card-body').allTextContents());

    await page.locator('[routerlink="/dashboard/myorders"]').first().click();

    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',

        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }))
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
    // await page.pause()

});

