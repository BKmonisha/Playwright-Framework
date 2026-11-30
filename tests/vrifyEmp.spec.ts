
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
    await Emp.FirstName.fill("John Updated");
    await Emp.Save.click();
});
