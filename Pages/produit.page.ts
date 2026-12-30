
import { Page } from "@playwright/test";

export class produitPom {

    readonly page: Page;

    constructor(p: Page) {
        this.page = p;
    }

    // Définir les locators

elements = {

Product:()=>this.page.locator("[data-test='title']"),
boutonAdd1: () =>this.page.locator("#add-to-cart-sauce-labs-backpack"),
boutonAdd2: () =>this.page.locator("#add-to-cart-sauce-labs-bike-light"),
boutonRemove: () =>this.page.locator("#remove-sauce-labs-backpack"),
panier: () =>this.page.locator('[data-test="shopping-cart-link"]'),
AjoutPanier: () =>this.page.locator('[data-test="shopping-cart-badge"]'),

    }

// Les méthodes

getProduct() {
return this.elements.Product().textContent()
}

async clickBoutonAdd1() {
await this.elements.boutonAdd1().click()

    }
async clickBoutonAdd2() {
await this.elements.boutonAdd2().click()
}
getBoutonRemov() {
return this.elements.boutonRemove().isVisible()
    }

async clickPanier() {
await this.elements.panier().click()

}

 //méthode 1 pour vérifier le panier 
//async AjouterPanier() :Promise<string | null> {
   //return  this.elements.AjoutPanier().textContent()

// méthode 2 pour vérifier le panier 
AjoutPanier() {
return this.elements.AjoutPanier()
    }


}

//async AjouterPanier() :Promise<boolean> {
  //  return  this.elements.AjoutPanier().isVisible()

  //méthode pour vérifier le panier 
//async AjouterPanier() :Promise<string | null> {
  // return  this.elements.AjoutPanier().textContent()




