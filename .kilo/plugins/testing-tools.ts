const plugin = {
  name: 'testing-tools',
  version: '1.0.0',
  description: 'Herramientas de testing para BATALLA RPG (Playwright, a11y, screenshots)',

  hooks: {
    'shell.env': (env: Record<string, string>) => ({
      ...env,
      PLAYWRIGHT_BROWSERS_PATH: '0',
    }),
  },

  tools: {
    'test:playwright': {
      name: 'test:playwright',
      description: 'Ejecuta npx playwright test; admite un archivo de tests y modo headed opcional.',
      parameters: {
        type: 'object',
        properties: {
          file: { type: 'string', description: 'Archivo de test específico' },
          headed: { type: 'boolean', description: 'Ejecutar en modo headed', default: false },
        },
        required: [],
      },
    },
    'test:a11y': {
      name: 'test:a11y',
      description: 'Ejecuta npm run test:a11y sobre la pantalla inicial.',
      parameters: { type: 'object', properties: {}, required: [] },
    },
    'test:screenshot': {
      name: 'test:screenshot',
      description: 'Abre la URL indicada con Playwright y guarda una captura PNG en la ruta solicitada.',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Ruta de la página (ej: /)' },
          output: { type: 'string', description: 'Archivo de salida PNG' },
        },
        required: ['path', 'output'],
      },
    },
  },
};

export default plugin;
