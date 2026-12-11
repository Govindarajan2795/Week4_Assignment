import { test, expect } from "@playwright/test";

test("upload multiple files in leaftaps", async ({ page }) => {
  await page.goto("https://www.leafground.com/file.xhtml");

  let uploadFile = page.locator(
    "//h5[text()='Advanced Upload - Only Pictures']//parent::div//descendant::input[@type='file']",
  );
  // Upload multiple files using setInputFiles()
  await uploadFile.setInputFiles([
    "Data/Capture.JPG",
    "Data/TestLeaf Logo.png",
  ]);
  // Verify that the first uploaded file name is displayed
  await expect(page.locator(".ui-fileupload-filename").nth(1)).toHaveText(
    "Capture.JPG",
  );
  // Verify that the second uploaded file name is displayed
  await expect(page.locator(".ui-fileupload-filename").nth(2)).toHaveText(
    "TestLeaf Logo.png",
  );
});
