import{Page} from "@playwright/test"
export class loginPom {
    readonly page:Page 
constructor(p:Page){
  this.page =p
    }

  // définir les locators
  elements =  {
    Username:()=>this.page.locator("#user-name"),
    Password:()=>this.page.locator("#password"),
    login:()=>this.page.locator("#login-button"),
    erreur:()=>this.page.locator("[data-test='error']"),
  }
//définir les méthodes 
async saisirUsername (u:string){

await this.elements.Username().fill(u)

} 

async saisirPassword (p:string){
    await this.elements.Password ().fill(p)
}

async cliquerLogin (){

    await this.elements.login().click()
}
// j'ai utilisé return parcque elle me retourne un résultat
//cette methode me permet de récuperer le message d'erreur sans promise elle retourne un locator 
// pas besoin de passer le sync et await 


//syntaxe message d'errur
async getMsgErreurText():Promise<string | null> {
    return await this.elements.erreur().textContent()
}

 getMsgErreurVisible():Promise<boolean> {
    return  this.elements.erreur().isVisible()
}
async loginToUp(U:string , P:string){

await this.saisirUsername(U)
//await this.elements.Username().fill(U)
await this.saisirPassword(P)
await this.cliquerLogin()

}

}