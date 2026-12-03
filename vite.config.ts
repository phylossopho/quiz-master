import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import express from 'express';
import { cpSync, existsSync } from 'node:fs';
import path from 'node:path';

function copyImagenesPlugin(): Plugin {
  return {
    name: 'copy-imagenes',
    closeBundle() {
      const source = path.join(__dirname, 'imagenes');
      const target = path.join(__dirname, 'dist', 'imagenes');
      if (existsSync(source)) cpSync(source, target, { recursive: true });
    }
  };
}

function copyDistToServerPlugin(): Plugin {
  return {
    name: 'copy-dist-to-server',
    closeBundle() {
      const source = path.join(__dirname, 'dist');
      const target = path.join(__dirname, 'dist-server', 'dist');
      if (existsSync(source)) cpSync(source, target, { recursive: true });
    }
  };
}

export default defineConfig({
  base: './',
  build: {
    sourcemap: false,
  },
  plugins: [
    react(),
    copyImagenesPlugin(),
    copyDistToServerPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icon.svg'],
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        sourcemap: false
      },
      manifest: {
        name: 'Quiz Master',
        short_name: 'Quiz Master',
        description: 'Juego educativo multiplayer local de preguntas',
        theme_color: '#1e293b',
        background_color: '#0f172a',
        display: 'standalone',
        lang: 'es',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ],
  server: {
    host: true,
    port: 3000,
    proxy: {
      '/socket.io': { target: 'http://localhost:3001', ws: true },
      '/api': 'http://localhost:3001'
    }
  },
  configureServer(server) {
    const imagenesPath = path.join(__dirname, 'imagenes');
    server.middlewares.use('/imagenes', express.static(imagenesPath));

    // Evitar caché agresiva en desarrollo para que siempre se vea la versión actual
    server.middlewares.use((_, res, next) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      next();
    });
  }
});