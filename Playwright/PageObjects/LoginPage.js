class LoginPage {


    constructor(page)
    {   
        this.page= page;
        this.password = page.locator('#userPassword')
        this.Username = page.locator('[type="email"]');
        this.signinbutton = page.locator('#login')
    }


    async goTo()
    {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(Username,password)
    {
        await this.Username.fill(Username);
        await this.password.fill(password);
        await this.signinbutton.click();
        await this.page.waitForLoadState('networkidle');
        //  await page.locator('.card-body').first().waitFor();
        
    }

}

module.exports = { LoginPage };