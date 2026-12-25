const {test,expect,request} = require('@playwright/test')
const loginPayload = {email: "mundru@gmail.com", password: "Madhu123!"}
const testdata = require("./testdata/EventsLoginTestdata.json")
const {EventaLogin} = require("./utils/EventaLogin.spce.js")
let eventhub_token

test("LoginAPI",async()=>{
    const ApiContext = await request.newContext()
    const LoginResponse = await ApiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
        {
            data:loginPayload
        }
    )
    expect(await LoginResponse.status()).toBe(200)
    const JsonLoginData = await LoginResponse.json()
    eventhub_token = await JsonLoginData.token
    expect(await JsonLoginData.user.email).toBe(loginPayload.email)
    console.log(eventhub_token)

})
test("Injecting token into local storage",async({page})=>{
    page.addInitScript(value =>{
        window.localStorage.setItem('eventhub_token',value);

    },eventhub_token);
    //const EventUtils = new EventaLogin()
    //await EventUtils.BookingEventAPI()
    await page.goto("https://eventhub.rahulshettyacademy.com")
    await expect(page).toHaveTitle("EventHub — Discover & Book Events")
    await page.locator('[id="nav-home"]').click()
    const EventUtils = new EventaLogin()
    await EventUtils.BookEvent(page)
    await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible()
})