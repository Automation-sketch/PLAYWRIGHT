class Carddetails{

    constructor(page){

         this.page = page;
    
         this.cardText = page.locator('text=Credit Card Number');
         this.UsernameText = page.locator('.user__name [type=text]').first();
         this.selectcountry = page.locator('[placeholder="Select Country"]');
         this.dropdown =  page.locator('.ta-results');
         this.placeorderbutton = page.locator('text=Place Order ');
         this.Thanksorder = page.locator('.hero-primary');
         this.myorderbutton =page.locator('[routerlink="/dashboard/myorders"]').first();
    }

    async EnterAddress(Username,cardNumber,expect)
    {

        await expect(this.cardText).toHaveText(cardNumber);
        await this.page.locator('.input').nth(4).fill('230');
        await this.page.locator('.input').nth(5).fill('Clinisys.com');
        await expect(this.UsernameText).toHaveText(Username);
        await this.selectcountry.pressSequentially('ind');

            
        await this.dropdown.waitFor();
        const optionscount =await this.dropdown.locator('button').count();
        for(let i=0;i<optionscount; i++)
        {
            const text =await this.dropdown.locator('button').nth(i).textContent();
            if (text===' India')
            {
            await this.dropdown.locator('button').nth(i).click();
            break;
            }
        }
    }

    async placeorder()
    {
        await this.placeorderbutton.click();
    }

    async ordersummary(expect){
        await expect (this.Thanksorder).toHaveText(' Thankyou for the order. ');
    }


    async MyorderButton()
    {

        await this.myorderbutton.click();
    }
    

}



module.exports = { Carddetails };