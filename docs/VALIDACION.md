# Protocolo de evidencia, validación y gates
Pregunta PICO/PECO -> búsqueda registrada (fecha, bases, criterios) -> selección y deduplicación -> extracción con página/tabla exacta, población, comparador, unidades, IC, ajuste, horizonte -> revisión independiente -> adjudicación -> registro versionado -> pruebas -> aprobación o retiro. IA no aprueba su propia extracción. No sumar estimaciones dependientes ni metaanálisis con sus estudios primarios. Diferenciar asociación, causalidad, guías y modelos. Referencias metodológicas: TRIPOD+AI para reporte, PROBAST+AI para sesgo/aplicabilidad, GRADE para certeza de intervenciones; ninguna garantiza validez.
Cada modelo: fórmula, coeficientes, riesgo basal, variables, faltantes, versión, población, rango, exclusiones, horizonte, definición de desenlace, derechos de uso, validación externa, desempeño, calibración, límites. Sin coeficientes o licencia adecuada: no implementar. Estados candidato, extraído, reproducido, evaluado externamente, aprobado para finalidad/población, suspendido/retirado.
Reproducir ejemplos originales con tolerancias predefinidas y cálculo independiente. Evaluar transporte a Argentina, prevalencia, riesgo basal, prácticas clínicas y subgrupos. Tabla argentina sola no recalibra un modelo extranjero. Si datos autorizados disponibles: preespecificar diseño de validación, tamaño, calibración, discriminación, Brier adecuado a censura/horizonte, incertidumbre y utilidad según decisión. Separar ajuste de validación. Si no hay datos, restringir uso a investigación o justificar adecuación regional con revisión externa, nunca afirmar validación local. 
Escenarios causales: intervención, inicio, comparador, elegibilidad, historia de exposición, adherencia, latencia, efectos adversos, confusión, mediación, transporte. Si solo pronóstico, contraste descriptivo. Modelos poblacionales no se convierten automáticamente en pronóstico individual.

## Pruebas
- Referencias publicadas, cálculo manual, unidades, rangos, duplicados, faltantes, fechas antiguas, conflicto, edades no elegibles.
- Supervivencia comienza en 1, no aumenta con horizonte; mortalidad acumulada complementaria para mismo endpoint; probabilidades 0–1; coherencia de riesgos competitivos.
- Meta editable no cambia pronóstico; mismos inputs y versión reproducen salida; variables irrelevantes no alteran modelo; no extrapolación silenciosa.
- Casos adversos: fumador que entrena, PA preocupante, antecedentes fuera de dominio, multimorbilidad, discapacidad, ansiedad por mortalidad, falta de laboratorio y contradicciones.
- Regresión por versión, trazabilidad, retiro de modelos, rollback, notificar correcciones apropiadas. Conservar snapshot histórico.
- UX: usuario explica horizonte, población, denominador, incertidumbre, objetivo vs pronóstico y ausencia de garantía; probar comprensión real.
- Seguridad: aislamiento usuarios/organizaciones, permisos por objeto, revocación, logs, restauración, abuso y exportaciones.
## Gates
G0: auditoría externa, alcance y dirección visual aprobados por dueño.
G1: demo sintética y pruebas UX iniciales; referencias demográficas verificadas o ficticias señalizadas.
G2: reproducción, revisión científica independiente, evaluación de sesgo/aplicabilidad por modelo. Sin autorización clínica automática.
G3: finalidad, evaluación ANMAT, privacidad, ética/consentimiento según corresponda, seguridad y validación/piloto aprobados por responsables competentes.
G4: utilidad, comprensión, soporte, vigilancia, incidentes y actualización; autorización de lanzamiento. No saltar gates. Reducir alcance antes que estándar.
