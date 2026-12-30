import{test,expect} from "@playwright/test"

import { loginPom } from "../Pages/login.page"
import { produitPom } from "../Pages/produit.page"
import { panierPom } from "../Pages/panier.page"



let lp:loginPom;
let pp:produitPom;
let pan :panierPom;

test.beforeEach("setup",async({page})=>{
await page.goto("https://www.saucedemo.com/")
lp =new loginPom(page)
pp = new produitPom(page)
pan = new panierPom(page)
await lp.loginToUp("standard_user","secret_sauce")

})

test("test valide",{tag:"@E2E"},async({page})=>{

//await lp.saisirUsername("standard_user")
//await lp.saisirPassword("secret_sauce")
//await lp.cliquerLogin()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

// Ajouter le premier produit
    await pp.clickBoutonAdd1()
// vérifier le bouton remove
    await expect(pp.getBoutonRemov())
    //vérifier l'affichage de 1 
    await expect(pp.AjoutPanier()).toHaveText("1")
// Cliquer sue le panier
await pp.clickPanier();
//Vérification de l'url
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

await expect(pan.getProduitBackpack())

await expect(pan.getContinueShopping())

    // Continuer les achats
await pan.cliquerContinueShopping()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    // Ajouter le deuxième produit
await pp.clickBoutonAdd2()
await expect(pp.AjoutPanier()).toHaveText("2")

    // Vérifier le panier puis checkout
await pp.clickPanier()
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
await expect(pan.getProduitBikeLight())
await pan.cliquerCheckout()
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
})











//test("test invalide",{tag:"@pom"},async({page})=>{

//await lp.saisirUsername("yasmine")
//await lp.saisirPassword("pass123")
//await lp.cliquerLogin()

//await expect(lp.getMsgErreurText()).toBe(true)
//await expect(lp.getMsgErreurText()).toBeVisible()
//await expect(lp.getMsgErreurText()).toHaveText("Epic sadface: Username and password do not match any user in this service")

//await expect(await lp.getMsgErreurText()).toBe("Epic sadface: Username and password do not match any user in this service")
//await expect(await lp.getMsgErreurVisible()).toBe(true)

//})