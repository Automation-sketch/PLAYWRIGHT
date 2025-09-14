class DashboardPage{

    constructor(page)
    {
        this.page = page;
        this.product = page.locator('.card-body');
        this.Addcart = page.locator('[routerlink="/dashboard/cart"]');
        this.productText = page.locator("h3:has-text('ADIDAS ORIGINAL')")
        this.checkouttext = page.locator('text=Checkout');
    }

    async DashboardAddTocart(productName){
      console.log(await this.product.allTextContents());
      const count =await this.product.count();
    for(let i=0; i < count; ++i)
    {
    if (await this.product.nth(i).locator('b').textContent() ===productName)
      {
       await this.product.nth(i).locator('text= Add To Cart').click();
        break;
      }

    }

    }


    async AddTocart(){
       await this.Addcart.click();

    }

    async productvisble(expect){
        const bool = this.productText.isVisible();
        await this.page.locator('div li').first().waitFor();
        expect(bool).toBeTruthy();
        
        await this.checkouttext.click();
    }
}



module.exports ={DashboardPage};




    

