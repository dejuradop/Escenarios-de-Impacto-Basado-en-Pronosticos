# Escenario de Impacto Basado en Pronósticos - ENOS 2026

LANDA · Ecuador, 27 al 31 de diciembre de 2026

Tablero web con nueve temas: situación actual, lluvia, suelo, inundaciones, deslizamientos, población, servicios, acceso y asistencia humanitaria.
Se puede ver todo el país, una provincia o un cantón. Datos al 26 de diciembre de 2026.

- `index.html`, `css/`, `js/`: el tablero (Leaflet, sin otras dependencias).
- `data/`: capas livianas en GeoJSON y JSON. `cantones.json` tiene la tabla por cantón.
- `t/`: teselas de la zona expuesta y las quebradas (zoom 6 a 12).

Los enlaces guardan la vista. Ejemplo: `#pob/1322` abre población en San Vicente.

La prioridad ordena el seguimiento; no confirma que algo vaya a pasar en un sitio. Expuesto no es afectado. El acceso es un modelo.

Elaborado por: Diego Jurado - LANDA

Actualización del 26 de diciembre, noche: Ambiand se suma al conjunto de modelos, lluvia medida en 173 estaciones (visor del INAMHI, `data/estaciones.json`) y trazado de los ríos desbordados y en ascenso (`data/rios_linea.json`).
