import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CategoryPage } from '../pages/CategoryPage';
import { ProductPage } from '../pages/ProductPage';
test('TC03_AddToCart @regression', async ({ page }) => {
    const home = new HomePage(page);
    const category = new CategoryPage(page);
    const product = new ProductPage(page);
    await home.goto();
    await home.openAllLaptopsAndNotebooks();
    await category.selectHP();
    await product.setDeliveryDate();
    await product.addToCart();
    await expect(product.success).toContainText('Success');
});
