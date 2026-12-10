import type { Page, Locator } from '@playwright/test';
class CategoryPage {
    readonly hpProduct: Locator;
    constructor(page: Page) {
        this.hpProduct = page.locator('h4').getByRole('link', { name: 'HP LP3065', exact: true });
    }
    async selectHP() { await this.hpProduct.click(); }
}
export { CategoryPage };
