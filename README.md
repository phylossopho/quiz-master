# Quiz Master · Batalla RPG

Aplicación educativa para practicar preguntas de opción múltiple en modo individual o en duelos multijugador por turnos. La interfaz es una PWA hecha con React y Vite; el servidor usa Node.js, Express y Socket.IO.

## Funciones

- **Práctica:** elegir el banco de preguntas, seleccionar dificultad y jugar una partida de 18 preguntas.
- **Biblioteca:** importar tests TXT o JSON, revisar preguntas, editar tests y exportarlos.
- **Multijugador:** crear o unirse a una sala con código de cuatro caracteres. Cada jugador asigna su propio test.
- **Duelo por turnos:** quien ataca elige una pregunta de una oferta aleatoria de cuatro; el rival responde. Una respuesta incorrecta daña al defensor y una correcta provoca un contraataque al atacante. El servidor resuelve el daño y cambia el turno de inmediato, sin pedir confirmación ni detenerse a mostrar si la respuesta fue correcta.
- **Inicio aleatorio:** el servidor sortea quién ataca primero; la animación dura 1,3 segundos. Mientras corre, cada dispositivo precarga las preguntas y opciones que podría recibir.
- **Respuesta rápida:** Socket.IO intenta WebSocket primero y conserva long-polling como respaldo. La pregunta elegida se identifica con un mensaje pequeño; las opciones y el sonido de acierto se preparan por adelantado. Solo el dispositivo de quien acertó reproduce ese sonido.
- **Personalización:** cuatro temas (claro, oscuro y sus variantes de alto contraste), fuente, tamaños, densidad de controles, sonidos, animaciones, navegación y layout de batalla.
- **Respaldo:** desde Configuración general → Datos se exportan o restauran el layout compartido por Práctica y Multijugador, el tema, las preferencias y los tests. Los tests se combinan por ID al importar.
- **PWA:** el cliente puede instalarse como aplicación. La práctica puede usar el banco incluido; una partida multijugador requiere que el servidor esté activo y que los jugadores puedan conectarse a él.

La sala admite hasta cuatro conexiones por defecto (GAME_MAX_PLAYERS), pero la mecánica de ataque y contraataque descrita está diseñada como duelo entre dos jugadores.

## Requisitos e inicio

Se necesita Node.js y npm.

    npm install
    npm run dev

El comando inicia Vite y el servidor Socket.IO. Vite abre la app en http://localhost:3000; el servidor usa http://localhost:3001. En desarrollo, Vite redirige las solicitudes /api y /socket.io al servidor.

En Windows también puedes iniciar `iniciar.cmd`. Mantiene abierta la terminal con los logs del servidor, muestra las IP detectadas y abre el navegador. Para jugar desde otros dispositivos, abre en cada uno la dirección LAN anunciada, por ejemplo `http://192.168.1.20:3000`. El puerto 3001 es interno para Socket.IO y no se introduce en el navegador.

Todos los dispositivos deben alcanzar la computadora que ejecuta el servidor por la misma red. Mantén esa computadora encendida y permite Node.js en el firewall. Una red de invitados o el aislamiento de clientes del punto de acceso puede bloquear la comunicación aunque los dispositivos estén cerca.

## Scripts npm

| Comando | Uso |
| --- | --- |
| npm run dev | Inicia servidor y cliente en modo desarrollo |
| npm run dev:server | Inicia el servidor con recarga de desarrollo |
| npm run dev:client | Inicia Vite en el puerto 3000 |
| npm run build | Compila cliente y servidor para producción |
| npm start | Ejecuta el servidor de producción ya compilado |
| npm run preview | Vista previa local del cliente compilado |
| npm run test:unit | Pruebas unitarias de parser y lógica auxiliar |
| npm run test:a11y | Prueba de accesibilidad de la pantalla inicial con axe-core |
| npx playwright test tests/ui-consistency.spec.ts | Pruebas de temas y lobby responsivo |
| npx playwright test tests/multiplayer-flow.spec.ts | Duelo completo con dos sesiones, WebSocket, precarga, respuesta rápida y sonido |
| npm run test:lighthouse | Auditoría Lighthouse CI |
| npm run lint | Ejecuta ESLint |
| npm run typecheck | Ejecuta TypeScript sin emitir archivos |

Playwright está configurado para usar Chrome y, si no existe un servidor en los puertos configurados, inicia npm run dev.

## Producción

    npm run build
    npm start

El build genera el cliente en dist/ y el servidor compilado en dist-server/; el servidor sirve el cliente y atiende Socket.IO en el puerto 3001. El archivo BATALLA-RPG-REFRESH.cmd borra carpetas de build y cachés antes de compilar. BATALLA-RPG.cmd inicia el modo desarrollo en segundo plano; `iniciar.cmd` es el lanzador de desarrollo recomendado cuando quieres consultar sus logs en una terminal abierta.

## Tests y preguntas

La biblioteca admite archivos TXT y JSON. El formato de texto admite metadatos opcionales [TEST] y [MATERIA], y bloques con [P], [OK], [R] y [EXPLICA]. Las preguntas con problemas se conservan como borradores para que puedan corregirse desde la interfaz.

El banco de ejemplo está en Aritmetica_basica_v3.txt. Los tests importados, el layout y las preferencias se guardan en el almacenamiento local del navegador. Las salas multijugador viven en memoria del servidor; se pierden si se reinicia el proceso.

## Estructura

    server/                         Express, Socket.IO y lógica de salas
    src/App.tsx                     Flujo principal de pantallas
    src/components/game/            Pantallas, juego, biblioteca y configuración
    src/hooks/                      Acciones y lógica reutilizable de interfaz
    src/store/                      Estado de juego, tests, layout y preferencias
    src/lib/                        Parser, combate, temas, respaldo y persistencia
    src/styles/                     Temas y estilos globales
    tests/                          Playwright y pruebas unitarias
    .kilo/skills/                   Guías de arquitectura y estilo del proyecto
    .kilo/plugins/                  Definiciones de herramientas de Kilo

El estado de las salas no se guarda en una base de datos. Los tests y preferencias son locales al navegador y no se sincronizan entre dispositivos; cada jugador debe importar o tener su propio test.

## Variables del servidor

Todas son opcionales:

| Variable | Predeterminado | Descripción |
| --- | ---: | --- |
| PORT | 3001 | Puerto HTTP y Socket.IO |
| GAME_MAX_PLAYERS | 4 | Máximo de conexiones aceptadas por sala |
| GAME_QUESTIONS_PER_ROUND | 18 | Cantidad por defecto si el inicio no envía una cantidad |
| GAME_TURN_TIMEOUT | 0 | Tiempo límite del turno en milisegundos; 0 desactiva el límite |

Los valores de puerto del cliente se configuran en vite.config.ts.

## Temas

Los temas disponibles son light, dark, light-hc y dark-hc. Sus variables de color están en src/styles/themes.css; los patrones compartidos de componentes están en src/styles/ui.css y src/styles/modern.css. Las preferencias de fuente y tamaño se aplican desde la configuración general.

## Notas del proyecto

Las guías para agentes y el código de plugins viven en .kilo/. Esa documentación y los plugins se incluyen en Git; la configuración local .kilo/kilo.json, sus dependencias instaladas y .mcp.json permanecen excluidas porque pueden contener rutas específicas del equipo.
