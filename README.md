# ⚔️ BATALLA RPG - Juego educativo multiplayer local

> **Juego educativo multiplayer local** para practicar **cualquier materia** mediante tests de opción múltiple: 1 pregunta, 1 respuesta correcta, 3 distractores y una explicación breve. Hasta **4 jugadores** en tiempo real. Funciona offline, instalable como app (PWA).

---

## ✨ Características

| Feature | Detalle |
|---------|---------|
| 🎮 **Multiplayer local** | Hasta 4 jugadores simultáneos (WebSockets, sala por código alfanumérico de 4 caracteres) |
| 🏃 **Single Player** | Práctica libre |
| 📚 **Multi-materia** | Aritmética, ciencias, historia… cualquier test con el mismo formato |
| 📱 **Multiplataforma** | Windows, Linux, Android, iOS (navegador) |
| 🔀 **Aleatoriedad total** | Preguntas y opciones **barajadas cada partida** |
| ♿ **WCAG 2.1 AA** | Accesible: teclado, screen readers, contraste, motion reduce |
| 🌙 **4 Temas** | Light, Light High-Contrast, Dark, Dark High-Contrast |
| 📦 **PWA** | Instalable, offline-first, "Add to Home Screen" |
| 🎨 **UI Moderna** | shadcn/ui + Tailwind + Framer Motion |
| ⚡ **Zero-config** | `npm run dev` → abre en LAN → juega |

---

## 🚀 Inicio Rápido

```bash
# 1. Clona el repositorio
git clone https://github.com/TU_USUARIO/batalla-rpg.git
cd batalla-rpg

# 2. Instala dependencias
npm install

# 3. Inicia (servidor + cliente con HMR)
npm run dev
```

> **¡Listo!** Se abre `http://localhost:3001`  
> En otros dispositivos de la misma red: abre la PWA instalada → "Unirse" → código de 4 caracteres

---

## 🎯 Cómo Jugar

### Multijugador (2-4 jugadores)
1. **Host** abre la app → "Crear Partida" → se genera código **K7M2**
2. **Jugadores** abren la PWA instalada → "Unirse" → teclean **K7M2**
3. Host pulsa **"Iniciar Batalla"**
4. **Cada ronda:** misma pregunta para todos, opciones barajadas
5. Responden tocando/tecleando (1-4 o click)
6. Feedback inmediato ✅/❌ + explicación
7. **Gana** quien más aciertos al final

### Single Player
- **Práctica Libre**: sin tiempo, elige nivel, revisa explicaciones

---

## 🎲 Aleatoriedad (Diseño)

```typescript
// Cada partida nueva:
// Fisher-Yates: barajado uniforme (sin sesgo).
function shuffle<T>(arr: T[], rng: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 1. Nivel seleccionado → pool de preguntas
// 2. shuffle(pool) → array ordenado aleatorio
// 3. Por pregunta: shuffle([correcta, ...distractores]) → opciones
```

**Resultado:** Ninguna partida es igual. Memorizar posiciones no sirve.

---

## 📚 Fuente de Preguntas

Las preguntas se cargan desde un archivo de texto plano con **formato genérico**, válido para cualquier materia (aritmética, ciencias, historia, etc.). Ejemplo incluido: `Aritmetica_basica_v3.txt` (54 preguntas, 3 niveles).

Estructura por pregunta:
- `[P]` Enunciado
- `[OK]` Respuesta correcta
- `[R]` 3 distractores (4 opciones en total)
- `[EXPLICA]` Explicación breve de por qué la correcta lo es

> El mismo formato se reutiliza para cualquier banco de preguntas; solo cambia el contenido.

**Codificación: UTF-8 (sin BOM).** Imprescindible para que se vean los acentos y la `ñ` (está, por qué, niño, pingüino…). Si el editor guarda el archivo en ANSI o UTF-16, esos caracteres se corrompen. Los saltos de línea pueden ser LF o CRLF.

---

## 🖼️ Recursos visuales

Los assets están en `imagenes/` (formato **WebP**) y se organizan por rol:

| Carpeta | Contenido | Uso |
|---------|-----------|-----|
| `imagenes/*.webp` | Retratos de clase (guerrero, maga, asesino, clérigo, `incognito`…) | Selección de personaje |
| `imagenes/sprites/<clase>/frente/` | `espera`, `ataque`, `herido` | **Enemigos**: se ven de frente |
| `imagenes/sprites/<clase>/espalda/` | `espera`, `ataque`, `herido` | **Nuestro personaje**: se ve de espaldas |
| `imagenes/sprites/<clase>/victoria.webp` | — | Animación de victoria |
| `imagenes/sprites/<clase>/derrota.webp` | — | Animación de derrota |
| `imagenes/fondos/back_01…12.webp` | 12 escenarios | Fondo de la batalla |
| `imagenes/power ups/001…028.webp` | 28 iconos | Power-ups / mejoras |

