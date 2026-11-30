import { Page, Locator } from "@playwright/test";

class Employee_creation {
    page: Page;
    PIM: Locator;
    AddEmployee: Locator;
    FirstName: Locator;
    MiddleName: Locator;
    LastName: Locator;
    EmpID:Locator;
    Save: Locator;
    Job: Locator;
    JobTitle: Locator;
    Department: Locator;
    EmploymentStatus: Locator;
    Save1:Locator;
    constructor(page: Page) {
        this.page = page;
        this.PIM = page.getByRole("link", { name: "PIM" });
        this.AddEmployee = page.getByRole("link", { name: "Add Employee" });
        this.FirstName = page.getByPlaceholder("First Name", { exact: true });
        this.MiddleName = page.getByPlaceholder("Middle Name", { exact: true });
        this.LastName = page.getByPlaceholder("Last Name", { exact: true });
        this.EmpID=page.locator('//input[@class="oxd-input oxd-input--active"]').nth(1);
        this.Save = page.getByRole("button", { name: "Save" });
        this.Job = page.getByText("Job", { exact: true })
        this.JobTitle = page.locator('//div[@class="oxd-select-text oxd-select-text--active"]').nth(0);
        this.Department = page.locator('//div[@class="oxd-select-text oxd-select-text--active"]').nth(2);
        this.EmploymentStatus = page.locator('//div[@class="oxd-select-text oxd-select-text--active"]').nth(4);
        this.Save1=page.getByRole("button", { name: "Save" })
    }
}
export default Employee_creation ;