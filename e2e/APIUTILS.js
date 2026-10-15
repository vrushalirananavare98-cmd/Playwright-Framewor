class APIUTILS{

    constructor(apiContext)
    {
        
    }
    async gettoken(){

                const loginresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {data:loginpayload})
                expect(loginresponse.ok()).toBeTruthy();
                const loginresopnseJason= await loginresponse.json();
                const token = loginresopnseJason.token; 
                console.log(token);
    }

}