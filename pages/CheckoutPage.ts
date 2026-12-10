import type { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';
class CheckoutPage {
    readonly page: Page;
    readonly loginLink: Locator;
    readonly shippingAddress: Locator;
    readonly addressUpdated: Locator;
    readonly shippingButton: Locator;
    readonly shippingOption: Locator;
    readonly continueButton: Locator;
    readonly shippingMethod: Locator;
    readonly paymentButton: Locator;
    readonly confirmButton: Locator;
    readonly confirmation: Locator;
    constructor(page: Page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'login page' });
        this.shippingAddress = page.locator('#input-shipping-address');
        this.addressUpdated = page.getByText('Success: You have changed shipping address!');
        this.shippingButton = page.locator('#button-shipping-methods');
        this.shippingOption = page.getByRole('radio', { name: /Flat Shipping Rate/i });
        this.continueButton = page.locator('.modal.show').getByRole('button', { name: 'Continue', exact: true });
        this.shippingMethod = page.locator('#input-shipping-method');
        this.paymentButton = page.locator('#button-payment-methods');
        this.confirmButton = page.getByRole('button', { name: 'Confirm Order' });
        this.confirmation = page.getByRole('heading', { name: 'Your order has been placed!' });
    }
    async openLogin() { await this.loginLink.click(); }
    async selectShippingAddress() {
        await expect(this.shippingAddress).toBeVisible();
        await this.shippingAddress.selectOption({ index: 1 });
        await expect(this.addressUpdated).toBeVisible();
    }
    async selectShippingMethod() {
        await this.shippingButton.click();
        await this.shippingOption.check();
        await expect(this.shippingOption).toBeChecked();
        await this.continueButton.click();
        await expect(this.shippingMethod).not.toHaveValue('');
    }
    async selectPaymentMethod() {
        await this.paymentButton.click();
        await this.continueButton.click();
    }
    async confirmOrder() { await this.confirmButton.click(); }
}
export { CheckoutPage };
