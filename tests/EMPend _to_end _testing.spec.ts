
import { test, expect } from "@playwright/test";
import Login from "../POM/Locators.page";
import Employee_creation from "../POM/CreateEMP.page";
import Data from "../DDT/EmployeeData.json";
test("Verify Employee Creation", async ({ page }) => {
    // Login
    let loginPage = new Login(page);
    await loginPage.loginMethod(
        Data.Login.URL,
        Data.Login.Username,
        Data.Login.Password
    );
    await expect(page).toHaveURL(/dashboard/);
    // Create Employee
    let employee = new Employee_creation(page);
    await employee.PIM.click();
    await employee.AddEmployee.click();
    await employee.FirstName.fill(Data.Employee.FirstName);
    await employee.MiddleName.fill(Data.Employee.MiddleName);
    await employee.LastName.fill(Data.Employee.LastName);
    // await employee.EmpID.fill(Data.Employee.LoginID);
    await employee.Save.click();
    // Verify employee details page
//     await page.waitForURL(/viewPersonalDetails/);
//     await expect(page).toHaveURL(/viewPersonalDetails/);

//     // Job Details
//     await employee.Job.click();
//     await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewJobDetails/empNumber/174")
//     await employee.JobTitle.click();
// await page.getByText(Data.JobDetails.JobTitle, { exact: true }).click();
// await employee.Department.click();
// await page.getByText(Data.JobDetails.Department, { exact: true }).click();
// await employee.EmploymentStatus.click();
// await page.getByText(Data.JobDetails.EmploymentStatus, { exact: true }).click();
// await employee.Save1.click();
    // Verify Employee using Employee ID
    // await employee.PIM.click();
    // await page.getByRole("link", {name: "Employee List"}).click();
    // await page.locator('(//input[contains(@class,"oxd-input")])[2]').fill(Data.Employee.LoginID);
    // await page.getByRole("button", {name: "Search"}).click();
    // await expect(page.getByRole("cell", {name: Data.Employee.LoginID,exact: true})).toBeVisible();
    // //screenshot
    // await page.screenshot({path: "Screenshot/Employee_Creation.png",fullPage: true});

});
