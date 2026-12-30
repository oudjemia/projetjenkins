import{test,expect} from "@playwright/test"
import { loginPom } from "../Pages/login.page"
import fs from "fs" // fs c'est file system pour lire le fichier csv
import {parse} from "csv-parse/sync" // importer le parseur pour convertir le csv en js 
import path from "path" // pour detecter l emplacement de de notre fichier de JDD


let lp : loginPom
const users=parse(fs.readFileSync(path.join(__dirname,"../Data/JDD.csv")),{
  columns :true ,// la premiere ligne n'est pas prise en consi
    skip_empty_lines:true ,


})

test("loginJdd",async ({page})=>{
{}
lp = new loginPom(page);
// ! la valeur sera jamais nule ni indefinie
for(const user of  users!)  {
await page.goto("https://www.saucedemo.com/")
await lp.saisirUsername(user!.username)
await lp.saisirPassword(user!.password)
await lp.cliquerLogin()

if (user!.result=="ok"){
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
}
else{

    await expect(await lp.getMsgErreurVisible()).toBe(true)

}
}

})




