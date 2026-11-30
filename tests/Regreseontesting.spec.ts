import {test,expect} from "@playwright/test"
import login from "../POM/Locators.page" 
test("verify dashbord",async({page})=>{
   let Loginpage= new login(page)
   await Loginpage.loginMethod("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","Admin","admin123");
    await expect(page).toHaveURL(/dashboard/); 
      await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    // Profile menu
    await page.locator('//i[@class="oxd-icon bi-caret-down-fill oxd-userdropdown-icon"]').click();
    // Assertion 3: Verify profile menu
    await expect(page.getByText("Logout", { exact: true })).toBeVisible();
    // Logout
    await page.getByText("Logout", { exact: true }).click();
});