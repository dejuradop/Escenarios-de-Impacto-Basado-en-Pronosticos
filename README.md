# Escenarios de Impacto Basado en Pronósticos - ENOS 2026

Tableros web sobre lluvias, inundaciones y movimientos en masa en Ecuador.

## Abrir los tableros

| Tablero | Período | Enlace |
|---|---|---|
| **Escenario de Impacto Basado en Pronósticos - ENOS 2026 (LANDA)** | 30 de diciembre de 2026 al 3 de enero de 2027 | **[Abrir tablero](https://dejuradop.github.io/Escenarios-de-Impacto-Basado-en-Pronosticos/landa/)** |
| Atlas Territorial Interactivo, informes 1 a 8 | 9 al 16 de diciembre de 2026 | **[Abrir atlas](https://dejuradop.github.io/Escenarios-de-Impacto-Basado-en-Pronosticos/)** |

Enlaces completos:

- https://dejuradop.github.io/Escenarios-de-Impacto-Basado-en-Pronosticos/landa/
- https://dejuradop.github.io/Escenarios-de-Impacto-Basado-en-Pronosticos/

**Elaborado por:** Diego Jurado - LANDA

---

# Atlas Territorial Interactivo

Visor web que reúne en un solo mapa los ocho informes técnicos sobre escenarios de inundaciones y movimientos en masa asociados al evento El Niño en Ecuador (9 al 16 de diciembre de 2026).

## Contenido

| Pestaña | Informe | Fecha |
|---|---|---|
| Inundaciones 10–13 dic | 1 · Pronóstico basado en impactos – escenario de inundaciones | 09/12/2026 |
| Mov. en masa 10–13 dic | 2 · Pronóstico basado en impactos – escenario de movimientos en masa | 10/12/2026 |
| Exposición poblacional | 3 · Exposición poblacional ante amenazas hidrometeorológicas | 11/12/2026 |
| Infraestructura crítica | 4 · Exposición de infraestructura crítica y servicios esenciales | 12/12/2026 |
| Accesibilidad | 5 · Accesibilidad territorial y aislamiento de comunidades | 13/12/2026 |
| Escenarios 14–20 dic | 6 · Pronóstico basado en impactos 14–20 dic | 14/12/2026 |
| Impactos humanitarios | 7 · Impactos humanitarios sobre la población y sus medios de vida | 15/12/2026 |
| Capacidades y brechas | 8 · Capacidades de respuesta y brechas de asistencia humanitaria | 16/12/2026 |

El grupo **BASE** (límites provinciales y cantonales) y los mapas de fondo libres están disponibles en todas las pestañas.

## Funciones

- Ocho pestañas: al cambiar de informe se apagan las capas del anterior y se cargan solo las del nuevo.
- Carga bajo demanda: cada capa se descarga la primera vez que se activa.
- Ventanas emergentes con los atributos principales y etiquetas en lenguaje sencillo.
- Leyenda, transparencia y orden de dibujo por capa; panel plegable.
- Búsqueda de cantones, parroquias, comunidades y establecimientos en las capas cargadas.
- Coordenadas del cursor, escala gráfica y botón de extensión inicial.
- Enlace directo a cada informe: `#informe-1` … `#informe-8`.

## Estructura

```
index.html          página del visor
css/atlas.css       estilos (identidad de los diseñadores de impresión QGIS)
js/config.js        pestañas, capas, simbología y campos (generado desde QGIS)
js/atlas.js         lógica del visor (Leaflet 1.9.4)
data/*.geojson      34 capas optimizadas (EPSG:4326)
docs/               matriz de selección de capas, guía de actualización e informe técnico
```

## Uso local

Abra la carpeta con un servidor web estático (por ejemplo `python -m http.server`) y visite `http://localhost:8000`. Abrir `index.html` con doble clic no carga los datos, porque el navegador bloquea `fetch` sobre archivos locales.

## Datos y aviso

Datos abiertos de SNGR, IIGE, INEC, CONALI, MIT, MSP, MINEDUC, ARCONEL, INAMHI, NOAA, CPTEC/INPE, ECMWF, GFS/NCEP, INOCAR y OpenStreetMap. Las cifras son escenarios de planificación; no constituyen afectaciones confirmadas ni sustituyen la evaluación inicial de necesidades en terreno (EVIN). Las geometrías se simplificaron para la web.
