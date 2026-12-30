import{test,expect}from "@playwright/test"
//Hooks:Executer automatiquement avant et apres chaque test
test.beforeEach("setup",async({page})=>{

//Visiter le site
await page.goto("https://www.saucedemo.com/")
//verifier qu'on est bien sur la page login
await expect(page).toHaveTitle("Swag Labs")
    
})


test.afterEach("teardown",async({page},testInfo)=>{
    console.log("nom de test :" ,testInfo.title)
    console.log("statut :" ,testInfo.status)
    console.log("durée :" ,testInfo.duration)
    //capture d'écran
await page.screenshot({path:`screenshots/${testInfo.title}.png`,fullPage:true})
await page.context().clearCookies()
await page.evaluate(()=>localStorage.clear())

})
//test("login valide ",async({page})=>{
test("login valide ",{tag:"@TNR"},async({page})=>{
//Visiter le site
//await page.goto("https://www.saucedemo.com/")
//verifier qu'on est bein sur la page login
//await expect(page).toHaveTitle("Swag Labs")
//Saisir username
await page.locator("#user-name").fill("standard_user")
//Saisir le mot de passe
await page.locator("#password").fill("secret_sauce")
//cliquer sur login
await page.locator("#login-button").click()
// assertion verifier que je suis bien rediriger vers la page produit
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
//await page.screenshot({path:"login-valide.png",fullPage:true})
})


//test("login invalide ",async({page})=>{
    test("login invalide ",{tag:["@TNR","@invalid"]},async({page})=>{
//Visiter le site
//await page.goto("https://www.saucedemo.com/")
//verifier qu'on est bein sur la page login
//await expect(page).toHaveTitle("Swag Labs")
//Saisir username
await page.locator("#user-name").fill("yasmine")
//Saisir le mot de passe
await page.locator("#password").fill("secret")
//cliquer sur login
await page.locator("#login-button").click()


await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: Username and password do not match any user in this service")
//await page.screenshot({path:"login-invalide.png",fullPage:true})
})