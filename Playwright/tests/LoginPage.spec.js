const {test,expect} = require ('@playwright/test');
// import '@playwright/test';

test('Loginpagedemo',async ({page})=>
{


    const Regstrbtn =page.locator('.text-reset');
    const registertext =page.locator('.login-title');
    const firstName=page.locator('#firstName');
    const lastName=page.locator('#lastName');
    const EmailId=page.locator('[type="email"]');
    const MobileNum=page.locator('[formcontrolname="userMobile"]');
    const password =page.locator('#userPassword');
    const confpassword =page.locator('#confirmPassword');
    const submitbtn =page.locator('[type="submit"]');


    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await Regstrbtn.click();
    await expect(registertext).toContainText('Register');
    await firstName.fill('ABCDEFG');
    await lastName.fill('HIJKLMNOP');
    await EmailId.fill('abcdfghijkl@gmail.com');
    await MobileNum.fill('9837465432');
    await page.selectOption('[formcontrolname="occupation"]',{index:2});
    await page.check('input[type="radio"][value=Male]');
    await password.fill('Enjoythe@game1');
    await confpassword.fill('Enjoythe@game1');
    await page.locator('.col-md-1').click();
    await submitbtn.click();

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await EmailId.fill('abcdfghijkl@gmail.com');
    await password.fill('Enjoythe@game1');
    await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');
    await page.locator('.card-body').first().waitFor();
    console.log(await page.locator('.card-body').allTextContents());


}

);


