import type { Page, Locator } from '@playwright/test';
class AccountPage {
    readonly heading: Locator;
    readonly affiliateLink: Locator;
    constructor(page: Page) {
        this.heading = page.locator('h1');
        this.affiliateLink = page.getByRole('link', { name: 'Affiliate', exact: true });
    }
    async openAffiliate() { await this.affiliateLink.click(); }
}
export { AccountPage };
