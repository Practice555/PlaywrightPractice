
const { expect, request } = require('@playwright/test')
const {EventsLoginObjects} = require('../pageobjects/EventsLoginObjects.js')
const testdata = require("../testdata/EventsLoginTestdata.json")
const loginPayload = {email: "mundru@gmail.com", password: "Madhu123!"}
var EventsLogin

class EventaLogin
{

async EventsLogin(page)
{
    EventsLogin = new EventsLoginObjects(page)
    await page.goto(testdata.url)
    await EventsLogin.objEmail.fill(testdata.username)
    await EventsLogin.objPassword.fill(testdata.password)
    await EventsLogin.objLogin.click()
}
async BookEvent(page)
    //const EventsLogin = new EventsLoginObjects(page)
{
    EventsLogin = new EventsLoginObjects(page)
    await page.getByRole("link", {name: 'World Tech Summit'}).click()
    await EventsLogin.objCustomerName.fill(testdata.personName)
    await EventsLogin.objCustomerEmail.fill(testdata.username)
    await EventsLogin.objPhoneNumber.fill(testdata.phoneNum)
    await EventsLogin.objConfirmBtn.click()
}
async BookingCount(page)
{
    await page.getByRole("button",{name:'My Bookings'}).click()
    await page.pause()
    //await page.locator('[id="booking-card"]').first().waitFor()
    let bookingCount = await page.locator('div[data-testid="booking-card"]')
    console.log("Length is "+await bookingCount.length)
    return await bookingCount.length

}
async getToken(){
    const ApiContext = await request.newContext()
    const LoginResponse = await ApiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
        {
            data:loginPayload
        }
    )
    expect(await LoginResponse.status()).toBe(200)
    const JsonLoginData = await LoginResponse.json()
    var eventhub_token = await JsonLoginData.token
    expect(await JsonLoginData.user.email).toBe(loginPayload.email)
    console.log(eventhub_token)
    return eventhub_token

}
/*async BookingEventAPI(){
    const apiContext = await request.newContext()
    const bookingResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",
        {
            data:{
            customerEmail : "mundru@gmail.com",
            customerName : "Madhu",
            customerPhone: "4567876335",
            eventId: 283,
            quantity: 1
            },
            headers:
            {
                'authorization':"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIwMDIxLCJlbWFpbCI6Im11bmRydUBnbWFpbC5jb20iLCJpYXQiOjE3OTc5MjMyMTIsImV4cCI6MTc5ODUyODAxMn0.CDqIAeTsReJv2CNyO_pO1E1Ygi0usVWEm9BowRJnHwU",
                'content-type': "application/json"
            }
        }
    )
    //expect(await bookingResponse.status()).toBe(201)
    const bookingJsonData = await bookingResponse.json()
    console.log("Booking data "+bookingJsonData)
    expect(await bookingJsonData.message).toBe("Booking confirmed!")
}*/

}module.exports = {EventaLogin};
