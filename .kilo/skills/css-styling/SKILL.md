# Guía de estilos CSS

Referencia para mantener la interfaz responsiva, accesible y coherente con el tema activo.

## Capas de estilos

- src/styles/themes.css declara los colores de los cuatro temas.
- src/styles/base.css define estilos base y reinicios.
- src/styles/ui.css comparte botones, tarjetas e inputs.
- src/styles/modern.css contiene componentes y patrones de la app.
- src/styles/battle.css contiene detalles legibles sobre el escenario de combate.
- src/styles/accessibility.css atiende preferencias de movimiento y contraste del sistema.

main.tsx importa las capas en ese orden. Antes de crear una regla nueva, busca si ya existe un patrón equivalente.

## Temas

Los valores de data-theme son light, dark, light-hc y dark-hc. themes.css define --bg, --fg, --card, --muted, --muted-fg, --accent, --accent-2, --border, --glow, --card-glass, --shadow y --radius.

modern.css agrega tokens compartidos: --ui-radius, --ui-radius-sm, --ui-pad, --ui-border, --ui-card, --ui-shadow y superficies de acento.

Usa estos tokens para color, borde y fondo. Evita colores de texto o superficie fijos en controles generales. Los colores propios de clases/personajes pueden venir de cardThemeStyle, pero no deben impedir legibilidad en light-hc o dark-hc.

Los estilos de alto contraste de tarjetas están al final de modern.css. Si agregas una nueva familia de tarjetas, verifica su fondo, borde, texto, iconos y foco en ambos temas HC.

## Patrones

- Botones: Button en src/components/ui/button.tsx y clase btn-modern; variantes con btn-modern--primary.
- Tarjetas accionables: ClickableCard da role, foco de teclado y aria-pressed.
- Controles de formulario: input-modern, superficies con --card/--fg y foco visible.
- Secciones: section-stack, section-card, section-title y section-subtitle.
- Convención CSS: BEM para componentes, por ejemplo multiplayer-action-card__title.
- Clases Tailwind y CSS de componente se pueden combinar; evita duplicar reglas globales.

## Diseño adaptable

- El breakpoint principal para móvil es 640px.
- Prueba los grids en escritorio y móvil; permite que columnas pasen a una sola sin desbordar.
- Los controles táctiles deben tener al menos 44px de alto o ancho.
- El lobby organiza crear y unirse en tarjetas que se apilan en móvil.
- El editor de layout reserva los gestos sobre su área de selección con touch-action: none; no desactives el scroll global.

## Accesibilidad y movimiento

- Usa :focus-visible y un indicador de foco con contraste suficiente.
- Conserva roles y etiquetas accesibles de controles.
- Los controles seleccionables exponen estado con aria-pressed cuando corresponda.
- Respeta prefers-reduced-motion; no dependas de animación para comunicar estado.

## Verificación

- npm run build valida la compilación del cliente y servidor.
- npm run test:a11y revisa la pantalla inicial.
- npx playwright test tests/ui-consistency.spec.ts revisa los cuatro temas y el lobby en móvil/escritorio.
- npx playwright test tests/multiplayer-flow.spec.ts recorre una ronda del duelo y valida que el escenario siga visible durante el cambio de turno.
- npm run test:unit verifica parser y lógica auxiliar.
