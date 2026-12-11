# Healthspan

Motor de medicina preventiva, proyección de salud y optimización personalizada basado en evidencia científica.

**Fase 0: diseño e investigación. No es una herramienta clínica validada.**

Un motor independiente para el público general, integración con historias clínicas y optimización avanzada. Busca confrontar objetivos personales con hábitos, biomarcadores, agenda semanal y riesgos futuros.

## Documentación
- [Visión del producto](docs/VISION.md)
- [Modelo científico](docs/CIENCIA.md)
- [Diseño visual](docs/DISENO.md)
- [Diccionario de datos inicial](docs/DATOS.md)
- [Investigación y desarrollo](docs/INVESTIGACION.md)
- [Decisiones y pendientes](docs/DECISIONES.md)
- [Instrucciones para agentes](AGENTS.md)

Repositorio público: nunca almacenar datos reales de pacientes, secretos ni información privada. Licencia y modelo comercial pendientes. No hay aplicación desplegada.

## Auditoría previa al desarrollo (v0.2)
- [Hallazgos](docs/AUDITORIA.md)
- [Especificación operativa](docs/ESPECIFICACION.md)
- [Validación y gates](docs/VALIDACION.md)
- [Seguridad y regulación](docs/SEGURIDAD.md)
- [Proyectos existentes y reutilización](docs/REUTILIZACION.md)
- [Prompt de auditoría externa](docs/PROMPT_AUDITOR_EXTERNO.md)

Estado: auditoría interna documentada; revisión independiente y aprobación del propietario pendientes. No iniciar implementación todavía.

## Revisión independiente recibida
- [Informe externo completo (22 hallazgos)](docs/AUDITORIA_EXTERNA_2026-12-11.md)
- [Confrontación y propuesta de resolución](docs/CONFRONTACION_AUDITORIAS.md)

Revisión externa recibida; decisiones y aprobación G0 pendientes. No autoriza desarrollo.

## Biblioteca científica y método de longevidad
- [Catálogo de investigación reutilizable](research/README.md)
- [Propuesta matemática](docs/LONGEVIDAD_METODO.md)

Investigación inicial registrada; no se ha aprobado ningún cálculo clínico.

## Avance científico y controles de investigación
- [Avance 11/12/2026](docs/AVANCE_CIENTIFICO_2026-12-11.md)
- [Tabla argentina 2019 (subconjunto transcrito)](research/data/indec_2019_national.json)
- [Contrato y controles de catálogo](research/CONTRATO.md)

Sin modelos clínicos habilitados; los controles de catálogo no validan pronósticos.

## Iteración 01 — prototipo y ciencia
- [Demo HTML (descargar y abrir localmente)](prototype/index.html)
- [Avance y pendientes](docs/ITERACION_01.md)
- [Fichas de reproducción de mortalidad](research/model_reproduction.json)

Prototipo sintético autorizado para revisión, no desplegado ni habilitado para clínica.

## Iteración 02 — ciencia
- [Extracción y bloqueos](docs/ITERACION_02_CIENCIA.md)
- [Parámetros publicados de LIFE-2024](research/parameters/life2024_table2.json)

Investigación, sin predicción clínica autorizada.

## Automatización de investigación
- [Importador de metadatos y pruebas](research/INGESTION.md)
- [Consultas por las 16 áreas](research/queries.json)

Importador manual con API simulada probada, sin cron ni admisión automática de resultados.

## Recuperación alternativa de modelos
- [Fuentes, bloqueos y deducciones verificables](docs/RECUPERACION_MODELOS_2026-12-11.md)
- [Registro de inferencias](research/inferences.json)

No se han reproducido modelos clínicos completos.
