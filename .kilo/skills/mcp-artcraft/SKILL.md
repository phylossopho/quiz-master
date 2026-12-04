# MCP de herramientas creativas en este espacio

Inventario local observado en las configuraciones del proyecto. La app Quiz Master no depende de estos programas para compilar ni ejecutarse.

## Configuración de Kilo

.kilo/kilo.json activa Context7, Playwright MCP, Chrome DevTools MCP, shadcn MCP y FigCraft. FigCraft se configura con una ruta absoluta de Windows y raíces de automatización locales, por lo que esa configuración se mantiene fuera de Git.

## Configuración MCP de la raíz

.mcp.json contiene los lanzadores locales de EffectCraft, VectorCraft, LightCraft, AniCraft, FigCraft, PhotoCraft, FilmCraft, DesignCraft, WordCraft, SoundCraft, DeckCraft, CADCraft, GridCraft, MaterialCraft, TextureCraft y PDFCraft. El archivo está ignorado por Git y puede contener rutas o ajustes del equipo.

Cada CLI debe estar instalada y disponible para iniciar su servidor. Los argumentos de AniCraft usan la carpeta animation; PDFCraft usa pdfs; LightCraft usa library. Comprueba esas rutas y la documentación instalada antes de ejecutar un servidor; la lista de configuraciones no garantiza que el binario esté instalado.

## Permisos de Kilo actuales

- Context7: allow.
- Playwright, Chrome DevTools, shadcn y FigCraft: ask.

El servidor Playwright MCP está configurado con capacidades de testing y storage. Para auditorías de la app, el proyecto también dispone de Playwright Test en tests/ y de la configuración raíz playwright.config.ts.

No copies una ruta absoluta de esta máquina a documentación compartida. Mantén configuración local, credenciales y MCP raíz fuera de Git.
