# Auditoría interna de diseño — 2026-12-11
Base revisada: 0d614626858a348ed937fa004669d11cfec98b97 (8 archivos). Auditoría conceptual, no validación clínica ni auditoría de código. Estado: correcciones documentales; revisión externa pendiente.

| ID | Gravedad | Hallazgo y corrección |
|---|---|---|
| A01 | Crítica | Confusión entre meta, referencia poblacional, pronóstico y efecto causal. Separar tipos de resultado y no alterar pronóstico por cambiar meta. |
| A02 | Crítica | Sumar años perdidos, HR o riesgos de diferentes modelos puede duplicar efectos. Prohibido sin modelo conjunto validado. |
| A03 | Crítica | Horizontes 10–40 años exceden algunos modelos. Bloquear extrapolación; MPoRT original predice a 5 años, aunque Project Big Life tiene un procedimiento adicional de esperanza de vida. |
| A04 | Alta | Alcance desmesurado. MVP limitado y módulos avanzados en backlog. |
| A05 | Crítica | Cambiar fumador a nunca fumador no representa abandono del tabaco. Distinguir contraste predictivo de efecto causal, historia, latencia y adherencia. |
| A06 | Alta | Faltantes, unidades, vigencia y fuentes contradictorias. Contrato de observaciones y estados de resultados. |
| A07 | Crítica | Sin admisión, reproducción ni retiro de modelos. Protocolo en VALIDACION. |
| A08 | Alta | Barras y relojes pueden sugerir compensación, falsa precisión y fatalismo. Sin score universal; gráficas comparables y control de revelación. |
| A09 | Crítica | Posible regulación como software médico, incluso preventivo. Evaluar finalidad y clasificación ANMAT antes de uso clínico/comercial. |
| A10 | Crítica | Privacidad, publicidad, IA e integración clínica sin amenazas modeladas. SEGURIDAD. |
| A11 | Alta | Repo público y aspiración comercial: exposición irreversible; revisar PI y licencias antes de publicar activos diferenciales. No cambiar visibilidad sin autorización. |
| A12 | Alta | Arquitectura abstracta. Núcleo determinista modular, contratos, adaptadores; evitar microservicios prematuros. |
| A13 | Alta | Sin criterios de lanzamiento ni rollback. Gates explícitos y pruebas. |
| A14 | Alta | Riesgo de ansiedad, culpa y mala interpretación. Pruebas de comprensión, seguridad y UX. |
| A15 | Alta | No aprovechar experiencias previas ni distinguir código disponible de permiso comercial. REUTILIZACION: inventario y filtros de adopción. |
| A16 | Alta | Costos y valor clínico no demostrados. Prototipo sintético y entrevistas antes de monetizar. |
| A17 | Alta | Agenda de 168h puede duplicar tiempos. Actividad primaria exclusiva + etiquetas concurrentes. |
| A18 | Alta | Integración clínica desconocida; no asumir FHIR. Adaptador e importación supervisada. |
| A19 | Alta | Confundir pronósticos separados de supervivencia y autonomía con probabilidad conjunta. Exigir modelos multiestado/competitivos cuando corresponda. |
| A20 | Alta | No definir cómo mantener conocimiento actualizado o verificar cambios. Registro versionado, pruebas y retiro. |

## Qué NO queda resuelto por esta auditoría
Calibración argentina, disponibilidad y permisos de modelos/datos, finalidad regulatoria, integración real, identidad visual, validación clínica y utilidad comercial. La revisión externa debe revisar estos bloqueantes y no declarar aprobado un producto clínico. Correcciones operativas: ESPECIFICACION, VALIDACION, SEGURIDAD, REUTILIZACION. No se implementó ni ejecutó ningún modelo.
