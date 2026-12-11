# Confrontación de auditorías — propuesta de resolución
Fecha: 11/12/2026. Fuente: AUDITORIA_EXTERNA_2026-12-11.md (informe independiente sobre 93e64a4; 22 hallazgos). Se conserva el informe sin convertir sus propuestas en decisiones del propietario. Ningún modelo fue admitido ni ejecutado. No se autoriza iniciar implementación.

## Resoluciones propuestas
- Aceptar H01–H05 y H11–H16: separar pronóstico, referencia demográfica, contraste predictivo, efecto causal, objetivo y medición. Definir estimandos por desenlace. No extrapolar horizontes ni duplicar mediadores. No exigir datos innecesarios. ENFR/DEIS no forman una cohorte enlazada ni validan predicción rural.
- H06–H08: comparar SCORE2-LAC (DOI 10.1093/eurheartj/ehag698), Globorisk-LAC y OMS/HEARTS para prevención cardiovascular primaria. SCORE2-LAC incluye cohortes argentinas; no inferir calibración argentina ni seleccionar vencedor antes de revisión. Registrar corrección upstream Globorisk 887f1c427f4396af0fc24354f36d3c53e5ab7d04 como hallazgo del auditor; reproducir con cálculo independiente, fijar commit y probar adaptador, interacción y salidas. La sospecha sobre retorno survival no es un fallo reproducido.
- H09–H10: MPoRT a 5 años y Suemoto a 10 años en mayores elegibles como candidatos de mortalidad de investigación; resolver derechos y transporte. No adoptar motores poblacionales como predictores individuales. Estudiar hesim/Vivarium/Health-GPS si existen transiciones y datos; OHDSI para patrones de validación; Synthea para pruebas.
- H17–H22: finalidad prevista, evaluación regulatoria, privacidad, licencias, retención, integración autorizada y validación de utilidad comercial antes de datos reales o lanzamiento. No cambiar visibilidad/licencia sin permiso.

## Diferencia estratégica con el auditor
Se acepta retirar del MVP cualquier curva de supervivencia individual no sustentada, no retirar la longevidad de la visión. Conservar objetivo de edad editable y referencia demográfica nacional condicional, como resultados diferentes. Diseñar una interfaz útil sin pronóstico integrado: agenda de 168 h, hábitos y factores favorables/desfavorables/mixtos/desconocidos, riesgo específico habilitado y medidas funcionales observadas. No hacer del proyecto otra calculadora cardiovascular. Mantener investigación paralela en mortalidad, autonomía, cognición, sexualidad y optimización; incorporar resultados nuevos solo tras admisión. Visualizaciones de riesgo cuantitativas en unidades comparables, nunca score neto arbitrario. La demo es sintética, no valida modelos.

## Prioridades propuestas antes de aprobar código
1. Definir finalidad y población del primer flujo (propuesta: consulta preventiva de adultos, prevención primaria, Argentina; elegibilidad específica por modelo; público futuro).
2. Aprobar dirección visual que funcione sin curva personalizada; explicitar referencia poblacional y objetivos no predictivos.
3. Fichas comparativas de modelos cardiovasculares, demográficos y mortalidad; permisos separados y plan de reproducción.
4. Definir ruta de acceso a cohortes con seguimiento (explorar CESCAS y otras; no afirmar acceso), límites y criterios de evaluación; si no hay datos, mantener mortalidad individual en investigación.
5. Acordar cadena de licencias compatible con comercialización y delimitar alcance inicial. Mantener G0 pendiente de aprobación del propietario.

Informe externo disponible como Markdown completo; PDF no duplicado en el repositorio. Los hallazgos científicos específicos requieren verificación/reproducción antes de implementación. La consulta del artículo SCORE2-LAC confirma existencia/publicación y cohortes argentinas de validación (https://doi.org/10.1093/eurheartj/ehag698); Suemoto: https://pubmed.ncbi.nlm.nih.gov/27522061/. No se realizó nueva validación numérica ni revisión jurídica.
