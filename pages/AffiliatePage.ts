import type { Page, Locator } from '@playwright/test';
class AffiliatePage {
    readonly company: Locator;
    readonly website: Locator;
    readonly taxId: Locator;
    readonly payee: Locator;
    readonly continueButton: Locator;
    readonly success: Locator;
    constructor(page: Page) {
        this.company = page.getByRole('textbox', { name: 'Company' });
        this.website = page.getByRole('textbox', { name: 'Web Site' });
        this.taxId = page.getByRole('textbox', { name: 'Tax ID' });
        this.payee = page.getByRole('textbox', { name: '* Cheque Payee Name' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.success = page.getByText('Success: Your affiliate');
    }
    async submit({ company, website, taxId, payee }: { company: string; website: string; taxId: string; payee: string }) {
        await this.company.fill(company);
        await this.website.fill(website);
        await this.taxId.fill(taxId);
        await this.payee.fill(payee);
        await this.continueButton.click();
    }
}
export { AffiliatePage };
