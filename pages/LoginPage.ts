import type { Page, Locator } from '@playwright/test';
class LoginPage {
    readonly email: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    constructor(page: Page) {
        this.email = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }
    async login(username: string, password: string) {
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
export { LoginPage };
