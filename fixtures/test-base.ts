import{test as base,expect} from "@playwright/test"
export const test=base.extend({//permet de modifier ou rajouter des fixturs
// test=base permet de remplacer notre test original sur la version de test custom
    page:async ({page},use)=>{//c'est une fonction qui permet de transmettre cette page aux tests

    await page.goto("https://www.saucedemo.com/")
    await use(page)//prete a l'emploi
}

})
export{expect}// on réexport expect pour pouvoir l'utiliser dans le fichier de test 