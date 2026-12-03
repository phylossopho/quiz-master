import { test, expect } from '@playwright/test';

test('navegación completa hasta pantalla de personaje', async ({ page }) => {
  await page.goto('/');

  // Welcome -> Menu
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await expect(page.getByRole('heading', { name: 'Elige cómo jugar' })).toBeVisible();

  // Menu -> Practica libre
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Test' })).toBeVisible();

  // test-select -> Banco general -> level
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Nivel' })).toBeVisible();

  // level -> Todas -> character
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();
});

test('seleccionar personaje por clic directo en tarjeta', async ({ page }) => {
  await page.goto('/');

  // Navegar hasta character screen
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  // Ver que las tarjetas de personaje están visibles
  const cards = page.locator('.character-stack__card');
  await expect(cards.first()).toBeVisible();
  await expect(cards.last()).toBeVisible();

  // Hacer click en la última tarjeta (no seleccionada inicialmente)
  const lastCard = cards.last();
  await lastCard.click();

  // La tarjeta clickeada debería ahora tener aria-pressed=true
  await expect(lastCard).toHaveAttribute('aria-pressed', 'true');

  await page.screenshot({ path: 'character-stack-click.png', fullPage: true });
});

test('navegar personajes con botón siguiente', async ({ page }) => {
  await page.goto('/');

  // Navegar hasta character screen
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const nextBtn = page.getByRole('button', { name: 'Personaje siguiente' });
  const initiallySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');

  // Click siguiente
  await nextBtn.click();

  // Ahora debería haber una tarjeta diferente seleccionada
  const newlySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'character-stack-next.png', fullPage: true });
});

test('navegar personajes con botón anterior', async ({ page }) => {
  await page.goto('/');

  // Navegar hasta character screen
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const prevBtn = page.getByRole('button', { name: 'Personaje anterior' });

  // Esperar a que haya exactamente una tarjeta seleccionada
  const initiallySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');

  // Click anterior
  await prevBtn.click();

  // Ahora debería haber una tarjeta diferente seleccionada
  const newlySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'character-stack-prev.png', fullPage: true });
});

test('arrastrar con el mouse cambia el personaje seleccionado al soltar', async ({ page }) => {
  await page.goto('/');

  // Navegar hasta character screen
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  // Obtener la tarjeta seleccionada inicialmente
  const initiallySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(initiallySelected).toHaveCount(1);
  const initiallySelectedId = await initiallySelected.getAttribute('data-id');

  // Obtener bounding box del contenedor de drag para hacer el arrastre sobre él
  const dragContainer = page.locator('.character-stack__drag');
  const box = await dragContainer.boundingBox();
  if (!box) throw new Error('No se pudo obtener el bounding box del contenedor de drag');

  const startX = box.x + box.width / 2;
  const startY = box.y + box.height / 2;
  const endX = startX - 200;  // arrastrar 200px hacia la izquierda

  // Despachar eventos de puntero directamente para activar los pointer events del componente
  await page.evaluate(({ startX, startY, endX }) => {
    const el = document.querySelector('.character-stack__drag');
    if (!el) return;

    const down = new PointerEvent('pointerdown', {
      clientX: startX,
      clientY: startY,
      bubbles: true,
      cancelable: true,
      pointerId: 1,
    });
    el.dispatchEvent(down);

    // Simular movimiento intermedio
    const move = new PointerEvent('pointermove', {
      clientX: endX,
      clientY: startY,
      bubbles: true,
      cancelable: true,
      pointerId: 1,
    });
    el.dispatchEvent(move);

    const up = new PointerEvent('pointerup', {
      clientX: endX,
      clientY: startY,
      bubbles: true,
      cancelable: true,
      pointerId: 1,
    });
    el.dispatchEvent(up);
  }, { startX, startY, endX });

  // Esperar a que React procese el cambio de estado
  await page.waitForTimeout(500);

  // Ahora debería haber una tarjeta diferente seleccionada
  const newlySelected = page.locator('.character-stack__card[aria-pressed="true"]');
  await expect(newlySelected).toHaveCount(1);
  const newlySelectedId = await newlySelected.getAttribute('data-id');
  expect(newlySelectedId).not.toBe(initiallySelectedId);

  await page.screenshot({ path: 'character-stack-drag.png', fullPage: true });
});

