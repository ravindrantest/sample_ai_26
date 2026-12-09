import { test as baseTest } from '@playwright/test'
import { LeaftapsLoginPage } from '../pages/leaftapsLogin'
import { LeaftapsHomePage } from '../pages/leaftapsHomePage'
import { LeaftapsLeadPage } from '../pages/leaftapsLeadPage'

type leaftapsFixture = {
    LeaftapsLogin: LeaftapsLoginPage
    LeaftapsHome: LeaftapsHomePage
    LeaftapsLead: LeaftapsLeadPage
}

export const test = baseTest.extend<leaftapsFixture>({

    LeaftapsLogin: async ({ page, context }, use) => {
        await use(new LeaftapsLoginPage(page, context))
    },

    LeaftapsHome: async ({ page, context }, use) => {
        const leaftapsHome = new LeaftapsHomePage(page, context);
        await use(leaftapsHome);
    },

    LeaftapsLead: async ({ page, context }, use) => {
        const leaftapsLead = new LeaftapsLeadPage(page, context);
        await use(leaftapsLead)
    },
})
