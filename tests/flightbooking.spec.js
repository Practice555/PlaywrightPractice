const {test,expect} = require('@playwright/test')
const maindata = require("./testdata/maindata.json");
const { TIMEOUT } = require('node:dns');
//const {DisplayItems} = require("./pageobjects/DisplayItems.js")

test("Flight booking operations", async({page,context})=>
{
    await page.goto(maindata.url)
    const [page2] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText("Flight Booking").click(),

    ]);
    await page2.waitForLoadState()
    //expect(await page2.title).toHaveTitle(maindata.flightpagetitle)
    //console.log(await page2.title())




})