import {test,expect} from "@playwright/test"
import login from "../POM/Locators.page" 
test("login to application",async({page})=>{
   let Loginpage= new login(page)
   await Loginpage.loginMethod("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","Admin","admin123");
    await expect(page).toHaveURL(/dashboard/);  
   await page.getByRole("link", { name: "PIM" }).click();
  await page.getByRole("link", { name: "Add Employee" }).click();
    await page.getByPlaceholder("First Name", { exact: true }).waitFor({ state: "visible" });
  await page.getByPlaceholder("First Name",{exact:true}).fill("Monisha");
  await page.getByPlaceholder("Middle Name",{exact:true}).fill("test");
  await page.getByPlaceholder("Last Name",{exact:true}).fill("test");   
  await page.locator('//input[@class="oxd-input oxd-input--active"]').nth(1).fill("2345")
   await page.getByRole("button", { name: "Save" }).click()
   //using Explicit waits
    await page.waitForURL(/pim\/viewPersonalDetails/);
    // await page.getByPlaceholder("yyyy-dd-mm", { exact: true }).nth(0) .fill("2026-11-29");
    // await page.locator('//i[@class="oxd-icon bi-caret-down-fill oxd-select-text--arrow"]').nth(0).click();
    // await page.getByText("Indian", { exact: true }).click();
    // await page.locator('//i[@class="oxd-icon bi-caret-down-fill oxd-select-text--arrow"]').nth(1).click();
    // await page.getByText("Single", { exact: true }).click();
    // await page.getByPlaceholder("yyyy-dd-mm", { exact: true }).nth(1) .fill("2026-11-29");
    // await page.getByText("Female", { exact: true }).click();
    //  await page.getByRole("button", { name: "Save" }).click()
     await page.getByText("Job",{exact:true}).click();
     await page.locator('//div[@class="oxd-select-text oxd-select-text--active"]').nth(0).click();
     await page.getByText("Account Assistant", { exact: true }).click();
     await page.locator('//div[@class="oxd-select-text oxd-select-text--active"]').nth(2).click();
     await page.getByText("Administration", { exact: true }).click();
     await page.locator('//div[@class="oxd-select-text oxd-select-text--active"]').nth(4).click();
     await page.getByText("Full-Time Contract", { exact: true }).click();
      await page.getByRole("button", { name: "Save" }).click()

})


