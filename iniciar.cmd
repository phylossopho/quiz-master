@echo off
if /i not "%~1"=="__iniciar_persistente" (
  start "BATALLA RPG - Iniciar" "%ComSpec%" /k ""%~f0" __iniciar_persistente"
  exit /b
)

setlocal
chcp 65001 >nul
title BATALLA RPG - Iniciar
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js no esta instalado o no esta disponible en PATH.
  echo Instala Node.js LTS y vuelve a ejecutar este archivo.
  cmd /k
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm no esta disponible en PATH.
  cmd /k
  exit /b 1
)

if not exist "node_modules" (
  echo No se encontraron las dependencias del proyecto.
  echo Instalando con npm install...
  call npm install
  if errorlevel 1 (
    echo ERROR: No se pudieron instalar las dependencias.
    cmd /k
    exit /b 1
  )
)

echo.
echo ============================================================
echo   BATALLA RPG - Servidor de desarrollo
echo ============================================================
echo.
echo Node:
node --version
echo npm:
call npm --version
echo.
echo Direccion para abrir en esta computadora:
echo   http://localhost:3000
echo Servidor Socket.IO:
echo   http://localhost:3001
echo.
echo Direcciones para otros dispositivos en la misma red:
node -e "const os=require('os');let found=false;for(const [name,items] of Object.entries(os.networkInterfaces()))for(const net of items||[])if((net.family==='IPv4'||net.family===4)&&!net.internal&&!net.address.startsWith('169.254.')){console.log('  '+name+': http://'+net.address+':3000');found=true}if(!found)console.log('  No se detectaron interfaces LAN activas.')"
echo.
echo Los dispositivos deben estar en la misma red. Si no conectan, permite Node.js
echo en el firewall de Windows y usa la IP de Wi-Fi o Ethernet, no localhost.
echo Vite mostrara abajo las direcciones realmente activas y abrira el navegador.
echo Deja esta ventana abierta. Presiona Ctrl+C para detener cliente y servidor.
echo ============================================================
echo.

echo Si el servidor se detiene, la consola seguira abierta para consultar los mensajes.
echo Escribe exit y presiona Enter cuando quieras cerrar esta ventana.
call npm run dev
echo.
echo El proceso termino con codigo %ERRORLEVEL%. La ventana permanece abierta.
cmd /k
