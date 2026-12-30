import{test,expect}from "../fixtures/testpro-base"

test("login-valide-fixture",async({loggedPage})=>{

await expect(loggedPage).toHaveURL("https://www.saucedemo.com/inventory.html")


})

test("login invalide",async({invloggedPage})=>{
await expect(invloggedPage.locator('[data-test="error"]')).toHaveText("Epic sadface: Sorry, this user has been locked out.")

})
   