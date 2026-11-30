import{Locator ,Page} from "@playwright/test"
class Login{
    page:Page
    Username: Locator
    Password: Locator
    Submit: Locator
    constructor(page:Page){
        this.page=page;
        this.Username=page.getByPlaceholder("Username",{exact:true});
        this.Password=page.getByPlaceholder("Password",{exact:true});
        this.Submit=page.locator('//button[@type="submit"]');
    }
    async loginMethod(url:any,uesrname:any,password:any){
     await this. page.goto(url);
    await this.Username.fill(uesrname);
    await this.Password.fill(password);
    await this.Submit.click();
}
}
export default Login;
