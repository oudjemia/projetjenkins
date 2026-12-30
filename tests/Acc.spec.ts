import{test,expect}from "@playwright/test"



test("login invalide ",async({page})=>{
//Visiter le site
await page.goto("https://www.saucedemo.com/")

await expect(page).toHaveTitle("Swag Labs")
//Saisir username
await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
//Saisir le mot de passe
await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
//cliquer sur login
await page.getByRole("button",{name:"Login"}).click()
// assertion verfifier que je suis bien redirigée vers la page produit
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})

test("login invalide data ",async({page})=>{

//Visiter le site
await page.goto("https://www.saucedemo.com/")
//verifier qu'on est bein sur la page login
await expect(page).toHaveTitle("Swag Labs")
//Saisir username
await page.getByRole("textbox",{name:"Username"}).fill("yasmine");
//Saisir le mot de passe
await page.getByRole("textbox",{name:"Password"}).fill("secret");
//cliquer sur login
await page.getByRole("button",{name:"Login"}).click()


await expect(page.getByRole("alert")).toHaveText("Epic sadface: Username and password do not match any user in this service")
})