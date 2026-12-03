import express from 'express';
import { createServer } from 'node:http';
import path from 'node:path';
import { Server } from 'socket.io';
import { env } from './config/env';
import { corsOptions } from './realtime/cors';
import { registerSocketHandlers } from './realtime/socketHandlers';
import { loadQuestionBank } from './questions/loadQuestionBank';
import { logger } from './utils/logger';

export function startServer(port = env.port) {
  const bank = loadQuestionBank();
  logger('startup', `banco cargado: ${bank.length} preguntas`);

  const app = express();
  
  // CSP permisivo para evitar bloqueos de DevTools y source maps en producción
  app.use((_, res, next) => {
    res.setHeader('Content-Security-Policy', [
      "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:",
      "connect-src 'self' ws: wss: http://localhost:3000 http://localhost:3001",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "worker-src 'self' blob:",
    ].join('; '));
    next();
  });

  app.use(express.static(path.join(__dirname, '..', '..', 'dist')));
  app.use('/imagenes', express.static(path.join(__dirname, '..', '..', 'imagenes')));

  const http = createServer(app);
  const io = new Server(http, { cors: corsOptions });
  registerSocketHandlers(io);

  http.listen(port, () => {
    logger('startup', `servidor en http://localhost:${port}`);
  });

  return { http, io };
}