const Module = require("node:module");

class ApiUtils{


    constructor(apiContext,LoginPayload)
    {
        this.apiContext =apiContext;
        this.LoginPayload=LoginPayload;
    }

    // Generate Login Token

    async getToken()
    {
    
    const LoginResponse=await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
    {
    data: this.LoginPayload,
    ignoreHTTPSErrors :true
    });
    const LoginResponseJson=await LoginResponse.json();
    const token=LoginResponseJson.token;
    console.log(token);
    return token

    }

    // Create the order using the Token from above

   async createOrder(OrderPayload){

        let response ={};
        response.token =await this.getToken();


         const OrderResponse= await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
                {
                    data:OrderPayload,
                    headers:{
                    'authorization' :response.token,
                    'content-Type' :'application/json'
                    },
                    ignoreHTTPSErrors:true
                });
                const OrderResponseJson=await OrderResponse.json();
                console.log(OrderResponseJson);
                const OrderId = OrderResponseJson.orders[0];
                response.OrderId=OrderId;


                return response;

    }


}
module.exports={ApiUtils};
