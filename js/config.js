/* Generado por gen_config.py a partir de los proyectos QGIS. No editar a mano. */
window.ATLAS = {
 "tabs": [
  {
   "id": "I1",
   "tab": "Inundaciones 10–13 dic",
   "num": "Informe 1",
   "fecha": "09/12/2026",
   "title": "Pronóstico meteorológico basado en impactos – escenario de inundaciones (10 al 13 de diciembre de 2026)",
   "desc": "Escenario de amenaza por inundaciones construido con modelos numéricos de precipitación (10–13 dic), la susceptibilidad a inundaciones de la SNGR y la detección satelital VIIRS Flood Day (NOAA) del 08/12. Identifica 17 cantones priorizados en Esmeraldas, Manabí, Santa Elena, Guayas, Los Ríos y El Oro.",
   "layers": [
    "i1_cantones",
    "i1_susc_inund"
   ],
   "bbox": [
    [
     -3.619,
     -81.011
    ],
    [
     1.47,
     -78.426
    ]
   ]
  },
  {
   "id": "I2",
   "tab": "Mov. en masa 10–13 dic",
   "num": "Informe 2",
   "fecha": "10/12/2026",
   "title": "Pronóstico meteorológico basado en impactos – escenario de movimientos en masa (10 al 13 de diciembre de 2026)",
   "desc": "Escenario de movimientos en masa a partir de la precipitación prevista (10–13 dic), la susceptibilidad del IIGE y el Índice de Precipitación Antecedente (IPA) al 09/12, que aproxima la humedad del suelo. Prioriza 9 cantones de Manabí, Santa Elena, Guayas y Los Ríos.",
   "layers": [
    "i2_cantones",
    "i2_susc_mm",
    "i2_ipa"
   ],
   "bbox": [
    [
     -2.507,
     -80.886
    ],
    [
     0.088,
     -79.359
    ]
   ]
  },
  {
   "id": "I3",
   "tab": "Exposición poblacional",
   "num": "Informe 3",
   "fecha": "11/12/2026",
   "title": "Análisis de exposición poblacional ante escenarios de amenazas hidrometeorológicas",
   "desc": "Estima la población, las edificaciones y los grupos con necesidades específicas expuestos a inundaciones y movimientos en masa en las áreas críticas de los escenarios del 9 y 10 de diciembre, con datos del Censo 2022 (INEC).",
   "layers": [
    "i3_areas_criticas"
   ],
   "bbox": [
    [
     -3.484,
     -80.979
    ],
    [
     1.298,
     -78.81
    ]
   ]
  },
  {
   "id": "I4",
   "tab": "Infraestructura crítica",
   "num": "Informe 4",
   "fecha": "12/12/2026",
   "title": "Análisis de exposición de infraestructura crítica y servicios esenciales",
   "desc": "Identifica establecimientos de salud y educación, agua, electricidad, telecomunicaciones, vías, puentes e hidrocarburos expuestos a los escenarios, y las áreas prioritarias según un índice de criticidad y los eventos registrados en 2026.",
   "layers": [
    "i4_areas",
    "i4_infra_puntos",
    "i4_infra_lineal",
    "i4_eventos"
   ],
   "bbox": [
    [
     -3.293,
     -80.011
    ],
    [
     -1.429,
     -79.256
    ]
   ]
  },
  {
   "id": "I5",
   "tab": "Accesibilidad",
   "num": "Informe 5",
   "fecha": "13/12/2026",
   "title": "Análisis de accesibilidad territorial y posibles escenarios de aislamiento de comunidades",
   "desc": "Modela la red vial con los cortes y restricciones esperados para identificar comunidades aisladas o con rutas alternas largas, tramos afectados, rutas alternas y zonas de aislamiento, con el estado vial del MIT/ECU 911 al 13/12.",
   "layers": [
    "i5_zonas",
    "i5_comunidades",
    "i5_tramos",
    "i5_rutas",
    "i5_estado_vial"
   ],
   "bbox": [
    [
     -3.519,
     -80.05
    ],
    [
     1.12,
     -78.814
    ]
   ]
  },
  {
   "id": "I6",
   "tab": "Escenarios 14–20 dic",
   "num": "Informe 6",
   "fecha": "14/12/2026",
   "title": "Pronóstico meteorológico basado en impactos – escenarios del 14 al 20 de diciembre de 2026",
   "desc": "Áreas prioritarias de seguimiento por inundaciones y movimientos en masa, obtenidas de un ensamble de tres modelos de precipitación (CPTEC/INPE, ECMWF y GFS), la susceptibilidad, la humedad del suelo, la inundación observada por GOES-19 y las mareas del INOCAR.",
   "layers": [
    "i6_prio_inund",
    "i6_prio_mm",
    "i6_pronostico",
    "i6_mareas"
   ],
   "bbox": [
    [
     -4.47,
     -80.98
    ],
    [
     1.43,
     -76.97
    ]
   ]
  },
  {
   "id": "I7",
   "tab": "Impactos humanitarios",
   "num": "Informe 7",
   "fecha": "15/12/2026",
   "title": "Análisis de escenarios de impactos humanitarios sobre la población y sus medios de vida (14 al 19 de diciembre)",
   "desc": "Territorio expuesto de prioridad alta, población desplazada estimada, balance de alojamiento temporal, servicios expuestos, comunidades con medios de vida comprometidos y prioridad humanitaria por parroquia.",
   "layers": [
    "i7_prioridad",
    "i7_zonas",
    "i7_balance_aloj",
    "i7_alojamientos",
    "i7_salud",
    "i7_educacion",
    "i7_medios_vida"
   ],
   "bbox": [
    [
     -4.076,
     -80.959
    ],
    [
     0.676,
     -78.926
    ]
   ]
  },
  {
   "id": "I8",
   "tab": "Capacidades y brechas",
   "num": "Informe 8",
   "fecha": "16/12/2026",
   "title": "Evaluación de capacidades de respuesta y posibles brechas de asistencia humanitaria (14 al 19 de diciembre)",
   "desc": "Compara la demanda de asistencia del escenario medio con las capacidades institucionales; muestra la prioridad de brecha por cantón, la capacidad de alojamiento, las comunidades sin acceso terrestre, las vías con corte total y los paquetes territoriales de complementariedad.",
   "layers": [
    "i8_prioridad",
    "i8_demanda",
    "i8_capacidad",
    "i8_comunidades",
    "i8_vias_corte",
    "i8_paquetes"
   ],
   "bbox": [
    [
     -3.89,
     -81.011
    ],
    [
     0.825,
     -78.625
    ]
   ]
  }
 ],
 "base": [
  "provincias",
  "cantones"
 ],
 "layers": {
  "provincias": {
   "title": "Límites provinciales",
   "file": "data/provincias.geojson",
   "kb": 356.9,
   "n": 25,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "Límite provincial",
      "fill": "#ffffff",
      "fo": 0,
      "stroke": "#283480",
      "w": 1.8,
      "so": 1
     }
    ]
   },
   "popup": [
    [
     "PROVINCIA",
     "Provincia",
     ""
    ]
   ],
   "ptitle": "PROVINCIA",
   "search": [
    "PROVINCIA"
   ],
   "src": "Provincias"
  },
  "cantones": {
   "title": "Límites cantonales (CONALI 2022)",
   "file": "data/cantones.geojson",
   "kb": 1346.3,
   "n": 222,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "Límite cantonal",
      "fill": "#ffffff",
      "fo": 0,
      "stroke": "#5b6477",
      "w": 0.8,
      "so": 0.9,
      "dash": "4 3"
     }
    ]
   },
   "popup": [
    [
     "PROVINCIA",
     "Provincia",
     ""
    ],
    [
     "CANTON",
     "Cantón",
     ""
    ]
   ],
   "ptitle": "CANTON",
   "search": [
    "CANTON"
   ],
   "src": "LIMITE_CANTONAL_CONALI_CNE_2022"
  },
  "i1_cantones": {
   "title": "Cantones priorizados – inundaciones",
   "file": "data/i1_cantones.geojson",
   "kb": 178.9,
   "n": 17,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "",
      "fill": "#1f78b4",
      "fo": 0.24,
      "stroke": "#283480",
      "w": 1.6,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "poblacion",
     "Población del cantón (hab.)",
     ""
    ],
    [
     "condicion",
     "Condición observada",
     "long"
    ],
    [
     "impactos",
     "Impactos potenciales",
     "long"
    ]
   ],
   "ptitle": "canton",
   "search": [
    "canton"
   ],
   "src": "Cantones priorizados – inundaciones (Informe 1)"
  },
  "i1_susc_inund": {
   "title": "Susceptibilidad alta a inundaciones – escenario 10–13 dic",
   "file": "data/i1_susc_inund.geojson",
   "kb": 6494.8,
   "n": 10024,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "pen",
    "classes": [
     {
      "v": "SUAVE",
      "label": "Susceptibilidad alta – pendiente suave",
      "fill": "#afd1e7",
      "fo": 0.81,
      "stroke": "#232323",
      "w": 0.7,
      "so": 1.0
     },
     {
      "v": "MUY SUAVE",
      "label": "Susceptibilidad alta – pendiente muy suave",
      "fill": "#3e8ec4",
      "fo": 0.81,
      "stroke": "#232323",
      "w": 0.7,
      "so": 1.0
     },
     {
      "v": "PLANA",
      "label": "Susceptibilidad alta – pendiente plana",
      "fill": "#08306b",
      "fo": 0.81,
      "stroke": "#232323",
      "w": 0.7,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "dpa_despro",
     "Provincia",
     ""
    ],
    [
     "dpa_descan",
     "Cantón",
     ""
    ],
    [
     "dpa_despar",
     "Parroquia",
     ""
    ],
    [
     "sui",
     "Susceptibilidad a inundaciones",
     ""
    ],
    [
     "umo",
     "Unidad morfológica",
     ""
    ],
    [
     "pen",
     "Pendiente",
     ""
    ],
    [
     "txs",
     "Textura del suelo",
     ""
    ]
   ],
   "ptitle": "dpa_despar",
   "search": [],
   "src": "Susceptibilidad alta a inundaciones – escenario 10–13 dic"
  },
  "i2_cantones": {
   "title": "Cantones priorizados – movimientos en masa",
   "file": "data/i2_cantones.geojson",
   "kb": 110.9,
   "n": 9,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "",
      "fill": "#8e44ad",
      "fo": 0.24,
      "stroke": "#283480",
      "w": 1.6,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "poblacion",
     "Población del cantón (hab.)",
     ""
    ],
    [
     "condicion",
     "Condición observada",
     "long"
    ],
    [
     "impactos",
     "Impactos potenciales",
     "long"
    ]
   ],
   "ptitle": "canton",
   "search": [
    "canton"
   ],
   "src": "Cantones priorizados – movimientos en masa (Informe 2)"
  },
  "i2_susc_mm": {
   "title": "Susceptibilidad muy alta a movimientos en masa – escenario 10–13 dic",
   "file": "data/i2_susc_mm.geojson",
   "kb": 3065.9,
   "n": 75,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "",
      "fill": "#c43c39",
      "fo": 1.0,
      "stroke": "#232323",
      "w": 0.7,
      "so": 0
     }
    ]
   },
   "popup": [
    [
     "DPA_DESPRO",
     "Provincia",
     ""
    ],
    [
     "DPA_DESCAN",
     "Cantón",
     ""
    ],
    [
     "DPA_DESPAR",
     "Parroquia",
     ""
    ],
    [
     "CLASE",
     "Susceptibilidad a movimientos en masa",
     ""
    ]
   ],
   "ptitle": "DPA_DESPAR",
   "search": [],
   "src": "Susceptibilidad muy alta a movimientos en masa – escenario 10–13 dic"
  },
  "i2_ipa": {
   "title": "Índice de Precipitación Antecedente (IPA) – 09 dic",
   "file": "data/i2_ipa.geojson",
   "kb": 20.5,
   "n": 2,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "var1_pred",
    "classes": [
     {
      "v": 3,
      "label": "IPA nivel 3 (alto)",
      "fill": "#fdae61",
      "fo": 0.35,
      "stroke": "#b40702",
      "w": 1
     },
     {
      "v": 4,
      "label": "IPA nivel 4 (muy alto)",
      "fill": "#d7191c",
      "fo": 0.35,
      "stroke": "#b40702",
      "w": 1
     }
    ]
   },
   "popup": [
    [
     "var1_pred",
     "Nivel del IPA (09/12/2026)",
     ""
    ]
   ],
   "ptitle": null,
   "search": [],
   "src": "Índice de Precipitación Antecedente (IPA) – 09 dic"
  },
  "i3_areas_criticas": {
   "title": "Áreas críticas – exposición poblacional",
   "file": "data/i3_areas_criticas.geojson",
   "kb": 8.6,
   "n": 16,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "amenaza",
    "classes": [
     {
      "v": "Inundación",
      "label": "Área crítica – inundación",
      "fill": "#1f78b4",
      "fo": 0.25,
      "stroke": "#ffd400",
      "w": 2.4
     },
     {
      "v": "Movimiento en masa",
      "label": "Área crítica – movimiento en masa",
      "fill": "#cb181d",
      "fo": 0.25,
      "stroke": "#ffd400",
      "w": 2.4
     },
     {
      "v": "*",
      "label": "Área crítica – otra / ambas",
      "fill": "#6a51a3",
      "fo": 0.25,
      "stroke": "#ffd400",
      "w": 2.4
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "titulo",
     "Área",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton_ref",
     "Cantón(es) de referencia",
     ""
    ],
    [
     "amenaza",
     "Amenaza",
     ""
    ],
    [
     "area_km2",
     "Superficie (km²)",
     ""
    ],
    [
     "pob_area",
     "Población del área (hab.)",
     ""
    ],
    [
     "edif_area",
     "Edificaciones en el área",
     ""
    ],
    [
     "i_pob",
     "Población expuesta a inundación",
     ""
    ],
    [
     "m_pob",
     "Población expuesta a movimientos en masa",
     ""
    ],
    [
     "i_edif",
     "Edificaciones expuestas a inundación",
     ""
    ],
    [
     "m_edif",
     "Edificaciones expuestas a mov. en masa",
     ""
    ],
    [
     "i_ninos_0_14",
     "Niñas y niños 0–14 (inundación)",
     ""
    ],
    [
     "i_adult_65mas",
     "Personas de 65+ (inundación)",
     ""
    ],
    [
     "i_discap",
     "Personas con discapacidad (inundación)",
     ""
    ],
    [
     "i_pct_nbi",
     "Pobreza por NBI (inundación, %)",
     "pct"
    ],
    [
     "m_ninos_0_14",
     "Niñas y niños 0–14 (mov. en masa)",
     ""
    ],
    [
     "m_adult_65mas",
     "Personas de 65+ (mov. en masa)",
     ""
    ],
    [
     "m_discap",
     "Personas con discapacidad (mov. en masa)",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [
    "nombre",
    "canton_ref"
   ],
   "src": "Áreas críticas - resumen de exposición"
  },
  "i4_areas": {
   "title": "Áreas prioritarias de infraestructura crítica",
   "file": "data/i4_areas.geojson",
   "kb": 8.0,
   "n": 10,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "Área prioritaria de infraestructura crítica",
      "fill": "#dc0000",
      "fo": 0.08,
      "stroke": "#dc0000",
      "w": 2.6
     }
    ]
   },
   "popup": [
    [
     "titulo",
     "Área",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton_ref",
     "Cantón(es) de referencia",
     ""
    ],
    [
     "area_km2",
     "Superficie (km²)",
     ""
    ],
    [
     "indice",
     "Índice de criticidad",
     ""
    ],
    [
     "pct_inund",
     "Superficie inundable (%)",
     "pct"
    ],
    [
     "n_salud",
     "Necesidad – salud",
     ""
    ],
    [
     "n_hosp",
     "Hospitales",
     ""
    ],
    [
     "n_educ",
     "Establecimientos educativos",
     ""
    ],
    [
     "n_agua",
     "Infraestructura de agua",
     ""
    ],
    [
     "n_elec",
     "Infraestructura eléctrica",
     ""
    ],
    [
     "n_puentes",
     "Puentes",
     ""
    ],
    [
     "km_rve",
     "Red Vial Estatal expuesta (km)",
     ""
    ],
    [
     "ev_total",
     "Eventos registrados 2026",
     ""
    ],
    [
     "ev_fall",
     "Personas fallecidas (eventos 2026)",
     ""
    ],
    [
     "txt_condicion",
     "Condición",
     "long"
    ]
   ],
   "ptitle": "titulo",
   "search": [
    "titulo",
    "canton_ref"
   ],
   "src": "Área prioritaria"
  },
  "i4_infra_puntos": {
   "title": "Infraestructura expuesta",
   "file": "data/i4_infra_puntos.geojson",
   "kb": 374.4,
   "n": 1504,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "sector",
    "classes": [
     {
      "v": "Salud",
      "label": "Salud",
      "fill": "#dc1e1e",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Educación",
      "label": "Educación",
      "fill": "#ffaa00",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Agua y saneamiento",
      "label": "Agua y saneamiento",
      "fill": "#0096dc",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Electricidad",
      "label": "Electricidad",
      "fill": "#f0dc00",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Telecomunicaciones",
      "label": "Telecomunicaciones",
      "fill": "#9650c8",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Vías y puentes",
      "label": "Vías y puentes",
      "fill": "#5a5a5a",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Transporte",
      "label": "Transporte",
      "fill": "#000000",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Emergencia (complementario)",
      "label": "Emergencia (complementario)",
      "fill": "#00a050",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     },
     {
      "v": "Hidrocarburos",
      "label": "Hidrocarburos",
      "fill": "#783c14",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 0.6,
      "r": 3.7
     }
    ]
   },
   "popup": [
    [
     "sector",
     "Sector",
     ""
    ],
    [
     "tipo",
     "Tipo",
     ""
    ],
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "exp_inund",
     "Expuesta a inundación",
     ""
    ],
    [
     "exp_movmasa",
     "Expuesta a mov. en masa",
     ""
    ],
    [
     "fuente",
     "Fuente",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [
    "nombre"
   ],
   "src": "Infraestructura expuesta"
  },
  "i4_infra_lineal": {
   "title": "Infraestructura lineal expuesta",
   "file": "data/i4_infra_lineal.geojson",
   "kb": 27.6,
   "n": 55,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "line",
    "field": "sector",
    "classes": [
     {
      "v": "Salud",
      "label": "Salud",
      "stroke": "#dc1e1e",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Educación",
      "label": "Educación",
      "stroke": "#ffaa00",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Agua y saneamiento",
      "label": "Agua y saneamiento",
      "stroke": "#0096dc",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Electricidad",
      "label": "Electricidad",
      "stroke": "#f0dc00",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Telecomunicaciones",
      "label": "Telecomunicaciones",
      "stroke": "#9650c8",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Vías y puentes",
      "label": "Vías y puentes",
      "stroke": "#5a5a5a",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Transporte",
      "label": "Transporte",
      "stroke": "#000000",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Emergencia (complementario)",
      "label": "Emergencia (complementario)",
      "stroke": "#00a050",
      "w": 2.1,
      "so": 1.0
     },
     {
      "v": "Hidrocarburos",
      "label": "Hidrocarburos",
      "stroke": "#783c14",
      "w": 2.1,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "sector",
     "Sector",
     ""
    ],
    [
     "tipo",
     "Tipo",
     ""
    ],
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "km_inund",
     "Km expuestos a inundación",
     ""
    ],
    [
     "km_movmasa",
     "Km expuestos a mov. en masa",
     ""
    ],
    [
     "km_expuesto",
     "Km expuestos (total)",
     ""
    ],
    [
     "fuente",
     "Fuente",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [],
   "src": "Infraestructura lineal expuesta"
  },
  "i4_eventos": {
   "title": "Eventos con afectación a infraestructura (2026)",
   "file": "data/i4_eventos.geojson",
   "kb": 1177.8,
   "n": 1625,
   "on": false,
   "style": {
    "type": "grad",
    "geom": "point",
    "field": "n_sectores",
    "classes": [
     {
      "lo": 0.5,
      "hi": 1.5,
      "label": "1 sector afectado",
      "fill": "#ffd700",
      "fo": 0.9,
      "stroke": "#333",
      "w": 0.6,
      "r": 4
     },
     {
      "lo": 1.5,
      "hi": 2.5,
      "label": "2 sectores",
      "fill": "#fd8d3c",
      "fo": 0.9,
      "stroke": "#333",
      "w": 0.6,
      "r": 5
     },
     {
      "lo": 2.5,
      "hi": 3.5,
      "label": "3 sectores",
      "fill": "#e31a1c",
      "fo": 0.9,
      "stroke": "#333",
      "w": 0.6,
      "r": 6
     },
     {
      "lo": 3.5,
      "hi": 1000000000.0,
      "label": "4 o más sectores",
      "fill": "#800026",
      "fo": 0.9,
      "stroke": "#333",
      "w": 0.6,
      "r": 7
     }
    ]
   },
   "popup": [
    [
     "Provincia",
     "Provincia",
     ""
    ],
    [
     "Canton",
     "Cantón",
     ""
    ],
    [
     "Parroquia",
     "Parroquia",
     ""
    ],
    [
     "Sector",
     "Sector",
     ""
    ],
    [
     "Evento",
     "Evento",
     ""
    ],
    [
     "Causa",
     "Causa",
     ""
    ],
    [
     "FechaDelEvento",
     "Fecha del evento (m/d/a)",
     ""
    ],
    [
     "NivelDelEvento",
     "Nivel del evento",
     ""
    ],
    [
     "n_sectores",
     "Sectores de infraestructura afectados",
     ""
    ],
    [
     "PersonasAfectadasDirectamente",
     "Personas afectadas directamente",
     ""
    ],
    [
     "ViviendasAfectadas",
     "Viviendas afectadas",
     ""
    ],
    [
     "MetrosLinealesDeViasAfectadas",
     "Vías afectadas (m)",
     ""
    ],
    [
     "DescripcionGeneralDeEvento",
     "Descripción",
     "long"
    ]
   ],
   "ptitle": "Evento",
   "search": [],
   "src": "Eventos con afectación (base 2026)"
  },
  "i5_zonas": {
   "title": "Zonas de aislamiento de comunidades",
   "file": "data/i5_zonas.geojson",
   "kb": 12.5,
   "n": 10,
   "on": true,
   "style": {
    "type": "single",
    "geom": "polygon",
    "classes": [
     {
      "label": "Zona de aislamiento",
      "fill": "#d7191c",
      "fo": 0.08,
      "stroke": "#d7191c",
      "w": 2.6,
      "dash": "6 4"
     }
    ]
   },
   "popup": [
    [
     "titulo",
     "Área",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton_ref",
     "Cantón(es) de referencia",
     ""
    ],
    [
     "area_km2",
     "Superficie (km²)",
     ""
    ],
    [
     "n_com",
     "Comunidades",
     ""
    ],
    [
     "pob_tot",
     "Población de las comunidades",
     ""
    ],
    [
     "n_aisl",
     "Comunidades aisladas",
     ""
    ],
    [
     "pob_aisl",
     "Población aislada",
     ""
    ],
    [
     "n_ruta",
     "Comunidades con ruta alterna larga",
     ""
    ],
    [
     "pob_ruta",
     "Población con ruta alterna larga",
     ""
    ],
    [
     "km_corte",
     "Vías con corte total (km)",
     ""
    ],
    [
     "km_restr",
     "Vías con restricción (km)",
     ""
    ],
    [
     "n_alberg",
     "Alojamientos temporales",
     ""
    ],
    [
     "txt_condicion",
     "Condición",
     "long"
    ]
   ],
   "ptitle": "titulo",
   "search": [
    "titulo",
    "canton_ref"
   ],
   "src": "Zona de aislamiento (atlas accesibilidad)"
  },
  "i5_comunidades": {
   "title": "Comunidades – categoría de acceso",
   "file": "data/i5_comunidades.geojson",
   "kb": 3352.6,
   "n": 11024,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "categoria_moderado",
    "classes": [
     {
      "v": "Aislada",
      "label": "Aislada",
      "fill": "#d7191c",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 5.4
     },
     {
      "v": "Ruta alterna larga",
      "label": "Ruta alterna larga",
      "fill": "#fd8d3c",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 4.8
     },
     {
      "v": "Afectada leve",
      "label": "Afectada leve",
      "fill": "#ffd700",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 3.7
     },
     {
      "v": "Sin cambio",
      "label": "Sin cambio",
      "fill": "#1a9641",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 2.7
     },
     {
      "v": "Sin conexión a cabecera (red normal)",
      "label": "Sin conexión a cabecera (red normal)",
      "fill": "#808080",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 3.4
     },
     {
      "v": "Sin vía cercana (>2 km)",
      "label": "Sin vía cercana (>2 km)",
      "fill": "#5a2878",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 4.1
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquia",
     "Parroquia",
     ""
    ],
    [
     "pob_est",
     "Población estimada",
     ""
    ],
    [
     "categoria_moderado",
     "Categoría de acceso",
     ""
    ],
    [
     "t_normal_min",
     "Tiempo a la cabecera – normal (min)",
     ""
    ],
    [
     "t_moderado_min",
     "Tiempo a la cabecera – escenario (min)",
     ""
    ],
    [
     "cabecera_normal",
     "Cabecera de referencia",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [
    "nombre",
    "parroquia"
   ],
   "src": "Comunidades - categoría de acceso"
  },
  "i5_tramos": {
   "title": "Tramos con corte o restricción",
   "file": "data/i5_tramos.geojson",
   "kb": 11729.6,
   "n": 44422,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "line",
    "field": "corte_moderado",
    "classes": [
     {
      "v": "corte total",
      "label": "Corte total",
      "stroke": "#d7191c",
      "w": 2.3,
      "so": 1.0
     },
     {
      "v": "restricción",
      "label": "Restricción (tiempo × 2)",
      "stroke": "#fd8d3c",
      "w": 2.3,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "clase",
     "Clase de vía",
     ""
    ],
    [
     "fuente",
     "Fuente",
     ""
    ],
    [
     "km",
     "Longitud (km)",
     ""
    ],
    [
     "corte_moderado",
     "Afectación",
     ""
    ],
    [
     "causa",
     "Causa",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [],
   "src": "Tramos con corte o restricción"
  },
  "i5_rutas": {
   "title": "Rutas alternas",
   "file": "data/i5_rutas.geojson",
   "kb": 1755.3,
   "n": 8443,
   "on": false,
   "style": {
    "type": "single",
    "geom": "line",
    "classes": [
     {
      "label": "",
      "stroke": "#00a0dc",
      "w": 2.6,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "clase",
     "Clase de vía",
     ""
    ],
    [
     "km",
     "Longitud (km)",
     ""
    ],
    [
     "flujo_moderado",
     "Flujo en el escenario",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [],
   "src": "Rutas alternas"
  },
  "i5_estado_vial": {
   "title": "Estado vial 13/12/2026 (MIT/ECU 911)",
   "file": "data/i5_estado_vial.geojson",
   "kb": 112.7,
   "n": 39,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "line",
    "field": "estado",
    "classes": [
     {
      "v": "CERRADA",
      "label": "CERRADA",
      "stroke": "#d7191c",
      "w": 4.2,
      "so": 1.0
     },
     {
      "v": "PARCIALMENTE HABILITADA",
      "label": "PARCIALMENTE HABILITADA",
      "stroke": "#fd8d3c",
      "w": 4.2,
      "so": 1.0
     },
     {
      "v": "HABILITADA CON RESTRICCIÓN VEHICULAR",
      "label": "HABILITADA CON RESTRICCIÓN VEHICULAR",
      "stroke": "#ffd700",
      "w": 4.2,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "via",
     "Vía",
     ""
    ],
    [
     "estado",
     "Estado",
     ""
    ],
    [
     "observaciones",
     "Observaciones",
     "long"
    ],
    [
     "via_alterna",
     "Vía alterna",
     ""
    ],
    [
     "codigo_via",
     "Código de vía",
     ""
    ]
   ],
   "ptitle": "via",
   "search": [],
   "src": "Estado vial 13/12/2026 18:57 (MIT/ECU 911)"
  },
  "i6_prio_inund": {
   "title": "Áreas prioritarias – inundaciones (14–20 dic)",
   "file": "data/i6_prio_inund.geojson",
   "kb": 237.2,
   "n": 324,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "prioridad",
    "classes": [
     {
      "v": 3,
      "label": "Prioridad alta de seguimiento",
      "fill": "#d7191c",
      "fo": 0.82,
      "stroke": "#5a5a5a",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 2,
      "label": "Prioridad media de seguimiento",
      "fill": "#fdae61",
      "fo": 0.82,
      "stroke": "#5a5a5a",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 1,
      "label": "Seguimiento preventivo",
      "fill": "#ffff99",
      "fo": 0.82,
      "stroke": "#5a5a5a",
      "w": 0.5,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "id_area",
     "Código",
     ""
    ],
    [
     "categoria",
     "Categoría",
     ""
    ],
    [
     "prioridad",
     "Prioridad",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquias",
     "Parroquias",
     "long"
    ],
    [
     "area_km2",
     "Superficie (km²)",
     ""
    ],
    [
     "anom_media_mm",
     "Anomalía media prevista (mm)",
     ""
    ],
    [
     "acum_media_mm",
     "Acumulado medio (mm)",
     ""
    ],
    [
     "pct_susc",
     "Superficie con susceptibilidad alta (%)",
     "pct"
    ],
    [
     "eventos_5km",
     "Eventos recientes a ≤5 km",
     ""
    ],
    [
     "factores",
     "Factores",
     "long"
    ]
   ],
   "ptitle": "id_area",
   "search": [
    "id_area",
    "canton",
    "parroquia"
   ],
   "src": "Áreas prioritarias – inundaciones (14–20 dic)"
  },
  "i6_prio_mm": {
   "title": "Áreas prioritarias – movimientos en masa (14–20 dic)",
   "file": "data/i6_prio_mm.geojson",
   "kb": 271.8,
   "n": 307,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "prioridad",
    "classes": [
     {
      "v": 3,
      "label": "Prioridad alta de seguimiento",
      "fill": "#d7191c",
      "fo": 0.82,
      "stroke": "#5a5a5a",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 2,
      "label": "Prioridad media de seguimiento",
      "fill": "#fdae61",
      "fo": 0.82,
      "stroke": "#5a5a5a",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 1,
      "label": "Seguimiento preventivo",
      "fill": "#ffff99",
      "fo": 0.82,
      "stroke": "#5a5a5a",
      "w": 0.5,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "id_area",
     "Código",
     ""
    ],
    [
     "categoria",
     "Categoría",
     ""
    ],
    [
     "prioridad",
     "Prioridad",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquias",
     "Parroquias",
     "long"
    ],
    [
     "area_km2",
     "Superficie (km²)",
     ""
    ],
    [
     "anom_media_mm",
     "Anomalía media prevista (mm)",
     ""
    ],
    [
     "acum_media_mm",
     "Acumulado medio (mm)",
     ""
    ],
    [
     "pct_susc_muyalta",
     "Superficie con susceptibilidad muy alta (%)",
     "pct"
    ],
    [
     "eventos_5km",
     "Eventos recientes a ≤5 km",
     ""
    ],
    [
     "factores",
     "Factores",
     "long"
    ]
   ],
   "ptitle": "id_area",
   "search": [
    "id_area",
    "canton",
    "parroquia"
   ],
   "src": "Áreas prioritarias – movimientos en masa (14–20 dic)"
  },
  "i6_pronostico": {
   "title": "Pronóstico de precipitación 14–20 dic – ensamble (mm)",
   "file": "data/i6_pronostico.geojson",
   "kb": 178.8,
   "n": 13,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "clase",
    "classes": [
     {
      "v": 0,
      "label": "< 5 mm",
      "fill": "#ffffe5",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 1,
      "label": "5–15 mm",
      "fill": "#f7fcb9",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 2,
      "label": "15–25 mm",
      "fill": "#d9f0a3",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 3,
      "label": "25–35 mm",
      "fill": "#addd8e",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 4,
      "label": "35–45 mm",
      "fill": "#78c679",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 5,
      "label": "45–55 mm",
      "fill": "#41ab5d",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 6,
      "label": "55–65 mm",
      "fill": "#238443",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 7,
      "label": "65–75 mm",
      "fill": "#9ecae1",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 8,
      "label": "75–85 mm",
      "fill": "#6baed6",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 9,
      "label": "85–95 mm",
      "fill": "#4292c6",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 10,
      "label": "95–105 mm",
      "fill": "#2171b5",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 11,
      "label": "105–125 mm",
      "fill": "#6a51a3",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": 12,
      "label": "> 125 mm",
      "fill": "#3f007d",
      "fo": 1.0,
      "stroke": "#6e6e6e",
      "w": 0.5,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "clase",
     "Clase",
     ""
    ],
    [
     "rango_mm",
     "Precipitación semanal estimada (mm)",
     ""
    ]
   ],
   "ptitle": "rango_mm",
   "search": [],
   "src": "Ensamble – polígonos por rango (mm)"
  },
  "i6_mareas": {
   "title": "Mareas INOCAR – pleamar máxima aguaje 23–26 dic",
   "file": "data/i6_mareas.geojson",
   "kb": 2.1,
   "n": 10,
   "on": false,
   "style": {
    "type": "grad",
    "geom": "point",
    "field": "pm_max_23_26",
    "classes": [
     {
      "lo": 0.0,
      "hi": 2.6,
      "label": "≤ 2,6 m",
      "fill": "#fee08b",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 6.8
     },
     {
      "lo": 2.6,
      "hi": 3.0,
      "label": "2,6 – 3,0 m",
      "fill": "#fdae61",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 6.8
     },
     {
      "lo": 3.0,
      "hi": 3.5,
      "label": "3,0 – 3,5 m",
      "fill": "#f46d43",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 6.8
     },
     {
      "lo": 3.5,
      "hi": 4.2,
      "label": "3,5 – 4,2 m",
      "fill": "#d73027",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 6.8
     },
     {
      "lo": 4.2,
      "hi": 9.0,
      "label": "> 4,2 m",
      "fill": "#a50026",
      "fo": 1.0,
      "stroke": "#282828",
      "w": 0.5,
      "r": 6.8
     }
    ]
   },
   "popup": [
    [
     "estacion",
     "Estación",
     ""
    ],
    [
     "pm_max_23_26",
     "Pleamar máx. 23–26 dic (m)",
     ""
    ],
    [
     "fecha_max_23_26",
     "Fecha de la pleamar máx.",
     ""
    ],
    [
     "hora_max_23_26",
     "Hora",
     ""
    ],
    [
     "pm_max_14_20",
     "Pleamar máx. 14–20 dic (m)",
     ""
    ]
   ],
   "ptitle": "estacion",
   "search": [
    "estacion"
   ],
   "src": "Mareas INOCAR – pleamar máx. aguaje 23–26 dic (m sobre MLWS)"
  },
  "i7_prioridad": {
   "title": "Prioridad humanitaria por parroquia",
   "file": "data/i7_prioridad.geojson",
   "kb": 1197.4,
   "n": 177,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "prioridad",
    "classes": [
     {
      "v": "Alta",
      "label": "Alta",
      "fill": "#c0392b",
      "fo": 0.85,
      "stroke": "#444444",
      "w": 0.7,
      "so": 1.0
     },
     {
      "v": "Media",
      "label": "Media",
      "fill": "#f39c12",
      "fo": 0.85,
      "stroke": "#444444",
      "w": 0.7,
      "so": 1.0
     },
     {
      "v": "Baja",
      "label": "Baja",
      "fill": "#f7e3a1",
      "fo": 0.85,
      "stroke": "#444444",
      "w": 0.7,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquia_nombre",
     "Parroquia",
     ""
    ],
    [
     "p_tot",
     "Población expuesta",
     ""
    ],
    [
     "desp_medio",
     "Desplazados (escenario medio)",
     ""
    ],
    [
     "formal_medio",
     "Requieren alojamiento temporal",
     ""
    ],
    [
     "n_alojamiento",
     "Necesidad – alojamiento",
     ""
    ],
    [
     "n_wash",
     "Necesidad – agua y saneamiento",
     ""
    ],
    [
     "n_salud",
     "Necesidad – salud",
     ""
    ],
    [
     "n_seg_alim",
     "Necesidad – seguridad alimentaria",
     ""
    ],
    [
     "n_proteccion",
     "Necesidad – protección",
     ""
    ],
    [
     "n_educacion",
     "Necesidad – educación",
     ""
    ],
    [
     "prioridad",
     "Prioridad",
     ""
    ],
    [
     "necesidades",
     "Necesidades prioritarias",
     "long"
    ]
   ],
   "ptitle": "parroquia_nombre",
   "search": [
    "parroquia_nombre",
    "canton"
   ],
   "src": "Prioridad humanitaria por parroquia"
  },
  "i7_zonas": {
   "title": "Zonas expuestas pobladas",
   "file": "data/i7_zonas.geojson",
   "kb": 7037.8,
   "n": 19688,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "escenario",
    "classes": [
     {
      "v": "Inundación",
      "label": "Inundación",
      "fill": "#2171b5",
      "fo": 1.0,
      "stroke": "#232323",
      "w": 0.7,
      "so": 0
     },
     {
      "v": "Movimiento en masa",
      "label": "Movimiento en masa",
      "fill": "#cb181d",
      "fo": 1.0,
      "stroke": "#232323",
      "w": 0.7,
      "so": 0
     },
     {
      "v": "Ambos",
      "label": "Ambos",
      "fill": "#6a51a3",
      "fo": 1.0,
      "stroke": "#232323",
      "w": 0.7,
      "so": 0
     }
    ]
   },
   "popup": [
    [
     "escenario",
     "Amenaza",
     ""
    ]
   ],
   "ptitle": "escenario",
   "search": [],
   "src": "Zonas expuestas pobladas"
  },
  "i7_balance_aloj": {
   "title": "Balance de alojamiento temporal por cantón",
   "file": "data/i7_balance_aloj.geojson",
   "kb": 664.2,
   "n": 81,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "estado_capacidad",
    "classes": [
     {
      "v": "Déficit",
      "label": "Déficit",
      "fill": "#b2182b",
      "fo": 0.85,
      "stroke": "#555555",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": "Sin alojamientos utilizables",
      "label": "Sin alojamientos utilizables",
      "fill": "#67001f",
      "fo": 0.85,
      "stroke": "#555555",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": "Suficiente solo en escenario bajo",
      "label": "Suficiente solo en escenario bajo",
      "fill": "#ef8a62",
      "fo": 0.85,
      "stroke": "#555555",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": "Suficiente en escenario medio",
      "label": "Suficiente en escenario medio",
      "fill": "#fddbc7",
      "fo": 0.85,
      "stroke": "#555555",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": "Suficiente incluso en escenario alto",
      "label": "Suficiente incluso en escenario alto",
      "fill": "#92c5de",
      "fo": 0.85,
      "stroke": "#555555",
      "w": 0.5,
      "so": 1.0
     },
     {
      "v": "Sin demanda relevante",
      "label": "Sin demanda relevante",
      "fill": "#f0f0f0",
      "fo": 0.85,
      "stroke": "#555555",
      "w": 0.5,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "desp_medio",
     "Desplazados (escenario medio)",
     ""
    ],
    [
     "formal_medio",
     "Requieren alojamiento temporal",
     ""
    ],
    [
     "aloj_utilizables",
     "Alojamientos utilizables",
     ""
    ],
    [
     "capacidad_est",
     "Plazas estimadas",
     ""
    ],
    [
     "saldo_medio",
     "Saldo de plazas (escenario medio)",
     ""
    ],
    [
     "estado_capacidad",
     "Estado de la capacidad",
     ""
    ]
   ],
   "ptitle": "canton",
   "search": [
    "canton"
   ],
   "src": "Balance de alojamiento temporal por cantón (escenario medio)"
  },
  "i7_alojamientos": {
   "title": "Alojamientos temporales calificados (SNGR)",
   "file": "data/i7_alojamientos.geojson",
   "kb": 916.3,
   "n": 2834,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "utilizable_escenario",
    "classes": [
     {
      "v": "Sí",
      "label": "Utilizable",
      "fill": "#1a9850",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 4.1
     },
     {
      "v": "Con restricción (≤150 m de zona expuesta)",
      "label": "Con restricción (≤150 m de zona expuesta)",
      "fill": "#fee08b",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 4.1
     },
     {
      "v": "No recomendado (en zona expuesta)",
      "label": "No recomendado (en zona expuesta)",
      "fill": "#d73027",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 4.4
     },
     {
      "v": "No (unidad educativa)",
      "label": "No utilizable – unidad educativa (normativa)",
      "fill": "#9e9e9e",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 3.7
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "MODALIDAD",
     "Modalidad",
     ""
    ],
    [
     "PROVINCIA",
     "Provincia",
     ""
    ],
    [
     "CANTON",
     "Cantón",
     ""
    ],
    [
     "PARROQUIA",
     "Parroquia",
     ""
    ],
    [
     "condicion",
     "Condición observada",
     "long"
    ],
    [
     "situacion",
     "Situación frente a la zona expuesta",
     ""
    ],
    [
     "utilizable_escenario",
     "Utilizable en el escenario",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [
    "nombre"
   ],
   "src": "Alojamientos temporales calificados (SNGR, oct 2026)"
  },
  "i7_salud": {
   "title": "Establecimientos de salud expuestos",
   "file": "data/i7_salud.geojson",
   "kb": 118.2,
   "n": 377,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "situacion",
    "classes": [
     {
      "v": "En zona expuesta",
      "label": "En zona expuesta",
      "fill": "#b2182b",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 5.4
     },
     {
      "v": "A ≤150 m de zona expuesta",
      "label": "A ≤150 m de zona expuesta",
      "fill": "#ef8a62",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 4.8
     },
     {
      "v": "En área de prioridad alta (sin susceptibilidad)",
      "label": "En área de prioridad alta",
      "fill": "#fddbc7",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 3.7
     }
    ]
   },
   "popup": [
    [
     "UNI_NOMBRE",
     "Establecimiento",
     ""
    ],
    [
     "TUN_DESCRI",
     "Tipo",
     ""
    ],
    [
     "NIVEL_DESC",
     "Nivel de atención",
     ""
    ],
    [
     "PRV_DESCRI",
     "Provincia",
     ""
    ],
    [
     "CAN_DESCRI",
     "Cantón",
     ""
    ],
    [
     "PAR_DESCRI",
     "Parroquia",
     ""
    ],
    [
     "situacion",
     "Situación frente a la zona expuesta",
     ""
    ]
   ],
   "ptitle": "UNI_NOMBRE",
   "search": [
    "UNI_NOMBRE"
   ],
   "src": "Establecimientos de salud expuestos (MSP)"
  },
  "i7_educacion": {
   "title": "Establecimientos educativos expuestos",
   "file": "data/i7_educacion.geojson",
   "kb": 562.8,
   "n": 2186,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "situacion",
    "classes": [
     {
      "v": "En zona expuesta",
      "label": "En zona expuesta",
      "fill": "#542788",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 4.4
     },
     {
      "v": "A ≤150 m de zona expuesta",
      "label": "A ≤150 m de zona expuesta",
      "fill": "#998ec3",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 3.7
     },
     {
      "v": "En área de prioridad alta (sin susceptibilidad)",
      "label": "En área de prioridad alta",
      "fill": "#d8daeb",
      "fo": 1.0,
      "stroke": "#222222",
      "w": 0.5,
      "r": 3.1
     }
    ]
   },
   "popup": [
    [
     "NOMBRE",
     "Institución educativa",
     ""
    ],
    [
     "PROVINCIA",
     "Provincia",
     ""
    ],
    [
     "CANTON",
     "Cantón",
     ""
    ],
    [
     "PARROQUIA",
     "Parroquia",
     ""
    ],
    [
     "situacion",
     "Situación frente a la zona expuesta",
     ""
    ]
   ],
   "ptitle": "NOMBRE",
   "search": [
    "NOMBRE"
   ],
   "src": "Establecimientos educativos expuestos (MINEDUC)"
  },
  "i7_medios_vida": {
   "title": "Comunidades con medios de vida comprometidos",
   "file": "data/i7_medios_vida.geojson",
   "kb": 1148.7,
   "n": 3767,
   "on": false,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "nivel_comunidad",
    "classes": [
     {
      "v": "Alto",
      "label": "Compromiso alto",
      "fill": "#7f0000",
      "fo": 1.0,
      "stroke": "#333333",
      "w": 0.5,
      "r": 4.4
     },
     {
      "v": "Medio",
      "label": "Compromiso medio",
      "fill": "#ef6548",
      "fo": 1.0,
      "stroke": "#333333",
      "w": 0.5,
      "r": 3.4
     },
     {
      "v": "Bajo",
      "label": "Compromiso bajo",
      "fill": "#fdd49e",
      "fo": 1.0,
      "stroke": "#333333",
      "w": 0.5,
      "r": 2.5
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "tipo",
     "Tipo",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquia_nombre",
     "Parroquia",
     ""
    ],
    [
     "ha_expuestas_2km",
     "Hectáreas agropecuarias expuestas (≤2 km)",
     ""
    ],
    [
     "dep_agro_pct",
     "Dependencia agropecuaria (%)",
     "pct"
    ],
    [
     "nivel_medios_vida",
     "Nivel de compromiso de medios de vida",
     ""
    ],
    [
     "nivel_comunidad",
     "Nivel de la comunidad",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [
    "nombre"
   ],
   "src": "Comunidades con medios de vida comprometidos"
  },
  "i8_prioridad": {
   "title": "Prioridad de brecha por cantón",
   "file": "data/i8_prioridad.geojson",
   "kb": 641.9,
   "n": 78,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "polygon",
    "field": "prioridad_brecha",
    "classes": [
     {
      "v": "Alta",
      "label": "Prioridad de brecha alta",
      "fill": "#c0392b",
      "fo": 1.0,
      "stroke": "#555555",
      "w": 0.7,
      "so": 1.0
     },
     {
      "v": "Media",
      "label": "Prioridad de brecha media",
      "fill": "#f39c12",
      "fo": 1.0,
      "stroke": "#555555",
      "w": 0.7,
      "so": 1.0
     },
     {
      "v": "Baja",
      "label": "Prioridad de brecha baja",
      "fill": "#f7e3a1",
      "fo": 1.0,
      "stroke": "#555555",
      "w": 0.7,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "prioridad_brecha",
     "Prioridad de brecha",
     ""
    ],
    [
     "puntaje",
     "Puntaje (0–9)",
     ""
    ],
    [
     "desplazados",
     "Desplazados (escenario medio)",
     ""
    ],
    [
     "saldo_plazas",
     "Saldo de plazas de alojamiento",
     ""
    ],
    [
     "brigadas",
     "Brigadas móviles de salud necesarias",
     ""
    ],
    [
     "desp_aislados",
     "Desplazados sin acceso terrestre",
     ""
    ],
    [
     "familias_aisladas",
     "Familias sin acceso por carretera",
     ""
    ],
    [
     "sectores_criticos",
     "Sectores con brecha crítica",
     ""
    ],
    [
     "brecha_aloj",
     "Brecha de alojamiento",
     ""
    ],
    [
     "brecha_salud",
     "Brecha de salud",
     ""
    ]
   ],
   "ptitle": "canton",
   "search": [
    "canton"
   ],
   "src": "Prioridad de brecha por cantón"
  },
  "i8_demanda": {
   "title": "Demanda de asistencia por parroquia",
   "file": "data/i8_demanda.geojson",
   "kb": 1184.3,
   "n": 177,
   "on": false,
   "style": {
    "type": "grad",
    "geom": "polygon",
    "field": "familias_kit",
    "classes": [
     {
      "lo": 0.0,
      "hi": 50.0,
      "label": "< 50",
      "fill": "#fef0d9",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 50.0,
      "hi": 250.0,
      "label": "50 – 250",
      "fill": "#fdcc8a",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 250.0,
      "hi": 1000.0,
      "label": "250 – 1.000",
      "fill": "#fc8d59",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 1000.0,
      "hi": 3000.0,
      "label": "1.000 – 3.000",
      "fill": "#e34a33",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 3000.0,
      "hi": 1000000000.0,
      "label": "> 3.000",
      "fill": "#b30000",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquia_nombre",
     "Parroquia",
     ""
    ],
    [
     "desplazados",
     "Desplazados (escenario medio)",
     ""
    ],
    [
     "aloj_formal",
     "Requieren alojamiento temporal",
     ""
    ],
    [
     "acogida",
     "En familias de acogida",
     ""
    ],
    [
     "familias_kit",
     "Familias (unidad de kit)",
     ""
    ],
    [
     "kits_primera_resp",
     "Kits de primera respuesta",
     ""
    ],
    [
     "kits_alimentos",
     "Kits complementarios de alimentos",
     ""
    ],
    [
     "kits_higiene",
     "Kits de higiene",
     ""
    ],
    [
     "agua_l_dia",
     "Agua en alojamientos (L/día)",
     ""
    ],
    [
     "letrinas",
     "Letrinas",
     ""
    ],
    [
     "duchas",
     "Duchas",
     ""
    ]
   ],
   "ptitle": "parroquia_nombre",
   "search": [
    "parroquia_nombre",
    "canton"
   ],
   "src": "Demanda de asistencia por parroquia (escenario medio)"
  },
  "i8_capacidad": {
   "title": "Capacidad de alojamiento temporal por cantón",
   "file": "data/i8_capacidad.geojson",
   "kb": 660.1,
   "n": 81,
   "on": false,
   "style": {
    "type": "grad",
    "geom": "polygon",
    "field": "capacidad_est",
    "classes": [
     {
      "lo": 0.0,
      "hi": 0.5,
      "label": "Sin alojamientos utilizables",
      "fill": "#f7fbff",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 0.5,
      "hi": 1000.0,
      "label": "< 1.000",
      "fill": "#c6dbef",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 1000.0,
      "hi": 3000.0,
      "label": "1.000 – 3.000",
      "fill": "#6baed6",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 3000.0,
      "hi": 6000.0,
      "label": "3.000 – 6.000",
      "fill": "#2171b5",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     },
     {
      "lo": 6000.0,
      "hi": 1000000000.0,
      "label": "> 6.000",
      "fill": "#08306b",
      "fo": 1.0,
      "stroke": "#666666",
      "w": 0.5,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "aloj_utilizables",
     "Alojamientos utilizables",
     ""
    ],
    [
     "capacidad_est",
     "Plazas estimadas",
     ""
    ],
    [
     "aloj_formal",
     "Requieren alojamiento temporal",
     ""
    ],
    [
     "salud_operativos",
     "Establecimientos de salud operativos",
     ""
    ],
    [
     "hosp_operativos",
     "Hospitales operativos",
     ""
    ]
   ],
   "ptitle": "canton",
   "search": [
    "canton"
   ],
   "src": "Capacidad de alojamiento temporal por cantón (plazas estimadas)"
  },
  "i8_comunidades": {
   "title": "Comunidades sin acceso terrestre",
   "file": "data/i8_comunidades.geojson",
   "kb": 216.0,
   "n": 853,
   "on": true,
   "style": {
    "type": "cat",
    "geom": "point",
    "field": "categoria",
    "classes": [
     {
      "v": "Aislada",
      "label": "Comunidad aislada",
      "fill": "#6a3d9a",
      "fo": 1.0,
      "stroke": "#ffffff",
      "w": 1.0,
      "r": 4.4
     },
     {
      "v": "Ruta alterna larga",
      "label": "Comunidad con ruta alterna larga",
      "fill": "#cab2d6",
      "fo": 1.0,
      "stroke": "#3f007d",
      "w": 1.0,
      "r": 4.4
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "parroquia_nombre",
     "Parroquia",
     ""
    ],
    [
     "pob_est",
     "Población estimada",
     ""
    ],
    [
     "categoria",
     "Categoría",
     ""
    ],
    [
     "zona",
     "Zona",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [
    "nombre"
   ],
   "src": "Comunidades sin acceso terrestre"
  },
  "i8_vias_corte": {
   "title": "Vías con corte total (14–19 dic)",
   "file": "data/i8_vias_corte.geojson",
   "kb": 5660.9,
   "n": 22794,
   "on": true,
   "style": {
    "type": "single",
    "geom": "line",
    "classes": [
     {
      "label": "",
      "stroke": "#e31a1c",
      "w": 2.1,
      "so": 1.0
     }
    ]
   },
   "popup": [
    [
     "nombre",
     "Nombre",
     ""
    ],
    [
     "clase",
     "Clase de vía",
     ""
    ],
    [
     "fuente",
     "Fuente",
     ""
    ],
    [
     "km",
     "Longitud (km)",
     ""
    ],
    [
     "causa",
     "Causa",
     ""
    ],
    [
     "pob_ruta_normal",
     "Población que usa la vía",
     ""
    ]
   ],
   "ptitle": "nombre",
   "search": [],
   "src": "Vías con corte total (14–19 dic)"
  },
  "i8_paquetes": {
   "title": "Paquetes territoriales de complementariedad",
   "file": "data/i8_paquetes.geojson",
   "kb": 290.0,
   "n": 35,
   "on": false,
   "style": {
    "type": "grad",
    "geom": "polygon",
    "field": "n_paquetes",
    "classes": [
     {
      "lo": 0.5,
      "hi": 1.5,
      "label": "1 paquete",
      "fill": "#cbc9e2",
      "fo": 0.75,
      "stroke": "#333",
      "w": 0.6
     },
     {
      "lo": 1.5,
      "hi": 2.5,
      "label": "2 paquetes",
      "fill": "#9e9ac8",
      "fo": 0.75,
      "stroke": "#333",
      "w": 0.6
     },
     {
      "lo": 2.5,
      "hi": 3.5,
      "label": "3 paquetes",
      "fill": "#756bb1",
      "fo": 0.75,
      "stroke": "#333",
      "w": 0.6
     },
     {
      "lo": 3.5,
      "hi": 9,
      "label": "4 paquetes",
      "fill": "#54278f",
      "fo": 0.75,
      "stroke": "#333",
      "w": 0.6
     }
    ]
   },
   "popup": [
    [
     "provincia",
     "Provincia",
     ""
    ],
    [
     "canton",
     "Cantón",
     ""
    ],
    [
     "paquetes",
     "Paquetes territoriales",
     ""
    ],
    [
     "n_paquetes",
     "Número de paquetes",
     ""
    ],
    [
     "desplazados",
     "Desplazados (escenario medio)",
     ""
    ]
   ],
   "ptitle": "canton",
   "search": [
    "canton"
   ],
   "src": "Paquete P1 – Llanura con comunidades aisladas"
  }
 },
 "credit": "Elaborado por: Diego Jurado – Consultor Independiente",
 "basemaps": [
  {
   "id": "gris",
   "name": "Mapa claro (Esri gris)",
   "url": "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
   "attr": "Mapa base &copy; Esri, HERE, Garmin, &copy; colaboradores de OpenStreetMap",
   "max": 16
  },
  {
   "id": "osm",
   "name": "OpenStreetMap",
   "url": "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
   "attr": "&copy; colaboradores de OpenStreetMap",
   "max": 19
  },
  {
   "id": "esri",
   "name": "Imagen satelital (Esri)",
   "url": "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
   "attr": "Imágenes &copy; Esri, Maxar, Earthstar Geographics",
   "max": 19
  },
  {
   "id": "topo",
   "name": "Topográfico (OpenTopoMap)",
   "url": "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
   "attr": "&copy; OpenStreetMap, SRTM &copy; OpenTopoMap (CC-BY-SA)",
   "sub": "abc",
   "max": 17
  }
 ]
};
