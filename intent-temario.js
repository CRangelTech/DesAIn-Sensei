// intent-temario.js
const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  temario_completo: {
    patterns: [
      // Formas directas y básicas
      "temario", "ver temario", "mostrar temario", "temario completo", "unidades", 
      "ver unidades", "units", "contenido", "indice", "programa",
    
      // Variaciones con menú
      "menu unidades", "menu temario", "menu temario completo", "menu units",
      "menu de contenido", "menu del curso", "menu de temas", "opciones temario",
      
      // Peticiones naturales con verbos
      "dame el temario", "muestrame las unidades", "quiero ver el contenido",
      "podrias mostrar el temario?", "enseñame el programa",
      "dame los temas", "muestrame todo el contenido", "ver todo el temario",
      
      // Expresiones coloquiales
      "que temas hay?", "que unidades tiene?", "que se ve en el curso?", 
      "cual es el contenido?", "que incluye el curso?", "que temas trae?",
      "temas del curso", "lista de temas", "lista de unidades", "de que trata el curso",
      
      // Con errores de escritura
      "temario complet", "temario comp", "temarrio", "temarioo", "unidadez", 
      "contenio", "tematio", "temario completoo", "unidadess", "kontenido",
      "indice del curso", "temario del curs", "unids",
      
      // Abreviaturas y términos informales
      "temas", "unids", "content", "ver todo", "todo el contenido", "full temario",
      "cronograma", "plan de estudios", "silabus", "syllabus",
      
      // En inglés (considerando posible bilingüismo)
      "course content", "show syllabus", "view units", "full program", 
      "show topics", "list of units", "course outline",
      
      // Peticiones con contexto
      "cual es el temario completo?", "puedes darme el temario completo?",
      "me gustaría ver todas las unidades", "quiero revisar el contenido completo",
      "necesito el temario completo por favor", "temario de todo el curso",
      
      // Variantes con artículos y preposiciones
      "el temario", "los unidades", "las unidades", "un temario", "del temario",
      "sobre el temario", "acerca del contenido", "del contenido del curso"
    ],
    response: () => {
      return { 
        embeds: [
          new EmbedBuilder()
          .setColor('#5865F2') // Color Discord moderno, sobrio
          .setTitle('📚 Temario del Curso de Interfaces Gráficas')
          .setDescription(
            "Dominar el diseño de interfaces comienza con entender sus fundamentos. Estas son las unidades que guiarán tu aprendizaje."
          )
          .addFields(
            {
              name: '1️⃣ Introducción al diseño de interfaces gráficas',
              value: '› Principios de IHC\n› Guías para diseñar IHC',
              inline: false
            },
            {
              name: '2️⃣ Principios y guías de diseño',
              value: '› Características de interfaces web\n› Aplicación de principios de diseño',
              inline: false
            },
            {
              name: '3️⃣ Cómo escribir interfaces para la web',
              value: '› Aspectos humanos\n› Aspectos tecnológicos\n› Impacto en sistemas computacionales',
              inline: false
            },
            {
              name: '4️⃣ Usabilidad',
              value: '› Conocer tarea del usuario\n› Modelar tarea del usuario\n› Interfaces centradas en el usuario',
              inline: false
            },
            {
              name: '5️⃣ Diseño centrado en el usuario',
              value: '› Técnicas de evaluación\n› Diseño de evaluación\n› Realización de evaluación\n› Evaluación de interfaces',
              inline: false
            },
            {
              name: '6️⃣ Tendencias en IHC',
              value: '› Tecnologías Emergentes y Diseño Avanzado',
              inline: false
            }
            
          )
          .setFooter(
            { 
              text:'📍Estas en: Menú Principal ⟹ Temario | Selecciona una unidad:\n➡️ @DesAIgn Sensei Unidad 1\n⬅️@DesAIgn Sensei Menú principal' 
            }
          )
        ],
        components: [{
          type: 1, // Action Row
          components: [
            {
              type: 2, // Button
              style: 5, // Link style
              label: "Descargar PDF Oficial",
              url: "https://web.fciencias.unam.mx/asignaturas/665.pdf",
              emoji: "📄"
            }
          ]
        }]
      };
    }
  },

  intro_U1: {
    patterns: 
    [
      'unidad 1',          // Forma canónica
      'unidad1',           // Unión común
      'u1',                // Abreviatura popular
      '1',                 // Búsqueda mínima
      'unidad uno',        // Número en letras
      'unidad un0',        // Error de teclado (o/0)
      'unidad 1a',         // Sufijo común
      'unid1',             // Recorte + número
      'unidadd 1',         // Error de doble letra
      '1 unidad',          // Inversión numérica
      'unidad primera',    // Numeral ordinal
      'primer unidad',     // Error gramatical común
      'primera unidad',     // Error gramatical común
      '1ª unidad',         // Numeral ordinal con acento
      'intro',                 // Abreviatura común
      '1. introducción',         // Formato de índice
      'unidad 1: fundamentos',         // Con dos puntos
      'módulo 1 ihc',                  // Término alternativo
      'unidad 1 introducción a ihc', // Inversión numérica + adjetivo
      '1 introducción a ihc',            // Inversión numérica + adjetivo
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📚 Unidad 1: Introducción al diseño de interfaces gráficas')
            .setDescription('¡Bienvenid@ a la Unidad 1! La Interacción Humano-Computadora (IHC) es la fuerza que ha transformado máquinas complejas en extensiones de nuestra propia mente. 🚀 Aquí no solo aprenderás los "qué" y "cómo", sino los "porqué" detrás de cada gran producto digital. Prepárate para diseñar el futuro.')
            .addFields(
              { name: '🕰️ Historia y evolución de IHC', value: 'Viaja desde las tarjetas perforadas hasta las interfaces neuronales y descubre a los pioneros que lo hicieron posible.' },
              { name: '💡 ¿Qué es IHC?', value: 'Define la disciplina desde una perspectiva académica y entiende su naturaleza interdisciplinaria.' },
              { name: '🧠 Psicología Cognitiva Aplicada', value: 'Sumérgete en la mente del usuario: memoria, atención, carga cognitiva y cómo diseñar para ellas.' },
              { name: '🪑 Criterios de Ergonomía y Accesibilidad', value: 'Diseña para el confort, la eficiencia y para todos, rompiendo barreras físicas y cognitivas.' },
              { name: '🔄 Ciclo de interacción humano-computadora', value: 'Deconstruye cada interacción con el Modelo de Norman para diagnosticar y solucionar problemas de diseño.' },
              { name: '✅ Introduccion a la Usabilidad: Las 10 Heurísticas', value: 'Domina los 10 mandamientos del diseño de interfaces de Jakob Nielsen, el pilar de la usabilidad.' },
              { name: '✨ Experiencia de usuario (UX): El todo', value: 'Explora el "UX Honeycomb" de Peter Morville y entiende cómo la UX lo conecta todo, desde la emoción hasta el negocio.' },
              { name: '🖥️ User Interface (UI): El arte de lo visible', value: 'Aprende los principios de diseño visual y de interacción que hacen que una interfaz no solo se vea bien, sino que funcione.' },
              { name: '🧭 Tipos de interfaces: Más allá de la pantalla', value: 'Compara las fortalezas y debilidades de las interfaces CLI, GUI, VUI y NUI, y mira hacia el futuro multimodal.' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Temario ⟹ Unidad 1 | Selecciona un tema:\n➡️ @DesAIgn Sensei Historia\n⬅️@DesAIgn Sensei Temario\n⬅️⬅️@DesAIgn Sensei Menú principal' }
            )
            .setColor('#3A5A92')
        ],
        content: 'Selecciona un tema de la Unidad 1:',
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('introU1_menu')
              .setPlaceholder('Elige un tema de la Unidad 1...')
              .addOptions(
                [
                { label: 'Historia y evolución de IHC', value: 'U1_tema1', description: 'Viaja desde las tarjetas perforadas hasta las interfaces neuronales.' },
                { label: '¿Qué es IHC?', value: 'U1_tema2', description: 'Define la disciplina y su naturaleza interdisciplinaria.' },
                { label: 'Psicología Cognitiva Aplicada', value: 'U1_tema3', description: 'Sumérgete en la mente del usuario.' },
                { label: 'Criterios de Ergonomía', value: 'U1_tema4', description: 'Diseña para el confort y la eficiencia.' },
                { label: 'Ciclo de interacción humano-computadora', value: 'U1_tema5', description: 'Deconstruye cada interacción con el Modelo de Norman.' },
                { label: 'Introduccion a la Usabilidad', value: 'U1_tema6', description: 'Domina los 10 mandamientos del diseño de interfaces.' },
                { label: 'Experiencia de usuario (UX)', value: 'U1_tema7', description: 'Explora el "UX Honeycomb" de Morville.' },
                { label: 'User interface (UI)', value: 'U1_tema8', description: 'Aprende los principios de diseño visual e interacción.' },
                { label: 'Tipos de interfaces (CLI, GUI, VUI, NUI)', value: 'U1_tema9', description: 'Compara las fortalezas y debilidades de cada tipo.' }
              ]
            )
          )
        ]
      };
    }
  },

  intro_U2: {
    patterns: [
      // Variaciones numéricas y básicas
      'unidad 2', 'unidad2', 'u2', 'unid2', 'unida 2', 'unidadd 2', 
      '2 unidad', 'unidad dos', 'unidad d0s', 'unidad d0s', 'unidad 2a',
      'segunda unidad', 'unidad segunda', 'unidad 2da', 'unidad II',
      
      // Términos del contenido con errores
      'principios diseño', 'principios de diseno', 'principios de diseño',
      'guias diseño', 'guías de diseño', 'guias de diseno', 'heuristicas',
      'euristicas', 'heursticas', 'usabilidad', 'usablidad', 'usabillidad',
      
      // Preguntas naturales
      'qué es la unidad 2?', 'de qué trata principios de diseño?',
      'hablame de las guías de diseño', 'explicame heuristicas de usabilidad',
      'qué temas tiene la unidad 2?', 'temario unidad 2', 
      'ke hay en u2?', 'q contiene unidad 2?',
      
      // Expresiones coloquiales
      'lo de principios diseño', 'eso de guías diseño', 
      'la parte de usabilidad', 'eso de heuristicas y eso',
      'diseño de interfaces', 'normas de diseño ui', 
      'reglas para diseñar', 'patrones diseño',
      
      // Búsquedas con errores
      'unidad 2 temario', 'unidad dos del temrio', 'unidad 2 del temrio',
      'unidad 2 del temario', 'unidad 2 temarrio', 'unidad 2 temario',
      'temario u2', 'kontenido unidad 2', 'kon que se ve en u2',
      
      // Variantes en inglés
      'unit 2', 'design principles unit', 'usability heuristics',

      // Completas
      'unidad 2: principios y guías de diseño', '2 principios y guías de diseño',
      'principios y guías de diseño'
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📚 Unidad 2: Principios y guías de diseño de interfaces gráficas')
            .setDescription('Bienvenido a la unidad donde exploramos las bases del diseño de interfaces centrado en el usuario. **Selecciona un tema para comenzar.**')
            .addFields(
              { name: '🔍 Patrones de escaneo', value: 'Cómo los usuarios visualizan y navegan interfaces' },
              { name: '🎯 Elementos visuales', value: 'Componentes clave de una interfaz efectiva' },
              { name: '🎨 Tipografía y color', value: 'Jerarquía visual y comunicación' },
              { name: '📏 Ley de Fitts', value: 'Optimización de elementos interactivos' },
              { name: '⏱️ Ley de Hick', value: 'Reducción de carga cognitiva' },
              { name: '🧩 Modelo de Norman', value: 'Gaps de ejecución y evaluación' },
              { name: '✅ Heurísticas de Nielsen', value: '10 principios de usabilidad' },
              { name: '📋 Principios Scapin/Bastien', value: 'Criterios ergonómicos' },
              { name: '👨💻 Johnny Chung Lee', value: 'Innovaciones en interacción' },
              { name: '📱 Diseño adaptativo', value: 'Responsive vs. Adaptive' },
              { name: '♿ WCAG 2.1', value: 'Accesibilidad digital' },
              { name: '🖱️ WAI-ARIA', value: 'Accesibilidad avanzada' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Temario ⟹ Unidad 2 | Selecciona un tema:\n➡️ @DesAIgn Sensei Patrones de escaneo\n⬅️@DesAIgn Sensei Temario\n⬅️⬅️@DesAIgn Sensei Menú principal' }
            )
            .setColor('#DBA53A')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('introU2_menu')
              .setPlaceholder('Elige un tema de la Unidad 2...')
              .addOptions(
              [
                { label: 'Patrones de escaneo o navegación visual', value: 'U2_tema1' },
                { label: 'Elementos visuales esenciales', value: 'U2_tema2' },
                { label: 'Tipografía, color y jerarquía visual', value: 'U2_tema3' },
                { label: 'Ley de Fitts', value: 'U2_tema4' },
                { label: 'Ley de Hick', value: 'U2_tema5' },
                { label: 'Modelo de Norman', value: 'U2_tema6' },
                { label: 'Heurísticas de Nielsen', value: 'U2_tema7' },
                { label: 'Principios de Scapin y Bastien', value: 'U2_tema8' },
                { label: 'Johnny Chung Lee', value: 'U2_tema9' },
                { label: 'Diseño adaptativo y responsive', value: 'U2_tema10' },
                { label: 'WCAG 2.1', value: 'U2_tema11' },
                { label: 'WAI-ARIA', value: 'U2_tema12' },
              ]
            )
          )
        ]
      };
    }
  },

  intro_U3: {
    patterns: [
      // Variaciones numéricas y básicas
      'unidad 3', 'unidad3', 'u3', 'unid3', 'unida 3', 'unidadd 3', 
      '3 unidad', 'unidad tres', 'unidad tr3s', 'unidad 3a', 'unidad III',
      'tercer unidad', 'unidad tercera', 'unidad 3ra', 'unidad 3ro',
      
      // Título completo con variaciones
      'cómo escribir interfaces para la web', 
      'como escribir interfaces para la web', // Sin acento
      'como escribir interfaces web',         // Simplificado
      'escribir interfaces web',              // Sin "cómo"
      'redacción de interfaces web',          // Sinónimo
      'desarrollo de interfaces web',         // Término relacionado
      'creación de interfaces web',           // Variante
      'diseño de interfaces web',             // Término equivalente
      'como hacer interfaces web',            // Lenguaje coloquial
      
      // Preguntas naturales
      'qué es la unidad 3?', 
      'de qué trata escribir interfaces web?',
      'hablame sobre interfaces para la web', 
      'explicame cómo diseñar interfaces web',
      'qué temas tiene la unidad 3?', 
      'temario unidad 3', 
      'ke hay en u3?',
      'q se aprende en unidad 3?',
      
      // Expresiones coloquiales
      'lo de interfaces web', 
      'eso de escribir para web', 
      'la parte de desarrollo web',
      'eso de diseño web', 
      'interfaces para internet', 
      'diseño de páginas web',
      'principios web',
      
      // Búsquedas con errores
      '3 cómo escribir interfaces para la web', 
      '3 como escribir interfaces para la web',
      'unidad 3 como escribir interfaces', 
      'unidad 3 escribir interphaces', // Error ortográfico
      'como escrbir interfaces web',    // Omisión de letra
      'interfaces para la webb',        // Doble letra
      'diseño de intefaces web',        // Omisión de letra
      'unidad 3 de diseño wep',         // Error de teclado (b/p)
      
      // Combinaciones con contenido
      'u3 interfaces web', 
      'unidad 3 diseño web', 
      '3. desarrollo interfaces web',
      
      // Abreviaturas y términos en inglés
      'web interfaces', 
      'web design basics',
      
      // Búsquedas avanzadas
      'como estructurar interfaces web', 
      'mejores prácticas diseño web',
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📚 Unidad 3: Cómo escribir interfaces para la web')
            .setDescription('Bienvenido a la unidad donde exploramos las tecnologías y principios para implementar interfaces.')
            .addFields(
              { name: '🧩 Gestalt', value: 'U3_tema1' },
              { name: '🎨 Teoría de color', value: 'Psicología y armonía cromática' },
              { name: '👁️ Ergonomía visual', value: 'Legibilidad y comfort visual' },
              { name: '💻 Tecnologías para interfaces', value: 'Herramientas y frameworks' },
              { name: '🌐 Arquitectura web', value: 'Estructura básica de una página' },
              { name: '🖥️ Backend, frontend, full stack', value: 'Roles y responsabilidades' },
              { name: '🔹 CSS', value: 'Estilos y layouts' },
              { name: '📦 Frameworks', value: 'Sistemas de desarrollo' },
              { name: '⚡ Rendimiento web', value: 'Optimización y velocidad' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Temario ⟹ Unidad 3 | Selecciona un tema:\n➡️ @DesAIgn Sensei Gestalt\n⬅️@DesAIgn Sensei Temario\n⬅️⬅️@DesAIgn Sensei Menú principal' }
            )
            .setColor('#6A8E7F')
            .setImage('https://example.com/web-architecture.png')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('introU3_menu')
              .setPlaceholder('Elige un tema de la Unidad 3...')
              .addOptions(
              [
                { label: 'Gestalt', value: 'U3_tema1', description: 'Principios de percepción visual' },
                { label: 'Teoría de color', value: 'U3_tema2', description: 'Psicología y armonía cromática' },
                { label: 'Ergonomía visual', value: 'U3_tema3', description: 'Legibilidad y comfort visual' },
                { label: 'Tecnologías para interfaces', value: 'U3_tema4', description: 'Herramientas y frameworks' },
                { label: 'Arquitectura web', value: 'U3_tema5', description: 'Estructura básica de una página' },
                { label: 'Backend, frontend, full stack', value: 'U3_tema6', description: 'Roles y responsabilidades' },
                { label: 'CSS', value: 'U3_tema7', description: 'Estilos y layouts' },
                { label: 'Frameworks', value: 'U3_tema8', description: 'Sistemas de desarrollo' },
                { label: 'Rendimiento web', value: 'U3_tema9', description: 'Optimización y velocidad' }
              ]
            )
          )
        ]
      };
    }
  },

  intro_U4: {
    patterns: ['menu', 'unidad 4', '4 usabilidad', 'u4', 'usabilidad'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📚 Unidad 4: Usabilidad')
            .setDescription('Herramientas y técnicas para entender usuarios y crear soluciones centradas en sus necesidades.')
            .addFields(
              { name: '📊 Análisis FODA', value: 'Identifica fortalezas, oportunidades, debilidades y amenazas' },
              { name: '👥 Artefacto persona', value: 'Perfiles de usuarios basados en investigación' },
              { name: '🧠 Mapas de Empatía', value: 'Visualiza lo que el usuario dice, piensa, hace y siente' },
              { name: '❗ Identificación de pain points', value: 'Detecta frustraciones y problemas del usuario' },
              { name: '🚀 Design Sprint', value: 'Método ágil de 5 días para validar ideas' },
              { name: '🔄 Lean UX', value: 'Enfoque iterativo para experimentación rápida' },
              { name: '📱 Prototipado', value: 'Creación de versiones testables de un producto' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Temario ⟹ Unidad 4 | Selecciona un tema:\n➡️ @DesAIgn Sensei Análisis FODA\n⬅️@DesAIgn Sensei Temario\n⬅️⬅️@DesAIgn Sensei Menú principal' }
            )
            .setColor('#C45B59')
            .setImage('https://example.com/ux-methods.png')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('introU4_menu')
              .setPlaceholder('Elige un tema de la Unidad 4...')
              .addOptions(
              [
                { label: 'Análisis FODA', value: 'U4_tema1', description: 'Identifica fortalezas, oportunidades, debilidades y amenazas.' },
                { label: 'Artefacto persona', value: 'U4_tema2', description: 'Perfiles de usuarios basados en investigación.' },
                { label: 'Mapas de Empatía', value: 'U4_tema3', description: 'Visualiza lo que el usuario dice, piensa, hace y siente.' },
                { label: 'Identificación de pain points', value: 'U4_tema4', description: 'Detecta frustraciones y problemas del usuario.' },
                { label: 'Design Sprint', value: 'U4_tema5', description: 'Método ágil de 5 días para validar ideas.' },
                { label: 'Lean UX', value: 'U4_tema6', description: 'Enfoque iterativo para experimentación rápida.' },
                { label: 'Prototipado', value: 'U4_tema7', description: 'Creación de versiones testables de un producto.' }
              ]
            )
          )
        ]
      };
    }
  },

  intro_U5: {
    patterns: [
      // ===== VARIACIONES DE "UNIDAD 5" ===== (Errores y formatos comunes)
      '5',                // Número sin palabra clave
      'unidad 5',         // Formato estándar
      'unidad cinco',     // Número en letras
      'unidad5',          // Unión sin espacio
      'u5',               // Abreviatura común
      'unid5',            // Recorte + número
      'unida 5',          // Falta letra final
      'unidadd 5',        // Doble letra error
      'unidad c5nco',     // Número dentro de palabra
      'unidad 5a',        // Carácter adicional
      'unid5d',           // Error mixto letra/número
      '5 unidad',         // Inversión numérica
      'unidad 5 dcu',     // Especificación temática
      'u5 diseño',        // Abreviatura + tema clave
    
      // ===== SIGLAS Y TÉRMINOS TÉCNICOS ===== (DCU y relacionados)
      'dcu',                          // Sigla directa
      'd.c.u.',                       // Sigla con puntos
      'diseño centrado usuario',      // Forma reducida
      'diseño centrado en el usuario',// Nombre completo
      'diseño para el usuario',       // Sinónimo común
      'metodologia centrada usuario', // Sin acentos
      'enfoque dcu',                  // Combinación
      'diseño user centered',         // Término en inglés
      'user centered design',         // Inglés completo
      'ucd',                          // Sigla en inglés
    
      // ===== EVALUACIÓN DE INTERFACES ===== (Términos clave con errores)
      'evaluación de interfaces',     // Tema central
      'evaluacion interfaces',        // Sin acento + sin preposición
      'evaluazion interfazes',        // Error ortográfico
      'técnicas de evaluación',       // Subtema importante
      'tecnicas evaluacion',          // Sin acentos
      'diseño de evaluación',         // Parte del título
      'protocolos evaluacion',        // Tema específico
      'pruebas con usuarios',         // Término coloquial
      'testeo de usabilidad',         // Variante moderna
      'analisis resultados',          // Sin acento
      'mejoras iterativas',           // Concepto clave
    
      // ===== PREGUNTAS NATURALES ===== (Formas coloquiales de consulta)
      'hablame de evaluación de interfaces', // Imperativo informal
      'explicame sobre técnicas evaluación', // Imperativo + tema
      'qué hay en la unidad 5?',             // Consulta general
      'temario unidad 5',                   // Búsqueda específica
      'q temas tiene u5?',                  // Abreviatura extrema
    
      // ===== EXPRESIONES COLOQUIALES ===== (Lenguaje cotidiano)
      'eso del diseño centrado',      // Expresión referencial
      'lo de evaluar interfaces',     // "Lo de" + verbo
      'la parte de pruebas con usuarios', // Enfoque específico
      'eso de iterar diseños',        // Jerga de diseño
      'lo de mejoras continuas',      // Término relacionado
      'diseño centrado en nosotros',  // Error conceptual común
      'dcu y eso',                    // Expresión vaga
    
      // ===== TÉRMINOS ESPECÍFICOS DE CONTENIDO ===== (Elementos del temario)
      'fundamentos dcu',              // Subtema directo
      'ciclo iterativo',              // Concepto clave
      'evaluacion cualitativa',       // Técnica específica
      'evaluacion cuantitativa',      // Técnica específica
      'sesiones evaluación',          // Proceso práctico
      'analisis de datos ux',         // Término moderno
      'priorizacion mejoras',         // Resultado de evaluación
      'revision con ia',              // Tema específico
      'expert review',                // Término en inglés
    
      // ===== BÚSQUEDAS COMBINADAS ===== (Mezcla de conceptos)
      'unidad 5 tecnicas evaluacion', // Combinación completa
      'unidad 5: diseño centrado en el usuario', // Nombre completo + tema
      'dcu evaluación interfaces',    // Sigla + temas
      'diseño usuario evaluación',    // Palabras clave mezcladas
      '5.dcu',                        // Formato académico
      'u5 evaluacion cuali cuanti',   // Abreviatura técnica
      'protokolos evaluacion'         // Error ortográfico intencional
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📚 Unidad 5: Diseño Centrado en el Usuario (DCU): Técnicas de evaluación, Diseño de evaluación, Realización de evaluación, Evaluación de interfaces)')
            .setDescription('Explora el enfoque de diseño que prioriza las necesidades y experiencias de los usuarios.\n\n**Selecciona un tema:**')
            .addFields(
              { name: '🔍 ¿Qué es el Diseño Centrado en el Usuario?', value: 'Enfoque de diseño que prioriza las necesidades, capacidades y limitaciones del usuario.' },
              { name: '🧱 Fundamentos del DCU', value: 'Principios y pilares del diseño centrado en el usuario.' },
              { name: '🔄 El ciclo iterativo del DCU', value: 'Proceso cíclico de diseño y mejora continua.' },
              { name: '📋 Protocolos de Evaluación de Interfaces', value: 'Guías y procedimientos para evaluar interfaces.' },
              { name: '🗣️ Técnicas de Evaluación Cualitativa', value: 'Métodos para obtener insights profundos de los usuarios.' },
              { name: '📊 Técnicas de Evaluación Cuantitativa', value: 'Métodos para medir y cuantificar la experiencia del usuario.' },
              { name: '📅 Preparación de Sesiones de Evaluación', value: 'Pasos para organizar sesiones efectivas de evaluación.' },
              { name: '🎯 Realización de la Evaluación de la Interfaz', value: 'Cómo llevar a cabo evaluaciones de interfaz de manera efectiva.' },
              { name: '📊 Análisis de Resultados y Priorización de Mejoras', value: 'Proceso de análisis de datos y selección de mejoras.' },
              { name: '🚀 Implementación de Mejoras y Validación Iterativa', value: 'Cómo aplicar mejoras y validar su efectividad.' },
              { name: '🤖 Revisión con IA', value: 'Uso de inteligencia artificial para mejorar el diseño.' },
              { name: '👨‍🔬 Revisión con Expertos', value: 'Incorporación de feedback de expertos en el proceso de diseño.' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Temario ⟹ Unidad 5 | Selecciona un tema:\n➡️ @DesAIgn Sensei ¿Qué es el Diseño Centrado en el Usuario?\n⬅️@DesAIgn Sensei Temario\n⬅️⬅️@DesAIgn Sensei Menú principal' }
            )
            .setColor('#E2D9C7')
            .setImage('https://example.com/dcu-overview.png')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('introU5_menu')
              .setPlaceholder('Elige un tema de la Unidad 5...')
              .addOptions(
              [
                { label: '¿Qué es el DCU?', value: 'U5_tema1', description: 'Enfoque que prioriza las necesidades del usuario.' },
                { label: 'Fundamentos del DCU', value: 'U5_tema2', description: 'Principios y pilares del diseño centrado en el usuario.' },
                { label: 'El ciclo iterativo del DCU', value: 'U5_tema3', description: 'Proceso cíclico de diseño y mejora continua.' },
                { label: 'Protocolos de Evaluación', value: 'U5_tema4', description: 'Guías para evaluar interfaces.' },
                { label: 'Técnicas de Evaluación Cualitativa', value: 'U5_tema5', description: 'Métodos para obtener insights profundos.' },
                { label: 'Técnicas de Evaluación Cuantitativa', value: 'U5_tema6', description: 'Métodos para medir la experiencia del usuario.' },
                { label: 'Preparación de Sesiones', value: 'U5_tema7', description: 'Pasos para organizar sesiones efectivas.' },
                { label: 'Realización de la Evaluación', value: 'U5_tema8', description: 'Cómo llevar a cabo evaluaciones de interfaz.' },
                { label: 'Análisis y Priorización de Mejoras', value: 'U5_tema9', description: 'Análisis de datos y selección de mejoras.' },
                { label: 'Implementación y Validación', value: 'U5_tema10', description: 'Aplicar mejoras y validar su efectividad.' },
                { label: 'Revisión con IA', value: 'U5_tema11', description: 'Uso de IA para mejorar el diseño.' },
                { label: 'Revisión con Expertos', value: 'U5_tema12', description: 'Incorporación de feedback de expertos.' }
              ]
            )
          )
        ]
      };
    }
  },

  intro_U6: {
    patterns: [
      // --- VERSIONES DIRECTAS Y NUMÉRICAS --- (Búsquedas literales)
      '6',                // Número sin palabra clave
      'unidad 6',         // Forma canónica
      'unidad seis',      // Número en letras
      'unidad6',          // Unión común
      'u6',               // Abreviatura estándar
      'unid6',            // Error común de escritura
      'unida 6',          // Omisión de letra final
      'unidadd 6',        // Error de doble letra
      'unidad s6eis',     // Error numérico dentro de texto
      'unidad 6a',        // Carácter adicional
      'unid6d',           // Error de escritura con número
      'unidad 6 de ihc',  // Especificación de contexto
      '6 unidad',         // Inversión numérica
    
      // --- TENDENCIAS IHC (Variaciones y errores) ---
      'tendencias en ihc',             // Forma completa
      'tendencia en ihc',              // Singular
      'tendencias ihc',                // Sin preposición
      'tendencia ihc',                 // Singular sin preposición
      'tendencias en interaccion',     // Sin acento
      'tendencias en interacción',     // Con acento
      'tendencias en ihm',             // Error común (m en lugar de c)
      'tendencia en i h c',            // Sigla separada
      'tendensias en ihc',             // Error ortográfico (s-c)
      'tendencias en interazion humano computadora',  // Error ortográfico + desarrollo
      'tendencias en ihc emergentes',  // Combinación de conceptos
      'tendencias en hci',             // Sigla en inglés
      'tendencias actuales en hci',    // Actualización + sigla inglés
    
      // --- TECNOLOGÍAS EMERGENTES (Variaciones y errores) ---
      'tecnologias emergentes',    // Sin acento
      'tecnologías emergenttes',   // Error de doble letra
      'tegnologias emergentes',    // Error de teclado (c-g)
      'tecnologias emergntes',     // Omisión de vocal
      'tecnologias emerjentes',    // Error ortográfico (g-j)
      'tecno emergentes',          // Abreviatura común
      'tecn emergentes',           // Abreviatura extrema
      'tecnologia emergent',       // Singular sin acento
      'tecnologias emerhentes',    // Inserción de letra
      'tecnologias de unidad 6',   // Contexto académico
      'emerging technologies',     // Término en inglés
      'nuevas tecnologias diseño', // Omisión preposición
    
      // --- PREGUNTAS NATURALES --- (Expresiones coloquiales completas)
      'qué temas trae la unidad 6?',      // Interrogante directa
      'de qué trata tecnologias emergentes?', // Error intencional en "emergentes"
      'hablame de la unidad 6',           // Imperativo informal
      'explicame sobre tecnologías emergentes', // Imperativo + formal
      'qué hay en la unidad de tecnologías nuevas?', // Variación léxica
      'temario unidad 6',                 // Búsqueda específica
      'ke hay en la u6?',                 // "ke" por "que" (error de teclado)
      'q hay en u6',                      // Abreviatura extrema
    
      // --- EXPRESIONES COLOQUIALES --- (Lenguaje informal)
      'lo de tecnologias emergentes',     // "Lo de" típico oral
      'eso de diseño avanzado',           // "Eso de" referencial
      'la parte de nuevas tecnologías',   // Enfoque parcial
      'eso de inteligencia artificial en diseño', // Especificación temática
      'lo de realidad virtual y eso',     // "Y eso" inclusivo
      'vr y ar en interfaces',            // Siglas técnicas combinadas
    
      // --- BÚSQUEDAS TEMÁTICAS --- (Relacionadas con contenido)
      'temas de unidad 6',            // Búsqueda genérica
      'que es diseño avanzado',        // Interrogante conceptual
      'tecnologias nuevas diseño',     // Combinación keywords
      'contenido unidad 6',            // Búsqueda administrativa
      'menu u6',                       // Navegación
      'unidad 6 diseño',               // Combinación precisa
      'diseño con ia',                 // Término popular moderno
    
      // --- REFERENCIAS COMPLETAS --- (Formas estructuradas)
      '6. tendencias en ihc',          // Formato académico
      'unidad 6 tendencias en ihc',    // Combinación completa
      'unidad 6 tecnologias emergentes' // Combinación completa alternativa
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📚 Unidad 6: Tendencias en IHC: Tecnologías Emergentes y Diseño Avanzado')
            .setDescription('Explora cómo las tecnologías emergentes están transformando el diseño de interfaces y experiencias de usuario.\n\n**Selecciona un tema:**')
            .addFields(
              { name: '📜 Principios POUR', value: 'Accesibilidad digital: Perceptible, Operable, Comprensible, Robusto' },
              { name: '🌍 Diversidad de usuarios', value: 'Consideración de diferencias culturales, generacionales y contextuales' },
              { name: '⚠️ Dark Patterns', value: 'Identificación y evasión de diseños manipuladores' },
              { name: '🤖 IA para personalización', value: 'Uso de inteligencia artificial para experiencias personalizadas' },
              { name: '🎨 IA generativa', value: 'Creación de contenido y layouts con inteligencia artificial' },
              { name: '🗣️ Interfaces de Voz (VUI)', value: 'Diseño de interacciones basadas en voz' },
              { name: '🤖 Chatbots', value: 'Sistemas conversacionales para interacción con usuarios' },
              { name: '🔮 Realidad Aumentada (AR)', value: 'Integración de elementos digitales en el mundo real' },
              { name: '🕶️ Realidad Virtual (VR)', value: 'Experiencias inmersivas en entornos simulados' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Temario ⟹ Unidad 6 | Selecciona un tema:\n➡️ @DesAIgn Sensei Principios POUR\n⬅️@DesAIgn Sensei Temario\n⬅️⬅️@DesAIgn Sensei Menú principal' }
            )
            .setColor('#8BB0C1')
            .setImage('https://example.com/emerging-tech.png')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('introU6_menu')
              .setPlaceholder('Elige un tema de la Unidad 6...')
              .addOptions(
              [
                { label: 'Principios POUR', value: 'U6_tema1', description: 'Accesibilidad: Perceptible, Operable, Comprensible, Robusto.' },
                { label: 'Diversidad de usuarios', value: 'U6_tema2', description: 'Consideración de diferencias culturales, generacionales, etc.' },
                { label: 'Dark Patterns', value: 'U6_tema3', description: 'Identificación y evasión de diseños manipuladores.' },
                { label: 'IA para personalización', value: 'U6_tema4', description: 'Uso de IA para experiencias personalizadas.' },
                { label: 'IA generativa', value: 'U6_tema5', description: 'Creación de contenido y layouts con IA.' },
                { label: 'Interfaces de Voz (VUI)', value: 'U6_tema6', description: 'Diseño de interacciones basadas en voz.' },
                { label: 'Chatbots', value: 'U6_tema7', description: 'Sistemas conversacionales para interacción con usuarios.' },
                { label: 'Realidad Aumentada (AR)', value: 'U6_tema8', description: 'Integración de elementos digitales en el mundo real.' },
                { label: 'Realidad Virtual (VR)', value: 'U6_tema9', description: 'Experiencias inmersivas en entornos simulados.' }
              ]
            )
          )
        ]
      };
    }
  },
};
