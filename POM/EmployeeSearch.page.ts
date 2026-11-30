
import { Page, Locator } from "@playwright/test";
class Employee {
    page: Page;
    PIM: Locator;
    EmployeeName: Locator;
    EMPid:Locator;
    Search: Locator;
    EmployeeRow: Locator;
    Edit: Locator;
    FirstName: Locator;
    LastName: Locator;
    Save: Locator;
    constructor(page: Page) {
        this.page = page;
        this.PIM = page.locator("a[href*='viewPimModule']");
       this.EmployeeName = page.getByRole("textbox", { name: "Type for hints..." }).first()
        this.EMPid=page.locator('input.oxd-input.oxd-input--active').nth(1)
        this.Search = page.getByRole("button", { name: "Search", exact: true });
        this.EmployeeRow = page.getByRole("row");
        this.Edit = page.locator('//i[@class="oxd-icon bi-pencil-fill"]').first();
        this.FirstName = page.locator("input[name='firstName']");
        this.LastName = page.locator("input[name='lastName']");
        this.Save = page.getByRole("button", { name: "Save", exact: true }).nth(0);
    }
}
export default Employee;
