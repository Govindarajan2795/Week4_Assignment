import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();


test("Uplaoding the file in Salesforce", async ({ page }) => {
  await page.goto("https://login.salesforce.com/ ");
  await page
    .locator('//input[@placeholder="Enter your email address..."]')
    .fill(process.env.SF_USERNAME!!);
  await page.locator('//button[text()="Continue"]').click();
  await page
    .locator('//input[@aria-label="Password for pgrajan27@gmail.com"]')
    .fill(process.env.SF_PASSWORD!!);
  await page.locator('//button[text()="Log In"]').click();
  await page.waitForURL("**/lightning/page/home");

  const appLauncherButton = page.locator('//button[@title="App Launcher"]');
  await expect(appLauncherButton).toBeVisible();
  //Clicking on the app launcher button
  await appLauncherButton.click();
  const viewAllButton = page.locator(
    '//button[@aria-label="View All Applications"]',
  );
  await expect(viewAllButton).toBeVisible();
  await viewAllButton.click();
  await page.getByPlaceholder("Search apps or items...").fill("Accounts");
  const accounts = page.getByRole("link", { name: "Accounts" });
  //await page.waitForTimeout(5000);
  await expect(accounts).toBeVisible({ timeout: 15000 });
  await accounts.click();
  await page.getByRole("button", { name: "New" }).click();
  await page
    .getByRole("textbox", { name: "Account Name" })
    .fill("Govindarajan");
  await page.getByRole("combobox", { name: "Rating" }).click();
  await page
    .locator('//lightning-base-combobox-item[@data-value="Warm"]')
    .click();
  await page.getByRole("combobox", { name: "Type" }).click();
  await page
    .locator('//lightning-base-combobox-item[@data-value="Prospect"]')
    .click();
  await page.getByRole("combobox", { name: "Industry" }).click();
  await page
    .locator('//lightning-base-combobox-item[@data-value="Banking"]')
    .click();
  await page.getByRole("combobox", { name: "Ownership" }).click();
  await page
    .locator('//lightning-base-combobox-item[@data-value="Public"]')
    .click();
  await page.getByRole("button", { name: "Save" }).click();
  // Verify that the newly created Account is displayed
  await expect(page.getByText("Govindarajan", { exact: true })).toBeVisible();
   // Start waiting for the file chooser event before clicking Upload Files
  const fileChooserPromise = page.waitForEvent("filechooser");
  // Click the Upload Files option to open the file selection window
  await page.locator('//span[text()="Upload Files"]').nth(1).click();
 // Capture the file chooser event
  const uploadFiles = await fileChooserPromise;
   // Select the PDF file from the Data folder for uploading
  await uploadFiles.setFiles("Data/PW-W4-FileUpload.pdf");
   // Verify that the uploaded file name is displayed successfully
  await expect(
    page.getByText("PW-W4-FileUpload", { exact: true }),
  ).toBeVisible();
});
