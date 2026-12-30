import{test,expect}from "../fixtures/fixturesPom"

test("login-valide-fixture",async({loginPomValide})=>{


await expect(loginPomValide.page).toHaveURL("https://www.saucedemo.com/inventory.html")


})

test("login invalide",async({loginPomInv})=>{

//await expect(await loginPomInv.page.locator('[data-test="error"]')).toHaveText("Epic sadface: Sorry, this user has been locked out.")
expect(await loginPomInv.getMsgErreurText()).toBe("Epic sadface: Sorry, this user has been locked out.")
})
   