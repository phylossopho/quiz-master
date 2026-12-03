@echo off
setlocal
title BATALLA RPG
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js no esta instalado. Instala Node LTS desde https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Instalando dependencias...
  call npm install
  if errorlevel 1 (
    echo Error al instalar dependencias.
    pause
    exit /b 1
  )
)

echo Iniciando BATALLA RPG (desarrollo)...
start "" /b npm run dev

echo Dev server iniciando... Vite abrira automaticamente el navegador en el puerto correcto.
echo Deja esta ventana abierta; al cerrarla se detiene el servidor.
pause