import { expect, test, type Page } from '@playwright/test';
import path from 'node:path';

const TEST_FILE = path.resolve('Aritmetica_basica_v3.txt');

async function enterMenu(page: Page) {
  await page.goto('/');
  await page.locator('.welcome').click();
  await expect(page.getByRole('heading', { name: /Elige/ })).toBeVisible();
}

async function importQuestions(page: Page) {
  await page.getByRole('heading', { name: 'Biblioteca de tests' }).click();
  await page.getByRole('button', { name: 'Importar test' }).click();
  await page.locator('input[type="file"]').setInputFiles(TEST_FILE);
  await expect(page.getByRole('status').filter({ hasText: /importado/i })).toBeVisible();
  await enterMenu(page);
}

async function chooseTest(page: Page) {
  await page.getByRole('button', { name: /Elegir test/ }).click();
  await page.locator('dialog button').filter({ hasText: /Aritmetica/i }).click();
}

test('la respuesta resuelve el ataque, conserva la batalla visible y cambia el turno automáticamente', async ({ browser }) => {
  const hostContext = await browser.newContext();
  const guestContext = await browser.newContext();
  const host = await hostContext.newPage();
  const guest = await guestContext.newPage();
  const hostSockets: string[] = [];
  const guestSockets: string[] = [];
  const countSound = () => {
    const audio = window.AudioContext?.prototype;
    if (!audio) return;
    const original = audio.createOscillator;
    audio.createOscillator = function () {
      const target = window as Window & { __soundCount?: number };
      target.__soundCount = (target.__soundCount ?? 0) + 1;
      return original.call(this);
    };
  };
  await hostContext.addInitScript(countSound);
  await guestContext.addInitScript(countSound);
  host.on('websocket', (socket) => hostSockets.push(socket.url()));
  guest.on('websocket', (socket) => guestSockets.push(socket.url()));

  try {
    await enterMenu(host);
    await enterMenu(guest);
    await importQuestions(host);
    await importQuestions(guest);

    await host.getByRole('heading', { name: 'Multijugador' }).click();
    await guest.getByRole('heading', { name: 'Multijugador' }).click();
    await host.getByRole('button', { name: 'Crear partida' }).click();
    const code = (await host.locator('.lobby-code').textContent())?.trim();
    expect(code).toBeTruthy();

    await guest.locator('input[maxlength="4"]').fill(code!);
    await guest.getByRole('button', { name: 'Unirse' }).click();
    await expect(guest.locator('.lobby-code')).toHaveText(code!);
    await chooseTest(host);
    await chooseTest(guest);
    await host.getByRole('button', { name: 'Iniciar batalla' }).click();
    await expect(host.getByTestId('first-attack-animation')).toBeHidden({ timeout: 5000 });
    await expect.poll(() => hostSockets.some((url) => url.includes('/socket.io/'))).toBe(true);
    await expect.poll(() => guestSockets.some((url) => url.includes('/socket.io/'))).toBe(true);

    const players = [host, guest] as const;
    await expect.poll(async () => Number(await Promise.all(players.map((page) => page.getByText('Elige una pregunta para atacar').isVisible()))
      .then((visible) => visible.filter(Boolean).length))).toBe(1);
    const attacker = await host.getByText('Elige una pregunta para atacar').isVisible() ? host : guest;
    const defender = attacker === host ? guest : host;

    const selectStartedAt = Date.now();
    await attacker.locator('ul.section-stack button').first().click();
    await expect(defender.getByText('El enemigo pregunta')).toBeVisible();
    const selectToQuestionMs = Date.now() - selectStartedAt;
    console.log(`Selección a pregunta visible: ${selectToQuestionMs} ms`);
    expect(selectToQuestionMs).toBeLessThan(750);
    await expect(attacker.getByRole('status').filter({ hasText: 'Esperando la respuesta del rival' })).toBeVisible();
    await expect(defender.locator('.battle-stage')).toBeVisible();
    await expect(attacker.locator('.battle-stage')).toBeVisible();
    const answerStartedAt = Date.now();
    const prompt = (await defender.locator('.question-card__text').textContent())?.trim() ?? '';
    const correctAnswer = await defender.evaluate((selectedPrompt) => {
      const tests = JSON.parse(localStorage.getItem('batalla-rpg-tests') ?? '[]') as Array<{
        questions?: Array<{ prompt: string; correct: string }>;
      }>;
      return tests.flatMap((item) => item.questions ?? []).find((question) => question.prompt === selectedPrompt)?.correct ?? '';
    }, prompt);
    expect(correctAnswer).not.toBe('');
    await defender.locator('.answers-card button').filter({ hasText: correctAnswer }).click();
    await expect(defender.getByText('Elige una pregunta para atacar')).toBeVisible();
    const answerToNextTurnMs = Date.now() - answerStartedAt;
    console.log(`Respuesta a siguiente turno: ${answerToNextTurnMs} ms`);
    expect(answerToNextTurnMs).toBeLessThan(750);
    await expect(attacker.locator('.battle-stage')).toBeVisible();
    await expect(defender.locator('.battle-stage')).toBeVisible();
    await expect(attacker.getByText(/Esperando la pregunta del rival/)).toBeVisible();
    await expect(attacker.getByRole('button', { name: 'Pasar turno' })).toHaveCount(0);
    await expect(attacker.getByText(/Correcto|Incorrecto/)).toHaveCount(0);
    await expect.poll(() => defender.evaluate(() => (window as Window & { __soundCount?: number }).__soundCount ?? 0)).toBe(2);
    expect(await attacker.evaluate(() => (window as Window & { __soundCount?: number }).__soundCount ?? 0)).toBe(0);

    await expect.poll(async () => Number(await Promise.all(players.map((page) => page.getByText('Elige una pregunta para atacar').isVisible()))
      .then((visible) => visible.filter(Boolean).length)), { timeout: 5000 }).toBe(1);
    await expect(defender.getByText('Elige una pregunta para atacar')).toBeVisible();
    await expect(attacker.getByText('Elige una pregunta para atacar')).toHaveCount(0);
  } finally {
    await hostContext.close();
    await guestContext.close();
  }
});
