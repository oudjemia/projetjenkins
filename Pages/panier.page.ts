
import { Page } from "@playwright/test";

export class panierPom {
readonly page: Page;
constructor(p: Page) {
this.page = p;

}

// Définir les locators

elements = {

produitBackpack: () => this.page.getByText("Sauce Labs Backpack"),

produitBikeLight: () => this.page.getByText("Sauce Labs Bike Light"),

continueShopping: () =>this.page.locator("#continue-shopping"),

checkout: () =>this.page.locator("#checkout"),

}

// Définir les méthodes

getProduitBackpack() {
return this.elements.produitBackpack().isVisible();
    }
getProduitBikeLight() {

return this.elements.produitBikeLight().isVisible();
    }

getContinueShopping() {

return this.elements.continueShopping().isVisible();
    }

async cliquerContinueShopping() {
await this.elements.continueShopping().click();
    }

async cliquerCheckout() {
await this.elements.checkout().click();
}
}
