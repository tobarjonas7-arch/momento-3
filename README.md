# AP5 · Disponibilidad de aulas

Interfaz web estática para consultar la disponibilidad semanal de un aula, ver
cursos y explorar el mapa interactivo de municipios del Putumayo.

## Uso

Abre `index.html` en un navegador para consultar la grilla semanal y
`municipios.html` para explorar el mapa del Putumayo y la información de cada
municipio. No se requieren dependencias ni proceso de compilación.

## Estilos y datos

- La paleta AP5 propuesta, tipografías, estados, pesos y espaciados están
  centralizados en `styles/variables.css` y siguen los tonos del mapa integrado.
- `styles/main.css` contiene la estructura Grid, los grupos Flexbox, estados
  interactivos y los ajustes responsive (tarjetas de tabla bajo 768 px).
- `styles/municipios.css` y `styles/municipios-layout.css` contienen los estilos
  necesarios para la página de municipios.
- `scripts/availability.js` genera las 96 celdas (lunes a sábado, 06:00–22:00)
  y aplica los filtros de estado y ficha.
- La información de cursos, reservas y detalles de municipios es de ejemplo;
  actualízala con los datos definitivos antes de publicar.
- La tabla usa Flexbox para apilar sus filas como tarjetas en móvil; conserva
  su presentación tabular en pantallas mayores.

Verifica el diseño en anchos de 320 px, 768 px y 1366 px con las herramientas de
desarrollo del navegador. La grilla conserva un ancho mínimo y permite
desplazamiento horizontal para no comprimir el texto de cada franja.