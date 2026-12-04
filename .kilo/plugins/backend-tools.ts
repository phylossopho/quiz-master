const plugin = {
  name: 'backend-tools',
  version: '1.0.0',
  description: 'Herramientas de desarrollo backend para BATALLA RPG (Socket.io, Node, Express-like handlers)',

  hooks: {
    'shell.env': (env: Record<string, string>) => ({
      ...env,
      PORT: '3001',
      NODE_ENV: 'development',
    }),
  },

  tools: {
    'backend:dev': {
      name: 'backend:dev',
      description: 'Inicia el servidor Socket.IO en modo desarrollo mediante npm run dev:server.',
      parameters: {
        type: 'object',
        properties: {
          port: { type: 'number', description: 'Puerto del servidor', default: 3001 },
        },
        required: [],
      },
    },
    'backend:build': {
      name: 'backend:build',
      description: 'Compila el servidor backend mediante npm run build:server.',
      parameters: { type: 'object', properties: {}, required: [] },
    },
    'backend:logs': {
      name: 'backend:logs',
      description: 'Consulta la salida del proceso activo npm run dev:server.',
      parameters: {
        type: 'object',
        properties: {
          lines: { type: 'number', description: 'Número de líneas', default: 50 },
        },
        required: [],
      },
    },
  },
};

export default plugin;