**Convención:** `frente` = enemigos (nos miran), `espalda` = jugador (lo vemos por detrás).

---

## 🏗️ Arquitectura

**Principio: modularidad estricta.** Cada función, hook o componente vive en su propio archivo, con un solo responsable. Un archivo = una idea.

```
batalla-rpg/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── server/                          # Node.js + Express + Socket.io
│   ├── index.ts                     # Arranque: HTTP + Socket.io, puerto 3001
│   ├── config/
│   │   ├── env.ts                   # Lee PORT, GAME_MAX_PLAYERS, timeouts
│   │   └── constants.ts             # Constantes (4 chars, límites)
│   ├── rooms/
│   │   ├── createRoom.ts            # Crea sala + código alfanumérico único
│   │   ├── joinRoom.ts              # Valida código y añade jugador
│   │   ├── leaveRoom.ts             # Saca jugador / disuelve sala vacía
│   │   ├── startGame.ts             # Inicia partida (state machine)
│   │   ├── nextRound.ts             # Avanza de ronda
│   │   ├── submitAnswer.ts          # Registra y valida respuesta
│   │   ├── endGame.ts               # Finaliza y emite resultados
│   │   └── roomStore.ts             # Mapa de salas en memoria
│   ├── questions/
│   │   ├── parseQuestionFile.ts     # Lee el TXT genérico
│   │   ├── parseQuestionBlock.ts    # Parsea [P]/[OK]/[R]/[EXPLICA]
│   │   ├── loadQuestionBank.ts      # Carga y cachea el banco
│   │   └── pickQuestions.ts         # Selecciona N preguntas al azar
│   ├── realtime/
│   │   ├── socketHandlers.ts        # Registro de eventos
│   │   ├── emitToRoom.ts            # Emisión tipada a sala
│   │   └── cors.ts                  # CORS para LAN
│   └── utils/
│       ├── generateRoomCode.ts      # Código alfanumérico de 4 chars
│       ├── shuffle.ts               # Fisher-Yates
│       └── logger.ts
├── src/                             # React 18 + TS + Vite
│   ├── main.tsx
│   ├── App.tsx                      # Router: / (menú) → /game (partida)
│   ├── app/
│   │   ├── routes.tsx
│   │   └── providers.tsx            # Theme + Store providers
│   ├── components/
│   │   ├── ui/                      # shadcn/ui (cada primitiva su archivo)
│   │   │   ├── button.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   └── theme-selector.tsx
│   │   └── game/
│   │       ├── mode-select.tsx
│   │       ├── level-select.tsx
│   │       ├── character-stack.tsx  # Selección personaje (tarjetas apiladas)
│   │       ├── lobby.tsx
│   │       ├── player-list.tsx
│   │       ├── battle-stage.tsx
│   │       ├── question-panel.tsx
│   │       ├── question-card.tsx
│   │       ├── option-button.tsx
│   │       ├── feedback-panel.tsx
│   │       ├── feedback.tsx
│   │       └── results.tsx
│   ├── hooks/
│   │   ├── useGame.ts
│   │   ├── useSocket.ts
│   │   ├── useCountdown.ts
│   │   ├── useKeyboard.ts
│   │   └── useReducedMotion.ts
│   ├── store/
│   │   ├── gameStore.ts
│   │   ├── themeStore.ts
│   │   └── slices/
│   │       ├── roomSlice.ts
│   │       ├── playerSlice.ts
│   │       ├── questionSlice.ts
│   │       └── uiSlice.ts
│   ├── lib/
│   │   ├── shuffle.ts
│   │   ├── cn.ts
│   │   ├── format.ts
│   │   └── assets.ts
│   ├── types/
│   │   ├── question.ts
│   │   ├── room.ts
│   │   ├── player.ts
│   │   └── game.ts
│   └── styles/
│       └── globals.css              # Tailwind + 4 temas (CSS vars)
├── public/
│   ├── manifest.webmanifest         # PWA config
│   └── icons/                       # PWA icons (192, 512, maskable)
└── dist/                            # Build producción
```

**Reglas de modularidad:**
- Una función exportada por archivo (salvo `index.ts` de barril, que solo re-exporta).
- Sin límite de líneas por archivo; prioriza una función/hook/componente por archivo.
- Dependencias en una sola dirección: `components → hooks → store/lib → types`.
- Cada slice de store y cada handler de socket es independiente y testeable por separado.

