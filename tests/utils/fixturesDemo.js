const base = require('@playwright/test')
const {expect,request} = require('@playwright/test')
const {EventsLoginObjects} = require('../pageobjects/EventsLoginObjects.js')
const testdata = require("../testdata/EventsLoginTestdata.json")
const {EventaLogin} = require("../utils/EventaLogin.spce.js")
//const loginPayload = {email: "mundru@gmail.com", password: "Madhu123!"}


exports.customtest = base.test.extend({
    authenticatedPage: async({browser},use)=>{
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.goto(testdata.url)
        const EventsLogin = new EventsLoginObjects(page)
        await EventsLogin.objEmail.fill(testdata.username)
        await EventsLogin.objPassword.fill(testdata.password)
        await EventsLogin.objLogin.click()
        await page.waitForLoadState('networkidle')

        await use(page)

    },
    bookingAPI: async({request},use)=>{
        const EventUtils = new EventaLogin()
        var token = await EventUtils.getToken()
        const bookingResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",
                {
                    data:{
                        customerEmail : "mundru@gmail.com",
                        customerName : "Madhuu",
                        customerPhone: "4567876339",
                        eventId: 283,
                        quantity: 1
                    },
                    headers:
                    {
                        'authorization':`Bearer ${token}`,
                        'content-type': "application/json"
                    }
                }
            )
            expect(await bookingResponse.status()).toBe(201)
            const bookingJsonData = await bookingResponse.json()
            expect(await bookingJsonData.message).toBe("Booking confirmed!")
            await use(await bookingJsonData.message)

    },
    createEvent: async({request},use)=>{
        const EventUtils = new EventaLogin()
        var token = await EventUtils.getToken()
        const createEventAPIResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                data:testdata.AddEvent,
                headers:
                {
                    'authorization':`Bearer ${token}`,
                    'content-type': "application/json"
                }
                    
                
            }
        )
        let createEventResponseJson = await createEventAPIResponse.json()
        console.log("Create event response is ", createEventResponseJson)
        expect(await createEventResponseJson.message).toBe(testdata.EventMessage)
        await use(await createEventResponseJson.message )
    }
})