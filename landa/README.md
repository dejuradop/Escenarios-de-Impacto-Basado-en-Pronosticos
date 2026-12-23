# Escenario de Impacto Basado en Pronósticos - ENOS 2026

LANDA · Ecuador, 22 al 26 de diciembre de 2026

Tablero web con siete temas: lluvia, suelo, inundaciones, deslizamientos, población, servicios y acceso.
Se puede ver todo el país, una provincia o un cantón. Datos al 22 de diciembre de 2026.

- `index.html`, `css/`, `js/`: el tablero (Leaflet, sin otras dependencias).
- `data/`: capas livianas en GeoJSON y JSON. `cantones.json` tiene la tabla por cantón.
- `t/`: teselas de la zona expuesta y las quebradas (zoom 6 a 12).

Los enlaces guardan la vista. Ejemplo: `#pob/1322` abre población en San Vicente.

La prioridad ordena el seguimiento; no confirma que algo vaya a pasar en un sitio. Expuesto no es afectado. El acceso es un modelo.

Elaborado por: Diego Jurado - LANDA
