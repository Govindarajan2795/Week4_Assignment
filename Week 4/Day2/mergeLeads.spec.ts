import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();

test("window handling task using playwright", async ({ page, context }) => {
  // Navigate to the Leaftaps application
  await page.goto("http://leaftaps.com/opentaps/control/main ");
  // Enter the username from the .env file
  await page.locator("#username").fill(process.env.LT_USERNAME!!);
  // Enter the password from the .env file
  await page.locator("#password").fill(process.env.LT_PASSWORD!!);
  // Click the Login button
  await page.locator('//input[@value="Login"]').click();
  //Click CRM/SFA link
  await page.locator('//div[@class="crmsfa"]//img').click();
  // Navigate to the Leads section
  await page.locator('//a[text()="Leads"]').click();
  // Click the Merge Leads link
  await page.getByRole("link", { name: "Merge Leads" }).click();
  // Start waiting for the first new window (child page) to open
  const firstPagePromise = context.waitForEvent("page");
  // Click the first Lookup icon to open the first child page
  await page.getByAltText("Lookup").first().click();
  // Capture the first child page
  const firstPage = await firstPagePromise;
  //Wait until the first child page finishes loading
  await firstPage.waitForLoadState();
  // Select the first Lead ID (10278) in the first child page
  await firstPage.locator("//a[text()='10278']").click();
  // Start waiting for the second new window (child page) to open
  const secondPagePromise = context.waitForEvent("page");
  // Click the second Lookup icon to open the second child page
  await page.getByAltText("Lookup").nth(1).click();
  // Capture the second child page
  const secondPage = await secondPagePromise;
  // Wait until the second child page's DOM content is loaded
  await secondPage.waitForLoadState("domcontentloaded");
  //Select the second Lead ID (10279) in the second child page
  await secondPage.locator("//a[text()='10279']").click();
  // Click Merge on the parent page to merge the selected Leads
  await page.locator("//a[text()='Merge']").click();
  // Listen for the JavaScript confirmation dialog and accept it
  page.on("dialog", async (alert) => {
    alert.accept();
  });
  // Get the current title of the parent page
  let pageTitle = await page.title();
  // Verify that the parent page title matches the captured title
  await expect(page).toHaveTitle(pageTitle);
});
