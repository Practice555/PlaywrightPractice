const {test,expect} = require('@playwright/test')
const maindata = require("./testdata/maindata.json");
const {DisplayItems} = require("./pageobjects/DisplayItems.js")

test("Adding products to the cart", async ({page})=>
{
    await page.goto(maindata.url)
    const itemsDisplay = new DisplayItems(page)
    //Here to get the text from single object we can use 'textContent' and for multiple objects we can use 'allTextContent' returns in array form
    const logoName = await itemsDisplay.objPageGreenName.textContent()
    //Here for verifying text match we can use 'toBe' for partial text we can use 'toContain' and 
    // for locator object we can use 'toHaveText'
    await expect(logoName).toBe(maindata.logoName)  
    
    //Select item and click on add to cart
    await page.locator('[class="products"] div[class="product"]').first().waitFor()
    const product = await page.locator('[class="products"] div[class="product"]').all()
    var price = 0
    for(let j=0;j<product.length;j++)
    {
        const itemName = await product[j].locator('[class="product-name"]').textContent()
        if(await (maindata.items). includes(itemName))  
        {
            const pvalue = await product[j].locator('[class="product-price"]').textContent()
            price = await price + Number(pvalue)
            await product[j].getByRole("button",{name:"ADD TO CART"}).click()
        }        
    }
    await page.locator("[class='cart-icon']").click()
    await page.getByRole("button",{name:"PROCEED TO CHECKOUT"}).click()
    const noofItems = await page.getByText("No. of Items     : ").textContent()
    //await expect(Number(noofItems)).toEqual(await (maindata.items).length)
    const amount = await page.locator('[class="totAmt"]').textContent()
    await expect(Number(amount)).toEqual(price)
    await page.getByText("Place Order").click()
    await page.getByRole('combobox').selectOption("India")
    await page.getByText("Proceed").click()
    expect(await page.locator('[class="errorAlert"]')).toHaveText(maindata.errorAlert)
    await page.getByRole('checkbox').click()
    await page.getByText("Proceed").click()
    expect(await page.getByText(maindata.thankyouMsg).textContent()).toContain(maindata.thankyouMsg)
    
})