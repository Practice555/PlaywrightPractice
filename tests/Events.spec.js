const {test,expect} = require('@playwright/test')
const {EventaLogin} = require("./utils/EventaLogin.spce.js")
//const testdata = require("./testdata/EventsLoginTestdata.json")
//const {EventsLoginObjects} = require("./pageobjects/EventsLoginObjects.js")

test("Booking events", async({page})=>{
    const EventUtils = new EventaLogin()
    await EventUtils.EventsLogin(page)
    //let beforeBookingCount = EventUtils.BookingCount(page)
    await page.locator('[id="nav-home"]').click()
    await EventUtils.BookEvent(page)
    await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible()
    await page.locator('[id="nav-home"]').click()
    //let AfterBookingCount = EventUtils.BookingCount(page)
    //await expect(beforeBookingCount).toBeGreaterThanOrEqual(AfterBookingCount)

}

)