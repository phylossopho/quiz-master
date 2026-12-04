# Selección de personaje: estado actual

Esta guía conserva su nombre histórico character-stack; las pantallas principales usan ahora CharacterCoverFlow.

## Implementación activa

- Componente: src/components/game/character-coverflow.tsx.
- Se usa en src/components/game/screens/character-screen.tsx y lobby-screen.tsx.
- El componente organiza las clases en un carrusel visual con personaje central destacado.
- Flechas accesibles permiten avanzar y retroceder; el gesto de arrastre se comparte desde src/hooks/layout/useCharacterDrag.ts.
- En CharacterScreen, pulsar el personaje central abre la confirmación para empezar.
- Las clases, imágenes y colores vienen de src/types/player.ts, src/lib/assets.ts y src/lib/card-themes.ts.
- Los estilos activos usan .character-coverflow y .coverflow__* en src/styles/modern.css.

## Componentes anteriores

src/components/game/character-stack.tsx y src/components/game/character-select.tsx siguen presentes, pero no son los componentes usados por las pantallas principales actuales. No añadas estilos nuevos a .character-stack para cambiar el carrusel activo; actualiza los selectores .coverflow__*.

## Guía de cambios

- Conserva navegación circular y selección de personaje en escritorio y móvil.
- Mantén controles de flecha de al menos 44px y etiquetas accesibles.
- Evita que un arrastre active selección accidental; revisa src/hooks/layout/useCharacterDrag.ts antes de cambiar eventos.
- Respeta la preferencia reduced motion.
- Mantén los temas visuales definidos en card-themes.ts y las rutas de retrato de assets.ts.

## Pruebas disponibles

- tests/character-coverflow.spec.ts
- tests/character-stack.spec.ts: cubre la implementación anterior.
- npm run build
