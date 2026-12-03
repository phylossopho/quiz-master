@echo off
setlocal enableextensions
title BATALLA RPG - Reinicio Limpio
cd /d "%~dp0"

echo ============================================================
echo   BATALLA RPG - Reinicio con cache refrescada
echo ============================================================
echo.

echo [1/4] Verificando servicios previos...
echo   AVISO: cierra manualmente cualquier servidor de desarrollo (npm run dev)
echo   antes de continuar para evitar conflictos de puerto.
timeout /t 3 /nobreak >nul
echo   Continuando...

echo [2/4] Limpiando cache y archivos de compilacion...
if exist "dist" rmdir /s /q "dist"
if exist "dist-server" rmdir /s /q "dist-server"
if exist "node_modules\.cache" rmdir /s /q "node_modules\.cache"
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite"
echo   Cache limpiada.

echo [3/4] Compilando el proyecto...
call npm run build
if errorlevel 1 (
  echo.
  echo ERROR: Fallo la compilacion.
  pause
  exit /b 1
)
echo   Compilacion exitosa.

echo [4/4] Iniciando BATALLA RPG...
start "" /b node dist-server\server\index.js
timeout /t 2 /nobreak >nul
start "" http://localhost:3001
echo.
echo Servidor activo en http://localhost:3001
echo Deja esta ventana abierta; al cerrarla se detiene el servidor.
echo.
echo ============================================================
pause
endlocal
