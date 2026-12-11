# AP5 · Disponibilidad de aulas

Interfaz web estática para consultar la disponibilidad semanal de un aula, ver
cursos y explorar un mapa esquemático de municipios.

## Uso

Abre `index.html` en un navegador para consultar la grilla semanal. `mapa.html`
muestra las regiones de ejemplo con resaltado al pasar el cursor o al enfocarlas
con el teclado. No se requieren dependencias ni proceso de compilación.

## Estilos y datos

- Los colores, tipografías, estados y espaciados están centralizados en
  `styles/variables.css`.
- `styles/main.css` contiene la estructura Grid, los grupos Flexbox, estados
  interactivos y los ajustes responsive (tarjetas de tabla bajo 768 px).
- `scripts/availability.js` genera las 96 celdas (lunes a sábado, 06:00–22:00)
  y aplica los filtros de estado y ficha.
- Los cursos, reservas, nombres y formas del mapa son datos de demostración.
  Sustitúyelos por la información y cartografía oficial antes de publicar.

Verifica el diseño en anchos de 320 px, 768 px y 1366 px con las herramientas de
desarrollo del navegador. La grilla conserva un ancho mínimo y permite
desplazamiento horizontal para no comprimir el texto de cada franja.