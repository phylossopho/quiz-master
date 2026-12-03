import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la pantalla inicial no tiene violaciones críticas o serias', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(
    (violation) => violation.impact === 'critical' || violation.impact === 'serious'
  );
  expect(blocking).toEqual([]);
});