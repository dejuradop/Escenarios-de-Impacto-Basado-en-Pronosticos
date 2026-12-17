# Guía para actualizar el atlas

El atlas se genera desde los proyectos QGIS con tres scripts de PyQGIS y uno de Python. Los scripts están en `ONG/Atlas_web/scripts/`.

## 1. Cambiar datos de una capa que ya está publicada

1. Edite la capa en QGIS, en su proyecto original. Mantenga el nombre de la capa y los nombres de los campos.
2. En la consola de Python de QGIS, vuelva a exportar solo esa capa. Por ejemplo, para la prioridad de brecha:
   ```python
   KEYS = ['i8_prioridad']
   exec(open(r'E:/Personal/Otros_trabajos/ONG/Atlas_web/scripts/atlas_export.py', encoding='utf-8').read())
   ```
   El archivo nuevo queda en `data/i8_prioridad.geojson`. Las claves de todas las capas están en `docs/matriz_seleccion_capas.csv`, en la columna `archivo_web`.
3. Copie el GeoJSON a la carpeta `data/` del repositorio y publique los cambios (paso 5).

## 2. Cambiar colores o clases de una capa

1. Cambie la simbología en QGIS (categorizada, graduada o símbolo único) y guarde el proyecto.
2. Ejecute `atlas_inspeccion.py` en QGIS; actualiza `atlas_inspeccion.json`.
3. Ejecute `python gen_config.py`; regenera `js/config.js` con la nueva simbología.

Las capas con reglas o expresiones (límites, áreas críticas, zonas de aislamiento, IPA, eventos y paquetes) tienen su estilo fijado en el diccionario `OVR` de `gen_config.py`. Edítelo allí.

## 3. Agregar o quitar capas, o agregar un informe

1. Edite `atlas_seleccion.json`. Cada capa es `[proyecto, nombre de la capa en QGIS, clave web, título, visible al inicio (1/0)]`.
2. En `atlas_export_spec.json`, indique los campos que se publican y la tolerancia de simplificación en metros. Use 0 para puntos, 15–40 m para líneas y polígonos detallados y 60–150 m para límites.
3. Ejecute en orden `atlas_inspeccion.py` y `atlas_export.py` (en QGIS) y luego `gen_config.py`.
4. Si agrega un informe, añada su pestaña a la lista `TABS` de `gen_config.py`, con número, nombre corto, fecha, título y descripción.
5. Agregue al diccionario `LBL` de `gen_config.py` las etiquetas de los campos nuevos que deban verse en las ventanas emergentes.

## 4. Probar antes de publicar

```
cd carpeta-del-repositorio
python -m http.server 8000
```
Abra `http://localhost:8000` y revise que todas las pestañas carguen. Abra la consola del navegador (F12) y confirme que no haya errores.

## 5. Publicar

```
git add .
git commit -m "Actualiza capas del informe N"
git push
```
GitHub Pages publica los cambios en uno o dos minutos.

## Límites que conviene respetar

- Archivos de menos de 25 MB (GitHub rechaza archivos de más de 100 MB).
- Sitio de menos de 1 GB. Hoy pesa unos 50 MB.
- Para cada capa, publique solo los campos que se muestran en la ventana emergente o que usa la simbología.
