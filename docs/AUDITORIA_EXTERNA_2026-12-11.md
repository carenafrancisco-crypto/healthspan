# Healthspan: auditoría independiente antes del desarrollo

**Fecha de corte: 11 de diciembre de 2026.** Repositorio: [carenafrancisco-crypto/healthspan](https://github.com/carenafrancisco-crypto/healthspan). Rama `main`, commit `93e64a4df66e08a75f50cc0a2ec1a321ffedda15`, confirmado nuevamente al cerrar la investigación. Se leyeron íntegramente los 14 archivos del árbol. No se modificó el repositorio, no se desarrolló la aplicación y no se ejecutaron modelos clínicos.

## 1. Dictamen

**El proyecto es viable si se redefine como apoyo a la prevención con resultados específicos y trazables. Todavía no tiene fundamento suficiente para ofrecer un simulador individual integrado de longevidad, autonomía y cognición.** La principal dificultad no es tecnológica: faltan un modelo causal conjunto, validación de transporte y derechos resueltos para algunas piezas importantes.

La auditoría interna identifica buena parte de estos riesgos. Haber escrito restricciones no equivale a haberlos resuelto. En particular, el documento de diseño sigue organizando la experiencia alrededor de una trayectoria vital que la especificación del primer producto no puede calcular con respaldo suficiente.

| Etapa | Dictamen | Condición para avanzar |
|---|---|---|
| Diseño científico y de producto | CONTINUAR | Reducir alcance y elegir una decisión clínica concreta. |
| Demo visual con personas y cifras ficticias | CONTINUAR CON CONDICIONES | Corregir las contradicciones de diseño; rotular datos ficticios también en exportaciones. |
| Motor de investigación | NO INICIAR TODAVÍA | Seleccionar modelo y versión, cerrar permisos y escribir protocolo de reproducción y evaluación. |
| Piloto con resultados individuales reales | NO APROBADO | Resolver finalidad, seguridad, derechos, evaluación científica, regulación y supervisión. |
| Producto comercial que promete años ganados | NO APROBADO | La evidencia revisada no sustenta esa promesa para el alcance propuesto. |

### Respuestas a las seis preguntas

1. **Fundamento de mortalidad multivariable:** usaría MPoRT como primer comparador de investigación para mortalidad a cinco años en adultos, sujeto a permisos y reproducción. Para mayores, compararía también Suemoto. No escogería todavía ninguno como motor clínico argentino universal. Una tabla INDEC sirve como referencia demográfica, no como pronóstico personalizado. [S01–S04, S09, S23]
2. **Adaptación argentina:** definir población y desenlace; comprobar compatibilidad de variables; evaluar el modelo original en una cohorte argentina con seguimiento; recalibrar solo lo que los datos permitan; validar de nuevo fuera de los datos de ajuste. ENFR y estadísticas vitales ayudan, pero no reemplazan ese seguimiento. [S23–S26]
3. **Combinación de factores:** un único modelo multivariable por desenlace para pronóstico. Para efectos de cambios, un modelo causal explícito con mediadores e intervenciones definidas. No sumar porcentajes o años de artículos distintos; no convertir cambios de predicción en beneficios causales. [S01, S12, S33]
4. **Representación:** riesgos absolutos con mismo desenlace, plazo y denominador; beneficios y daños cuantificados solo donde exista un efecto defendible. En los demás factores, mostrar dirección, evidencia y acción posible, sin puntuación neta. Incertidumbre y falta de estimación deben verse. [S32]
5. **Reutilización:** priorizar comparación de SCORE2-LAC, Globorisk-LAC y OMS/HEARTS para el módulo cardiovascular; estudiar MPoRT/Suemoto para mortalidad; adoptar patrones de OHDSI y pruebas sintéticas con Synthea. Reservar Health-GPS, Vivarium y hesim para investigación posterior. DYNAMO-HIA no sería el núcleo de este producto. [S05–S22]
6. **Cambio radical:** retirar del primer producto la curva vital integrada, los años ganados por hábito, el horizonte libre hasta cuarenta años y la optimización de la rutina. Empezar con prevención cardiovascular, mediciones funcionales observadas y prioridades acordadas con el paciente. Mortalidad demográfica opcional; pronóstico individual de mortalidad, en investigación.

## 2. Alcance, independencia y límites

La revisión contrasta los documentos con artículos originales, documentación de autores, archivos de licencia y código fuente de componentes candidatos. La búsqueda fue dirigida y ampliada por referencias, no una revisión sistemática con exhaustividad bibliográfica demostrable mediante PRISMA. Se incluyeron alternativas fuera del inventario inicial y novedades disponibles a la fecha de corte.

**Etiquetas utilizadas:** HECHO = comprobado en el repositorio o una fuente identificada; INFERENCIA = consecuencia razonada que necesita contrastarse; PROPUESTA = recomendación del auditor; PENDIENTE = información o permiso que esta investigación no logró establecer. Un modelo publicado no se considera automáticamente aprobado, ni un repositorio público equivale a autorización comercial.

No se auditó un programa inexistente. No hay resultados de pruebas de penetración, ejecución numérica, validación clínica local, entrevistas comerciales ni dictamen jurídico individualizado. Las observaciones de código externo son estáticas y se señalan como tales. Algunas fuentes estuvieron disponibles íntegramente; otras solo mediante resumen, metadatos o documentación oficial. La bibliografía identifica las limitaciones que afectan decisiones.

La auditoría interna se hizo sobre el commit anterior `0d614626858a348ed937fa004669d11cfec98b97`, con ocho archivos. Esta revisión abarca el estado posterior completo. Sus A01–A20 se consideran antecedentes, no hallazgos nuevos atribuibles a esta auditoría.

## 3. Hallazgos priorizados y correcciones verificables

**Gravedad:** crítica = impide una promesa clínica o un lanzamiento dentro del alcance propuesto; alta = requiere resolución antes de construir el componente afectado; media = corregible durante diseño y prototipado. No significa que ya exista daño o una vulnerabilidad en una aplicación.

### H01 — Crítica: todavía falta el objeto clínico que el producto promete estimar

**Dónde:** VISION, DECISIONES, CIENCIA y ESPECIFICACION; profundiza A01, A04 y A19. **Hecho:** conviven mortalidad, autonomía, función, cognición, hábitos y objetivos sin un estimando conjunto definido. **Impacto:** se puede construir una interfaz coherente visualmente sobre resultados matemáticamente incompatibles.

**Corrección:** por cada resultado escribir población, estado inicial, evento, plazo, intervención si existe y decisión que cambiará. **Aceptación:** ficha aprobada por resultado; ningún término genérico como “salud futura” sustituye una definición operacional. Separar tiempo vivo, tiempo vivo independiente y puntuaciones funcionales.

### H02 — Crítica: pronóstico y beneficio de intervenir siguen sin un puente causal

**Dónde:** CIENCIA, DISENO, ESPECIFICACION; A02/A05 ya lo advierten. **Hecho:** comparar dos perfiles dentro de una regresión no identifica por sí solo el efecto de cambiar hábitos. [S01, S33] **Impacto:** prometer “si hacés esto, ganás aquello” con asociaciones.

**Corrección:** mantener un módulo predictivo y otro registro de intervenciones con efectos causales admisibles. **Aceptación:** cada escenario declara comparador, historia previa, inicio, adherencia, latencia, daños y fuente; si falta identificación causal, se rotula contraste predictivo y no se usa para prescribir ni sumar años.

### H03 — Alta: contradicción entre el dashboard y el alcance permitido

**Dónde:** DISENO frente a ESPECIFICACION/VALIDACION; amplía A03/A08. **Hecho:** se conserva un gráfico protagonista de supervivencia y horizontes 10/20/30/40; el candidato original de mortalidad es a cinco años y la mortalidad individual queda en investigación. **Corrección:** horizontes derivados del modelo habilitado; incluir cinco años cuando corresponda; ausencia de curva si solo existe riesgo a un punto temporal.

**Aceptación:** el primer diseño es útil sin estimación de esperanza de vida. La edad objetivo no desplaza curvas ni altera riesgos. No hay curvas “ficticias plausibles” que luego parezcan resultados reales.

### H04 — Crítica: sustitución de mortalidad basal por una tabla argentina no resuelve el transporte

**Dónde:** CIENCIA, INVESTIGACION, REUTILIZACION; A07 ya indica la limitación. **Hecho:** una tabla nacional es marginal sobre la población; el riesgo basal de una regresión es condicional a su parametrización. **Corrección:** protocolo de transporte con distribución conjunta de predictores, compatibilidad del desenlace y datos de seguimiento. **Aceptación:** calibración absoluta y discriminación evaluadas por separado; no usar “adaptado a Argentina” como sinónimo de “se eligió ARG en un paquete”.

### H05 — Alta: sesgo de cobertura argentino especialmente relevante fuera de grandes localidades

**Dónde:** DATOS e INVESTIGACION; hallazgo nuevo concreto. **Hecho:** ENFR 2018 cubre población de 18 años o más en localidades urbanas de al menos 5.000 habitantes. Es transversal. DEIS publica mortalidad agregada, sin enlace individual público con ENFR. [S24, S25]

**Impacto:** no valida un modelo rural ni permite evaluar si quienes recibían mayor riesgo efectivamente murieron más. **Corrección:** declarar población objetivo y estudiar cobertura rural, provincial, etaria y socioeconómica. **Aceptación:** mapa de representatividad y plan de cohortes; no simular una cohorte validante cruzando agregados no enlazables.

### H06 — Alta: falta SCORE2-LAC en la comparación y su evidencia debe leerse con precisión

**Dónde:** INVESTIGACION y REUTILIZACION; nuevo. **Hecho:** artículo de 2026 con validación externa que incluye cohortes argentinas. Sin embargo, la evaluación de calibración externa no quedó demostrada en esas cohortes argentinas. [S07]

**Corrección:** incorporarlo a la selección cardiovascular, sin declararlo ganador ni “validado integralmente en Argentina”. **Aceptación:** comparación de elegibilidad, discriminación, calibración absoluta, fecha de datos, permisos y utilidad; no elegir solo por el estadístico C.

### H07 — Alta: una implementación de autor puede contener errores y cambiar sin versión nueva

**Dónde:** REUTILIZACION y VALIDACION; nuevo. **Hecho:** upstream Globorisk corrigió el 14/10/2026 una interacción de la ecuación LAC sin laboratorio; la descripción revisada conserva versión 1.0.2. El commit cambia el término que usaba tabaquismo por el de presión sistólica. [S06]

**Corrección:** fijar commit además de versión y conservar casos numéricos independientes. **Aceptación:** reproducción contra ecuaciones publicadas, prueba específica de la interacción y revisión de diferencias antes de actualizar. No basta que dos calculadoras copiadas del mismo código coincidan.

### H08 — Alta: interfaz del paquete Globorisk requiere un adaptador restrictivo

**Dónde:** diseño futuro del motor; nuevo, lectura estática de código externo. **Hecho:** `updated_lac` es falso por defecto; el código admite años basales hasta 2020. Además calcula `d$totsurv` pero la rama de retorno `survival` apunta a `d$survival`, posible defecto pendiente de ejecución. [S06]

**Corrección:** parámetros explícitos, elegibilidad tomada del estudio y no solo de lo que permite la función; comprobar todas las salidas. **Aceptación:** no confundir Globorisk original con LAC ni supervivencia sin evento cardiovascular con supervivencia por todas las causas. La anomalía de retorno queda registrada como sospecha estática, no como fallo reproducido.

### H09 — Crítica: derechos comerciales no resueltos para el candidato de mortalidad

**Dónde:** REUTILIZACION y README; concreta A15. **Hecho:** el repositorio de algoritmos Big Life declara CC BY-NC-SA 4.0 y remite a permiso comercial. La licencia del motor distribuido por Bitbucket no quedó verificada. [S02, S03]

**Corrección:** pedir autorización escrita que cubra artefactos, modificaciones, distribución y modalidad comercial prevista, o seleccionar alternativa jurídicamente disponible. **Aceptación:** matriz de derechos cerrada por archivo/versión. El permiso de un artículo no se extiende automáticamente al paquete de algoritmos.

### H10 — Alta: se sobreestima lo que resuelve reutilizar un simulador

**Dónde:** REUTILIZACION; nuevo análisis comparativo. **Hecho:** DYNAMO-HIA y Health-GPS son herramientas de simulación poblacional; no entregan un modelo individual argentino listo. [S16, S17] **Corrección:** inventariar también tasas, transiciones, mediación, población sintética y validación necesarios. **Aceptación:** presupuesto de datos y mantenimiento antes de adoptar el motor; licencias de insumos separadas de la del software.

### H11 — Crítica: dependencia, demencia y supervivencia no se pueden multiplicar como independientes

**Dónde:** CIENCIA, DATOS y DISENO; A19 abierto. **Corrección:** definir riesgos competitivos y estados; distinguir riesgo de demencia, función cognitiva actual y autonomía. **Aceptación:** probabilidades compatibles, muerte absorbente y resultados conjuntos explícitos. No prometer “años lúcidos” combinando una escala cognitiva con una tabla vital.

### H12 — Alta: coeficientes observacionales pueden producir recomendaciones perjudiciales

**Dónde:** CIENCIA, escenarios de ESPECIFICACION; extensión de A05. **Inferencia:** alcohol, peso, actividad o enfermedad previa pueden reflejar confusión, causalidad inversa y selección. **Corrección:** separar rol predictivo de recomendación clínica. **Aceptación:** nunca recomendar iniciar alcohol porque un modelo lo asocia con menor riesgo; no tratar a un exfumador como nunca fumador; revisar efectos de enfermedad sobre hábitos.

### H13 — Alta: resolver las 168 horas no resuelve los efectos de sustituir actividades

**Dónde:** DATOS/ESPECIFICACION; amplía A17. **Hecho metodológico:** aumentar una actividad dentro de un presupuesto fijo desplaza otra; su asociación depende de qué se sustituye. [S34] **Corrección:** registrar sustitución y restricciones, no solo suma horaria. **Aceptación:** no optimizar horas con efectos marginales independientes ni inferir beneficios de reemplazar sueño por ejercicio.

### H14 — Alta: “evidencia insuficiente” no cabe en una barra roja o verde

**Dónde:** DISENO y CIENCIA; amplía A08. **Corrección:** estados separados para favorable, desfavorable, mixto, no evaluado y no aplicable; escala cuantitativa solo cuando las unidades y comparadores sean comunes. **Aceptación:** el usuario diferencia incertidumbre de neutralidad y no interpreta que un protector cancela un daño. [S32]

### H15 — Alta: el contrato de datos todavía permite una recogida excesiva

**Dónde:** DATOS y VISION; A06/A10 parcialmente tratados. **Corrección:** pedir únicamente variables necesarias para modelos admitidos o seguimiento clínico justificado. Separar observación, predictor, mediador y desenlace. **Aceptación:** cada campo tiene finalidad, unidad, método, fecha y regla de caducidad; no pedir EEG, biomarcadores o hábitos íntimos solo para completar el panel.

### H16 — Alta: la validación carece aún de criterios de decisión específicos por modelo

**Dónde:** VALIDACION; profundiza A07/A13. **Hecho:** hay un protocolo general, no un diseño local preespecificado. **Corrección:** fijar métricas, tolerancias clínicamente justificadas, precisión y análisis de subgrupos antes de ver resultados. **Aceptación:** tamaño muestral calculado para esas métricas y eventos, datos de evaluación independientes y decisión explícita de aceptar/restringir/retirar. No inventar un número universal de pacientes. [S35]

### H17 — Crítica antes del piloto: finalidad y régimen regulatorio siguen abiertos

**Dónde:** SEGURIDAD/ESPECIFICACION; A09. **Hecho:** ANMAT incluye prevención dentro de finalidades potenciales de software médico. Además, al corte está abierta una consulta de proyecto normativo del 4 al 14/12/2026. Ese proyecto no es norma vigente por estar publicado. [S27]

**Corrección:** una única finalidad prevista, destinatario, decisión y límites; confirmar encuadre y requisitos aplicables. **Aceptación:** determinación documentada antes de uso real; no decidir una clase de riesgo aquí ni suponer exención por añadir “educativo”.

### H18 — Crítica antes de datos reales: consentimiento, retención e identidad clínica necesitan diseño propio

**Dónde:** SEGURIDAD y DATOS; A10/A18. **Hecho:** datos de salud son sensibles; una historia clínica tiene obligaciones que exceden las de una cuenta de bienestar. [S28, S29] **Corrección:** determinar responsables y bases legales por uso, separación de finalidades y retención. **Aceptación:** borrado de cuenta compatible con obligaciones de expediente; acceso por paciente y organización probado; no considerar que ser médico autoriza reutilizar cualquier historia para entrenar o vender un servicio.

### H19 — Alta: FHIR y OMOP resuelven problemas distintos

**Dónde:** VISION/ESPECIFICACION/REUTILIZACION; amplía A18. **Corrección:** FHIR/adaptador para intercambio; OMOP solo cuando haga falta análisis de cohortes. **Aceptación:** identificar un sistema clínico real y su vía autorizada de lectura, identidad, unidades y vocabularios; no prometer conectividad universal por la Ley 27.706. [S20, S30]

### H20 — Alta: el diferencial comercial todavía es una hipótesis

**Dónde:** README/ESPECIFICACION/VISION; A16. **Hecho:** ya existen calculadoras cardiovasculares y herramientas de comunicación gratuitas. [S14, S38] **Inferencia:** cobrar por otra cifra de riesgo tiene poco margen diferencial. **Corrección:** probar si ahorra tiempo clínico, mejora comprensión o seguimiento. **Aceptación:** evidencia de utilidad y disposición a pagar del comprador real antes de construir integraciones costosas.

### H21 — Alta: actualización científica y seguridad son costos recurrentes

**Dónde:** VALIDACION/SEGURIDAD/ESPECIFICACION; A20. **Corrección:** asignar responsable, presupuesto y procedimiento de retiro por modelo; separar corrección técnica de recalibración clínica. **Aceptación:** todo resultado conserva datos y versión utilizados, existe reversión y hay un criterio para notificar resultados afectados. Un artículo nuevo no actualiza automáticamente el producto.

### H22 — Media ahora, alta al compartir: propiedad intelectual y procedencia documental incompletas

**Dónde:** README y REUTILIZACION. **Hecho:** no hay archivo LICENSE en el árbol auditado. Un repositorio público no equivale a licencia abierta de reutilización. **Corrección:** decidir qué documentación y futuros componentes se licenciarán y registrar procedencia. **Aceptación:** licencias propias y de terceros inequívocas antes de distribuir componentes; no cambiar visibilidad ni licencia sin decisión del propietario.

## 4. Fundamento científico y matemático que sí puede sostenerse

### 4.1 Cinco resultados diferentes

| Resultado | Qué significa | Qué no permite afirmar |
|---|---|---|
| Referencia demográfica | Supervivencia de una población bajo una tabla y período determinados | “Esta es tu curva individual”. |
| Pronóstico | Riesgo observado en personas con un perfil, dentro del dominio del modelo | Efecto de modificar ese perfil. |
| Contraste predictivo | Diferencia entre dos entradas del mismo modelo | Que una intervención produce esa diferencia. |
| Efecto causal | Diferencia bajo intervenciones y comparadores definidos, con supuestos identificables | Garantía individual ni beneficio fuera del dominio estudiado. |
| Objetivo personal | Preferencia o meta | Cambio del pronóstico por elegir una edad deseada. |

Una variable puede mejorar la predicción sin ser una buena intervención. Una intervención útil puede no aparecer en un modelo. Un riesgo bajo a diez años en un joven no prueba que sus exposiciones acumuladas sean inocuas. Tampoco es lícito inventar un horizonte más largo para solucionar esa limitación.

### 4.2 Supervivencia y expectativa

Para una tabla vital con supervivencia desde el origen S(a), la supervivencia adicional de alguien que alcanzó edad a es:

`S_a(t) = S(a+t) / S(a)`.

La mortalidad acumulada correspondiente es `1 − S_a(t)`. El tiempo medio de vida restante requiere la integral de esa curva hasta el final de su soporte. Si solo existe evidencia hasta τ, se puede calcular **supervivencia media restringida**, `RMST(τ) = ∫₀^τ S_a(t) dt`, y no esperanza total de vida.

La mediana, la media y la edad más frecuente de fallecimiento son diferentes. Un riesgo estimado a cinco o diez años no determina de forma única la curva entre esos puntos ni su cola. Tampoco proporciona por sí mismo un intervalo personal de “años que te quedan”. Una curva completa solo es admisible cuando el modelo aporta la función temporal y sus supuestos.

En un Cox de riesgos proporcionales, una forma habitual es `S(t|x) = S₀(t)^exp(η(x))`. Es una identidad del modelo bajo sus condiciones, no una licencia para poner cualquier tabla en S₀. Edad como escala temporal, splines, interacciones y coeficientes dependientes del tiempo requieren respetar la formulación original. MPoRT tiene especificaciones que impiden reducirlo a una suma casera de riesgos. [S01]

### 4.3 Riesgos competitivos y estado funcional

Si una persona muere, ya no puede desarrollar un primer diagnóstico posterior de demencia. Para un evento k, la incidencia acumulada depende de la supervivencia libre de todos los eventos competitivos: `F_k(t) = ∫₀^t S(u−) λ_k(u) du`. No corresponde usar automáticamente `1 − Kaplan–Meier` censurando las muertes como si fueran pérdidas inocuas.

Para independencia funcional, una estructura inicial defendible sería **vivo independiente / vivo dependiente / muerto**, con recuperación cuando el desenlace y los datos la permitan. La expectativa de tiempo independiente es el área bajo la probabilidad de ocupar ese estado. “Independiente entre quienes sobreviven” es otro resultado y puede mejorar por selección de supervivientes aunque la población empeore.

No conviene crear todas las combinaciones de diabetes, enfermedad cardiovascular, fragilidad, demencia y función sexual desde el comienzo: las transiciones y sus dependencias superarían rápidamente la información disponible. QALY, años sin enfermedad y años autónomos tampoco son intercambiables. Las utilidades requieren instrumentos, valoración y permisos específicos. [S10, S19, S37]

### 4.4 Combinar factores sin contarlos dos veces

**Para predecir:** mantener la ecuación conjunta publicada. No sumar el riesgo cardiovascular al de mortalidad total; el primero puede incluir eventos no fatales y parte de las muertes ya está en el segundo. No combinar por producto dos riesgos correlacionados ni promediar modelos porque discreparon.

**Para intervenir:** dibujar primero relaciones causales. Ejercicio puede afectar presión, adiposidad, glucemia y función. Si se aplica un efecto total de ejercicio y además todos los efectos atribuidos a esos mediadores, se puede duplicar beneficio. Si se pretende un efecto directo, hace falta identificarlo; no se obtiene restando asociaciones de estudios incompatibles.

La opción más defendible es empezar con una intervención, un desenlace y un efecto transportable. LIFE-CVD2 sirve como ejemplo metodológico de combinar pronóstico cardiovascular, mortalidad competidora y efectos de tratamientos; sus parámetros europeos no resuelven el caso argentino. [S12] Para intervenciones longitudinales conjuntas, g-fórmula o modelos estructurales pueden ser apropiados, pero requieren datos y supuestos de consistencia, positividad y ausencia de confusión no medida. Una biblioteca estadística no aporta esas condiciones. [S33]

**HR no es RR ni reducción absoluta.** No se multiplica sin más un riesgo acumulado por un HR. Las conversiones dependen del modelo temporal, del riesgo basal y de la competencia entre eventos. Los efectos publicados sobre mediadores tampoco deben presentarse automáticamente como efectos demostrados sobre mortalidad.

Las explicaciones tipo SHAP podrían descomponer una predicción bajo una convención, pero no asignar causalmente años de vida a cada hábito. Las contribuciones dependen del modelo y la población de referencia; no usar ese recurso como contabilidad de protectores y daños.

### 4.5 Incertidumbre que debe acompañar al resultado

Separar incertidumbre de parámetros, error de medición, transporte a otra población, supuestos estructurales y conducta futura. Un intervalo estrecho del modelo original no cubre necesariamente todas ellas. Si no se puede cuantificar el error de transporte, declararlo; no añadir un margen arbitrario.

No imponer monotonicidad a todas las variables como prueba universal: un modelo puede incluir relaciones no lineales. Sí exigir coherencia de probabilidades, horizontes, unidades y estados. Un cambio del resultado entre consultas puede provenir de envejecimiento, mediciones, tratamiento o versión; no adjudicarlo automáticamente a la aplicación.

## 5. Adaptación a Argentina: plan factible y límite actual

### 5.1 Qué aportan los datos disponibles

INDEC dispone de nuevas tablas abreviadas para 2019 y materiales de mortalidad 2020–2022, en el contexto de las proyecciones basadas en el Censo 2022. Conviene evaluar estas fuentes antes de reutilizar por inercia tablas 2008–2010. Una tabla de 2019 sigue siendo una tabla de período de 2019, aunque se publique después; no representa automáticamente 2026 ni una cohorte futura. No usar la esperanza al nacer como expectativa de alguien que ya llegó a determinada edad. [S23]

ENFR permite estudiar prevalencias y distribuciones, con ponderaciones y diseño muestral. Sus mediciones y autorreportes no son intercambiables sin revisión. DEIS aporta mortalidad por edad, sexo, jurisdicción y causa, con límites de agregación y calidad. Ninguna unión de esas tablas públicas crea seguimiento individual. [S24, S25]

CESCAS es una vía concreta para explorar colaboración con una cohorte regional, no un dataset cuya disponibilidad haya quedado asegurada. La posibilidad de obtener datos, eventos suficientes, representatividad y permisos sigue abierta. Tampoco debe confundirse una evaluación histórica de Globorisk original con validación del posterior Globorisk-LAC. [S26]

### 5.2 Secuencia recomendada

1. **Definir el uso:** atención primaria, edad, prevención primaria/secundaria, ámbito urbano/rural y decisión. No construir “Argentina” como población homogénea.
2. **Congelar el modelo original:** versión exacta, población, evento, horizonte, entradas, transformaciones, riesgo basal, permisos y ejemplos.
3. **Alinear variables y seguimiento:** presión medida con protocolo, unidades, tabaquismo e historia, tratamiento, fechas, pérdidas y causas de muerte. Lo registrado después de la fecha índice no puede filtrarse como predictor basal.
4. **Evaluar sin reajustar primero:** calibración global y por rango de riesgo, pendiente, discriminación, Brier apropiado y utilidad clínica. Revisar subgrupos factibles con intervalos, sin vender estimaciones inestables.
5. **Recalibrar según el error y los datos:** riesgo basal/intercepto; pendiente si corresponde; revisión de coeficientes solo con información suficiente. No ajustar automáticamente todo.
6. **Validar la actualización:** datos separados por tiempo, centro o cohorte; contabilizar incertidumbre de ajuste. La misma muestra no prueba por sí sola que el modelo generaliza.
7. **Vigilar deriva temporal:** mortalidad, tratamientos y composición de pacientes cambian. Documentar versiones sin borrar lo que se informó previamente.

### 5.3 Por qué no alcanza ajustar a una tasa nacional

Para una predicción tipo Cox, la supervivencia marginal es un promedio de `S₀(t)^exp(η(x))` sobre la **distribución conjunta** de x. No equivale a evaluar el modelo en el “argentino promedio”: `E[exp(η)]` no es `exp(E[η])`. Edad, tabaquismo, diabetes y presión se correlacionan.

Con una distribución representativa y supuestos fuertes se puede buscar un riesgo basal que reproduzca agregados observados; eso sería una recalibración poblacional de investigación. No demuestra discriminación individual, corrección de pendientes ni validez rural. Las tasas por causa tampoco son probabilidades individuales ni pueden mezclarse con incidencia no fatal sin modelo.

**Límite decisivo:** si no se consigue una cohorte local adecuada, mantener la mortalidad personalizada como investigación y las referencias demográficas claramente rotuladas. Para una herramienta regional cardiovascular, evaluar un uso limitado con revisión competente, sin afirmar validación local que no existe. No presentar esta limitación como un problema que se arregla comprando más capacidad de cómputo.

## 6. Modelos, proyectos y productos comparados

“Adaptar” en esta tabla significa candidato condicionado a reproducción, permisos y evaluación; no una autorización de implementación inmediata. “Descartar” se refiere al primer producto, no a negar la utilidad científica del proyecto.

### 6.1 Mortalidad, enfermedad cardiovascular y función

| Candidato | Aporte y dominio | Limitación decisiva | Decisión |
|---|---|---|---|
| Project Big Life / MPoRT | Mortalidad a cinco años; hábitos y características clínicas en población canadiense adulta. [S01–S03] | Transporte y derechos; esperanza de vida requiere un procedimiento adicional. | Comparador prioritario de investigación; no núcleo comercial aprobado. |
| Suemoto / ePrognosis | Mortalidad a diez años en mayores de 60; desarrollo internacional con Brasil y México. [S09] | No valida Argentina; no sirve como modelo general de jóvenes; permiso de implementación por aclarar. | Comparar en módulo de mayores. |
| QMortality | Mortalidad a un año, atención primaria británica, mayores de 65. [S11] | Finalidad y horizonte distintos; no base de planificación de hábitos a largo plazo. | Referencia, descartar como núcleo general. |
| UbbLE | Mortalidad a cinco años, UK Biobank, edades 40–70. [S38] | Selección de participantes y transporte; derechos no cerrados. | Comparador secundario, no prioridad. |
| Globorisk-LAC | Riesgo cardiovascular fatal/no fatal a diez años; ecuaciones regionales y recalibración por país. [S05, S06] | No confundir recalibración nacional con validación externa; upstream necesita pruebas. | Candidato principal, especialmente por implementación abierta. |
| SCORE2-LAC | Riesgo cardiovascular a diez años; edades 40–69 sin diabetes ni enfermedad cardiovascular previa. [S07] | Calibración absoluta argentina no demostrada; código/licencia específica pendientes. | Incorporar obligatoriamente a la comparación. |
| OMS 2019 / HEARTS | Estimación cardiovascular regional con y sin laboratorio y experiencia de aplicación en las Américas. [S08, S15] | Región no equivale a validación provincial; revisar derechos de materiales y coherencia de implementación. | Comparador práctico y referencia de flujo clínico. |
| AHA PREVENT | Ecuaciones estadounidenses con dominios cardio-reno-metabólicos y horizontes según elegibilidad. [S14] | Transporte argentino; uso de código sujeto a acuerdo. | Reserva, no desplazar modelos regionales por novedad. |
| LIFE-CVD2 | Modelado de riesgo y beneficio cardiovascular a lo largo de la vida, con muerte competidora. [S12] | Población europea y supuestos de largo plazo; no equivale a esperanza total individual argentina. | Reutilizar metodología conceptual; no sus parámetros sin evaluación. |
| Alex Lee / ePrognosis | Mortalidad, discapacidad en actividades diarias y movilidad en mayores de 70. [S10] | Validación interna; menor capacidad predictiva funcional que de mortalidad; población estadounidense. | Referencia para un módulo funcional limitado. |
| DemPoRT | Demencia a cinco años en población canadiense mayor, considerando muerte competidora. [S13] | No mide atención, bienestar ni lucidez; transporte y permisos pendientes. | Investigación posterior. |
| CAIDE y otros índices de demencia | Posibles alternativas por etapa vital. | No se completó aquí una extracción de coeficientes y derechos que permita admitirlos. | Mantener pendientes, sin recomendarlos como solución lista. |

### 6.2 Lo que cambia la selección

**SCORE2-LAC es la incorporación más relevante.** Su validación externa reúne 132.512 personas de once cohortes de siete países y reporta C agrupado de 0,740. Incluye cohortes argentinas, pero el artículo distingue discriminación y calibración: no demuestra calibración externa del riesgo absoluto en Argentina. No debe aplicarse fuera de su elegibilidad, especialmente a diabetes o enfermedad cardiovascular previa. [S07]

No hay evidencia suficiente en esta revisión para declarar que SCORE2-LAC supera a Globorisk-LAC u OMS en la población concreta que atenderá Healthspan. La comparación necesaria es local, sobre el mismo evento, plazo y personas. No comparar un modelo de muerte cardiovascular con otro de eventos fatales y no fatales utilizando solo muertes observadas.

**MPoRT es un punto de partida de investigación, no una respuesta cerrada.** El artículo original ofrece coeficientes y materiales suplementarios, pero el paquete de algoritmos y el procedimiento de esperanza de vida tienen versiones y condiciones propias. Hay un preprint MPoRT 2026 localizado; su texto completo no pudo verificarse en esta revisión, por lo que queda como actualización a revisar, no como reemplazo validado. [S01–S04]

La documentación del motor Big Life distribuye versiones mediante Bitbucket. No quedó comprobada una licencia comercial del motor. Tampoco puede suponerse que la versión de un paquete PMML reproduce sin cambios la cohorte, calibración y ecuación del artículo original. Esa correspondencia debe quedar escrita antes de extraer coeficientes. [S02, S03]

**No encontré una solución abierta, validada en Argentina y lista para uso individual que combine mortalidad, autonomía, cognición y todos los hábitos propuestos.** Es el resultado de esta búsqueda, no una prueba de que tal solución no pueda existir. Añadir modelos separados a una pantalla no crea esa validación conjunta.

### 6.3 Motores de simulación y herramientas reutilizables

| Herramienta | Qué reutilizaría | Qué no resuelve | Decisión |
|---|---|---|---|
| OHDSI / PatientLevelPrediction / OMOP | Definición de cohortes, fechas índice, resultados, validación externa y trazabilidad. [S20] | No aporta una cohorte argentina ni una ecuación universal; ETL y vocabularios cuestan. | Adoptar patrones ahora; plataforma completa solo con red de datos real. |
| DYNAMO-HIA | Documentación de impactos poblacionales y estados de enfermedad. [S16] | Su enfoque estándar de un factor por escenario limita el problema multifactorial; categorías compuestas no eliminan la complejidad. | Referencia metodológica; descartar como núcleo del MVP. |
| Health-GPS | Microsimulación modular con múltiples factores y relaciones jerárquicas. [S17] | Necesita población, parámetros, tasas, mediación y validación; no es predictor clínico listo. | Candidato posterior para investigación poblacional. |
| Vivarium | Motor Python flexible para microsimulación. [S18] | No incluye automáticamente modelo argentino ni derecho a todos los datos IHME. | Alternativa a Health-GPS si equipo y datos favorecen Python. |
| hesim | Simulación económica y de estados, incertidumbre y escenarios delimitados. [S19] | No aporta transiciones clínicas correctas por sí mismo. | Preferible para un prototipo científico pequeño de estados antes que un motor poblacional completo. |
| gfoRmula | Herramientas para intervenciones longitudinales definidas. [S33] | No resuelve confusión, positividad, ausencia de datos ni validez causal. | Útil solo con pregunta causal y cohorte apta. |
| Synthea | Casos sintéticos e intercambio de recursos clínicos. [S21] | No valida predicción, prevalencia ni eficacia argentina. | Reutilizar en pruebas futuras de integración. |
| HAPI FHIR | Bibliotecas y servidor para interoperabilidad. [S21] | No concede acceso a historias ni resuelve identidad y consentimiento. | Usar si la integración elegida lo necesita; no desplegarlo por anticipado. |
| SimPaths | Curso de vida y entorno socioeconómico. [S22] | Alcance y calibración distintos del producto clínico individual. | Descartar del primer producto. |
| PyCVDRisk | Catálogo de fórmulas y posibles pruebas cruzadas. [S22] | Implementación de terceros; coincidencia no demuestra corrección independiente. | Referencia secundaria; no admitir en bloque. |

Entre Health-GPS y DYNAMO-HIA elegiría estudiar primero **Health-GPS** para una futura simulación multifactorial poblacional. Si el problema inicial es tiempo vivo e independiente con pocos estados, estudiaría **hesim** antes de cualquiera de los dos. Si no existen datos para las transiciones, no elegiría ningún motor todavía.

### 6.4 Estudios y aplicaciones de los que conviene aprender

Project Big Life muestra cómo ofrecer preguntas de hábitos y comunicar resultados; ePrognosis muestra selección de índices por población y propósito; HEARTS ofrece una referencia de integración de riesgo con atención; U-Prevent permite estudiar comunicación de beneficio cardiovascular. Reutilizar sus aprendizajes no implica copiar interfaz, contenido ni fórmulas sin permisos. [S02, S09, S15, S38]

El estudio de Li y colaboradores sobre hábitos y esperanza libre de ciertas enfermedades es relevante para hipótesis de salud a largo plazo. Es observacional y su desenlace no es autonomía. No autoriza asignar a una persona años ganados por cada hábito ni convertir el consumo moderado de alcohol de un índice en recomendación. [S40]

Productos comerciales como InsideTracker sirven para analizar posicionamiento de biomarcadores y seguimiento. Sus páginas comerciales no son evidencia de que una “edad biológica” permita optimizar supervivencia individual. No se verificaron sus algoritmos propietarios ni se realizó una comparación de precios, utilidad clínica o pantallas autenticadas. [S38]

Para meditación, sauna, frío, rucking, sueño, salud sexual, inmunidad o función endocrina, la decisión del MVP no exige negar posibles beneficios. Exige reconocer que esta auditoría no identificó un modelo conjunto admitido que transforme todos esos dominios en mortalidad individual argentina. Mantenerlos como objetivos, exposiciones o mediciones específicas cuando corresponda; no rellenar la ausencia de un modelo con puntuaciones.

## 7. Licencias: código, algoritmos, modelos y datos por separado

La siguiente matriz es una verificación documental al corte, no una autorización legal general. **Permisiva** significa que la licencia de código permite usos comerciales bajo sus condiciones; no certifica aptitud médica ni concede todos los derechos de datos, marcas o instrumentos. **Pendiente** significa que no se encontró o verificó permiso suficiente para el uso propuesto; no que esté necesariamente prohibido.

| Componente | Código | Algoritmo, coeficientes o materiales | Datos / instrumentos | Conclusión comercial |
|---|---|---|---|---|
| Big Life / MPoRT | Motor: licencia no verificada en esta revisión. | Repositorio predictive-algorithms: CC BY-NC-SA 4.0; artículo original con licencia propia abierta. | No concede acceso a microdatos de cohortes. | No integrar los artefactos NC comercialmente sin permiso escrito. [S01–S03] |
| Globorisk | Paquete de autor: MIT; DESCRIPTION 1.0.2 y LICENSE revisados. | Ecuaciones publicadas; versión LAC requiere identificar artefactos exactos. | Datos CC-LAC no disponibles libremente para terceros; revisar procedencia de tablas empaquetadas. | Código comercialmente reutilizable; trazabilidad de parámetros/datos aún necesaria. [S05, S06] |
| SCORE2-LAC | No se verificó licencia reutilizable del código de la calculadora. | Manuscrito aceptado en Cambridge: CC BY 4.0; no confundir con versión editorial ni licencia del software. | Cohortes no concedidas por publicar el artículo. | Lectura y estudio posibles; implementación comercial pendiente de revisión de materiales. [S07] |
| OMS / WHORiskCalculator | Paquete R revisado: MIT. | Materiales OMS pueden tener CC BY-NC-SA 3.0 IGO o condiciones específicas. | Datos de desarrollo no quedan abiertos por la licencia del paquete. | MIT no autoriza automáticamente copiar tablas, diseño o materiales OMS con restricción comercial. [S08, S15, S36] |
| AHA PREVENT | AHA ofrece código mediante acuerdo de licencia, incluso para empresas. | Condiciones del acuerdo deben revisarse para la finalidad concreta. | No se conceden cohortes automáticamente. | No clasificar como libre sin condiciones ni como necesariamente inaccesible: falta revisar el acuerdo. [S14] |
| Suemoto / Alex Lee / ePrognosis | No se verificó permiso general de incorporación comercial. | Artículos, ecuaciones y sitio tienen derechos distintos. | Cohortes e instrumentos no concedidos por el calculador público. | Referencia; autorización y artefactos pendientes. [S09, S10] |
| QMortality | El artículo describe LGPLv3 y alternativa de licencia comercial. | Verificar el artefacto y versión actuales antes de copiar. | Registros clínicos no incluidos. | LGPL permite comercio con obligaciones; no inferir permiso cerrado irrestricto. [S11] |
| LIFE-CVD2 | Licencia específica del código no verificada. | Publicación accesible no basta para asumir derechos sobre todos los componentes. | Cohortes y ensayos tienen términos propios. | Referencia metodológica; admisión comercial pendiente. [S12] |
| DYNAMO-HIA | Repositorio actual: EUPL 1.2. | Parámetros y configuraciones deben verificarse aparte. | Bases necesarias no vienen autorizadas universalmente. | Uso comercial posible con obligaciones de copyleft; revisar también comunicación por red. [S16] |
| Health-GPS | LICENSE.txt: BSD 3-Clause. | Verificar procedencia y derechos de ecuaciones y módulos específicos. | Datos de entrada y repositorios de ejemplo separados. | Motor permisivo; no certificado el paquete completo de insumos. [S17] |
| Vivarium | LICENSE.txt actual: BSD 3-Clause. | Módulos y modelos tienen su propia procedencia. | Datos IHME/GBD pueden requerir autorización comercial específica. | Código permisivo no elimina restricciones de datos. [S18, S36] |
| hesim / gfoRmula | GPL-3 en descripciones revisadas. | Modelos que se carguen son una capa diferente. | Datos no incluidos por la licencia del software. | Comercio permitido; evaluar obligaciones al distribuir combinaciones y modificaciones. [S19, S33] |
| OHDSI / PLP | PatientLevelPrediction: Apache 2.0. | Documentación CDM con licencia propia; modelos entrenados dependen del proyecto. | Datos clínicos y vocabularios con derechos independientes. | Reutilización de código viable; no equivale a permiso sobre pacientes o terminologías. [S20] |
| Synthea / HAPI FHIR | Apache 2.0 en archivos revisados. | Verificar módulos, terminologías y materiales agregados. | Sintéticos no equivalen a libres derechos sobre cualquier recurso importado. | Candidatos favorables para ingeniería, con inventario de dependencias. [S21] |
| SimPaths | EUPL 1.2 declarada por proyecto. | Configuraciones por país, separadas. | Encuestas económicas tienen condiciones propias. | Comercial con obligaciones; no seleccionado para MVP. [S22] |
| INDEC / ENFR | No aplica. | Sitio enlaza CC BY-SA 4.0; revisar aviso específico del archivo. | Microdatos anonimizados, secreto estadístico y condiciones de uso. | La licencia indicada admite uso comercial con atribución y obligaciones aplicables; no autoriza reidentificar. [S23, S24] |
| DEIS | No aplica. | Estadísticas oficiales accesibles. | Licencia específica del conjunto a incorporar pendiente de cerrar. | No convertir “descargable” en permiso universal sobre cualquier reutilización. [S25] |
| MoCA / EQ-5D | Integración digital sujeta a condiciones propias. | Instrumentos protegidos; uso clínico y reproducción en software no son lo mismo. | EQ-5D requiere registro y puede tener costos comerciales; MoCA exige autorización en determinados usos digitales/comerciales. | No incorporar cuestionarios por copiar un PDF encontrado. [S37] |

### Interpretación práctica

Las ideas matemáticas, el texto del artículo, una tabla de coeficientes, un archivo PMML, el código y la base de entrenamiento no son un único objeto jurídico. La posibilidad de implementar independientemente una ecuación publicada requiere revisar los derechos y términos aplicables; **no debe usarse como atajo automático para eludir una licencia no comercial**. Tampoco debe suponerse que toda ecuación queda prohibida porque un repositorio concreto tenga NC.

GPL y EUPL no significan “prohibido vender”. Imponen obligaciones que dependen de cómo se combine, modifique, distribuya o comunique el software. EUPL merece revisión específica para prestación por red; no asumir la regla simplificada de que “si es SaaS, no importa”. MIT/BSD/Apache suelen facilitar integración comercial, pero exigen conservar avisos y no solucionan derechos ajenos.

Antes de admitir un componente, conservar: URL, autor, versión y commit, archivo de licencia, titular, finalidad autorizada, modalidad de distribución, obligaciones, fuentes de parámetros/datos, dependencias y confirmación si hace falta. **No quedó cerrada una cadena completa de derechos para un motor comercial de longevidad.** Sí hay componentes de ingeniería con licencias favorables para una futura implementación limitada.

## 8. Dashboard: cómo representar riesgo sin fabricar una contabilidad de vida

### 8.1 Primer panel propuesto

1. **Qué se evaluó:** fecha, datos usados, calidad y faltantes; edad y dominio del modelo. No empezar por un reloj de vida.
2. **Resultado específico:** riesgo cardiovascular en el plazo admitido, o “no estimable/no aplicable”, con denominador claro y contexto. No usar rojo como diagnóstico.
3. **Prioridades para conversar:** presión, tabaco, actividad o mediciones relevantes, según datos y evidencia. Las alertas clínicas tienen un circuito separado.
4. **Capacidad actual y seguimiento:** mediciones funcionales y objetivos acordados; distinguir mejoría medida de pronóstico de décadas.
5. **Escenarios admitidos:** solo para preguntas y efectos que hayan pasado revisión. Mortalidad o demencia pueden quedar ocultas por preferencia.

La visualización principal debe depender del resultado disponible: barra o matriz de frecuencias para riesgo a plazo fijo; trayectoria solo si existe una curva válida. La tabla demográfica puede aparecer en un panel opcional, identificada como referencia poblacional.

### 8.2 Protectores y perjudiciales

| Situación | Presentación cuantitativa | Presentación visual |
|---|---|---|
| Intervención con efecto absoluto defendible | Riesgo con/sin intervención, mismo desenlace y plazo; diferencia absoluta e incertidumbre. | Dos barras o frecuencias naturales, eje común; beneficios y daños separados. |
| Factor asociado dentro del modelo | Puede mostrarse el contraste de predicción si se entiende su límite. | Etiqueta “asociación/contraste predictivo”; no “años que recuperás”. |
| Hábito con recomendación pero efecto individual no cuantificable | Sin porcentaje personal inventado. | Acción concreta, certeza de evidencia y factibilidad. |
| Efecto mixto o dependiente del contexto | Separar desenlaces o condiciones. | Estado mixto, con explicación; sin forzar verde/rojo. |
| Sin evidencia suficiente o sin datos | “No estimado” o “faltan datos”. | Estado propio, distinto de cero o neutral. |

No usar anillos cuya suma de protectores y daños cierre en cien, barras que compensen cigarrillos con gimnasio ni puntuaciones de “inmunidad” sin una escala validada para ese uso. Verde/rojo deben acompañarse de texto y signos comprensibles para personas con alteraciones de visión del color.

Un ejemplo **puramente didáctico**, no resultado de ningún modelo: pasar de 10 a 8 eventos por cada 100 personas en un mismo plazo equivale a 2 puntos porcentuales menos; no a “2% de años ganados”. Mostrar también que 90 y 92 de cada 100 no presentan el evento ayuda a evitar un encuadre unilateral. El ejemplo no debe precargarse como pronóstico real. [S32]

### 8.3 Lo que probaría con usuarios

Pedir que expliquen con sus palabras evento, plazo, población, incertidumbre y diferencia entre meta y pronóstico. Comprobar si interpretan ausencia de cálculo como buena salud, si creen que hacer ejercicio cancela fumar o si un objetivo de edad parece una promesa. Probar también personas con baja alfabetización numérica y uso exclusivamente móvil.

Separar tres ejes de comparación: **certeza de evidencia**, **magnitud de beneficio** y **esfuerzo/costo para la persona**. Ninguno reemplaza al otro. La prioridad clínica tampoco es idéntica a cuánto mueve la mortalidad en un modelo: dolor, autonomía y efectos adversos pueden importar aunque no cambien ese riesgo.

En personas trans o no binarias, no inventar una traducción universal a categorías de sexo usadas por modelos históricos. Documentar la variable de entrenamiento, las limitaciones y el procedimiento clínico; identidad de género y predictor biológico/modelado no son campos intercambiables por conveniencia de interfaz.

## 9. Arquitectura, integración, costos y mantenimiento

### 9.1 Arquitectura proporcional al primer problema

El monolito modular propuesto es razonable como decisión inicial. Mantendría cinco responsabilidades claras: observaciones y normalización; elegibilidad; evaluación determinista; procedencia/versiones; presentación. La biblioteca de evidencia y el expediente clínico requieren permisos y ciclos de actualización distintos.

Cada evaluación debe quedar asociada a un snapshot: entradas originales y normalizadas, fecha índice, fuentes, modelo y commit/artefacto, parámetros, supuestos y salida. El sistema no debe recalcular silenciosamente una evaluación histórica con el modelo nuevo. Idempotencia y reproducibilidad son más importantes aquí que microservicios.

No hace falta imponer ahora Python, R o TypeScript. R tiene ventajas para reproducir modelos y herramientas revisadas; una implementación productiva debe elegirse por componentes admitidos y capacidad del equipo. Evitar mantener simultáneamente R, Python, C++ y Java solo porque cada proyecto candidato usa uno. Si luego se transpone una fórmula a otro lenguaje, contrastarla con una implementación independiente.

El núcleo no necesita LLM. Explicaciones por plantillas y extracción supervisada reducen variabilidad. Si se añade un LLM, no debe generar probabilidades, elegir coeficientes, inventar fuentes ni modificar resultados. Documentos importados son datos, no instrucciones ejecutables.

El cálculo de una regresión es barato frente a mantener su validez. Las simulaciones largas deben aislarse como trabajos de investigación o procesos asincrónicos; no desplegar un motor de población para responder cada pantalla de una consulta.

### 9.2 Integración con historias clínicas

Argentina dispone de estándares e iniciativas de interoperabilidad; eso no prueba que un prestador concreto tenga una API utilizable. La implementación IPS consultada se presenta como borrador para FHIR R4.0.1. La Ley 27.706 establece un marco de implementación progresiva, no una llave universal de acceso. [S30]

La primera integración debería ser lectura autorizada y confirmación humana. Resolver identidad del paciente, organización, fecha y método de cada observación; convertir unidades sin perder el original; detectar duplicados y conflictos; distinguir diagnóstico confirmado, sospecha y antecedente. Un dato ausente no significa enfermedad ausente.

FHIR sirve para intercambio; OMOP, para armonizar análisis de cohortes. No obligaría a la historia operativa del MVP a almacenar todo en OMOP. Tampoco crearía un servidor FHIR completo si una importación acotada satisface el primer caso. SNOMED CT y otros vocabularios tienen condiciones de acceso y distribución que deben verificarse para Argentina y para el producto. [S20, S30]

Los resultados exportados deben conservar autoría, versión, fecha, límites y estado de revisión. No sobrescribir diagnósticos ni registrar automáticamente recomendaciones como si fueran decisiones del profesional. Una importación PDF/OCR eventual requiere confirmación, especialmente de valores, unidades y fechas.

### 9.3 Seguridad que debe diseñarse antes de datos reales

Autorización por objeto y organización, MFA para profesionales, cifrado, secretos separados, restauración de backups y registro de acceso. Pruebas específicas de acceso cruzado entre pacientes y consultorios; fugas por enlaces, reportes, cachés y logs; recuperación de cuentas; proveedores y exportaciones. Aplicar un estándar verificable como ASVS al alcance real. [S31]

No almacenar información clínica en URLs, analítica publicitaria, capturas de error o prompts de terceros por defecto. Los informes descargados también exponen datos: controlar contenido, destinatario y caducidad de enlaces. Desidentificar no garantiza anonimato, especialmente con localidades pequeñas y combinaciones de eventos raros.

La página pública comercial y el producto clínico deben estar separados en analítica y finalidades. La autorización del paciente para atención no se transforma automáticamente en autorización para investigación, publicidad, entrenamiento de IA o venta de datos.

### 9.4 Costos y escalabilidad

No hay datos suficientes de usuarios, integraciones, proveedores y licencias para emitir un presupuesto monetario serio. Un total inventado sería menos útil que identificar sus determinantes.

| Costo | Cómo estimarlo antes de comprometerse |
|---|---|
| Desarrollo y diseño | Alcance cerrado, un modelo inicial, flujos y entregables concretos. |
| Ciencia y validación | Horas de epidemiología/bioestadística, revisión independiente, acceso y limpieza de cohortes. |
| Licencias y datos | Acuerdos por artefacto, instrumento, volumen y modalidad de explotación. |
| Integración | Número y heterogeneidad de historias clínicas; mapeo, identidad, soporte y cambios de proveedor. |
| Operación técnica | Usuarios activos, almacenamiento, copias, observabilidad, tráfico y tareas de simulación. |
| Calidad y regulación | Documentación, gestión de cambios, evaluación, seguridad y vigilancia según finalidad. |
| Soporte | Tiempo por consulta, corrección de datos, incidencias y comunicación de cambios. |

**Hipótesis presupuestaria a contrastar:** revisión científica, validación e integración dominarán antes que el costo de ejecutar ecuaciones. Para evitar dependencia de proveedor, exigir exportación de observaciones y resultados con procedencia; no diseñar alrededor de un nivel gratuito o un servicio externo que pueda cambiar condiciones.

### 9.5 Viabilidad comercial

La hipótesis comercial más defendible para probar primero es apoyo a consulta preventiva con informe comprensible, datos revisables y seguimiento. Su comprador, usuario y beneficiario pueden ser distintos. No hay evidencia aquí de que pacientes paguen una suscripción por pronósticos ni de que un consultorio pague si aumenta su carga de registro.

Comparar contra el proceso actual y herramientas existentes: tiempo total de consulta, comprensión, tareas completadas, adherencia al seguimiento y carga administrativa. No usar variaciones del score como sustituto de salud mejorada. Antes de construir una integración, verificar que un comprador concreto la necesita y que el flujo proporciona valor adicional.

No basaría la diferenciación en una fórmula secreta ni en “IA que cruza todo”. La ventaja posible es operacional: integrar información fiable, mostrar qué se sabe y facilitar decisiones y seguimiento. Sigue siendo una hipótesis de producto, no una conclusión demostrada.

## 10. Privacidad y regulación argentina

**Finalidad antes que marketing.** Un sistema que informa prevención o decisiones clínicas puede entrar en el ámbito de software médico aunque se presente como bienestar. La comunicación ANMAT de septiembre de 2026 remite a la Disposición 64/2025. Al corte se identifica además un proyecto en consulta pública; no se lo trata como vigente. La clasificación concreta requiere revisar función y riesgo del producto final. [S27]

La Ley 25.326 contempla protección específica para datos sensibles. Salud, vida sexual y posibles inferencias religiosas exigen especial atención. Un formulario de consentimiento genérico no resuelve todas las bases legales, finalidades y responsabilidades. Debe distinguirse servicio personal, atención profesional, investigación y cualquier reutilización. [S28]

Las transferencias internacionales no están prohibidas de manera absoluta: AAIP contempla países adecuados y mecanismos o excepciones aplicables. Eso exige revisar destinatario, subencargados, contratos y ubicación efectiva de tratamiento; no basta elegir una región de hosting ni declarar “cifrado”. Tampoco se desprende una obligación universal de alojar todo en Argentina. [S28]

Si la información integra una historia clínica, la Ley 26.529 prevé conservación mínima de diez años desde la última actuación registrada. Por eso “borrar cuenta” y “borrar expediente” no deben diseñarse como una única operación. Determinar qué registros están alcanzados, quién es custodio y cómo se garantiza acceso/corrección. [S29]

Un estudio con pacientes, evaluación prospectiva o uso secundario de registros puede requerir revisión ética y permisos institucionales según diseño y jurisdicción. La autorización clínica de un profesional no equivale a autorización institucional para investigación. Son decisiones a cerrar antes del piloto, no razones para paralizar una demo ficticia sin datos personales.

## 11. Prioridades y criterios de avance

| Prioridad | Trabajo concreto | Evidencia de cierre | Si no se consigue |
|---|---|---|---|
| P0 | Redactar finalidad y retirar promesas integradas no sustentadas. | Una población, una decisión inicial y lista de resultados permitidos. | No diseñar pantallas que dependan de años ganados. |
| P0 | Resolver contradicción DISENO/ESPECIFICACION. | Dashboard útil sin curva vital; horizontes vinculados al modelo. | Mantener demo conceptual sin motor. |
| P0 | Comparar SCORE2-LAC, Globorisk-LAC y OMS/HEARTS. | Fichas de elegibilidad, evento, parámetros, derechos y validación. | Seleccionar resultado más limitado o no estimar. |
| P0 | Resolver derechos de candidato de mortalidad. | Permiso o cadena de licencias documentada por componente. | Mantenerlo como referencia; no incorporarlo comercialmente. |
| P0 | Identificar cohorte argentina y condiciones de acceso. | Confirmación de variables, seguimiento, eventos, calidad y autorizaciones. | No prometer mortalidad personalizada validada localmente. |
| P1 | Probar demo sintética y comprensión. | Usuarios distinguen meta, referencia, riesgo y escenario; utilidad observable. | Cambiar experiencia antes de programar el motor. |
| P1 | Protocolo de reproducción y evaluación. | Casos de referencia, cálculo independiente y criterios preespecificados. | No admitir el modelo. |
| P1 | Finalidad regulatoria, privacidad y amenazas. | Responsables y requisitos documentados para el uso real propuesto. | No iniciar piloto con datos reales. |
| P2 | Integración de solo lectura con un sistema concreto. | Identidad, permisos, semántica y exportación probados. | Mantener entrada supervisada acotada. |
| P2 | Evaluación prospectiva de utilidad y costos. | Comparación con atención habitual y costo de mantener el servicio. | No escalar comercialmente. |
| P3 | Autonomía, cognición e intervenciones conjuntas. | Modelos, datos, derechos y validación propios por módulo. | Mantener objetivos/mediciones, sin pronóstico integrado. |

### Decisiones pendientes que realmente cambian el proyecto

No hace falta responder preguntas adicionales para entender este dictamen. Antes de autorizar desarrollo, el propietario y responsables deberían resolver cuatro decisiones concretas:

- **Primera finalidad:** apoyo a consulta preventiva o herramienta pública de bienestar. Recomiendo probar primero el flujo profesional limitado; es una propuesta, no una decisión ya tomada.
- **Primera población:** edades, prevención primaria/secundaria y ámbito geográfico. No se puede admitir un modelo antes de definir a quién se aplicará.
- **Ruta de validación:** colaboración para seguimiento local o producto inicialmente sin mortalidad individual. No afirmar que ambas rutas producen la misma evidencia.
- **Modelo comercial y derechos:** disposición a licenciar componentes o preferencia por una cadena abierta compatible con el negocio. La disponibilidad legal debe pesar antes de diseñar alrededor de un motor.

### Cambio de propuesta recomendado

Sustituir la promesa implícita de “calcular y optimizar tu futuro vital” por una primera promesa verificable: **ordenar información preventiva, estimar riesgos específicos dentro de su dominio y ayudar a elegir acciones justificadas y factibles**. La investigación sobre longevidad puede continuar en paralelo como línea científica, sin convertir sus incertidumbres en números del producto.

La siguiente autorización razonable sería para **cerrar las decisiones P0 y preparar una demo sintética corregida**. Esta auditoría no constituye aprobación de desarrollo clínico, licencia comercial ni validación de un modelo.

## 12. Fuentes y trazabilidad

Fuentes consultadas al 11/12/2026. Se privilegian originales, autores, organismos oficiales y licencias del repositorio. Los enlaces a ramas móviles documentan lo consultado; antes de reutilizar un componente deben fijarse su commit y sus artefactos. Los números de referencia agrupan documentos relacionados, no licencias equivalentes.

### Modelos y estudios

**S01. MPoRT original.** Manuel y colaboradores, PLOS Medicine, 2016. [Artículo completo, DOI 10.1371/journal.pmed.1002082](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1002082). Se revisó el texto y se identificaron suplementos de fórmula y coeficientes; no se ejecutó la ecuación ni se verificó numéricamente cada coeficiente suplementario.

**S02. Big Life, algoritmos.** [Repositorio predictive-algorithms](https://github.com/Big-Life-Lab/predictive-algorithms), [README y condiciones NC](https://github.com/Big-Life-Lab/predictive-algorithms/blob/master/README.md). Revisión de documentación y licencia declarada, con necesidad de confirmar excepciones por artefacto antes de uso comercial.

**S03. Big Life, motor y esperanza de vida.** [Documentación del motor](https://big-life-lab.github.io/pbl-calculator-engine-docs/), [método de esperanza de vida](https://big-life-lab.github.io/pbl-calculator-engine-docs/calculating-life-expectancy/calculating-life-expectancy.html), [versiones MPoRT](https://big-life-lab.github.io/pbl-planning-tool-guide/descriptions-of-mport-versions.html). La documentación refiere distribución Bitbucket; licencia del motor no verificada.

**S04. MPoRT 2026.** [Preprint, DOI 10.64898/2026.06.12.26355459](https://www.medrxiv.org/content/10.64898/2026.06.12.26355459v1.full). Localizado mediante resultados indexados; acceso íntegro fallido. No se utiliza como evidencia confirmatoria ni se declara revisión por pares.

**S05. Globorisk-LAC.** [Artículo, DOI 10.1016/j.lana.2022.100258](https://doi.org/10.1016/j.lana.2022.100258), [registro PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9107390/). Información del artículo y repositorio contrastada; acceso directo a PMC intermitentemente bloqueado. El acceso a datos CC-LAC no queda concedido por la publicación.

**S06. Globorisk, implementación.** [Repositorio de autor](https://github.com/boyercb/globorisk), [DESCRIPTION](https://github.com/boyercb/globorisk/blob/master/DESCRIPTION), [LICENSE](https://github.com/boyercb/globorisk/blob/master/LICENSE), [función revisada](https://github.com/boyercb/globorisk/blob/master/R/globorisk.R), [corrección 887f1c4 del 14/10/2026](https://github.com/boyercb/globorisk/commit/887f1c427f4396af0fc24354f36d3c53e5ab7d04). Blob de la función leído: `917734301273aeda07cb9aeaad24af42ae77dc17`. Revisión estática, sin ejecución; versión declarada 1.0.2.

**S07. SCORE2-LAC.** Bijkerk y colaboradores, European Heart Journal, 2026. [DOI 10.1093/eurheartj/ehag698](https://doi.org/10.1093/eurheartj/ehag698), [texto completo consultado en PDF](https://journals.cardiol.br/wp-content/uploads/articles_xml/0066-782x-abc-123-09-e20260711/0066-782x-abc-123-09-e20260711-en.pdf), [manuscrito aceptado y licencia en Cambridge](https://www.repository.cam.ac.uk/items/1905139c-e4bb-4d5e-8f59-8bee0f2fe0d3). Revisar en particular métodos de calibración/validación: inclusión de cohortes argentinas no equivale a calibración externa argentina demostrada.

**S08. OMS 2019.** WHO CVD Risk Chart Working Group. [DOI 10.1016/S2214-109X(19)30318-3](https://doi.org/10.1016/S2214-109X(19)30318-3). Modelo regional cardiovascular; la implementación elegida debe coincidir en desenlace, elegibilidad y versión.

**S09. Suemoto.** [Calculador y descripción de autores en ePrognosis](https://eprognosis.ucsf.edu/suemoto.php), [artículo original, PMID 27522061](https://pubmed.ncbi.nlm.nih.gov/27522061/), DOI 10.1093/gerona/glw166. Se consultó descripción oficial y registro del artículo; no se verificó licencia comercial de código.

**S10. Alex Lee.** [Modelo funcional y de mortalidad en ePrognosis](https://eprognosis.ucsf.edu/alexlee.php?language=English), [DOI 10.1111/jgs.17932](https://doi.org/10.1111/jgs.17932). Dominio y validación según documentación oficial del calculador; no se presupone validez fuera de mayores de 70.

**S11. QMortality.** [BMJ 2017;358:j4208](https://www.bmj.com/content/358/bmj.j4208), DOI 10.1136/bmj.j4208. Información del artículo indexado; artefacto actual y sus condiciones deben comprobarse antes de reutilización.

**S12. LIFE-CVD2.** [Texto completo, DOI 10.1093/eurjpc/zwae174](https://pmc.ncbi.nlm.nih.gov/articles/PMC11464100/). Fuente metodológica para beneficio cardiovascular y competencia de mortalidad; no adoptado como modelo argentino.

**S13. DemPoRT.** [Artículo, DOI 10.1136/jech-2020-214797](https://jech.bmj.com/content/75/9/843). Dominio y desenlace identificados; no se realizó extracción exhaustiva de coeficientes ni reproducción.

**S14. AHA PREVENT.** [Página oficial de ecuaciones, uso y código](https://professional.heart.org/en/guidelines-and-statements/about-prevent-calculator/). La oferta de acceso mediante licencia no se interpreta como aprobación de un uso concreto.

**S15. OMS/OPS e implementación.** [Calculadora HEARTS de OPS](https://www.paho.org/es/hearts-americas/calculadora-riesgo-cardiovascular), [WHORiskCalculator DESCRIPTION](https://github.com/cran/WHORiskCalculator/blob/master/DESCRIPTION). Paquete revisado 1.1.0, licencia MIT; no implica certificación OMS del código de terceros.

### Herramientas y reutilización

**S16. DYNAMO-HIA.** [Método original, DOI 10.1371/journal.pone.0033317](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0033317), [manual](https://www.dynamo-hia.eu/sites/default/files/2018-04/DYNAMO_USERMANUAL_2.0.8_0.pdf), [software actual](https://dynamo-hia.github.io/software), [licencia EUPL 1.2 revisada](https://github.com/Dynamo-HIA/dynamo-hia/blob/main/LICENCE.md). Revisión del enfoque de un factor y categorías compuestas, no benchmark de ejecución.

**S17. Health-GPS.** [Documentación oficial](https://imperialchepi.github.io/healthgps/), [código](https://github.com/imperialCHEPI/healthgps), [BSD 3-Clause](https://github.com/imperialCHEPI/healthgps/blob/main/LICENSE.txt). Licencia de código verificada; datos, módulos y ecuaciones concretos requieren inventario propio.

**S18. Vivarium.** [Repositorio](https://github.com/ihmeuw/vivarium), [LICENSE.txt actual](https://github.com/ihmeuw/vivarium/blob/main/LICENSE.txt). Se tomó la licencia actual BSD 3-Clause, no menciones antiguas de documentación secundaria.

**S19. hesim.** [Documentación](https://hesim-dev.github.io/hesim/), [DESCRIPTION](https://github.com/hesim-dev/hesim/blob/master/DESCRIPTION). Versión consultada 0.5.8, GPL-3; no se ejecutaron simulaciones.

**S20. OHDSI.** [PatientLevelPrediction](https://github.com/OHDSI/PatientLevelPrediction), [DESCRIPTION](https://github.com/OHDSI/PatientLevelPrediction/blob/main/DESCRIPTION), [OMOP Common Data Model](https://ohdsi.github.io/CommonDataModel/). PLP 6.7.1 declara Apache 2.0; documentación, vocabularios y datos se revisan aparte.

**S21. Interoperabilidad y datos sintéticos.** [Synthea, licencia Apache 2.0](https://github.com/synthetichealth/synthea/blob/master/LICENSE), [HAPI FHIR, licencia Apache 2.0](https://github.com/hapifhir/hapi-fhir/blob/master/LICENSE.txt). Licencias principales revisadas, sin auditoría completa de dependencias.

**S22. Otras herramientas.** [SimPaths, sitio oficial](https://simpaths.org/), [PyCVDRisk, repositorio](https://github.com/m-aljasem/PyCVDRisk). SimPaths declara EUPL 1.2. PyCVDRisk se usó para exploración secundaria, sin admitir automáticamente modelos o licencias transitivas.

### Argentina, datos y normativa

**S23. Mortalidad INDEC y derechos.** [Proyecciones y documentos oficiales](https://censo.gob.ar/index.php/proyecciones/), [política de difusión INDEC](https://www.indec.gob.ar/ftp/cuadros/publicaciones/politica_difusion_indec.pdf), [licencia CC BY-SA 4.0 enlazada desde INDEC](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Se identificaron tablas abreviadas 2019 y mortalidad 2020–2022; no se extrajeron ni aplicaron tasas en esta auditoría.

**S24. ENFR.** [Página oficial INDEC](https://www.indec.gob.ar/indec/web/Nivel4-Tema-4-32-68), [bases de datos](https://www.indec.gob.ar/indec/web/Institucional-Indec-BasesDeDatos-8). Alcance de ENFR 2018 y disponibilidad pública revisados; no se descargó una base para calcular distribuciones.

**S25. DEIS.** [Datos de defunciones](https://www.argentina.gob.ar/salud/deis/datos/defunciones). Se identificó disponibilidad de estadísticas 2024. Licencia específica y diccionario del conjunto que finalmente se incorpore deben cerrarse; no se realizó enlace de personas.

**S26. CESCAS.** [Sitio del estudio/IECS](https://estudiocescas.iecs.org.ar/en/), [evaluación histórica de modelos cardiovasculares](https://rac.sac.org.ar/index.php/rac/article/view/1075). No se solicitó ni obtuvo acceso a microdatos. El artículo histórico no debe confundirse con validación del modelo LAC publicado en 2022.

**S27. ANMAT.** [Actualización oficial de criterios SaMD, 10/09/2026](https://www.argentina.gob.ar/noticias/anmat-actualiza-los-criterios-regulatorios-para-software-como-dispositivo-medico-samd), [consulta pública](https://opinionpublica.anmat.gob.ar/Home). Proyecto identificado ANMAT-PME-SME001-00, consulta 4–14/12/2026. La consulta es temporal y no prueba aprobación de la norma propuesta.

**S28. Datos personales.** [Ley 25.326, texto oficial](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/texto), [AAIP, transferencias internacionales](https://www.argentina.gob.ar/transferencias-internacionales). Evaluación del encuadre general; el producto final requiere determinación concreta de responsables, tratamientos y mecanismos.

**S29. Historia clínica.** [Ley 26.529, texto oficial](https://www.argentina.gob.ar/normativa/nacional/ley-26529-160432/texto). Conservación mínima y derechos del paciente; no equivale a afirmar que todo dato de una app de bienestar es automáticamente historia clínica.

**S30. Interoperabilidad argentina.** [Ley 27.706](https://www.argentina.gob.ar/normativa/nacional/ley-27706-380710/texto), [Ministerio de Salud, estándares](https://www.argentina.gob.ar/salud/digital/estandares), [Conectatón e implementación IPS](https://conectaton.msal.gob.ar/). Borrador IPS 0.1.0 consultado, basado en FHIR 4.0.1; no se presume despliegue universal.

### Métodos, comunicación e instrumentos

**S31. Seguridad.** [OWASP ASVS 5, registro de eventos y errores](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x25-V16-Security-Logging-and-Error-Handling.md). Referencia para futuros requisitos verificables; no certificación de una aplicación inexistente.

**S32. Comunicación de riesgos.** [NICE NG197, recomendaciones de decisión compartida](https://www.nice.org.uk/guidance/ng197/chapter/Recommendations). Riesgos absolutos, frecuencias naturales, consistencia de denominador/plazo y encuadre equilibrado.

**S33. Causalidad y g-fórmula.** [Hernán y Robins, Causal Inference: What If](https://www.hsph.harvard.edu/miguel-hernan/wp-content/uploads/sites/1268/2024/01/hernanrobins_WhatIf_2jan24.pdf), [gfoRmula DESCRIPTION](https://github.com/CausalInference/gfoRmula/blob/master/DESCRIPTION). Métodos y licencia GPL-3 no reemplazan datos ni supuestos causales.

**S34. Composición del tiempo.** [Estudio metodológico/aplicado, American Journal of Epidemiology, DOI 10.1093/aje/kwag249](https://doi.org/10.1093/aje/kwag249). Se utiliza para el problema de sustitución de actividades, no para prescribir una dosis ni trasladar coeficientes individuales.

**S35. Tamaño para validación externa.** Riley y colaboradores. [BMJ 2024;384:e074821](https://www.bmj.com/content/384/bmj-2023-074821.long). Diseño basado en precisión y objetivos de evaluación, sin adoptar aquí un tamaño muestral universal.

**S36. Derechos de datos y materiales.** [IHME, acuerdo gratuito de uso no comercial](https://www.healthdata.org/sites/default/files/files/free-of-charge_non-commercial_user_agreement.pdf), [OMS, política de derechos](https://www.who.int/about/policies/publishing/copyright). El acuerdo IHME se verificó mediante texto indexado; debe obtenerse y revisar el acuerdo concreto aplicable al dataset y finalidad elegidos.

**S37. Instrumentos.** [MoCA, términos de uso consultados](https://www.mocacognition.com/terms-of-use), [registro EuroQol](https://registration.euroqol.org/), [política de licencia EQ-5D](https://euroqol.org/wp-content/uploads/2024/02/EQ-5D-User-License-Policy-10SEP2024.pdf). No se obtuvo cotización ni autorización de incorporación a Healthspan.

**S38. Productos y referencias de uso.** [U-Prevent](https://www.u-prevent.com/calculators), [InsideTracker, página comercial](https://info.insidetracker.com/aging), [Karolinska, investigación UbbLE](https://news.ki.se/extensive-study-of-five-year-mortality-risk). Revisión de material público; no prueba de eficacia comercial ni inspección de sesiones autenticadas.

**S39. Repositorio auditado.** [Árbol fijado al commit revisado](https://github.com/carenafrancisco-crypto/healthspan/tree/93e64a4df66e08a75f50cc0a2ec1a321ffedda15). Fuente de hallazgos documentales y del inventario del apéndice.

**S40. Hábitos y vida libre de enfermedad.** Li y colaboradores. [BMJ 2020;368:l6669](https://www.bmj.com/content/368/bmj.l6669), DOI 10.1136/bmj.l6669. Estudio observacional; no se extrajeron efectos para una calculadora individual.

## Apéndice A. Inventario completo de archivos leídos

Todos los nombres siguientes corresponden al commit indicado en portada. No se encontraron archivos de aplicación, datasets, imágenes de maqueta ni LICENSE en ese árbol. No se auditó toda la historia de commits, otras ramas, issues o pull requests como si fueran parte del diseño vigente.

| Archivo | Contenido revisado y relación con el dictamen |
|---|---|
| AGENTS.md | Restricciones de fase, evidencia, reutilización y aprobación. Se respetó la prohibición de implementar o modificar el repositorio. |
| README.md | Propósito general, estado, índice y condición comercial/licencias pendiente. |
| docs/AUDITORIA.md | A01–A20, base de ocho archivos y limitaciones declaradas. Se distinguieron mitigaciones documentadas de cierres demostrados. |
| docs/CIENCIA.md | Supervivencia, combinación de factores, escenarios y restricciones; precisa estimandos y método causal. |
| docs/DATOS.md | Variables, entidades y contratos pendientes; minimización y procedencia por modelo. |
| docs/DECISIONES.md | Acuerdos y pendientes; incompatibilidad potencial entre visión gráfica y alcance inicial. |
| docs/DISENO.md | Gráfico protagonista, horizontes, metas y factores; principal corrección de experiencia propuesta. |
| docs/ESPECIFICACION.md | Fases, contrato de resultados, experiencia, arquitectura y negocio; documento más restrictivo. |
| docs/INVESTIGACION.md | Plan de fuentes y modelos; alternativas y evidencia regional actualizadas en este informe. |
| docs/PROMPT_AUDITOR_EXTERNO.md | Alcance solicitado, formato de hallazgos y condiciones de no implementación. |
| docs/REUTILIZACION.md | Inventario preliminar; ampliación y separación de derechos por capa. |
| docs/SEGURIDAD.md | Privacidad, SaMD, HCE, amenazas y propiedad intelectual; especificaciones necesarias antes de datos reales. |
| docs/VALIDACION.md | Pipeline y gates G0–G4; todavía requiere protocolos y criterios por modelo. |
| docs/VISION.md | Objetivos amplios y modalidades; propuesta de reducir el primer producto sin presentar investigación como resultado clínico. |

## Apéndice B. Qué queda probado, propuesto y abierto

**Comprobado documentalmente:** alcance del repositorio; restricciones de la auditoría interna; licencias de código señaladas como verificadas; corrección upstream Globorisk; existencia y límites principales de modelos citados; cobertura ENFR; marcos legales y consulta ANMAT identificados.

**Propuesto por esta auditoría:** primer producto centrado en prevención específica; orden de comparación de modelos; separación de investigación de mortalidad; diseño de pantalla; arquitectura proporcional; criterios de selección y plan de validación. Son decisiones recomendadas, no hechos empíricamente demostrados.

**Todavía abierto:** mejor modelo en la población objetivo; calibración individual argentina; disponibilidad y suficiencia de cohortes; efectos causales conjuntos de rutinas; permisos comerciales pendientes; clasificación regulatoria concreta; acceso a una HCE real; presupuesto monetario y demanda comercial.

**No realizado:** ejecución de ecuaciones, estimación de coeficientes, entrenamiento, desarrollo de producto, cambios de repositorio, contactos con autores, solicitud de licencias, uso de historias reales, aprobación ética ni validación clínica. Ninguna tabla de este informe debe interpretarse como un resultado de esas actividades.
