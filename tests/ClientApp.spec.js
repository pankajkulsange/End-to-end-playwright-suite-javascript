import { test, expect } from "@playwright/test";

test("Client app login", async ({ page }) => {
  const productName = "ZARA COAT 3";
  const products = page.locator(".card-body");
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("anshika@gmail.com");
  await page.locator("#userPassword").type("Iamking@000");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  const title = await page.locator(".card-body b").allTextContents();
  //   console.log(title);
  const count = await products.count();
  for (let i = 0; i < count; i++) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      // add product to cart
      await products.nth(i).locator("text= Add To Cart").click();
      break;
    }
  }
  await page.pause();
});
