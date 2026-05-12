import { test, expect } from "@playwright/test";

test("Client app login", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("anshika@gmail.com");
  await page.locator("#userPassword").type("Iamking@000");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState("networkidle");
  const title = await page.locator(".card-body b").allTextContents();
  console.log(title);
});
