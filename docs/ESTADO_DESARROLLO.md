# Estado operativo — iteración 02
Actualizado 2026-12-11. La autorización de avance abarca investigación y demo sin datos reales. No hay aprobación clínica.
| Línea | Evidencia de avance | Bloqueo / siguiente criterio |
|---|---|---|
| Demografía | 66 filas/198 valores cotejados visualmente y 12 tests previos | CSV oficial y segundo revisor pendientes |
| Jackowska 2024 | 14 coeficientes, 6 tests de álgebra | transformaciones, distribuciones y trayectorias completas; reproducir casos originales |
| MPoRT | S7/S8 identificados | descarga de suplementos falló; recuperar vía autorizada, verificar derechos |
| Lim 2015 | apéndices B/C identificados | DOCX inaccesibles; conseguir insumos y reproducir ejemplo |
| Biblioteca | 99 fuentes/16 estimaciones, 16 consultas | revisión por registro, más efectos e interacciones; no validación completa |
| Ingestión | 10 tests con respuestas simuladas | comprobar API real y persistencia/revisión; sin cron |
| Demo | revisión móvil/escritorio en 3 tamaños, correcciones implementadas | evaluación de usuarios y accesibilidad; sin despliegue |
| CI | workflow de checks y prueba limitada de API, lectura únicamente | verificar resultado de primera ejecución; no confundir éxito de tests con validez clínica |
## Reutilización
Antes de ampliar, consultar catálogo y búsquedas. Conservar registros de fallos de acceso. No rehacer cálculos ni investigaciones previas sin motivo. No agregar pronóstico integrado mientras no exista un modelo admisible. 
## Controles
CI utiliza checkout de solo lectura con acción fijada a commit verificado; no secrets, cron, publicación ni escritura del catálogo. La prueba de red solicita como máximo dos resultados, no guarda textos ni datos personales. El job de API puede fallar por condiciones externas independientemente de tests locales. El informe no afirma que los jobs hayan finalizado al momento del commit.
