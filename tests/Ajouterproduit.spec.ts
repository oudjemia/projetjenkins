import{test,expect}from "@playwright/test"


test.beforeEach("setup",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await expect(page).toHaveTitle("Swag Labs")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()

})
test("Ajouter produit",{tag:["@E2E" ,"@TNR" ]},async({page})=>{

await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
await page.locator("#add-to-cart-sauce-labs-backpack").click()

await expect (page.locator("#remove-sauce-labs-backpack")).toBeVisible()

await expect(page.locator("[data-test='shopping-cart-badge']")).toHaveText("1")

await page.locator("[data-test='shopping-cart-link']").click()

await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")


})

