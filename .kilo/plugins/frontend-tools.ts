const plugin = {
  name: 'frontend-tools',
  version: '1.0.0',
  description: 'Herramientas de desarrollo frontend para BATALLA RPG (React, Tailwind, Vite, framer-motion)',

  hooks: {
    'tool.definition': (tool: any) => {
      if (tool.name === 'bash') {
        tool.description = tool.description?.replace(
          'Runs shell commands',
          'Runs shell commands (npm run dev, vite, tsc, eslint, playwright, tailwind)'
        );
      }
      return tool;
    },
    'shell.env': (env: Record<string, string>) => ({
      ...env,
      NODE_ENV: 'development',
    }),
  },

  tools: {
    'frontend:dev': {
      name: 'frontend:dev',
      description: 'Inicia el cliente Vite de BATALLA RPG en el puerto 3000; npm run dev inicia además el servidor.',
      parameters: {
        type: 'object',
        properties: {},
        required: [],
      },
    },
    'frontend:typecheck': {
      name: 'frontend:typecheck',
      description: 'Ejecuta TypeScript typecheck (tsc --noEmit)',
      parameters: { type: 'object', properties: {}, required: [] },
    },
    'frontend:lint': {
      name: 'frontend:lint',
      description: 'Ejecuta ESLint en los archivos del proyecto',
      parameters: {
        type: 'object',
        properties: {
          files: { type: 'string', description: 'Archivos o patrones a limpiar' },
        },
        required: [],
      },
    },
    'frontend:build': {
      name: 'frontend:build',
      description: 'Compila cliente y servidor para producción mediante npm run build.',
      parameters: { type: 'object', properties: {}, required: [] },
    },
  },
};

export default plugin;
