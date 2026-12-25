//const {locator} = require('@playwright/test')

class EventsLoginObjects
{
    constructor(page)
    {
        this.page = page
        this.objEmail = this.page.locator("[id='email']")
        this.objPassword = this.page.locator("[id='password']")
        this.objLogin = this.page.locator('[id="login-btn"]')
        this.objCustomerName = this.page.locator('[id="customerName"]')
        this.objCustomerEmail = this.page.locator('[id="customer-email"]')
        this.objPhoneNumber = this.page.locator("[id='phone']")
        this.objConfirmBtn = this.page.locator('[id="confirm-booking"]')


    }
}
module.exports = {EventsLoginObjects};