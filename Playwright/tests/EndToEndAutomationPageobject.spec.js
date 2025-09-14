const {test,expect} =require('@playwright/test');
const path = require('path');
const {POmanager} = require('../PageObjects/POmanager');
// json >>>  string >>> js objects
const   Testdata  = JSON.parse(JSON.stringify(require('../Utils/placeOrderTestdata.json')));


for(const data of Testdata)
  {

test(`@web End to end automation test ${data.productName}`,async({page})=>
{
     const pomanager = new POmanager(page);

      // Valid login PO
    const loginPage= pomanager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.Username,data.password);
      // DashboardPage PO--Page object
    const dashboard =pomanager.getDashboarPage();
    await dashboard.DashboardAddTocart(data.productName);
    await dashboard.AddTocart();
    await dashboard.productvisble(expect);
    // card details
    const cardDetails = pomanager.getCarddetailsPage();
    await cardDetails.EnterAddress(data.Username,data.cardNumber,expect);
    await cardDetails.placeorder();
    await cardDetails.ordersummary(expect);
    const OrderId = await page.locator('.box .em-spacer-1').last().textContent();
    console.log('Your order id is :',OrderId);
    await cardDetails.MyorderButton();
    // validate the Orders history 
    const orderhistorypage = pomanager.getorderhistoryPage();
    await orderhistorypage.OrderHistoryHeader(expect);
    await orderhistorypage.Searchorderid(expect,OrderId);
  
});  }