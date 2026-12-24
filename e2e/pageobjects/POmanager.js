const LoginPage = require('./Loginpage');
const DashboardPage = require('./DashboardPage');

class POmanager
{
constructor(page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
}
getLoginPage(){
    return this.loginPage;
}
getDashboardPage(){
    return this.dashboardPage;
}
}
module.exports = {POmanager};