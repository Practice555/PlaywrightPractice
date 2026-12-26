const {test,expect} = require('@playwright/test')
const {customtest} = require("./utils/fixturesDemo.js")
const {EventaLogin} = require("./utils/EventaLogin.spce.js")

customtest("Practicing fixtures",async({authenticatedPage,bookingAPI})=>{
    await authenticatedPage.locator('[id="nav-home"]').click()
    console.log(bookingAPI)
    const EventUtils = new EventaLogin()
    await EventUtils.BookEvent(authenticatedPage)
    await expect(authenticatedPage.getByText("Booking Confirmed! 🎉")).toBeVisible()
    await authenticatedPage.locator('[id="nav-home"]').click()


})

//customtest("Practicing fixtures",async({bookingAPI})=>{
    //await authenticatedPage.locator('[id="nav-home"]').click()
//    console.log(bookingAPI)
//})

//customtest("Add new event",async({authenticatedPage,createEvent})=>{
    //console.log(createEvent)

//})
