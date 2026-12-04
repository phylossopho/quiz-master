# Arquitectura actual de Quiz Master / Batalla RPG

Guía de trabajo del proyecto. Actualizarla cuando cambien el flujo de pantallas, las reglas del duelo o los límites entre cliente y servidor.

## Stack

- Cliente: React 18, TypeScript, Vite, Tailwind CSS y Framer Motion.
- Estado de interfaz y juego: Zustand en src/store/gameStore.ts, dividido por slices.
- Servidor: Node.js, Express y Socket.IO; entrypoint en server/index.ts.
- PWA: vite-plugin-pwa, manifest y service worker configurados en vite.config.ts.
- Salas: estado en memoria del servidor; no hay base de datos.

## Flujo de pantallas

- Entrada: welcome → menu.
- Biblioteca: menu → library.
- Práctica: menu → test-select → level → character → game → results.
- Multijugador: menu → lobby → game → results.

Las pantallas se seleccionan con el estado screen; no hay router de URL. El flujo de navegación está en src/App.tsx y las transiciones se delegan a hooks/actions.

## Reglas del duelo multijugador

1. Un anfitrión crea una sala; el rival se une con el código de cuatro caracteres.
2. Cada jugador asigna su propio TestSet; el anfitrión inicia la partida con una cantidad de preguntas entre 15 y 30.
3. El servidor sortea el primer atacante; el cliente muestra una animación de 1,3 segundos. Durante ella, cada cliente precarga las preguntas y opciones que puede recibir y el sonido de acierto.
4. En fase select, el atacante elige una pregunta de una oferta aleatoria de hasta cuatro preguntas de su test.
5. En fase answer, el otro jugador responde. Si falla, recibe daño; si acierta, contraataca y daña al atacante.
6. Tras responder, el servidor calcula el daño y cambia el turno en la misma operación. No hay confirmación manual ni espera para mostrar texto de correcto/incorrecto; la animación visual del golpe corre mientras ya puede continuar el siguiente turno. Solo quien acertó escucha el sonido de acierto.

La comunicación intenta WebSocket primero y conserva long-polling como respaldo. Las preguntas posibles del rival y sus opciones se precargan al inicio del duelo; al seleccionar, Socket.IO envía el ID de la pregunta junto con un snapshot pequeño de sala, sin retransmitir los tests completos. Los previews que llegan al cliente no incluyen la respuesta correcta.

RoomPhase en src/types/room.ts distingue select y answer. Las reglas del servidor están separadas en server/rooms. La mecánica de combate está diseñada como duelo entre dos jugadores, aunque GAME_MAX_PLAYERS define el máximo de conexiones aceptadas por sala.

## Práctica y tests

- El modo práctica utiliza el banco incluido o el test seleccionado y prepara 18 preguntas.
- La biblioteca importa TXT y JSON, mantiene borradores de preguntas incompletas y permite editar y exportar TestSet.
- La forma del modelo está en src/types/question.ts; el parser está en src/lib/tests/parseTestFile.ts y sus adaptadores.

## Estado y persistencia

- src/store/gameStore.ts combina slices para UI, jugador, preguntas, combate, layout, configuración, estadísticas y tests.
- Los tests se guardan con la clave localStorage batalla-rpg-tests.
- El layout de batalla se guarda en localStorage y es compartido por Práctica y Multijugador.
- Las preferencias se guardan localmente; el tema tiene su propia clave.
- El estado de una sala reside solo en la memoria del proceso servidor. Reiniciar el servidor termina las salas activas.

El respaldo se genera en src/lib/backup.ts y se ofrece en Configuración general → Datos. Contiene layout, preferencias, tema y tests; los tests importados se combinan por ID. Los JSON antiguos que solo contienen layout siguen aceptándose.

## Selección de personaje

Las pantallas actuales importan CharacterCoverFlow desde src/components/game/character-coverflow.tsx. Usa la lógica de gesto de src/hooks/layout/useCharacterDrag.ts y estilos coverflow en src/styles/modern.css. CharacterStack existe como implementación anterior, pero no lo usan las pantallas principales.

## Archivos de referencia

- src/App.tsx: composición y flujo de pantallas.
- src/hooks/useGame.ts y src/hooks/useMultiplayer.ts: acceso a los modos.
- src/hooks/actions/: transición de modo, selección y arranque.
- src/hooks/useRoomEvents.ts: eventos recibidos de Socket.IO.
- server/realtime/socketHandlers.ts: registro de eventos, previews de tests y snapshots de sala para Socket.IO.
- server/rooms/: creación, inicio, ataque, respuesta, cambio de turno y fin.
- src/lib/combat/: HP, daño y número de opciones por ataque.
- src/components/game/config/: configuración de batalla y editor de layout.
- src/components/game/general-config/: tema, texto, sonido, animación, navegación y datos.

## Configuración y comandos

- Vite escucha en el puerto 3000 y redirige /api y /socket.io al servidor en 3001.
- npm run dev inicia cliente y servidor.
- npm run build compila el cliente y el servidor; npm start arranca el servidor compilado.
- npm run test:unit ejecuta pruebas unitarias.
- npm run test:a11y ejecuta la auditoría axe de la pantalla inicial.
- npx playwright test tests/ui-consistency.spec.ts cubre temas y lobby adaptable.
- npx playwright test tests/multiplayer-flow.spec.ts cubre una ronda con dos sesiones, WebSocket, precarga, cambio inmediato de turno y sonido solo para quien acierta.

La prueba de flujo multijugador se ejecuta con Playwright Test y usa dos contextos de navegador independientes. El flujo de lobby, selección de pregunta y respuesta está cubierto en tests/multiplayer-flow.spec.ts.
