# Esquema inicial
Propuesta de entidades (no migraciones ni contratos definitivos).

| Entidad | Campos principales |
|---|---|
| Perfil | edad, sexo según modelo, país, región, antecedentes, medicación, objetivo, preferencias |
| Observación | variable, valor, unidad, fecha, origen, método, incertidumbre, estado faltante |
| Hábitos | tabaco actual/histórico, cigarrillos/día, paquetes-año, alcohol, nutrición, actividad, sedentarismo, sueño, apoyo social, estrés, exposiciones |
| Composición | peso, talla, cintura, kg grasa, % grasa, masa magra, método |
| Laboratorio | glucemia, insulina, HbA1c, lípidos/ApoB/Lp(a), FG, albuminuria, otros según indicación |
| Función | PA, FC, VO2 máx., fuerza, movilidad, equilibrio, fragilidad, cognición, memoria, atención, función sexual |
| Agenda | actividad, duración, frecuencia, horario, intensidad, contexto, solapamientos |
| Intervención | tipo, dosis, unidad, frecuencia, timing, duración, adherencia, contraindicación |
| Evidencia | DOI/PMID, diseño, población, exposición/comparador, desenlace, estimación, IC, ajuste, horizonte, riesgo de sesgo, revisión |
| Modelo | identificador, versión, fórmula, parámetros, población, validación, calibración, licencia, límites |
| Escenario | perfil basal, cambios, horizonte, modelo, fecha, resultados, incertidumbre, supuestos |
| Objetivo | dimensión, meta, horizonte, prioridad, restricciones |

Agregar variables avanzadas: técnicas y experiencia meditativa, EEG con método y contexto, sueño y reposo, caminata/rucking, fuerza, intervalos, sauna y frío (dosis e interacciones). La dimensión social incluye apoyo disponible, aislamiento, calidad de vínculos. Separar medición, factor de riesgo, mediador y desenlace; normalizar unidades y vocabularios; conservar valores originales. Datos ficticios únicamente en repositorio.

## Contratos pendientes
Ver ESPECIFICACION: estados explícitos de faltantes, no aplicabilidad y vigencia, unidad original y normalizada, método, procedencia, fecha índice, snapshot y versión. Registrar discrepancias sin sobrescribir automáticamente; resolución supervisada. Separar datos personales, expediente, biblioteca científica y auditoría. Actividad primaria exclusiva y etiquetas concurrentes. Modelos y evidencia requieren licencia, fuente exacta y revisión.
