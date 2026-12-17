# Informe técnico – Atlas Territorial Interactivo

**Elaborado por:** Diego Jurado – Consultor Independiente · 16 de diciembre de 2026
**Sitio:** https://dejuradop.github.io/Escenarios-de-Impacto-Basado-en-Pronosticos/
**Repositorio:** https://github.com/dejuradop/Escenarios-de-Impacto-Basado-en-Pronosticos

## 1. Diagnóstico inicial

Los ocho informes no estaban en un solo proyecto QGIS, sino en tres:

| Proyecto | Informes | Capas |
|---|---|---|
| `Escenarios_Impacto_ecu.qgz` | 1 y 2 (sin grupos) | 18 |
| `Dashboard_Pronostico basado en impactos.qgz` | 3, 4, 5, 7 y 8 | 102 |
| `Escenario de Impacto_Claude.qgz` | 6 | 48 |

Incidencias encontradas:
- No existía un grupo BASE; había un grupo «Capas base» con insumos nacionales pesados (censo de 696 MB, DEM de 1,96 GB).
- La capa «Cantones colindantes» tenía la fuente rota.
- Varias capas eran nacionales y muy pesadas (vías OSM, edificaciones, susceptibilidad nacional).
- Google Satellite no puede usarse en una aplicación Leaflet.
- qgis2web no estaba instalado.

## 2. Operaciones realizadas

1. **Respaldo** de los tres proyectos en `ONG/_respaldos_proyectos_20261216/`.
2. **Reorganización de los Informes 1 y 2** en `Escenarios_Impacto_ecu.qgz`:
   - Grupos «Informe 1 - Escenario de inundaciones 10–13 dic», «Informe 2 - Escenario de movimientos en masa 10–13 dic» y «Capas base (comunes a los informes 1 y 2)», este último con subgrupos de límites, susceptibilidad nacional, referencia e insumos.
   - Dos capas nuevas de cantones priorizados (17 y 9), con la población, la condición observada y los impactos potenciales tomados de las tablas de los informes en Word. Se guardaron en `ONG/Informe1_escenario_inundaciones/` y `ONG/Informe2_escenario_movimientos_masa/`.
   - Se eliminó «Cantones colindantes».
3. **Crédito unificado** «Elaborado por: Diego Jurado - Consultor Independiente» en todos los diseñadores de impresión de los tres proyectos (8 etiquetas).
4. **Copia de trabajo** `ONG/Atlas_web/Atlas_web_trabajo.qgz`: un grupo por informe más BASE, con las 34 capas publicadas y su simbología QGIS original.
5. **Selección de capas:** 34 publicadas y 135 excluidas. El detalle está en `docs/matriz_seleccion_capas.csv`.
6. **Exportación** con PyQGIS (`atlas_export.py`) a GeoJSON EPSG:4326:
   - Solo los atributos que se muestran en las ventanas emergentes o que usa la simbología.
   - Simplificación de 15 a 150 m según la capa; puntos sin simplificar.
   - Coordenadas con 4 o 5 decimales y valores numéricos redondeados.
7. **Aplicación web** en Leaflet 1.9.4, HTML, CSS y JavaScript, sin compilación. `js/config.js` se genera desde QGIS con la simbología categorizada, graduada o de símbolo único, más ajustes para las capas con reglas o expresiones.
8. **Publicación** en GitHub Pages (rama `main`, carpeta raíz).

## 3. Pesos

| Grupo | Capas | Original (GeoJSON completo) | Optimizado |
|---|---|---|---|
| BASE | 2 | 260,8 MB | 1,7 MB |
| Informe 1 | 2 | 51,4 MB | 6,5 MB |
| Informe 2 | 3 | 21,3 MB | 3,1 MB |
| Informe 3 | 1 | 0,05 MB | 0,01 MB |
| Informe 4 | 4 | 5,6 MB | 1,6 MB |
| Informe 5 | 5 | 51,1 MB | 16,6 MB |
| Informe 6 | 4 | 1,2 MB | 0,7 MB |
| Informe 7 | 7 | 158,9 MB | 11,4 MB |
| Informe 8 | 6 | 238,7 MB | 8,5 MB |
| **Total** | **34** | **789 MB** | **49,9 MB (−93,7 %)** |

- Aplicación (HTML, CSS y JavaScript): 84 KB.
- GitHub Pages sirve los archivos comprimidos. Por ejemplo, `i5_tramos` baja de 11,7 MB a 0,8 MB transferidos e `i1_susc_inund` de 6,5 a 1,2 MB.
- La carga inicial (BASE más el Informe 1) transfiere unos 1,7 MB.
- Límites de GitHub Pages: sitio de hasta 1 GB, archivos de hasta 100 MB y unos 100 GB de transferencia mensual. El archivo más grande del atlas pesa 11,7 MB.

## 4. Pruebas realizadas en el sitio publicado (16/12/2026)

| Prueba | Resultado |
|---|---|
| 1. Integridad | 8 pestañas, cada una con el título y la descripción de su informe. |
| 2. Control de capas | Al cambiar de pestaña no queda ninguna capa de otro informe encendida. BASE se mantiene y puede apagarse y encenderse. |
| 3. Consultas | Las 34 capas abren su ventana emergente con la capa correcta, sin valores vacíos, `NaN` ni `null`. |
| 4. Simbología | Las clases y colores salen de QGIS. 376 polígonos del Informe 1 con pendiente «NO APLICABLE» no se dibujan, igual que en QGIS, que no tiene una clase para ese valor. |
| 5. Navegación | Zoom, extensión inicial, transparencia, orden de dibujo, mapas de fondo y buscador funcionan. En móvil (375×812) el panel arranca plegado, las pestañas se desplazan y no hay desborde horizontal. |
| 6. Rendimiento | Primera pantalla en unos 1 s, sin errores en la consola. Solo se descargan las capas visibles de la pestaña activa; las demás se cargan al activarlas. |
| 7. Publicación | Los 34 GeoJSON responden 200 con rutas relativas. |

## 5. Incidencias y soluciones

- **Mapa de fondo CARTO:** muestra la marca «API KEY REQUIRED». Se reemplazó por Esri World Light Gray. Los fondos libres son Esri gris, OpenStreetMap, imagen satelital de Esri y OpenTopoMap.
- **Títulos «null»:** aparecían en ventanas de elementos sin nombre. Ahora se usa el nombre de la capa.
- **Buscador:** la ventana emergente cancelaba el acercamiento al resultado. Ahora el mapa se acerca sin animación y luego abre la ventana.
- **Caché del navegador:** los enlaces a CSS y JS llevan `?v=fecha` para que las actualizaciones lleguen de inmediato.
- **IPA del Informe 2:** las clases 3 y 4 se rotularon «alto» y «muy alto» según el texto del informe. Conviene validarlo.
- **Rásteres:** no se publican, por decisión del usuario. El pronóstico 14–20 dic se publica con los polígonos del ensamble por rango de precipitación, que ya existían en el proyecto del Informe 6.

## 6. Pendientes sugeridos

- Diseñar layouts A1 para los Informes 1 y 2 con el mismo formato que los informes 3 a 8. Hoy se mantiene el diseñador «Septiembre2026».
- Validar las etiquetas del IPA.
