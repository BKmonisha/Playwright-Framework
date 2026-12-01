import {test} from "@playwright/test"
 test("URL",async({page})=>{
    await page.goto("https://www.amazon.com/");
 })