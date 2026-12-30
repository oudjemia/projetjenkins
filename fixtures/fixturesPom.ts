import{test as base ,expect,Page} from "@playwright/test"
import{loginPom} from "../Pages/login.page"
type Fixtures={

initPage : Page  
loginPomValide: loginPom
loginPomInv:loginPom

}
export const test = base.extend<Fixtures>({
initPage : async({page},use)=>{
await page.goto("https://www.saucedemo.com/")
await use(page)
},

loginPomValide :async({initPage},use)=>{
const lp = new loginPom(initPage)
await lp.loginToUp("standard_user","secret_sauce")
await use(lp)

},

loginPomInv : async({initPage},use)=>{
const lp =new loginPom(initPage)    
await lp.loginToUp("locked_out_user","secret_sauce")
await use(lp)

}
})
export{expect}