---

## ♿ Accesibilidad (WCAG 2.1 AA)

| Criterio | Implementación |
|----------|----------------|
| **1.4.3 Contraste** | 4.5:1 mínimo en los 4 temas, validado |
| **2.1.1 Teclado** | `Tab`/`Shift+Tab`, `Enter`/`Space`, `ArrowUp/Down`, `1-4`, `Esc` |
| **2.4.3 Foco visible** | `focus-visible:ring-2 ring-offset-2` en todo interactivo |
| **1.3.1 Semántica** | `<main>`, `<section>`, `<article>`, headings `h1→h2→h3` |
| **4.1.2 ARIA** | Radix UI = roles/estados nativos correctos |
| **2.5.5 Target 44px** | Botones `min-h-[44px] min-w-[44px]` |
| **Reduced Motion** | `@media (prefers-reduced-motion)` desactiva animaciones |
| **High Contrast** | `@media (prefers-contrast: more)` bordes forzados |
| **Live Regions** | `aria-live="polite/assertive"` para anuncios SR |
| **Idioma** | `<html lang="es">` |

**Test:** `npm run test:a11y` (axe-core) · `npm run test:lighthouse`

---

## 🎨 4 Temas (CSS Variables)

```css
/* Light - por defecto */
--bg: 255 255 255;     --fg: 15 23 42;
--accent: 37 99 235;   --border: 226 232 240;

/* Light High Contrast */
--bg: 255 255 255;     --fg: 0 0 0;
--accent: 0 0 200;     --border: 0 0 0;

/* Dark */
--bg: 15 23 42;        --fg: 248 250 252;
--accent: 96 165 250;  --border: 51 65 85;

/* Dark High Contrast */
--bg: 0 0 0;           --fg: 255 255 255;
--accent: 100 200 255; --border: 255 255 255;
```

Selector en UI: ☀️ Light | 🌑 Dark | ☀️⚡ Light HC | 🌑⚡ Dark HC

---

## 🛠️ Scripts Disponibles

```bash
npm run dev           # Dev: cliente (Vite HMR) + servidor (tsx watch)
npm run build         # Build producción (client + server bundle)
npm run start         # Producción: node dist-server/server/index.js
npm run preview       # Preview build local
npm run test:a11y     # axe-core audit
npm run test:lighthouse # Lighthouse CI (a11y, perf, pwa)
npm run test:unit     # Unit tests
npm run lint          # ESLint + Prettier
npm run typecheck     # tsc --noEmit
```

---

## 📦 Despliegue Local (Producción)

```bash
npm run build
npm run start         # Sirve en puerto 3001
```

**Como servicio (systemd / PM2 / NSSM):**
```ini
# systemd /etc/systemd/system/batalla-rpg.service
[Service]
ExecStart=/usr/bin/node /ruta/dist/server/index.js
WorkingDirectory=/ruta/batalla-rpg
Restart=always
Environment=NODE_ENV=production PORT=3001
```

---

## 🔧 Configuración (`.env` opcional)

```env
PORT=3001                    # Puerto servidor
GAME_MAX_PLAYERS=4           # Máximo jugadores
GAME_QUESTIONS_PER_ROUND=18  # Preguntas por partida (18/36/54) — selección aleatoria sin patrón
GAME_TURN_TIMEOUT=30000      # ms por turno (0 = sin límite)
```

---

## 📱 Instalación PWA (Requerida para Multiplayer)

| Plataforma | Pasos |
|------------|-------|
| **Android (Chrome)** | Menú (⋮) → "Instalar app" / "Añadir a pantalla de inicio" |
| **iOS (Safari)** | Share (□↑) → "Añadir a pantalla de inicio" |
| **Windows/Linux (Chrome/Edge)** | Barra de dirección → icono 📥 "Instalar" |
| **Desktop (PWA)** | Click derecho en acceso directo → "Abrir como ventana" |

> **Importante:** Cada dispositivo debe tener la PWA instalada **antes** de unirse a una partida.

---

## 📄 Licencia

MIT — Úsalo, modifícalo, compártelo.

---

## 🙏 Créditos

- Preguntas: `Aritmetica_basica_v3.txt` (54 preguntas, 3 niveles) — ejemplo de banco genérico
- UI: [shadcn/ui](https://ui.shadcn.com/) · [Radix UI](https://www.radix-ui.com/)
- Animaciones: [Framer Motion](https://www.framer.com/motion/)
- Tiempo real: [Socket.io](https://socket.io/)
- Icons: [Lucide](https://lucide.dev/)
- PWA: [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)