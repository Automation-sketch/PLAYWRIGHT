class OrderHistory{



        constructor(page){

            this.Yourordertext = page.locator('h1.ng-star-inserted');
            this.tbody = page.locator('tbody');
            this.tbodyrow =page.locator('tbody tr');
            this.ordertext = page.locator(".col-text");
        }


        async OrderHistoryHeader(expect){

                await expect(this.Yourordertext).toHaveText('Your Orders');

                await this.tbody.waitFor();
        }

        async Searchorderid(expect,OrderId){
                const rows =this.tbodyrow;
                const rowscount =await rows.count();
                for(let i=0; i<rowscount; i++)
                {
                const roworderid= await rows.nth(i).locator('th').textContent()
                if (OrderId.includes(roworderid)){
                    await rows.nth(i).locator('.btn-primary').first().click();
                    break;
                }
                }
                const orderiddetails =await this.ordertext.textContent();
                expect(OrderId.includes(orderiddetails)).toBeTruthy();

                console.log('order verified suucessfully')
        }

}


module.exports ={ OrderHistory }