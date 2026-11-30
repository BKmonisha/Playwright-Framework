import{test,expect} from "@playwright/test"
import login from "../POM/Locators.page"
import logindata from "../DDT/Login_credential.json"

    test.skip(" Functional Testing of valid data", async ({ page }) => {

    for (let Valid_data of logindata.Valid) {

        let Loginpage = new login(page);

        await Loginpage.loginMethod(
             Valid_data.url,
            Valid_data.username,
            Valid_data.password
        );

        // Assertions
        await expect(page).toHaveURL(/dashboard/);
   await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    }
});
 test("Functionality testing for invalid data",async({page})=>{

    for(let invalid_data of logindata.Invalid){
        let Loginpage=new login(page);
        await Loginpage.loginMethod(
            invalid_data.url,
              invalid_data.username,
            invalid_data.password
        );
          await expect(page.getByText("Invalid credentials")).toBeVisible();
    }
 })
 