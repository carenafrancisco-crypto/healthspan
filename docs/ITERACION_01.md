# Iteración 01 — demo y reproducción científica
El propietario autorizó avanzar en reproducción experimental y prototipo visual; no autoriza motor clínico ni despliegue. La demo usa cinco pantallas, datos ficticios salvo referencia demográfica de INDEC. No hay backend ni identificación. Se conserva longevidad como eje; no hay estimación personalizada. 
## Hecho
- Cotejo visual de 66 filas y 198 valores lx, Tx, ex con PDF original pp. 9–10: cero diferencias. No equivale a revisión independiente ni cotejo CSV.
- Demografía: edad exacta en tabla abreviada, probabilidades condicionales y meta independiente; sin interpolación. Calibración logística de juguete con covariables y pesos sintéticos, sin parámetros médicos. 12 pruebas ejecutadas en JS durante creación del commit; el mismo código queda como test Node. No se ejecutaron en navegador ni CI. 
- Tres fichas de reproducción con artefactos y ejemplos, en research/model_reproduction.json. No se extrajeron todos los coeficientes ni se reprodujo ningún modelo publicado.
- Demo HTML autónoma con agenda que conserva 168 h y alternativas sin efecto clínico inventado. No se publicó. 
## Siguiente
1. Extraer y revisar parámetros completos y ejemplos de LIFE-2024, MPoRT y RISK12; cotejar derechos de insumos y publicar resultados de reproducción solo cuando realmente se ejecuten. Para RISK12, descargar apéndices del editor. Para MPoRT, resolver licencias de artefactos. 
2. Resolver CSV INDEC y verificación por revisor distinto; no interpolar edades fuera de puntos sin método.
3. Automatización bibliográfica: diseñar importador de metadatos de Europe PMC con staging, DOI/PMID, paginación, límites y revisión. No activar actualizaciones automáticas todavía.
4. Revisar demo en navegador móvil y escritorio, accesibilidad y comprensión; aprobar dirección visual. No usar datos reales ni abrir gates clínicos.
