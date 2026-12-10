import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
test('TC01_LaunchApplication @sanity @regression', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle('Your store of fun');
});
