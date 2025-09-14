const {test,expect, request}=require('@playwright/test');
const { error } = require('console');
// const { createDiffieHellmanGroup } = require('crypto');
const path = require('path');

let webContext;

test.beforeAll(async({browser})=>
    {

    const context = await browser.newContext();
    const page =await context.newPage();


    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    // await page.waitForLoadState('networkidle');
    await page.locator('.list-group-item').first().click();
    await page.locator('#input-email').fill('mahammedboxer1@gmail.com');
    await page.locator('#input-password').fill('Enjoylife@1infinite');
    await page.locator('[type="submit"]').click();
    await context.storageState({path:'Static.json'});
    webContext = await browser.newContext({storageState:'Static.json'});

    })


test('Adding item to cart',async()=>

{
   
    const page =await webContext.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/account');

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
    await page.waitForLoadState('networkidle');
    await page.locator('text=test 1 (0)').click();
    await page.waitForLoadState('networkidle');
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
    await page.waitForLoadState('networkidle');
    const ItemTextIncart=await page.locator('text=MacBook').last().textContent();


    expect(ItemTextIncart).toBe(ItemTextbeforecart);


    await page.locator('a.btn-primary').click();
    console.log(await page.locator('h1').textContent());

    console.log(await page.locator('.accordion-toggle').textContent());
    await page.locator('[name="payment_address"]').first().click();
    await page.locator('#button-payment-address').click();
    await page.locator('#button-payment-method').click()
    expect(page.locator('.alert-dismissible')).toBeVisible();
    await page.pause();
    
});


test('Second test',async()=>
{
    const page =await webContext.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout');
    await page.locator('#input-payment-firstname').fill('Mahammed');
    await page.locator('#input-payment-lastname').fill('Mahammed');
    await page.locator('#input-payment-address-1').fill('Mahammed');
    await page.locator('#input-payment-city').fill('BLR');
    await page.locator('#input-payment-postcode').fill('560037');

    // select the dropdown
    // await page.selectOption('select#input-payment-country','99');
    await page.selectOption('select#input-payment-country',{label:'India'});
    // await page.selectOption('select#input-payment-country',{index: 98});
    await page.selectOption('select#input-payment-zone','1489');

})

