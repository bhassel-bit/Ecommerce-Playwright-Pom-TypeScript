import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { credentials } from '../utils/credentials';
import testData from '../utils/testdata.json';
const users: { testName: string; expectedResult: string; username?: string; password?: string }[] = testData.Sheet1;
for (const data of users) {
    test(`TC02_Login - ${data.testName} @regression @datadriven${data.expectedResult === 'success' ? ' @sanity' : ''}`, async ({ page }) => {
        const home = new HomePage(page);
        const login = new LoginPage(page);
        const account = new AccountPage(page);
        const defaults = credentials();
        await home.goto();
        await home.openLogin();
        await login.login(data.username ?? defaults.username, data.password ?? defaults.password);
        if (data.expectedResult === 'success') {
            await expect(account.heading).toHaveText('My Account');
        } else {
            await expect(login.loginButton).toBeVisible();
            await expect(page).toHaveURL(/route=account\/login/);
        }
    });
}
