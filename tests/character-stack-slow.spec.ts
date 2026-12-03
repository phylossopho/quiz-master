import { test, expect } from '@playwright/test';

// Tiempo de espera para que la animación spring termine (~600ms + margen)
const ANIMATION_WAIT = 1000;

test('movimiento lento: clic en tarjeta lateral con espera de animación', async ({ page }) => {
  await page.goto('/');

  // Navegar hasta character screen con pasos lentos
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Elige cómo jugar' })).toBeVisible();

  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Test' })).toBeVisible();

  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Nivel' })).toBeVisible();

  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  // Obtener la tarjeta seleccionada inicialmente
  const initiallySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');
  console.log(`Seleccionado inicialmente: ${initiallySelectedId}`);

  // Hacer clic en una tarjeta que NO esté seleccionada (la última en el DOM)
  const nonSelectedCards = page.locator('.character-stack__card:not([aria-pressed="true"])');
  const count = await nonSelectedCards.count();
  console.log(`Tarjetas no seleccionadas: ${count}`);
  await expect(count).toBeGreaterThan(0);

  const targetCard = nonSelectedCards.first();
  const targetId = await targetCard.getAttribute('data-id');
  console.log(`Haciendo clic en tarjeta: ${targetId}`);

  await targetCard.click();

  // ESPERAR A QUE TERMINE LA ANIMACIÓN (más de 600ms)
  await page.waitForTimeout(ANIMATION_WAIT);

  // Verificar que la tarjeta clickeada ahora esté seleccionada
  const newlySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  console.log(`Seleccionado después del clic: ${newlySelectedId}`);
  expect(newlySelectedId).toBe(targetId);
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'character-stack-slow-click.png', fullPage: true });
});

test('movimiento lento: botón siguiente con espera de animación', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const initiallySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');
  console.log(`Seleccionado inicialmente: ${initiallySelectedId}`);

  const nextBtn = page.getByRole('button', { name: 'Personaje siguiente' });
  await nextBtn.click();

  // ESPERAR A QUE TERMINE LA ANIMACIÓN
  await page.waitForTimeout(ANIMATION_WAIT);

  const newlySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  console.log(`Seleccionado después de siguiente: ${newlySelectedId}`);
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'character-stack-slow-next.png', fullPage: true });
});

test('movimiento lento: botón anterior con espera de animación', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const initiallySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');
  console.log(`Seleccionado inicialmente: ${initiallySelectedId}`);

  const prevBtn = page.getByRole('button', { name: 'Personaje anterior' });
  await prevBtn.click();

  // ESPERAR A QUE TERMINE LA ANIMACIÓN
  await page.waitForTimeout(ANIMATION_WAIT);

  const newlySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  console.log(`Seleccionado después de anterior: ${newlySelectedId}`);
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'character-stack-slow-prev.png', fullPage: true });
});

test('movimiento lento: múltiples cambios consecutivos con espera', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const nextBtn = page.getByRole('button', { name: 'Personaje siguiente' });

  // Cambio 1
  await nextBtn.click();
  await page.waitForTimeout(ANIMATION_WAIT);

  const id1 = await page.locator('.character-stack__card[aria-pressed="true"]').getAttribute('data-id');
  console.log(`Después del siguiente #1: ${id1}`);

  // Cambio 2
  await nextBtn.click();
  await page.waitForTimeout(ANIMATION_WAIT);

  const id2 = await page.locator('.character-stack__card[aria-pressed="true"]').getAttribute('data-id');
  console.log(`Después del siguiente #2: ${id2}`);

  // Cambio 3
  await nextBtn.click();
  await page.waitForTimeout(ANIMATION_WAIT);

  const id3 = await page.locator('.character-stack__card[aria-pressed="true"]').getAttribute('data-id');
  console.log(`Después del siguiente #3: ${id3}`);

  // Verificar que son todos diferentes
  expect(id1).not.toBe(id2);
  expect(id2).not.toBe(id3);
  expect(id1).not.toBe(id3);

  await page.screenshot({ path: 'character-stack-slow-multiple.png', fullPage: true });
});
