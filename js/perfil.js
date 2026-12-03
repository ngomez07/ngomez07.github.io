// =====================================================================
// TRAYECTORIA Y FORMACIÓN — edita aquí cargos, cursos e idiomas.
// Todo texto va en dos idiomas: { es: "...", en: "..." }.
// El orden de cada lista es el orden en la página.
// =====================================================================

const TRAYECTORIA = [
  {
    fechas: "2022 – 2023 · 2024 · 2025 – 2026",
    cargo: {
      es: "Líder Desarrollador Interactivo → Profesional Desarrollador Sr → Coordinador de Artes y Tecnología Jr",
      en: "Lead Interactive Developer → Senior Developer → Junior Arts & Technology Coordinator",
    },
    lugar: "Parque Explora · Medellín",
    resumen: {
      es: "Líder técnico de la Sala Nido del Centro Cultural Rainieri y diseño en equipo de la arquitectura tecnológica del Museo del Visitante del Canal de Panamá. Desarrollé yo solo, desde cero, una app de realidad aumentada para el Centro Cultural Rainieri, participé en su fase de ideación (viabilidad técnica y arquitecturas preliminares) y entregué el rider técnico completo y la estimación presupuestal con la que se definió el precio de la fase de producción y montaje.",
      en: "Technical lead for the Sala Nido at the Rainieri Cultural Center and team design of the technology architecture for the Panama Canal Visitor Museum. I built an augmented-reality app on my own, from scratch, for the Rainieri Cultural Center, took part in its ideation phase (technical feasibility and preliminary architectures), and delivered the full technical rider and the budget estimate used to price the production and installation phase.",
    },
  },
  {
    fechas: "2023 – 2025",
    cargo: {
      es: "Docente de Cátedra, Facultad de Interacción Digital",
      en: "Adjunct Lecturer, Faculty of Digital Interaction",
    },
    lugar: "Tecnológico de Artes Débora Arango · Envigado",
    resumen: {
      es: "Seis contratos de docencia por hora cátedra (2.984 horas certificadas) en programación y proyectos. Participé en el diseño curricular de un programa aprobado por el Ministerio de Educación, lideré con estudiantes proyectos de investigación-creación para la exposición inmersiva Débora Transtemporal y desarrollé el videojuego Notas & Colores. Lideré la tecnología de la Expo PPI 2025; Débora Íntima se exhibió en el Festival de la Imagen (Manizales, 2026).",
      en: "Six hourly adjunct teaching contracts (2,984 certified hours) in programming and project courses. I took part in the curriculum design of a program approved by Colombia's Ministry of Education, led research-creation projects with students for the Débora Transtemporal immersive exhibition, and developed the Notas & Colores game. I led the technology for the 2025 PPI Expo; Débora Íntima was exhibited at the Festival de la Imagen (Manizales, 2026).",
    },
  },
  {
    fechas: "2021",
    cargo: {
      es: "Coordinador del semillero de Simuladores biomédicos",
      en: "Coordinator, Biomedical Simulators Research Group",
    },
    lugar: "Universidad EIA · Envigado",
    resumen: {
      es: "Coordiné el semillero y dirigí y codirigí trabajos de grado de pregrado de diseño de dispositivos médicos.",
      en: "Coordinated the student research group and directed and co-directed undergraduate theses on medical device design.",
    },
  },
  {
    fechas: "2019 – 2021",
    cargo: { es: "Becario de maestría — Proyecto de investigación", en: "Master's research fellow" },
    lugar: "Universidad EIA · proyecto financiado por Minciencias",
    resumen: {
      es: "Simulador físico del sistema respiratorio: diseño del pistón viscoelástico, pruebas de resistencia con ventilador mecánico y modelación de su respuesta.",
      en: "Physical simulator of the respiratory system: designed the viscoelastic piston, ran resistance tests with a mechanical ventilator and modeled its response.",
    },
  },
  {
    fechas: "2018",
    cargo: { es: "Investigador de pregrado — Grupo de investigación", en: "Undergraduate Researcher — Research group" },
    lugar: "Universidad de los Andes",
    resumen: {
      es: "Compuesto sintético que imita la rigidez del tejido humano ante trauma balístico (tesis de grado) y pruebas de usuario de un modelo de reconocimiento de billetes para personas con discapacidad visual.",
      en: "A synthetic composite that mimics human tissue stiffness under ballistic trauma (undergraduate thesis) and user testing of a banknote-recognition model for people with visual impairments.",
    },
  },
  {
    fechas: "2015 – 2016",
    cargo: { es: "Investigador de pregrado — Grupo de investigación", en: "Undergraduate Researcher — Research group" },
    lugar: "Universidad de la Sabana",
    resumen: {
      es: "Diseño de una prótesis transfemoral con control basado en análisis dinámico inverso.",
      en: "Designed a transfemoral prosthesis with control based on inverse dynamic analysis.",
    },
  },
];

const FORMACION = {
  titulos: [
    {
      nombre: {
        es: "Máster in Project Management, énfasis en IA aplicada a proyectos (en curso)",
        en: "Master's in Project Management, focus on AI applied to projects (in progress)",
      },
      lugar: "IEP – Instituto Europeo de Posgrado",
      fecha: "2026 – 2027",
    },
    {
      nombre: { es: "Magíster en Ingeniería Biomédica", en: "MSc in Biomedical Engineering" },
      lugar: "Universidad EIA",
      fecha: "2021",
    },
    {
      nombre: {
        es: "Doble titulación: Ingeniería Mecánica e Ingeniería Biomédica",
        en: "Dual degree: Mechanical and Biomedical Engineering",
      },
      lugar: "Universidad de los Andes",
      fecha: "2019",
    },
  ],
  cursos: [
    {
      nombre: {
        es: "Diplomado en Docencia Universitaria con Énfasis en Creatividad para la Innovación (120 h)",
        en: "Diploma in University Teaching with Emphasis on Creativity for Innovation (120 h)",
      },
      lugar: "Tecnológico de Artes Débora Arango",
      fecha: "2024",
    },
    {
      nombre: { es: "Diplomado en Desarrollo de Aplicaciones Web", en: "Diploma in Web Application Development" },
      lugar: "Universidad Nacional de Colombia",
      fecha: "2022",
    },
    { nombre: { es: "Data Science for All", en: "Data Science for All" }, lugar: "Correlation One", fecha: "2022" },
    {
      nombre: { es: "Curso Profesional de Scrum (12 h)", en: "Professional Scrum Course (12 h)" },
      lugar: "Platzi",
      fecha: "2023",
    },
    {
      nombre: {
        es: "Machine Learning e IA: Hugging Face, Transfer Learning, Estadística Inferencial",
        en: "Machine Learning & AI: Hugging Face, Transfer Learning, Inferential Statistics",
      },
      lugar: "Platzi",
      fecha: "2023 – 2025",
    },
    {
      nombre: {
        es: "Desarrollo Interactivo: Unity Scripting y Unity UI",
        en: "Interactive Development: Unity Scripting and Unity UI",
      },
      lugar: "Platzi",
      fecha: "2024 – 2025",
    },
  ],
  idiomas: [
    { nombre: { es: "Español", en: "Spanish" }, nivel: { es: "Nativo", en: "Native" }, valor: 100 },
    {
      nombre: { es: "Inglés", en: "English" },
      nivel: { es: "Competencia profesional", en: "Professional working proficiency" },
      valor: 70,
    },
    { nombre: { es: "Alemán", en: "German" }, nivel: { es: "Básico", en: "Basic" }, valor: 25 },
  ],
};
