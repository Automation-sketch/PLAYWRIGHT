const {test,expect,request}=require('@playwright/test');
const LoginPayload={email:"abcdefg@getMaxListeners.com",password:"Enjoylife@1infinite"}


let token;

test.beforeAll(async()=>
{
    
    
    const ApiContext= await request.newContext({ignoreHTTPSErrors:true})
    const LoginResponse =await ApiContext.post('https://naveenautomationlabs.com/opencart/index.php?route=account/login',
    {
        data:LoginPayload
    })
    expect(LoginResponse.ok()).toBeTruthy();
    const LoginResponseJosn=await LoginResponse.json();
    const LoginResponsetoken= LoginResponseJosn.token;
    console.log(LoginResponsetoken);

});

test('webApiAddToCart',async({page})=>

{
    page.addInitScript(value=>{
        window.localStorage.setItem('token',value)

    },token);

    const items =page.locator('ul.nav li.dropdown a.dropdown-toggle');
    const count =await items.count();
    for(let i=0; i<count;i++){
        const Name=await items.nth(i).textContent()
        console.log(Name)
        if(Name=== 'Components'){
            await items.nth(i).click();
            break;
        }
    }

    await page.locator('//*[@id="menu"]/div[2]/ul/li[3]/div/div/ul/li[2]').click();
    const monitor=expect(page.locator('#content h2').first()).toBeVisible();

    await page.locator('text=test 1 (0)').click();
    const testtext= expect(page.locator('h2')).toBeVisible();
    await page.locator('text=Continue').click();

    expect(page.locator('text=Featured')).toBeVisible();

    // Featured products
    const pricevalue=await page.locator('.price').nth(1).textContent();
    const featuredProducts=page.locator('.product-thumb')
    const featuredProductsCount= await featuredProducts.locator('.caption h4').count();

    for(let i=0;i<featuredProductsCount;i++)
    {
        const Captions=await featuredProducts.locator('.caption h4').nth(i).textContent();
        console.log(Captions)
        if(Captions==='MacBook'){
           const AddToCart= await featuredProducts.nth(i).locator('text=Add to Cart').click();
            break;

        }
    }
    const ItemTextbeforecart= await page.locator('//*[@id="content"]/div[2]/div[1]/div/div[2]/h4/a').textContent();
    // const ItemCostbeforecart= await page.locator('.price').first().textContent();
    console.log(ItemTextbeforecart);
    await page.locator('.btn-group .btn-lg').click();


    await page.locator('text= View Cart').click();
    
    const ItemTextIncart=await page.locator('text=MacBook').last().textContent();
    expect(ItemTextIncart).toBe(ItemTextbeforecart);

    


    await page.locator('a.btn-primary').click();
    console.log(await page.locator('h1').textContent());
    

    console.log(await page.locator('.accordion-toggle').textContent());
    await page.locator('[name="payment_address"]').first().click();
    await page.locator('#button-payment-address').click();
    await page.locator('[name="comment"]').fill('Testing game of coding with playwright automation test')
    await page.locator('[type="checkbox"]').check();
    await page.locator('#button-payment-method').click()

    expect(page.locator('.alert-dismissible')).toBeVisible();


});

