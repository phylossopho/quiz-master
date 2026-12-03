import { test, expect } from '@playwright/test';

test('verificar servidor puerto 3001 (como cmd)', async ({ page }) => {
  await page.goto('http://localhost:3001');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'character-stack-3001.png', fullPage: true });
});
