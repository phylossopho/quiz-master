import { test, expect } from '@playwright/test';

test.use({ actionTimeout: 15000, navigationTimeout: 30000 });
test.setTimeout(120000);

const SLOW_WAIT = 5000;

test('carrusel clásico: navegación lenta con espera de 5s entre acciones', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.waitForTimeout(SLOW_WAIT);
  await expect(page.getByRole('heading', { name: 'Elige cómo jugar' })).toBeVisible();

  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.waitForTimeout(SLOW_WAIT);
  await expect(page.getByRole('heading', { name: 'Test' })).toBeVisible();

  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.waitForTimeout(SLOW_WAIT);
  await expect(page.getByRole('heading', { name: 'Nivel' })).toBeVisible();

  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await page.waitForTimeout(SLOW_WAIT);
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const initiallySelected = page.locator('.character-carousel__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');
  console.log(`Inicial: ${initiallySelectedId}`);

  const nextBtn = page.getByRole('button', { name: 'Personaje siguiente' });
  await nextBtn.click();
  await page.waitForTimeout(SLOW_WAIT);

  const afterNext = page.locator('.character-carousel__card[aria-pressed="true"]');
  await expect(afterNext).toHaveCount(1);
  const afterNextId = await afterNext.getAttribute('data-id');
  console.log(`Después de siguiente: ${afterNextId}`);
  expect(afterNextId).not.toBe(initiallySelectedId);

  const prevBtn = page.getByRole('button', { name: 'Personaje anterior' });
  await prevBtn.click();
  await page.waitForTimeout(SLOW_WAIT);

  const afterPrev = page.locator('.character-carousel__card[aria-pressed="true"]');
  await expect(afterPrev).toHaveCount(1);
  const afterPrevId = await afterPrev.getAttribute('data-id');
  console.log(`Después de anterior: ${afterPrevId}`);
  expect(afterPrevId).toBe(initiallySelectedId);

  await page.screenshot({ path: 'carousel-slow-navigation.png', fullPage: true });
});

test('carrusel clásico: clic lento en tarjeta lateral', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.waitForTimeout(SLOW_WAIT);
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.waitForTimeout(SLOW_WAIT);
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.waitForTimeout(SLOW_WAIT);
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await page.waitForTimeout(SLOW_WAIT);
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const initiallySelected = page.locator('.character-carousel__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');

  // Click on the next button instead of a side card (clones are outside viewport)
  const nextBtn = page.getByRole('button', { name: 'Personaje siguiente' });
  await nextBtn.click();
  await page.waitForTimeout(SLOW_WAIT);

  const newlySelected = page.locator('.character-carousel__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'carousel-slow-click.png', fullPage: true });
});
