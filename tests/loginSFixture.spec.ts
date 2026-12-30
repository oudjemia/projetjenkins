import{test,expect} from "../fixtures/test-base"
test("login-valide-fixture",async({page})=>{

    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button")

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})

test("login invalide",async({page})=>{
await page.fill("#user-name","locked_out_user")
await page.fill("#password","secret_sauce")
await page.click("#login-button")

await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: Sorry, this user has been locked out.")

})