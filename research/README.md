# Biblioteca científica computable — v0.1
Inicializada 2026-12-11. Catálogo de investigación, no base clínica ni revisión sistemática. 87 registros de fuentes (40 grupos heredados de la auditoría y 47 registros añadidos; algunos son referencias alternativas a grupos ya existentes, no 87 papers únicos), 9 modelos, 6 estimaciones preliminares, 9 fuentes de datos, 16 áreas, 6 ideas, 5 bloques de búsqueda. No se descargaron microdatos ni se ejecutó ningún modelo.
## Archivos
- sources.json: índice de fuentes, identificadores persistentes, URL, naturaleza, procedencia, estado, derechos y notas.
- models.json: desenlace, horizonte, población, restricciones, versión y estado.
- estimates.json: resultados numéricos específicos, comparador, población, unidad, incertidumbre y localizador. No son coeficientes del motor; no sumar.
- datasets.json: acceso, geografía, tipo, finalidad y derechos.
- topics.json: mapa de investigación y fuentes semilla.
- ideas.json: hipótesis, decisiones y próximos pasos trazados a evidencia.
- searches.json: búsquedas exploratorias, resultados, límites; conservar también búsquedas negativas.
## Reglas de crecimiento
Consultar catálogo antes de buscar. Buscar por DOI/PMID/PMCID normalizados; grupos AUD-Sxx son índices heredados y se deben desagregar cuando se revise cada artículo, enlazando alias. No contar enlaces alternativos como estudios independientes. ID estable; no reutilizar ni borrar; versionar correcciones, retractaciones y reemplazos. Registrar fecha, base, consulta exacta cuando se haga búsqueda sistemática, filtros, resultados, selección y motivo de descarte. Para cada estudio nuevo identificar cohortes y solapamientos. No confundir evidencia negativa, ausencia de evidencia y dato faltante.
Flujo: localizado -> texto revisado -> extracción -> revisión independiente -> aceptado para pregunta específica o rechazado/retirado. La calidad de evidencia, derechos y aplicabilidad son ejes separados. Una IA no aprueba su extracción. Todo registro mantiene clinical_use=false hasta validación y aprobación formal. Los estados de un modelo no se heredan de una fuente. Una estimación no implica autorización clínica ni causalidad.
## Esquema
JSON UTF-8 con listas de registros; IDs únicos por archivo. Vínculos source_id/source_ids/related_source_ids/result_ids deben existir en sources. No usar datos personales. Null significa desconocido, no cero. Se añade información conservando historial Git. Antes de crecimiento grande, definir JSON Schema, pruebas automáticas, migración a SQLite/Postgres y exportación; no montar servidor aún. Para estimaciones nuevas: PICO/PECO, muestra y eventos, diseño, exposición/dosis/unidad, comparador, desenlace, escala, horizonte, estimación/IC, ajustes/confusores, fuente exacta (tabla, figura, suplemento), dependencia/cohorte, riesgo de sesgo, revisión y permisos. Registrar datos originales y transformación separada; curvas y coeficientes necesitan registros propios y procedencia. No copiar artículos íntegros, datasets restringidos ni artefactos NC.
## Siguiente barrida
P0: tabla INDEC, LIFE-2024, MPoRT, SCORE2-LAC/Globorisk-LAC/OMS, ejercicio conjunto y sustitución de tiempo. Luego P1/P2 por topics. Europe PMC y NCBI son candidatos para recuperar metadatos con APIs oficiales; no configurar ingestión masiva hasta definir deduplicación, límites y permisos. Preservar hallazgos incluso descartados, y no repetir una búsqueda sin motivo (actualización, nueva pregunta o texto previamente inaccesible).

## Actualización 2026-12-11 (segunda pasada)
94 fuentes (incluyen alias y grupos), 10 modelos, 10 fuentes de datos, 7 ideas, 6 búsquedas. El subconjunto de tabla INDEC contiene 66 filas; ver data/ y AVANCE_CIENTIFICO. Control ejecutable y contrato en tools/check_catalog.mjs y CONTRATO.md. Los contadores del párrafo inicial corresponden a la inicialización, no al estado actual.

## Iteración 01
Fichas de reproducción en model_reproduction.json (3 candidatos, ninguno reproducido); cotejo visual INDEC en data/indec_2019_pdf_check.json; utilidades y pruebas demográficas y calibración sintética en tools/. No añadir resultados clínicos a estimates sin revisión.

## Iteración 02 — ciencia
14 coeficientes publicados en parameters/, predictor lineal codificado y pruebas en tools/. Diez nuevas estimaciones de ejercicio, pendientes de revisión. No interpretar como efectos causales.

## Ingestión bibliográfica
16 consultas por área, importador de metadatos con paginación, deduplicación y staging. Ver INGESTION.md. No se ha ejecutado búsqueda real desde CLI ni configurado cron.
