/* ==========================================================================
   CONTENIDO DEL SITIO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para personalizar tu página.

   Imágenes: guárdalas en la carpeta /img y escribe la ruta, por ejemplo
   "img/proyecto-1.jpg". Si dejas el campo vacío ("") se usa un fondo
   generado automáticamente.

   Videos de YouTube: el "youtubeId" es lo que va después de "v=" en el enlace.
   Ej.: https://www.youtube.com/watch?v=AbC123xYz  ->  youtubeId: "AbC123xYz"
   ========================================================================== */

const SITE = {
  /* ---------- Datos personales ---------- */
  profile: {
    name: "Agustín Olivares Soto",
    initials: "AO",
    role: "Fundador y consultor principal",
    photo: "img/agustin-olivares.jpg",
    cv: "",                                 // ej. "docs/CV.pdf"
    heroImage: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1920&q=75",  // foto de fondo de la portada
  },

  /* ---------- Portada (frases que van rotando) ---------- */
  hero: {
    eyebrow: "Simulación · Optimización · Investigación · Docencia",
    headlines: [
      "Decisiones más inteligentes para un mayor impacto.",
      "Prueba tus decisiones antes de implementarlas.",
      "Modelos de simulación validados con tu operación real.",
      "Un laboratorio digital para tu logística y tu producción.",
    ],
    lead: "Modelos de simulación que permiten probar decisiones logísticas y productivas antes de implementarlas. Proyectos con empresas de logística, minería, manufactura y agroindustria en Chile, Argentina, España y Perú.",
  },

  /* ---------- Acerca de ---------- */
  about: {
    title: "Ingeniería, investigación y docencia al servicio de mejores decisiones.",
    paragraphs: [
      "CORSARIA es una consultora de analítica y optimización de operaciones con base en Coquimbo, Chile. Su especialidad es la simulación multiparadigma: eventos discretos, modelos basados en agentes y dinámica de sistemas, desarrollados en AnyLogic, anyLogistix y Python para empresas de logística, minería, manufactura y agroindustria. Ha trabajado con clientes en Argentina, España y Perú en redes de distribución, patios de contenedores, transporte minero y líneas de producción. Cada modelo se valida con el personal de operación del cliente o con sus registros reales, para que represente cómo funciona realmente su sistema.",
      "El trabajo combina industria, investigación y docencia. El equipo es liderado por Agustín Olivares Soto, Ingeniero Civil Industrial y candidato a Doctor en Sistemas de Ingeniería (UCN), docente universitario de Estadística, Ciencia de Datos y Simulación. Desde 2023 dicta las certificaciones oficiales de AnyLogic y anyLogistix junto con Genoa Brasil, y su investigación en sistemas de apoyo a la decisión se publica en revistas como Journal of Simulation, Applied Sciences y Chemical Engineering and Processing. Esa combinación permite entregar modelos útiles y, además, enseñar a los equipos del cliente a usarlos.",
    ],
    skills: [
      "Simulación de eventos discretos (DES)",
      "Simulación basada en agentes (ABM)",
      "Dinámica de sistemas (SD)",
      "Simulación híbrida multiparadigma",
      "AnyLogic (GIS, Excel, bases de datos, Java)",
      "anyLogistix",
      "Simulación-optimización (OptQuest, NSGA-II, CPLEX)",
      "Programación matemática (MILP, ruteo, localización)",
      "Python y R",
      "Estadística aplicada y validación de modelos",
      "Decisión multicriterio (Fuzzy CRITIC, COCOSO, SMAA-2)",
      "LLM + simulación multiagente",
    ],
    quote: "Primero demostrar valor con un modelo pequeño y validado; después crecer junto al cliente.",
    education: [
      { title: "Doctorado en Sistemas de Ingeniería", place: "Universidad Católica del Norte", years: "2023 – defensa en enero de 2027" },
      { title: "Ingeniero Civil Industrial", place: "Universidad Católica del Norte", years: "Título en 2023" },
      { title: "Inglés nivel B2", place: "Education First, Nueva York", years: "2019" },
    ],
    languages: "Español nativo · Inglés B2 · Portugués de trabajo",
  },

  /* ---------- Servicios ----------
     image: foto opcional (URL o ruta en /img).
     icon: "pilot" | "lab" | "network" | "port" | "factory" | "optimize" | "training" | "truck" | "data" */
  services: [
    { icon: "pilot", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=75", title: "Proyecto piloto de simulación", text: "Un modelo enfocado en una decisión concreta, validado con el equipo de operación, para evaluar si la simulación resuelve el problema.", items: ["Levantamiento del proceso con el responsable operativo", "Modelo funcional en AnyLogic con escenarios comparables", "Validación por juicio experto o con registros reales del cliente"] },
    { icon: "lab", image: "https://images.unsplash.com/photo-1708807472445-d33589e6b090?auto=format&fit=crop&w=700&q=75", title: "Acompañamiento y laboratorio digital", text: "Desarrollo conjunto del modelo con un ingeniero del cliente, en reuniones semanales, para que la empresa tenga un laboratorio digital de su proceso y aprenda a usarlo.", items: ["Avance semanal del modelo y revisión con el equipo interno", "Réplica del proceso para probar cambios sin detener la operación", "Pago por hitos o por avance mensual"] },
    { icon: "network", image: "https://images.unsplash.com/photo-1782948603191-065fb15e2e8e?auto=format&fit=crop&w=700&q=75", title: "Redes de distribución y logística", text: "Modelos de despacho, consolidación y ruteo para evaluar políticas de distribución y uso de flota.", items: ["Carga de pedidos históricos reales desde Excel o bases de datos", "Mapas GIS con clientes, centros de distribución y camiones", "Comparación entre flota propia y transporte de terceros"] },
    { icon: "port", image: "https://images.unsplash.com/photo-1673896493356-6684ede37a7d?auto=format&fit=crop&w=700&q=75", title: "Diseño y operación de patios de contenedores", text: "Simulación para elegir la mejor configuración de un patio antes de construirlo y para planificar su operación.", items: ["Grúas RTG, bahías, niveles de apilado y reordenamientos", "Throughput, contenedores bloqueantes y cuellos de botella", "Recomendaciones de asignación, apilado y secuencia de despacho"] },
    { icon: "factory", image: "https://images.unsplash.com/photo-1777383975764-bec6f5cabf00?auto=format&fit=crop&w=700&q=75", title: "Simulación de líneas de producción", text: "Detección de cuellos de botella y dimensionamiento de capacidades en procesos productivos.", items: ["Modelo de eventos discretos del flujo productivo", "Evaluación de reglas de operación por etapa", "Escenarios para aumentar el throughput de la línea"] },
    { icon: "optimize", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=75", title: "Optimización y planificación de recursos", text: "Modelos matemáticos y simulación-optimización para decisiones de capacidad, dotación y recursos.", items: ["Modelos MILP de despacho, consolidación y ruteo", "Dotación y polivalencia de personal bajo incertidumbre", "Fronteras costo-servicio y análisis multicriterio"] },
    { icon: "truck", image: "https://images.unsplash.com/photo-1786209273552-3b57dec47c94?auto=format&fit=crop&w=700&q=75", title: "Transporte minero y logística de graneles", text: "Modelos de corredores de mina a puerto para dimensionar flota, campañas y contratos de almacenamiento.", items: ["Modelo híbrido validado con registros de romana", "Contratos con días libres y riesgo de sobrestadía", "Regla rápida: cuándo se necesita simulación y cuándo basta una planilla"] },
    { icon: "training", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=75", title: "Cursos, certificaciones y master classes", text: "Formación práctica en AnyLogic y anyLogistix para docentes, profesionales y empresas.", items: ["Certificaciones oficiales de AnyLogic y anyLogistix con Genoa Brasil (desde 2023)", "Workshop de anyLogistix de 12 horas para docentes (UADE, Argentina)", "Master classes de anyLogistix y AnyLogic (UCA, Argentina)"] },
  ],

  /* ---------- Proyectos ----------
     category: se usa para los filtros. image: ruta a una foto (opcional). */
  projects: [
    {
      title: "Corredor minero de transporte por carretera de mina a puerto",
      category: "Minería y logística",
      summary: "Simulación híbrida para evaluar contratos de almacenamiento con días libres cuando el despacho diario de camiones es variable.",
      image: "https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=900&q=75",
      client: "Empresa minera polimetálica en los Andes peruanos", location: "Andes peruanos – puerto del Callao, Perú", year: "2026", role: "Consultor y modelador principal",
      description: "Se construyó un modelo híbrido de eventos discretos y agentes del transporte de concentrado de zinc por camión, desde la mina hasta un almacén portuario. El modelo se validó con los registros de romana de la mina y con pruebas de equivalencia para pocas campañas. Se compararon tres formas de representar el despacho: el plan, el plan calibrado a la media y el despacho observado. También se desarrolló una regla de cribado que se calcula a partir de los registros diarios.",
      results: [
        "Con 40 días libres, el plan calibrado a la media no predice sobrestadía, pero el 18% de las campañas simuladas sí supera ese plazo.",
        "Agregar camiones o extender el horario del almacén no acorta las campañas.",
        "La regla de cribado reproduce la exposición simulada y detecta todos los casos que necesitan simulación.",
        "El modelo está en etapa de prueba en la empresa; todavía no se usa en la operación.",
      ],
    },
    {
      title: "Diseño de un patio de contenedores con grúas RTG",
      category: "Puertos",
      summary: "Simulación de eventos discretos para elegir la mejor configuración del patio antes de construirlo.",
      image: "https://images.unsplash.com/photo-1706499856012-14f062c72b49?auto=format&fit=crop&w=900&q=75",
      client: "Operador logístico", location: "Argentina", year: "2026", role: "Consultor y modelador",
      description: "Se modelaron dos patios de 14 bahías, cada uno con su propia grúa RTG, con apilado por niveles y profundidad, reordenamiento de contenedores bloqueantes y despacho por antigüedad de llegada. En una etapa previa se modeló la llegada de camiones en ventanas operativas y la preparación del patio en turno noche. El modelo registra cada movimiento de grúa para identificar cuellos de botella por patio y por bahía.",
      results: [
        "75 de 75 contenedores objetivo despachados (100%) en 3,7 horas, a 20,4 contenedores por hora.",
        "Cerca del 74% del tiempo de grúa se usa en mover contenedores bloqueantes (1,75 por contenedor despachado).",
        "Se detectó un desbalance de carga entre grúas: un patio recibió el 87% de los despachos y el otro quedó ocioso.",
        "Recomendaciones: balancear la asignación entre grúas, reordenar preventivamente las bahías críticas, apilar según fecha de salida y secuenciar el despacho por bahía.",
      ],
    },
    {
      title: "Red de distribución de neumáticos: simulación y optimización",
      category: "Logística",
      summary: "Modelo híbrido para evaluar un nuevo esquema de consolidación y despacho de neumáticos.",
      image: "https://images.unsplash.com/photo-1766785368863-f2188a8c8b32?auto=format&fit=crop&w=900&q=75",
      client: "Empresa de logística y distribución", location: "Argentina (cobertura nacional)", year: "2026", role: "Consultor, modelador y desarrollador",
      description: "Se construyó un modelo en AnyLogic con GIS que carga el historial real de pedidos. Clasifica a los clientes en grandes y no grandes y opera con tres modos de despacho: camión grande propio, camión de corredor propio y operador tercero por corredor geográfico. Incluye ruteo por vecino más cercano y un tablero en Python/Dash. Sobre esta base se formuló un modelo MILP de despacho, consolidación y ruteo con flota variable.",
      results: [
        "Modelo validado paso a paso con el encargado de logística del cliente.",
        "Proyecto en curso; los resultados se mostrarán cuando estén disponibles.",
      ],
    },
    {
      title: "Laboratorio digital de una línea de cocción y fritura de maíz",
      category: "Manufactura",
      summary: "Réplica del proceso de cocción y fritura para usarla como laboratorio digital.",
      image: "https://images.unsplash.com/photo-1556216555-becc1cbd8b23?auto=format&fit=crop&w=900&q=75",
      client: "Fabricante de alimentos", location: "España", year: "2026", role: "Consultor, modelador y mentor del ingeniero de producción",
      description: "Se replicó el proceso productivo en un modelo de eventos discretos para que la empresa pudiera probar cambios sin intervenir la línea real. El modelo se desarrolló en formato de acompañamiento semanal con un ingeniero del departamento de producción, que aprendió a simular mientras se construía el modelo.",
      results: [
        "Laboratorio digital que permite evaluar escenarios solo cambiando parámetros.",
        "El cliente pidió continuar con un segundo proceso.",
      ],
    },
    {
      title: "Dotación y polivalencia de personal en un packing de granadas",
      category: "Agroindustria",
      summary: "Marco de simulación-optimización que conecta la contratación por temporada con la reasignación diaria de trabajadores cuando la asistencia es incierta.",
      image: "https://images.unsplash.com/photo-1760333949041-1c6e16f1c72c?auto=format&fit=crop&w=900&q=75",
      client: "Investigación aplicada (UCN, con Universidad del Norte, Colombia)", location: "Región de Coquimbo, Chile", year: "2026", role: "Investigador principal, con Carlos Monardes-Concha, Constanza Wilson y César Augusto Henao",
      description: "Se construyó una simulación de eventos discretos a partir de observaciones en terreno, como banco de pruebas. Se evaluaron 2.400 políticas de dotación y las del frente de Pareto se compararon con SMAA-2, sin necesidad de pedir pesos al tomador de decisiones. El ausentismo se exploró con un diseño factorial completo.",
      results: [
        "Una regla simple de balance de capacidad coincide con la reasignación óptima en el 91% de los estados de asistencia.",
        "Cuatro trabajadores polivalentes aumentan en 50% el volumen que se puede comprometer con 90% de confianza.",
        "La polivalencia reduce entre 16% y 21% la dotación necesaria para mantener bajo 10% la probabilidad de superar la jornada legal de 11 horas.",
        "En los 162 escenarios evaluados, la polivalencia nunca empeoró los resultados.",
      ],
    },
    {
      title: "Integración de LLM en simulación multiagente",
      category: "IA + simulación",
      summary: "Framework que conecta AnyLogic con modelos de lenguaje para que los agentes tomen decisiones autónomas.",
      image: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?auto=format&fit=crop&w=900&q=75",
      client: "Consultora internacional de simulación (proyecto de título)", location: "UCN, Chile", year: "2026", role: "Profesor coguía",
      description: "El sistema usa un servidor FastAPI, salidas estructuradas con Pydantic y perfiles de personalidad OCEAN. Se aplicó a un caso de evacuación hospitalaria por incendio.",
      results: ["Framework funcional entregado a la empresa."],
    },
    {
      title: "Réplica y optimización de un modelo hospitalario COVID-19",
      category: "Salud",
      summary: "Réplica y extensión de un modelo híbrido DES y ABM de un departamento hospitalario COVID-19, con una interfaz para optimizar sus recursos.",
      image: "https://images.unsplash.com/photo-1517120026326-d87759a7b63b?auto=format&fit=crop&w=900&q=75",
      client: "Tecnológico Nacional de México, I.T. Orizaba (colaboración de investigación)", location: "Orizaba, Veracruz, México (remoto desde Chile)", year: "2026", role: "Modelador",
      description: "Los investigadores mexicanos solicitaron replicar el modelo híbrido que habían desarrollado para poder optimizarlo. Se reprodujeron las capas de eventos discretos y agentes del modelo original, de un hospital del IMSS, y se agregó al personal médico como recurso por turnos, cuya disponibilidad baja a medida que avanza la epidemia. El modelo se validó con los datos históricos de los autores, en el total y día a día. Luego se conectaron todos los recursos a un optimizador basado en algoritmo genético para buscar la mejor dotación en distintos escenarios de severidad epidémica.",
      results: [
        "El modelo replicado se valida con un error de 5,11% (MAPE) frente a los datos históricos; cuatro de cinco indicadores quedan a menos de 1,2% de su valor real.",
        "La validación día a día permitió corregir un supuesto sobre el tiempo de triage que la validación agregada no detectaba.",
        "Las camas y el personal médico determinan el desempeño; los ventiladores y los equipos de triage no.",
        "Frontera costo-servicio con un tabulador salarial real: pasar de priorizar el costo a una política balanceada sube el costo en 29% y reduce en 12% los pacientes no atendidos.",
        "La implementación completa se liberó como código abierto.",
      ],
    },
    {
      title: "Validación de un modelo híbrido para una comunidad energética de amoníaco verde",
      category: "Energía",
      summary: "Validación de un modelo de simulación híbrido para un proyecto de comunidad energética basada en amoníaco verde.",
      image: "https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=900&q=75",
      client: "Universidad Cooperativa de Colombia (con Tecnológico de Monterrey)", location: "Colombia / México", year: "2026", role: "Validador externo del modelo",
      description: "", results: [],
    },
    {
      title: "Proyecto FDPD: simulación aplicada a problemas públicos de Chile",
      category: "Docencia",
      summary: "Rediseño del curso de Simulación con modelos de dinámica de sistemas sobre problemas reales del país.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=75",
      client: "Universidad Católica del Norte (Fondo de Desarrollo de Proyectos Docentes)", location: "Coquimbo, Chile", year: "2025 – 2026", role: "Director del proyecto",
      description: "Los estudiantes modelaron en AnyLogic cinco problemáticas chilenas: desigualdad, crisis hídrica, salud, energía y pensiones. El proyecto incluyó guía, rúbricas, autoevaluación y coevaluación.",
      results: ["36 estudiantes en 12 grupos."],
    },
    {
      title: "Modelo de dinámica de sistemas de la vinaza",
      category: "Economía circular",
      summary: "Modelo para evaluar estrategias de valorización de vinaza.",
      image: "https://images.unsplash.com/photo-1771154767182-d91ed5106636?auto=format&fit=crop&w=900&q=75",
      client: "Investigación doctoral (UCN)", location: "Chile", year: "", role: "Autor principal y modelador",
      description: "Dinámica de sistemas en AnyLogic con optimización OptQuest para comparar alternativas de valorización del efluente de destilación.",
      results: ["Modelo publicado en Zenodo (DOI: 10.5281/zenodo.18983277).", "Presentado en OPTIMA 2025."],
      link: "https://doi.org/10.5281/zenodo.18983277",
    },
    {
      title: "Predicción de severidad de demencia con aprendizaje automático",
      category: "Ciencia de datos",
      summary: "Clasificadores con datos ACE-III, optimización de hiperparámetros con Tabu Search y balanceo SMOTE.",
      image: "https://images.unsplash.com/photo-1617791160536-598cf32026fb?auto=format&fit=crop&w=900&q=75",
      client: "Investigación", location: "", year: "", role: "Desarrollador",
      description: "", results: [],
    },
  ],

  /* ---------- Cifras ---------- */
  numbers: [
    { value: "6", suffix: "", title: "Artículos en revistas indexadas", text: "3 de ellos como primer autor." },
    { value: "3", suffix: "", title: "Países con clientes", text: "Argentina, España y Perú." },
    { value: "8", suffix: "", title: "Proyectos de título guiados", text: "Guiados o coguiados en simulación y datos." },
    { value: "4", suffix: "", title: "Años de docencia universitaria", text: "Y certificaciones oficiales de AnyLogic y anyLogistix desde 2023." },
  ],

  /* ---------- Investigaciones ----------
     type: "Artículo" | "Ponencia" | "Tesis" | "Libro" | "Informe" */
  research: [
    { year: "2026", type: "Artículo", title: "Photocatalytic pollutant removal from vinasse using a venturi-assisted jet-loop photoreactor complemented by chitosan-based coagulant/flocculants pretreatment", authors: "Olivares, A., Poblete, R., Gutiérrez, J., Villalobos, K., Gallegos, A., Godoy, M., Vidal, J., Ordáz, A.", venue: "Chemical Engineering and Processing: Process Intensification, 231, 111099", abstract: "Fotocatálisis de vinaza en un fotorreactor jet-loop con pretratamiento de quitosano.", link: "https://doi.org/10.1016/j.cep.2026.111099" },
    { year: "2026", type: "Artículo", title: "Integrated tannin-based coagulation and solar advanced oxidation treatment system for biofouling wastewater from Argopecten purpuratus scallop culture: Design, performance, and water reuse potential", authors: "Poblete, R., Morales, N., Olivares, A., Villalobos, K., Chacana, J.", venue: "Aquacultural Engineering, 116, 102817", abstract: "Tratamiento de aguas del cultivo de ostiones con coagulación con taninos y oxidación solar, con potencial de reúso.", link: "https://doi.org/10.1016/j.aquaeng.2026.102817" },
    { year: "2026", type: "Artículo", title: "Simulation models of fake-news dissemination: a systematic literature review", authors: "Olivares, A., Leger, P., Terán, O., López, M., Espinoza, F., Rodríguez, C.", venue: "Journal of Simulation, 1–23", abstract: "Revisión sistemática de modelos de simulación de difusión de noticias falsas.", link: "https://doi.org/10.1080/17477778.2026.2767276" },
    { year: "2026", type: "Artículo", title: "Agile Practices and Agility in Non-Software SMEs: A Systematic Literature Review", authors: "Olivares, A., Leger, P., Araya Plaza, N., Gutiérrez, P., Morales, C., Karbassi Yazdi, A.", venue: "Applied Sciences, 16(19), 9842", abstract: "Revisión de prácticas ágiles en pymes fuera del software.", link: "https://doi.org/10.3390/app16199842" },
    { year: "2026", type: "Artículo", title: "Ultrasound-Ozone Treatment Enables Simultaneous Disinfection and Protein Enrichment of Pisco Vinasse Sludge", authors: "Poblete, R., Olivares, A., Poblete, J., Nordenflycht, R., Gallegos, A., Quispe, I.", venue: "Waste and Biomass Valorization, 17(14), 9907–9920", abstract: "El tratamiento combinado eliminó por completo las bacterias cultivables en 30 minutos y más que duplicó la proteína cruda del lodo.", link: "https://doi.org/10.1007/s12649-026-03752-3" },
    { year: "2025", type: "Artículo", title: "Solar Photoelectro-Fenton treatment of pisco vinasse: a sustainable approach for organic load reduction and effluent valorization", authors: "Vidal, J., Poblete, R., Godoy, M., Olivares, A., Salazar-González, R.", venue: "Chemical Engineering Science, 322, 123166", abstract: "Reducción de carga orgánica de la vinaza de pisco con foto-electro-Fenton solar.", link: "https://doi.org/10.1016/j.ces.2025.123166" },
    { year: "2027", type: "Tesis", title: "Enhancing Wastewater Treatment Sustainability: A Decision Support System for Resource Recovery of Sludge in Beverage Industry", authors: "Olivares, A. · Supervisor: Paul Leger", venue: "Doctorado en Sistemas de Ingeniería, UCN (en curso)", abstract: "", link: "" },
    { year: "2026", type: "Ponencia", title: "Revisión sistemática de paradigmas de simulación en terminales portuarias", authors: "", venue: "XI Seminario Internacional de Ingeniería y Operación Portuaria (SIOP 2026), UCN", abstract: "", link: "" },
    { year: "2025", type: "Ponencia", title: "Modelo de dinámica de sistemas para la gestión de lodos de vinaza", authors: "", venue: "XV Congreso Chileno de Investigación Operativa (OPTIMA 2025), UCN", abstract: "", link: "https://doi.org/10.5281/zenodo.18983277" },
    { year: "2025", type: "Ponencia", title: "Seminario Internacional Economía Circular y Vinaza del Pisco", authors: "", venue: "Facultad de Ciencias del Mar, UCN", abstract: "", link: "" },
    { year: "2025", type: "Ponencia", title: "Seminario «Impulso a la colaboración México-Chile en la industria 4.0»", authors: "", venue: "Tecnológico de Monterrey, México", abstract: "", link: "" },
    { year: "2025", type: "Ponencia", title: "XIII Encuentro de Investigación de Estudiantes de Postgrado", authors: "", venue: "Universidad del Bío-Bío", abstract: "", link: "" },
  ],

  /* ---------- YouTube y docencia ---------- */
  youtube: {
    channel: "https://www.youtube.com/@aaosoto",
    channelName: "Agustín Olivares - Ingeniería",
    intro: "Simulación multiparadigma, investigación de operaciones y programación, en español e inglés. 35 videos y 495 suscriptores.",
    playlists: [
      { title: "Simulaciones Anylogic", count: 16, link: "https://www.youtube.com/playlist?list=PLlhlTsYGI9DPq2yeWk2qcwvvPPArFngmh" },
      { title: "Todos los videos del canal", count: 35, link: "https://www.youtube.com/@aaosoto/videos" },
    ],
    videos: [
      { youtubeId: "gDdQEyxJmuI", title: "System Dynamics Applied to Innovation | MBA Master Class UCA (Argentina)", tag: "Master class", duration: "1:19:02", text: "" },
      { youtubeId: "IKEUpaEd2ik", title: "Simulación de Eventos Discretos: Job Shop (AnyLogic)", tag: "Eventos discretos", duration: "33:57", text: "" },
      { youtubeId: "UJR-c8yp7t0", title: "Agent-Based Simulation: The Store (AnyLogic)", tag: "Basada en agentes", duration: "16:24", text: "" },
      { youtubeId: "8JcKe9FzZuw", title: "Multi-Method Simulation | Discrete Event + System Dynamics (AnyLogic)", tag: "Multimétodo", duration: "22:47", text: "" },
      { youtubeId: "ySzYxy4AKPI", title: "System Dynamics Simulation – Customer Conversion (AnyLogic)", tag: "Dinámica de sistemas", duration: "8:58", text: "" },
      { youtubeId: "15jYScBGfVs", title: "How to Create a Supply Chain Distribution Network in anyLogistix", tag: "anyLogistix", duration: "12:43", text: "" },
      { youtubeId: "XL5k9baXg8g", title: "Cómo conectar AnyLogic con Python | Tutorial", tag: "AnyLogic + Python", duration: "8:55", text: "" },
      { youtubeId: "QEq5J2DMDLs", title: "How to Create Custom Blocks and Libraries in AnyLogic", tag: "AnyLogic", duration: "26:51", text: "" },
      { youtubeId: "42or6APW1Cc", title: "What Does “Agile” Really Mean in an SME? A Systematic Review of 53 Studies", tag: "Investigación", duration: "22:41", text: "" },
    ],
  },
  teaching: [
    { image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=700&q=75", title: "Certificaciones oficiales de AnyLogic y anyLogistix", place: "Junto con Genoa Brasil", years: "Desde 2023", text: "Preparación y dictado de las certificaciones oficiales de ambos programas." },
    { image: "https://images.unsplash.com/photo-1758270704262-ecc82b23dc37?auto=format&fit=crop&w=700&q=75", title: "Estadística, Ciencia de Datos y Simulación", place: "Universidad Católica del Norte", years: "2023 – 2026", text: "Estadística, Estadística Aplicada, Ciencia de Datos y Simulación." },
    { image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=700&q=75", title: "Workshop «Enseñar con anyLogistix»", place: "UADE, Buenos Aires", years: "Julio 2026", text: "12 horas en 4 módulos para docentes de Ingeniería, junto a la Ing. Mg. Sonia Spiro: de la teoría de localización al Greenfield Analysis y la optimización de redes, con el caso Hogar Sur S.A." },
    { image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=700&q=75", title: "Master class: Optimización de redes logísticas con anyLogistix", place: "Pontificia Universidad Católica Argentina (UCA)", years: "7 sep 2026", text: "Del Análisis Greenfield a la decisión de apertura de centros de distribución." },
    { image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=75", title: "Master class: Dinámica de Sistemas aplicada a la innovación empresarial", place: "Pontificia Universidad Católica Argentina (UCA)", years: "5 oct 2026", text: "Modelo paso a paso en AnyLogic y experimentos what-if sobre I+D y frecuencia de lanzamientos." },
  ],

  /* ---------- Contacto y redes ---------- */
  contact: {
    email: "aaosoto01@gmail.com",
    phone: "+56 9 9642 8083",
    location: "Coquimbo, Chile",
    linkedin: "https://www.linkedin.com/in/aaosoto",
    github: "https://github.com/Aaosoto",
    orcid: "https://orcid.org/0009-0002-6428-6805",
    researchgate: "",
    scholar: "",
  },
};
