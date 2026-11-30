import { test, expect } from "@playwright/test";
import Employee from "../POM/EmployeeSearch.page";
import Login from "../POM/Locators.page";
test("Employee Search and Update", async ({ page }) => {
    // Login POM object
     let Loginpage = new Login(page);
    await Loginpage.loginMethod(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","Admin","admin123");
    await expect(page).toHaveURL(/dashboard/);
    // Employee POM object
    let Emp = new Employee(page);
    await Emp.PIM.click();
   // await Emp.EmployeeName.fill("John",{timeout:5000});
    await Emp.EMPid.fill("123",{timeout:5000});
    await Emp.Search.click();
    await Emp.Edit.click();
    await Emp.FirstName.fill("Monisha Updated");
    await Emp.Save.click();
    await Emp.PIM.click();
    await Emp.EmployeeName.fill("Monisha Updated",{timeout:5000});
    await Emp.Search.click();
    let UpdatedName = page.getByRole("cell", {name: "Monisha Updated", exact: true});
if (await UpdatedName.isVisible()) {
    console.log("PASS: Employee name updated successfully");
} 
else {
    console.log("FAIL: Employee name not updated");
}
    await page.locator('//i[@class="oxd-icon bi-caret-down-fill oxd-userdropdown-icon"]').click();
    await page.getByText("Logout", { exact: true }).click();
});