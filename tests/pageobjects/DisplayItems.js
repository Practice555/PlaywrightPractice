class DisplayItems
{
    constructor(page)
    {
        this.objPageGreenName = page.locator("[class='brand greenLogo']")
        this.objPageRedName = page.locator("[class='redLogo']")
        this.objProducts = page.locator('[class="products"]')


    }
}
module.exports = {DisplayItems};