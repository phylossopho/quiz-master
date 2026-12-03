@echo off
setlocal enableextensions
title Instalador MCP - BATALLA RPG

echo ============================================================
echo   Instalador de servidores MCP para BATALLA RPG
echo ============================================================
echo.

set "ROOT=%~dp0"
pushd "%ROOT%" >nul

echo [1/5] Comprobando Node.js...
where node >nul 2>nul
if errorlevel 1 (
  echo   ERROR: Node.js no esta instalado.
  echo   Instala Node.js LTS desde https://nodejs.org y vuelve a ejecutar.
  goto :fin
)
for /f "delims=" %%v in ('node --version') do echo   Node.js %%v

echo [2/5] Comprobando npx...
where npx >nul 2>nul
if errorlevel 1 (
  echo   ERROR: npx no esta disponible junto con Node.js.
  goto :fin
)
echo   npx OK

echo [3/5] Creando carpeta .kilo...
if not exist ".kilo" mkdir ".kilo"

echo [4/5] Comprobando configuracion...
if not exist ".kilo\kilo.json" (
  echo   ERROR: falta el archivo .kilo\kilo.json
  goto :fin
)
echo   .kilo\kilo.json OK

echo [5/5] Preparando paquetes MCP (puede tardar la primera vez)...
echo   - shadcn
call npx -y shadcn@latest --version >nul 2>nul
echo   - chrome-devtools
call npx -y chrome-devtools-mcp@latest --version >nul 2>nul
echo   - playwright
call npx -y @playwright/mcp@latest --version >nul 2>nul
echo   - context7 (remoto, no requiere descarga)

echo.
echo Comprobando Kilo CLI...
where kilo >nul 2>nul
if not errorlevel 1 (
  call kilo mcp list
) else (
  echo   Kilo CLI no esta en el PATH; comprueba los MCP desde Kilo Desktop.
)

echo.
echo ============================================================
echo   Listo. Abre Kilo Desktop y revisa:
echo   Settings ^> Agent Behaviour ^> MCP Servers
echo   Deben aparecer: context7, playwright, chrome-devtools, shadcn
echo ============================================================

:fin
echo.
pause
popd
endlocal