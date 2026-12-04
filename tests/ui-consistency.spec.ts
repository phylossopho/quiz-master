import { expect, test } from '@playwright/test';

async function enterMenu(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.locator('.welcome').click();
  await expect(page.locator('.mode-card')).toHaveCount(3);
}

test('los cuatro temas se aplican de forma coherente y las tarjetas respetan alto contraste', async ({ page }) => {
  await enterMenu(page);
  await page.locator('.fab:not(.fab-help)').click();

  const themes = page.getByRole('group', { name: 'Selector de tema' });
  for (const theme of [
    ['Claro', 'light'],
    ['Oscuro', 'dark'],
    ['Claro · alto contraste', 'light-hc'],
    ['Oscuro · alto contraste', 'dark-hc']
  ]) {
    await themes.getByRole('button', { name: theme[0], exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme[1]);
    await expect(themes.getByRole('button', { name: theme[0], exact: true })).toHaveAttribute('aria-pressed', 'true');
  }

  await page.locator('dialog[open] button[aria-label]').click();
  await page.locator('.mode-card').nth(0).click();
  await page.locator('.mode-card').nth(0).click();
  const levelCards = page.locator('.level-card');
  await expect(levelCards).toHaveCount(4);
  const colors = await levelCards.evaluateAll((cards) => {
    const sample = document.createElement('span');
    sample.style.backgroundColor = 'var(--card)';
    document.body.append(sample);
    const cardColor = getComputedStyle(sample).backgroundColor;
    sample.remove();
    return cards.map((card) => ({
      background: getComputedStyle(card).backgroundColor,
      icon: getComputedStyle(card.querySelector('svg')!).fill,
      cardColor
    }));
  });
  for (const color of colors) {
    expect(color.background).toBe(color.cardColor);
    expect(color.icon).not.toBe(color.background);
  }
});

test('el lobby multijugador se adapta a móvil sin desbordamiento y mantiene controles táctiles', async ({ page }) => {
  await enterMenu(page);
  await page.locator('.mode-card').nth(1).click();

  await expect(page.getByText('Crea una sala o entra con un código.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Crear una sala' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Unirse a una sala' })).toBeVisible();
  const desktopPositions = await page.locator('.multiplayer-action-card').evaluateAll((cards) =>
    cards.map((card) => ({ left: card.getBoundingClientRect().left, top: card.getBoundingClientRect().top }))
  );
  expect(desktopPositions[1].left).toBeGreaterThan(desktopPositions[0].left);
  expect(Math.abs(desktopPositions[1].top - desktopPositions[0].top)).toBeLessThan(1);

  await page.setViewportSize({ width: 390, height: 844 });
  const metrics = await page.evaluate(() => ({
    width: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    columns: getComputedStyle(document.querySelector('.multiplayer-actions')!).gridTemplateColumns,
    buttonHeights: Array.from(document.querySelectorAll('.multiplayer-action-card button'), (button) =>
      button.getBoundingClientRect().height
    )
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.width);
  expect(metrics.columns.trim().split(/\s+/)).toHaveLength(1);
  expect(metrics.buttonHeights.every((height) => height >= 44)).toBe(true);
});
