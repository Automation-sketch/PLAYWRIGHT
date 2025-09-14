const {test,expect, request}=require('@playwright/test');
const { error } = require('console');
const { createDiffieHellmanGroup } = require('crypto');
const path = require('path');









test('@Web Adding item to cart',async({page})=>

{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.waitForLoadState('networkidle');
    await page.locator('.list-group-item').first().click();
    await page.locator('#input-email').fill('mahammedboxer@gmail.com');
    await page.locator('#input-password').fill('Enjoylife@1infinite');
    await page.locator('[type="submit"]').click();

    // Select dropdown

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
    // const monitor=expect(page.locator('#content h2').first()).toBeVisible();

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

    // await page.locator('.btn-danger').last().click();


// THIS HAS TO ADDRESS , BECAUSE ITS NOT VALIDATING THE $ SYMBOL NORMAL METHOD USING CSS   ----LOOK WITH fresh  ,take help of Chatgpt
    // const ItemCostIncart =await page.locator(' //*[@id="content"]/form/div/table/tbody/tr/td[5]').textContent();

    // expect(ItemCostIncart).toBe(ItemCostbeforecart);

   

//   Below will be at the around checkout  --- facing same issue as above for cost of products

    // const ItemCostIncart= await page.locator('//*[@id="content"]/div[2]/div/table/tbody/tr[2]/td[2]').textContent();
    // expect(ItemCostIncart).toBe(ItemCostbeforecart);


    await page.locator('a.btn-primary').click();
    console.log(await page.locator('h1').textContent());
    // await page.locator('[value="register"]').first().click();

    // await page.locator('#input-email').fill('abcdefg@getMaxListeners.com');
    // await page.locator('#input-password').fill('Enjoylife@1infinite');
    // await page.locator('#button-login').click();

    console.log(await page.locator('.accordion-toggle').textContent());
    await page.locator('[name="payment_address"]').first().click();
    await page.locator('#button-payment-address').click();
    // expect(page.locator('.alert')).toBeVisible();
    // await page.locator('[name="comment"]').fill('Testing game of coding with playwright automation test')
    await page.locator('[type="checkbox"]').check();
    await page.locator('#button-payment-method').click()

    expect(page.locator('.alert-dismissible')).toBeVisible();
    // await page.locator('[[data-dismiss="alert"]]').click();
    await page.pause();
    
});