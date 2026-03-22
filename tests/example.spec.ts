import { test, expect } from '@playwright/test';

test('Test Case 12: Add Products in Cart', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  await expect(page.getByRole('img',{name:'Website for automation practice'})).toBeVisible();
  await page.locator("//i[@class='material-icons card_travel']").click();
await page.waitForTimeout(5000);
 await page.reload();
await page.getByText("Blue Top").first().hover();
console.log("here the hovering  is passed");

  await page.locator("//a[@class='btn btn-default add-to-cart']").nth(1).click();
await page.locator("//button[@class='btn btn-success close-modal btn-block']").click();
//await page.reload();
//await expect(page.getByText("Blue Top")).toBeVisible();


await page.locator("//i[@class='fa fa-shopping-cart']").first().click();

await expect(page.getByText("Blue Top")).toBeVisible();

//////////////////////

const priceText = await page.locator("//td[@class='cart_price']").textContent();
  const price = Number(priceText?.replace(/[^0-9]/g, ''));

  // Get Quantity
  const quantityText = await page.locator('.cart_quantity').first().textContent();
  const quantity = Number(quantityText);

  // Get Total Price
  const totalText = await page.locator('.cart_total_price').textContent();
  const total = Number(totalText?.replace(/[^0-9]/g, ''));

  console.log(`Price: ${price}`);
  console.log(`Quantity: ${quantity}`);
  console.log(`Total: ${total}`);


  expect(total).toBe(price * quantity);


console.log("Total price of theitems is "+total);

  
});
