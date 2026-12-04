# Plan de carrusel e iconos · archivado

Estado actualizado: este plan histórico ya no describe la implementación activa y no tiene tareas autorizadas pendientes.

## Situación actual

- Las pantallas de personaje y lobby usan CharacterCoverFlow en src/components/game/character-coverflow.tsx.
- Los estilos activos están en src/styles/modern.css y la lógica de arrastre en src/hooks/layout/useCharacterDrag.ts.
- El enfoque activo usa Framer Motion y un coverflow; no usa la propuesta antigua de scroll-snap e infinite-loop.
- CLASS_THEMES en src/lib/card-themes.ts incluye iconSvg para las clases de personaje.
- CharacterStack y CharacterSelect permanecen en el repositorio como implementaciones anteriores.

## Cómo retomar trabajo relacionado

Primero reproduce el comportamiento y confirma la pantalla que se va a cambiar. Sigue CharacterCoverFlow, no los componentes históricos, salvo que el usuario pida recuperar esas variantes. Mantén las pruebas actuales de coverflow y revisa móvil, teclado y reduced motion.

Si se propone cambiar iconos o arte de personaje, conserva cardThemeStyle y las rutas de retrato existentes; no agregues una dependencia de iconos pesada sin una necesidad clara.

## Referencias históricas

El plan original proponía CSS scroll-snap, bucle infinito y sustituir iconos por SVG. Esas decisiones quedaron superadas por la implementación actual. Las referencias externas antiguas no son una especificación vigente.
