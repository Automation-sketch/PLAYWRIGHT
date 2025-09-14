const {LoginPage}  = require('./LoginPage');
const {DashboardPage} = require('./Dashboard');
const {Carddetails} = require('./Carddetails');
const {OrderHistory}= require('./OrderHistory');


class POmanager{

    constructor(page){
        this.page = page;
        this.loginPage= new LoginPage(this.page);
        this.dashboard =new DashboardPage(this.page);
        this.cardDetails = new Carddetails(this.page);
        this.orderhistorypage = new OrderHistory(this.page);
    }


   getLoginPage(){
    return this.loginPage;
   } 

   getDashboarPage(){
    return this.dashboard;
   }

   getCarddetailsPage(){
    return this.cardDetails;
   }

   getorderhistoryPage(){
    return this.orderhistorypage;
   }

}

module.exports ={ POmanager }