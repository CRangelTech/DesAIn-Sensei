// intent-temario.js
const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {

  indice_prototipado: {
    patterns: 
    [
      "prototipado", "ver prototipado", "mostrar prototipado", "prototipado completo",
      "menu prototipado", "menu prototipado completo", "prototipado de interfaces", "prototipado de interfaces gráficas",
      "menu prototipado de interfaces gráficas", "menu prototipado de interfaces", "menu prototipado de interfaces gráficas",
      "menú prototipado", "menú prototipado completo", "menú prototipado de interfaces gráficas", "menú prototipado de interfaces",
      "menú de prototipado", "menú de prototipado completo", "menú de prototipado de interfaces gráficas", "menú de prototipado de interfaces",
      "menu de prototipado", "menu de prototipado completo", "menu de prototipado de interfaces gráficas", "menu de prototipado de interfaces",
    ],
    response: () => {
      return { 
        embeds: [
          new EmbedBuilder()
          .setTitle('📘 Navegación del Temario: Prototipado de Interfaces')
          .setDescription(
            "El **prototipado** es la creación de modelos interactivos o estáticos (bocetos, wireframes, mockups) que simulan la estructura, flujos y funcionalidad de una interfaz de usuario, permitiendo validar diseños, testear usabilidad e iterar rápidamente antes del desarrollo final.\n\n" +
            "Aquí tienes los bloques fundamentales que exploraremos.\n\n" +
            "Puedes escribir el número, el nombre o una palabra clave para sumergirte en una categoría específica."
          )
          .addFields(
            { name: ' 🧱 Composición', value: 'La base visual de cualquier interfaz sólida.', inline: true  },
            { name: ' 📊 Visualización de información', value: 'Transforma datos en comprensión.', inline: true  },
            { name: ' ✅ Control y Confirmación', value: 'Diseña para decisiones seguras.', inline: true  },
            { name: ' 🪄 Mostrar más información', value: 'Cuando el contexto lo cambia todo.', inline: true  },
            { name: ' 🧭 Lateral Access', value: 'Accesos contextuales sin romper el flujo.', inline: true  },
            { name: ' 🔎 Navegar en detalle', value: 'Exploración profunda, sin perderse.', inline: true },
            { name: ' 🏷️ Etiquetas e indicadores', value: 'Guías visuales para el usuario.', inline: true },
            { name: ' 🎛️ Gestión controlada de información', value: 'Domina la progresividad.', inline: true },
            { name: ' ⌨️ Ingreso de texto y caracteres', value: 'El input perfecto sí existe.', inline: true },
            { name: ' 🕹️ Controles interactivos', value: 'Diseño que responde, literalmente.', inline: true },
            { name: ' 🔘 Entrada y selección', value: 'Elegir bien empieza por el cómo.', inline: true },
            { name: ' 🔊 Audio y vibración', value: 'Feedback multisensorial consciente.', inline: true },
            { name: ' 💡 Pantallas, luces y sensores', value: 'Interacción en el mundo físico.', inline: true },
            { name: ' ✏️ Sketching', value: 'Empecemos a prototipar con la tecnica sketching', inline: true },
            { name: ' ⬜ Grayscale', value: 'Pasemos tu boceto a una pantalla', inline: true },
          )
          .setFooter(
            { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado| Selecciona una categoría:\n➡️ @DesAIgn Sensei Visualización de información\n⬅️@DesAIgn Sensei Menú principal' }
          )
          .setColor('#5865F2')
        ],
        components: [{
          type: 1,
          components: [
            {
              type: 2,
              label: "Documentación oficial de CSS",
              style: 5,
              url: "https://developer.mozilla.org/es/docs/Web/CSS",
              emoji: "📚"
            },
            {
              type: 2,
              label: "Recursos gratis",
              style: 5,
              url: "https://www.figma.com/community",
              emoji: "🎨"
            }
          ]
        }]
      };
    }
  },

  /*********************************
   *  CATEGORIA 1
   **********************************/

  intro_prototipado1: {
    patterns: [
      "composición en interfaces móviles", "composición", "composicion", "patrón de composicion", "composicion en interfaces",
      "qué es composition en UX", "1 composicion", "categoria 1", "priimera categoría", "composición 1",
      "patrones de composición", "fundamentos de diseño móvil"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎨 Composición: El Arte de Organizar Interfaces Móviles')
            .setDescription(
              "La **composición** es la base estructural que organiza elementos en pantallas móviles. Como un director de orquesta, armoniza componentes para crear experiencias intuitivas donde cada pixel tiene propósito.\n\n" +
              "**¿Por qué es crucial?**\n" +
              "En dispositivos con espacio limitado, una buena composición:\n" +
              "✅ Guía la atención del usuario naturalmente\n" +
              "✅ Reduce la carga cognitiva\n" +
              "✅ Facilita el acceso rápido a información\n" +  
              "✅ Crea consistencia en todo el sistema\n\n" +
              "**Patrones esenciales que exploraremos:**"
            )
            .addFields(
              {name: 'Scroll', value: '(Desplazamiento)'},
              {name: 'Annunciator Row', value: '(Barra de Estado)'},
              {name: 'Notifications', value: '(Notificaciones)'},
              {name: 'Titles', value: '(Títulos)'},
              {name: 'Revealable Menu', value: '(Menú Revelable)'},
              {name: 'Fixed Menu', value: '(Menú Fijo)'},
              {name: 'Home & Idle Screens', value: '(Pantallas de Inicio)'},
              {name: 'Lock Screen', value: '(Pantalla de Bloqueo)'},
              {name: 'Interstitial Screen', value: '(Pantalla Intersticial)'},
              {name: 'Advertising', value: '(Publicidad)'}
            )
            .setFooter(
            { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Scroll\n⬅️@DesAIgn Sensei Menú prototipado' }
            )
            .setColor('#9A4EFF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado1_menu')
              .setPlaceholder('Elige un tema de Composición...')
              .addOptions(
              [
                { label: 'Scroll', value:'compo_patron1', description: '(Desplazamiento)'},
                { label: 'Annunciator Row', value:'compo_patron2', description: '(Barra de Estado)'},
                { label: 'Notifications', value:'compo_patron3', description:'(Notificaciones)'},
                { label: 'Titles', value:'compo_patron4', description:'(Títulos)'},
                { label: 'Revealable Menu', value:'compo_patron5', description:'(Menú Revelable)'},
                { label: 'Fixed Menu', value:'compo_patron6', description:'(Menú Fijo)'},
                { label: 'Home & Idle Screens', value:'compo_patron7', description:'(Pantallas de Inicio)'},
                { label: 'Lock Screen', value:'compo_patron8', description:'(Pantalla de Bloqueo)'},
                { label: 'Interstitial Screen', value:'compo_patron9', description:'(Pantalla Intersticial)'},
                { label: 'Advertising', value:'compo_patron10', description:'(Publicidad)'}
              ]
            )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 2
   **********************************/

  intro_prototipado2: {
    patterns: [
      // Formas completas y variaciones
      "introducción a la visualización de información",
      "intro a visualización de información",
      "visualización de información introducción",
      "fundamentos visualización información",
      "bases visualización datos",
      "principios visualización info",
      
      // Reducciones y abreviaciones
      "intro viz info",
      "viz info básico",
      "visualización info 101",
      "conceptos básicos viz",
      "visualización datos intro",
      "viz intro",
      
      // Preguntas naturales
      "qué es visualización de información?",
      "de qué trata la visualización de información?",
      "cómo funciona la visualización de datos?",
      "podrías explicar intro a visualización?",
      "ke es visualizacion de informacion?",
      "q es viz de datos?",
      "Visualización de información",
      // Errores comunes de escritura
      "introduccion a la visualizacion de informacion",  // Sin acentos
      "visualisación de información",  // Error de letra
      "visualisación de información",  // Error de letra
      "visualisacion de información",  // Error de letra
      "visualisacion de informacion",  // Error de letra
      "vizualización de infórmación",  // Error de letra
      "introducción a la vizualización",  // Error común
      "visualizacion de la informacion",  // Sin acentos
      "introdusion a la visualizasión",  // Varios errores
      "viz de infomación",  // Omisión de letra
      "visualización de informasión",  // Error ortográfico
      "introduccion visualizacion informacion",  // Sin preposiciones
      "intro viz inf",  // Abreviatura extrema
      "visulizacion de información",  // Error ortográfico
      
      // Términos en inglés y mezclas
      "introduction to information visualization",
      "info viz intro",
      "data visualization basics",
      "intro to data viz",
      "fundamentals of information visualization",
      "qué es data viz?",
      
      // Expresiones coloquiales
      "eso de visualizar información",
      "lo de los gráficos de datos",
      "la parte de visualización",
      
      // Búsquedas relacionadas
      "importancia visualización información",
      "ejemplos visualización datos",
      "gráficos informativos introducción",
      
      // Errores avanzados y creativos
      "bizualizacion de infromacion",  // Error de teclado (v/b)
      "introduksión a la visualisación",  // Sustitución letras
      "viz de infórmashon",  // Error fonético
      "intro a la viz de datos",  // Abreviado
      "conseptos viz info",  // Error ortográfico
      "introdusio a la vizualizacion"  // Error múltiple
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📊 Introducción a la Visualización de Información')
            .setDescription(
              "La **visualización de información** en interfaces móviles se trata de cómo presentamos datos para que los usuarios puedan comprenderlos y actuar rápidamente. Desde listas hasta mapas interactivos, cada patrón tiene una forma única de ordenar la información visualmente.\n\n" +
              "**¿Por qué importa?**\n" +
              "Porque los usuarios deben filtrar, interpretar y actuar sobre grandes volúmenes de datos, incluso mientras se mueven. La buena visualización guía, no abruma.\n\n" +
              "**Esta unidad cubre los siguientes 10 patrones:**"
            )
            .addFields(
              { name: '1. Vertical List', value: 'Una lista vertical simple para mostrar elementos en orden.'},
              { name: '2. Infinite List', value: 'Una lista que carga contenido adicional a medida que el usuario se desplaza.'},
              { name: '3. Thumbnail List', value: 'Lista con miniaturas para una vista previa visual rápida.'},
              { name: '4. Fisheye List', value: 'Lista que amplía elementos al pasar el cursor, destacando el foco.'},
              { name: '5. Carousel', value: 'Desplazamiento horizontal para navegar por elementos relacionados.'},
              { name: '6. Grid', value: 'Una cuadrícula para mostrar elementos en una disposición organizada.'},
              { name: '7. Film Strip', value: 'Desplazamiento horizontal con múltiples elementos visibles a la vez.'},
              { name: '8. Slideshow', value: 'Presentación de diapositivas para mostrar contenido secuencial.'},
              { name: '9. Infinite Area', value: 'Área de desplazamiento sin fin para contenido dinámico.'},
              { name: '10. Select List', value: 'Lista de selección para elegir entre múltiples opciones.'}
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Vertical List\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#00F5A8')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado2_menu')
              .setPlaceholder('Elige un tema de Composición...')
              .addOptions(
              [
                { label: '1. Vertical List', value:'vdi_patron1', description:'Una lista vertical simple para mostrar elementos en orden.' },
                { label: '2. Infinite List', value:'vdi_patron2', description:'Una lista que carga contenido adicional a medida que el usuario se desplaza.'},
                { label: '3. Thumbnail List', value:'vdi_patron3', description:'Lista con miniaturas para una vista previa visual rápida.'},
                { label: '4. Fisheye List', value:'vdi_patron4', description:'Lista que amplía elementos al pasar el cursor, destacando el foco.'},
                { label: '5. Carousel', value:'vdi_patron5', description:'Desplazamiento horizontal para navegar por elementos relacionados.'},
                { label: '6. Grid', value:'vdi_patron6', description:'Una cuadrícula para mostrar elementos en una disposición organizada.'},
                { label: '7. Film Strip', value:'vdi_patron7', description:'Desplazamiento horizontal con múltiples elementos visibles a la vez.'},
                { label: '8. Slideshow', value:'vdi_patron8', description:'Presentación de diapositivas para mostrar contenido secuencial.'},
                { label: '9. Infinite Area', value:'vdi_patron9', description:'Área de desplazamiento sin fin para contenido dinámico.'},
                { label: '10. Select List', value:'vdi_patron10', description:'Lista de selección para elegir entre múltiples opciones.'}
              ]
            )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 3
   **********************************/

  intro_prototipado3: {
    patterns: [
      // Formas básicas y variaciones
      "control y confirmación",
      "control y confirmacion",       // Sin acento
      "control & confirmación",       // Con símbolo
      "control confirmación",         // Sin conjunción
      "patrón control confirmación",  // Singular
      "principio control confirmación",
      
      // Preguntas naturales
      "qué es control y confirmación?",
      "de qué trata control y confirmacion?",
      "cómo funciona control y confirmación?",
      "podrías explicar control y confirmación?",
      "ke es control y confirmacion?",
      "q es control confirmación?",
      "para qué sirve control y confirmación?",
      
      // Errores comunes de escritura
      "controly confirmación",        // Unión incorrecta
      "control y konfirmación",       // Error ortográfico (c/k)
      "control i confirmasión",       // Error conjunción y acento
      "kontrol y confirmacion",       // Error inicial
      "control y confirmasión",       // Error acentuación
      "control y confirmasion",       // Sin acento + error
      "contol y confirmación",        // Omisión de letra
      "control y confimación",        // Omisión de letra
      
      // Ejemplos y aplicaciones
      "ejemplos control y confirmación",
      "cómo aplicar control y confirmación",
      "casos uso control confirmación",
      "mejores prácticas control confirmación",
      
      // Expresiones coloquiales
      "eso de control y confirmación",
      "lo de confirmar acciones",
      "la parte de evitar errores",
      "eso de preguntar antes de borrar",
      "dime sobre confirmar operaciones",
      
      // Combinaciones con números
      "3. control y confirmación",
      "unidad 3 control confirmación",
      "tema 3 patrones control",
      "punto 3 control y confirmación",
      
      // Variantes en inglés
      "control and confirmation",
      "mobile control patterns",
      "confirmation patterns ux",
      "prevention user errors",
      "undo confirmation pattern",
      "what is control and confirmation?",
      
      // Búsquedas avanzadas
      "diferencia entre control y confirmación",
      "importancia confirmación en ui",
      "patrón de doble confirmación",
      "diseño de diálogos confirmación",
      "ergonomía confirmación acciones",
      "psicología confirmación usuario"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧠 Control y Confirmación: Tu Escudo Contra Errores')
            .setDescription(
              "En diseño móvil, **Control y Confirmación** son principios que protegen a los usuarios de errores accidentales. Imagina estar en una app bancaria y borrar por error una transferencia importante 💸. ¡Desastre! Estos patrones actúan como redes de seguridad:\n\n" +
              "**¿Por qué son cruciales?**\n" +
              "- Previenen pérdida de datos catastróficas\n" +
              "- Reducen la frustración del usuario\n" +
              "- Equilibran seguridad sin sacrificar usabilidad\n" +
              "- Compensan nuestras limitaciones cognitivas humanas (como el filtrado de estímulos ambientales)\n\n" +
              "Según Hoober y Berkman: \"Debemos aceptar que somos humanos y cometemos errores\". Estos patrones distribuyen la carga cognitiva usando el contexto y tecnología.\n\n" +
              "**📚 Patrones que cubriremos:**"
            )
            .addFields(
              { name: '1. Confirmación', value: 'Decisiones críticas con opciones claras'},
              { name: '2. Sign On', value: 'Acceso seguro sin complicaciones'},
              { name: '3. Exit Guard', value: 'Protección al salir de apps'},
              { name: '4. Cancel Protection', value: 'Recuperación de datos borrados'},
              { name: '5. Timeout', value: 'Seguridad en sistemas compartidos'}
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Control y Confirmación | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Confirmación\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#2D9BFF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado3_menu')
              .setPlaceholder('Elige un tema de Composición...')
              .addOptions(
              [
                { label: '1. Confirmation', value:'cyc_patron1', description:'Decisiones críticas con opciones claras'},
                { label: '2. Sign On', value:'cyc_patron2', description:'Acceso seguro sin complicaciones'},
                { label: '3. Exit Guard', value:'cyc_patron3', description:'Protección al salir de apps'},
                { label: '4. Cancel Protection', value:'cyc_patron4', description:'Recuperación de datos borrados'},
                { label: '5. Timeout', value:'cyc_patron5', description:'Seguridad en sistemas compartidos'}
              ]
            )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 4
   **********************************/
  intro_prototipado4: {
    patterns: [
      // Formas básicas y sinónimos
      "mostrar más información",
      "mostrar mas informacion",         // Sin acentos
      "revelación de información",
      "revelacion de informacion",       // Sin acentos
      "progressive disclosure",          // Término técnico en inglés
      "despliegue progresivo",           // Traducción alternativa
      
      // Preguntas naturales
      "qué es mostrar más información en UX?",
      "de qué trata la revelación de información?",
      "cómo funciona mostrar más información?",
      "podrías explicar mostrar más info?",
      "ke es mostrar mas informacion?",
      "q es revelación de info?",
      "para qué sirve mostrar más contenido?",
      
      // Errores comunes de escritura
      "mostrar mas informazión",         // Error ortográfico
      "muestar más información",         // Omisión de letra
      "mostar mas informacion",          // Omisión de letra
      "revelasión de informasión",       // Error múltiple
      "mostrar mas infomación",          // Omisión de letra (r)
      "revelacion de infomacion",        // Omisión de letra (r)
      "patrones de relevación",          // Confusión de términos
      "progresive disclosure",           // Error en inglés
      
      // Contexto UX/UI
      "patrones de revelación de información",
      "ux para mostrar más contenido",
      "diseño de información progresiva",
      "cómo revelar información gradualmente",
      "patrones de despliegue ui",
      
      // Ejemplos y aplicaciones
      "ejemplos mostrar más información",
      "cómo aplicar revelación progresiva",
      "casos uso mostrar más info",
      "mejores prácticas información progresiva",
      "patrones para contenido extenso",
      "botones 'ver más' en ux",
      
      // Expresiones coloquiales
      "eso de mostrar más información",
      "lo de revelar contenido",
      "la parte de 'ver más'",
      "eso de desplegar información",
      "dime sobre acordeones ui",
      "hablame de plegar contenido",
      
      // Combinaciones con números
      "4",                              // Búsqueda mínima
      "categoria 4",
      "tema 4 mostrar más",
      "punto 4 revelación",
      "4. mostrar más información",
      "unidad 4 revelación info",
      
      // Variantes en inglés
      "show more information pattern",
      "information disclosure ux",
      "progressive disclosure examples",
      "what is show more in ux?",
      "content disclosure patterns",
      "expandable cards design",
      "progressive disclosure en formularios",
      "lazy loading información",
      "show/hide content ux",
      "information hierarchy patterns",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔍 Mostrar Más Información: El Arte de la Revelación Progresiva')
            .setDescription(
              "En diseño móvil, **revelar información progresivamente** es clave para interfaces claras y no abrumadoras. Como un mago que revela su truco en el momento preciso, debemos mostrar información adicional solo cuando el usuario lo necesita.\n\n" +
              "**¿Por qué es crucial?**\n" +
              "- Respeta la atención limitada del usuario móvil\n" +
              "- Previene la sobrecarga cognitiva en pantallas pequeñas\n" +
              "- Mantiene el contexto visual sin cambiar de pantalla\n" +
              "- Sigue los principios de Norman: \"Proporciona un buen modelo mental y haz las cosas visibles\"\n\n" +
              "**📚 Patrones que cubriremos:**"
            )
            .addFields(
              { name: '1. Windowshade', value: 'Expansión vertical en el mismo contexto' },
              { name: '2. Pop-Up', value: 'Información modal asociada al contenido' },
              { name: '3. Hierarchical List', value: 'Navegación en estructuras jerárquicas' },
              { name: '4. Returned Results', value: 'Presentación de resultados de búsqueda' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Mostrar Más Información | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Windowshade\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#C5FF3D')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado4_menu')
              .setPlaceholder('Elige un patrón de "Mostrar Más Información"...')
              .addOptions(
                [
                  { label: '1. Windowshade', value: 'mmi_patron1', description: 'Expansión vertical en el mismo contexto' },
                  { label: '2. Pop-Up', value: 'mmi_patron2', description: 'Información modal asociada al contenido' },
                  { label: '3. Hierarchical List', value: 'mmi_patron3', description: 'Navegación en estructuras jerárquicas' },
                  { label: '4. Returned Results', value: 'mmi_patron4', description: 'Presentación de resultados de búsqueda' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 5
   **********************************/
  intro_prototipado5: {
    patterns: [
      // Términos clave y sinónimos
      "lateral access",                    // Término técnico en inglés
      "acceso lateral",                    // Traducción directa
      "navegación lateral",                // Sinónimo común
      "acceso horizontal",                 // Alternativa descriptiva
      "patrones de navegación lateral",    // Término completo
      "side navigation",                   // Término técnico inglés alternativo
      "navegación por gestos laterales",   // Especificación de interacción
      
      // Preguntas naturales
      "qué es lateral access en UX?",
      "de qué trata el acceso lateral?",
      "cómo funciona la navegación lateral?",
      "podrías explicar lateral access?",
      "ke es acceso lateral?",
      "q es navegación horizontal?",
      "para qué sirve el menú lateral?",
      
      // Errores comunes de escritura
      "lateral acess",                    // Omisión de letra (c)
      "lateral acces",                    // Omisión de letra (s)
      "acceso laterl",                    // Omisión de letra (a)
      "navegacion lateral",               // Sin acento
      "navegazión lateral",               // Error ortográfico
      "laterral access",                  // Doble letra
      "axceso lateral",                   // Error de teclado (c/x)
      "patrones de nav lateral",          // Abreviatura extrema
      
      // Contexto móvil y UX
      "patrones de acceso lateral móvil",
      "ux para navegación lateral",
      "diseño de menús laterales móvil",
      "ui para navegación horizontal",
      "gestos laterales en móviles",
      "cómo implementar lateral access",
      
      // Ejemplos y aplicaciones
      "ejemplos de lateral access",
      "cómo aplicar navegación lateral",
      "casos uso acceso lateral",
      "mejores prácticas menú lateral",
      
      // Combinaciones con números
      "categoria 5",
      "5",
      "tema 5 acceso lateral",
      "punto 5 navegación lateral",
      "5. lateral access",
      "unidad 5 patrones laterales",
      
      // Variantes en inglés
      "what is lateral access in UX?",
      "mobile side navigation patterns",
      "horizontal navigation design",
      "lateral navigation examples",
      
      // Búsquedas con errores creativos
      "laterall access",                  // Doble letra
      "navegacion latera",                // Omisión de letra
      "axeso lateral",                    // Error ortográfico
      "patrones de nave lateral",         // Abreviatura
      "acceso latera móbil",              // Omisión de letra
      "menú laterial"                     // Error de teclado
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('↔️ Lateral Access: Navegación Horizontal Inteligente')
            .setDescription(
              "En diseño móvil, **Lateral Access** es la clave para organizar contenido en el mismo nivel jerárquico sin profundizar en menús. Imagina tu escritorio lleno de papeles: en lugar de apilarlos, los ordenas en carpetas laterales con etiquetas claras 🗂️.\n\n" +
              "**¿Por qué revoluciona la UX móvil?**\n" +
              "- Mitiga las limitaciones de pantallas pequeñas (¡320x480px era común en 2011!)\n" +
              "- Reduce el \"pogo sticking\" (saltar entre niveles innecesarios)\n" +
              "- Sigue principios de wayfinding y el modelo de Norman: \"Haz las cosas visibles\"\n" +
              "- Optimiza la Ley de Fitts: objetivos grandes en espacios reducidos\n\n" +
              "**📚 Patrones clave:**"
            )
            .addFields(
              { name: '1. Tabs', value: 'Pestañas como organizadores visuales' },
              { name: '2. Peel Away', value: 'Efecto "hoja despegable" 3D' },
              { name: '3. Simulated 3D Effects', value: 'Interacción espacial' },
              { name: '4. Pagination', value: 'Navegación por páginas' },
              { name: '5. Location Within', value: 'Indicadores de posición' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Lateral Access | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Tabs\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#6E3BFF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado5_menu')
              .setPlaceholder('Elige un patrón de Lateral Access...')
              .addOptions(
                [
                  { label: '1. Tabs', value: 'la_patron1', description: 'Pestañas como organizadores visuales' },
                  { label: '2. Peel Away', value: 'la_patron2', description: 'Efecto "hoja despegable" 3D' },
                  { label: '3. Simulated 3D Effects', value: 'la_patron3', description: 'Interacción espacial' },
                  { label: '4. Pagination', value: 'la_patron4', description: 'Navegación por páginas' },
                  { label: '5. Location Within', value: 'la_patron5', description: 'Indicadores de posición' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 6
   **********************************/
  intro_prototipado6: {
    patterns: [
      // Términos clave y sinónimos
      "drilldown",                        // Término técnico en inglés
      "drill down",                       // Separado
      "navegación jerárquica",            // Traducción descriptiva
      "navegar en detalle",               // Término alternativo
      "exploración profunda",             // Sinónimo conceptual
      "patrón de profundización",         // Traducción alternativa
      "navegación en profundidad",        // Variante descriptiva
      
      // Preguntas naturales
      "qué es drilldown?",
      "de qué trata el drill down?",
      "cómo funciona la navegación jerárquica?",
      "podrías explicar drilldown?",
      "ke es drilldown?",
      "q es navegación en detalle?",
      "para qué sirve el patrón drilldown?",
      
      // Errores comunes de escritura
      "drill down",                       // Separado (no error pero variante)
      "drildown",                         // Omisión de letra (l)
      "dril down",                        // Omisión de letra (l)
      "drilldoun",                        // Error de teclado (w->u)
      "driil down",                       // Doble letra (i)
      "drilldowm",                        // Error de teclado (n->m)
      "navegacion jerarquica",            // Sin acentos
      "jerarquia de navegacion",          // Sin acentos + inversión
      
      // Contexto móvil y UX
      "patrones de navegación móvil drilldown",
      "ux para navegación jerárquica",
      "diseño de drilldown móvil",
      "ui para exploración profunda",
      "cómo implementar drilldown",
      "patrones de profundización móvil",
      
      // Ejemplos y aplicaciones
      "ejemplos de drilldown",
      "cómo aplicar navegación jerárquica",
      "casos uso drilldown",
      "mejores prácticas drilldown",
      "diseño de listas anidadas",
      "patrones para navegar detalles",
      "transiciones drilldown ui",
      
      // Combinaciones con números
      "categoria 6",
      "6",
      "punto 6 navegación jerárquica",
      "6. drilldown",
      "unidad 6 patrones drilldown",
      
      // Variantes en inglés
      "what is drilldown navigation?",
      "mobile drilldown patterns",
      "hierarchical navigation design",
      "drill down examples",
      "deep navigation patterns",
      "progressive disclosure navigation",
      
      // Búsquedas avanzadas
      "diferencia entre drilldown y breadcrumbs",
      "importancia drilldown en móviles",
      "patrón de listas anidadas",
      "diseño de transiciones drilldown",
      "ergonomía navegación jerárquica",
      "psicología exploración progresiva",
      
      // Patrones específicos
      "iOS drilldown navigation",
      "Android hierarchical navigation",
      "gestos para drilldown",
      "back navigation en drilldown",
      "design for category-subcategory",
      "e-commerce navigation patterns",
      
      // Tendencias actuales
      "drilldown en apps complejas",
      "navegación jerárquica en tabletas",
      "animaciones drilldown modernas",
      "accesibilidad en drilldown",
      "voice navigation for drilldown",
      
      // Búsquedas con errores creativos
      "drilldow",                         // Omisión final
      "dril down",                        // Omisión de letra
      "driilldown",                       // Doble letra
      "jerarqia navegacion",              // Omisión de letra
      "navegacion en detalle",            // Sin acento
      "categoria 6 drilldow"              // Combinación con error
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Drilldown/Navegar en detalle: Acceso Jerárquico en Interfaces')
            .setDescription(
              "¡Bienvenido al núcleo de la navegación móvil! 🚀 **Drilldown** es el patrón que permite a los usuarios explorar información jerárquica, como pasar de una vista general a detalles específicos sin perder contexto.\n\n" +
              "**¿Por qué es crucial?**\n" +
              "En pantallas pequeñas, cada píxel cuenta. El drilldown optimiza el espacio mostrando solo lo esencial inicialmente, y revela más contenido bajo demanda. Según Hoober y Berkman, esto reduce carga cognitiva y evita que el usuario se sienta abrumado.\n\n" +
              "**Patrones clave que veremos:**"
            )
            .addFields(
              { name: '1. Link', value: 'Acceso directo a contenido relacionado' },
              { name: '2. Button', value: 'Ejecuta acciones inmediatas' },
              { name: '3. Indicator', value: 'Señales visuales con icono + texto' },
              { name: '4. Icon', value: 'Acceso rápido con elementos gráficos' },
              { name: '5. Stack of Items', value: '"Pilas" de contenido desplegable' },
              { name: '6. Annotation', value: 'Detalles contextuales sobre datos' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Navegar en detalle | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Link\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#00E3E3')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado6_menu')
              .setPlaceholder('Elige un patrón de Drilldown...')
              .addOptions(
                [
                  { label: '1. Link', value: 'drilldown_patron1', description: 'Acceso directo a contenido relacionado' },
                  { label: '2. Button', value: 'drilldown_patron2', description: 'Ejecuta acciones inmediatas' },
                  { label: '3. Indicator', value: 'drilldown_patron3', description: 'Señales visuales con icono + texto' },
                  { label: '4. Icon', value: 'drilldown_patron4', description: 'Acceso rápido con elementos gráficos' },
                  { label: '5. Stack of Items', value: 'drilldown_patron5', description: '"Pilas" de contenido desplegable' },
                  { label: '6. Annotation', value: 'drilldown_patron6', description: 'Detalles contextuales sobre datos' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 7
   **********************************/
  intro_prototipado7: {
    patterns: [
      // Términos clave y sinónimos
      "etiquetas e indicadores",          // Forma canónica
      "etiquetas  e indicadores",         // Variante de conjunción
      "labels and indicators",            // Término en inglés
      "etiquetas y indicadores",          // Variante de conjunción
      "tags e indicadores",               // Sinónimo común
      "badges y etiquetas",               // Término relacionado
      "elementos de información visual",  // Descripción conceptual
      "marcadores visuales",              // Alternativa descriptiva
      "señales ui",                       // Abreviatura técnica
      "elementos indicadores",            // Variante
      
      // Preguntas naturales
      "qué son etiquetas e indicadores?",
      "de qué trata labels and indicators?",
      "cómo funcionan los indicadores visuales?",
      "podrías explicar etiquetas ui?",
      "ke son tags e indicadores?",
      "q es badges y etiquetas?",
      "para qué sirven los marcadores visuales?",
      
      // Errores comunes de escritura
      "etiquetas e indicdores",           // Omisión de letra (a)
      "etiquetas y indicdores",           // Omisión de letra (a)
      "labels and indicadors",            // Omisión de letra (e)
      "etiquetas e indicadores",          // Error de conjunción (e vs y)
      "etiketas e indicadores",           // Error ortográfico (q->k)
      "indicadores y etiqetas",           // Inversión + error (u->e)
      "tags y indicdores",                // Omisión de letra (a)
      "badges et indicadores",            // Conjunción francesa
      
      // Contexto UI/UX
      "elementos ui informativos",
      "diseño de etiquetas móviles",
      "patrones para indicadores visuales",
      "ux para información contextual",
      "cómo diseñar labels efectivos",
      "mejores prácticas para badges",
      "sistema de etiquetado ui",
      
      // Ejemplos y aplicaciones
      "ejemplos de etiquetas ui",
      "cómo usar indicadores visuales",
      "casos uso etiquetas e indicadores",
      "diseño de badges móviles",
      "patrones para notificaciones visuales",
      "iconos indicadores en interfaces",
      "etiquetas de estado en ui",
      
      // Términos relacionados
      "status indicators",                // Término técnico inglés
      "ui badges",                        // Combinación técnica
      "etiquetas de estado",              // Tipo específico
      "notification badges",              // Caso común
      "sistema de iconografía",           // Relacionado
      "información contextual ui",        // Propósito
      "tooltips básicos",                 // Elemento similar
      
      // Expresiones coloquiales
      "eso de los puntitos rojos",
      "lo de las etiquetas pequeñas",
      "la parte de los números en íconos",
      "eso de los badges de notificación",
      "dime sobre etiquetas informativas",
      "hablame de indicadores visuales",
      "esas cositas que muestran cantidad",
      
      // Combinaciones con números
      "categoria 7",
      "7",
      "tema 7 etiquetas",
      "punto 7 indicadores visuales",
      "7. labels and indicators",
      "unidad 7 elementos informativos",
      
      // Variantes en inglés
      "what are labels and indicators?",
      "ui tags design",
      "visual indicators ux",
      "badge design patterns",
      "status tags examples",
      "information cues in ui",
      
      // Búsquedas avanzadas
      "diferencia entre etiquetas y badges",
      "importancia indicadores visuales",
      "patrón de notificaciones con badges",
      "diseño de etiquetas accesibles",
      "ergonomía información contextual",
      "psicología de indicadores visuales",
      
      // Patrones específicos
      "notification badge design",
      "status indicator colors",
      "tag system in design",
      "mobile badge placement",
      "icon labeling best practices",
      "progress indicators ui",
      
      // Tendencias actuales
      "indicadores minimalistas",
      "etiquetas animadas",
      "badges en dark mode",
      "indicadores de accesibilidad",
      "sistema de etiquetado inclusivo",
      "indicadores para voz",
      
      // Búsquedas con errores creativos
      "etiquetas e indicdors",            // Omisión de letra (e)
      "labels and indikators",            // Error ortográfico (c->k)
      "categoria 7 etiquetas",            // Combinación básica
      "badgets y etiquetas",              // Error de teclado (g->t)
      "indicadores visuales movil",       // Omisión de letra (e)
      "etiketas e indikadores",           // Varios errores
      "labels & indicators"

    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📋 Labels & Indicators')
            .setDescription(
              "¡La comunicación visual es tu superpoder! ✨ En interfaces, **Labels & Indicators** son elementos esenciales que guían al usuario en entornos impredecibles.\n"+
              "Como relata Hoober: \"En Australia descubrí que un formato de fecha ambiguo □□-□□-□□□ puede confundir hasta al viajero más experto\".\n\n" +
              "**¿Por qué son vitales?**\n" +
              "Móviles se usan en contextos caóticos: luz solar brillante, movimiento constante, distracciones. Estos patrones reducen errores mediante:\n" +
              "- 🎯 Información precisa y culturalmente relevante\n" +
              "- ⚡ Comunicación glanceable (de un vistazo)\n" +
              "- 🛡️ Prevención de malentendidos en datos críticos\n\n" +
              "**Patrones clave:**"
            )
            .addFields(
              { name: '1. Ordered Data', value: 'Formateo inteligente de información' },
              { name: '2. Tooltip', value: 'Ayuda contextual puntual' },
              { name: '3. Avatar', value: 'Representación visual de personas' },
              { name: '4. Wait Indicator', value: 'Comunicación de procesos en curso' },
              { name: '5. Reload, Synch, Stop', value: 'Control de operaciones remotas' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Etiquetas e indicadores | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Ordered Data\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#FF3DCE')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado7_menu')
              .setPlaceholder('Elige un patrón de Labels & Indicators...')
              .addOptions(
                [
                  { label: '1. Ordered Data', value: 'LIndicators_patron1', description: 'Formateo inteligente de información' },
                  { label: '2. Tooltip', value: 'LIndicators_patron2', description: 'Ayuda contextual puntual' },
                  { label: '3. Avatar', value: 'LIndicators_patron3', description: 'Representación visual de personas' },
                  { label: '4. Wait Indicator', value: 'LIndicators_patron4', description: 'Comunicación de procesos en curso' },
                  { label: '5. Reload, Synch, Stop', value: 'LIndicators_patron5', description: 'Control de operaciones remotas' }
                ]
              )
          )
        ]
      };
    }
  },
  
  /*********************************
   *  CATEGORIA 8
   **********************************/
  intro_prototipado8: {
    patterns: [
      // Términos clave en español
      "gestión controlada de información",
      "gestion controlada de informacion",  // Sin acentos
      "controles de información",
      "controles de informacion",           // Sin acentos
      "manejo controlado de información",   // Sinónimo
      "administración de información",      // Variante
      "control informativo",                // Término relacionado
      
      // Términos en inglés
      "information controls",
      "controlled information management",
      "information management controls",
      "data governance",                   // Concepto relacionado
      "info controls",                     // Abreviatura
      
      // Contexto específico (capítulo 8)
      "categoría 8",
      "categooria 8",                  // Sin acentos
      
      // Preguntas naturales
      "qué es gestión controlada de información?",
      "de qué tratan los controles de información?",
      "cómo funciona information controls?",
      "podrías explicar el capítulo 8?",
      "ke es gestión controlada?",
      "q es information controls?",
      "para qué sirven los controles informativos?",
      "necesito guía sobre gestión información",
      
      // Errores comunes de escritura
      "gestón controlada de información",   // Omisión de letra (i)
      "gestión controlada de informasión",  // Error ortográfico
      "control de informacion",             // Singular vs plural
      "controles de infomación",            // Omisión de letra (r)
      "gestion controlada de imformación",  // Error de teclado (n->m)
      "capitulo 8 mobil",                  // Error ortográfico (ó->o, í->i)
      "information controles",              // Mezcla inglés-español
      "info controls",                // Híbrido
      
      // Expresiones coloquiales
      "eso de controlar la información",
      "lo de gestionar datos",
      
      // Combinaciones con números
      "categoria 8",                       // Asumiendo secuencia
      "8",
      "punto 8 gestión",
      "8. information controls",
      "8. gestión controlada de información",
      "unidad 8 info controls",
      
      // Búsquedas con errores creativos
      "gestón controlada de informacion",   // Múltiples errores
      "control de infomacion",        // Omisiones y sin acento
      "capitulo 8 gestion informativa",     // Error gramatical
      "information controles",         // Híbrido con errores
      "gestion controlada de informasión",  // Error ortográfico
      "controles de informazion"            // Error de teclado (c->z)
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎯 Information Controls: Dominando Datos')
            .setDescription(
              "¿Alguna vez te perdiste en un centro comercial digital? 🏬 La familia Weiler del libro casi lo logra... hasta que encontraron controles que transformaron frustración en magia. **Information Controls** son tus herramientas para navegar grandes conjuntos de datos en pantallas pequeñas.\n\n" +
              "**¿Por qué revolucionan la UX móvil?**\n" +
              "Como dice Hoober: \"Sin controles adecuados, la información abruma\". Estos patrones:\n" +
              "- ✨ Transforman búsquedas tediosas en experiencias fluidas\n" +
              "- 🔍 Permiten encontrar agujas en pajares digitales\n" +
              "- 📱 Optimizan espacio en pantallas limitadas\n\n" +
              "**Patrones clave:**"
            )
            .addFields(
              { name: '1. Zoom & Scale', value: 'Controla niveles de detalle' },
              { name: '2. Location Jump', value: 'Salto rápido en listas largas' },
              { name: '3. Search Within', value: 'Búsqueda contextual en datos existentes' },
              { name: '4. Sort & Filter', value: 'Exploración mediante atributos' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Gestión controlada de información | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Zoom & Scale\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#5D2E8C')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado8_menu')
              .setPlaceholder('Elige un patrón de Information Controls...')
              .addOptions(
                [
                  { label: '1. Zoom & Scale', value: 'infocontrols_patron1', description: 'Controla niveles de detalle' },
                  { label: '2. Location Jump', value: 'infocontrols_patron2', description: 'Salto rápido en listas largas' },
                  { label: '3. Search Within', value: 'infocontrols_patron3', description: 'Búsqueda contextual en datos existentes' },
                  { label: '4. Sort & Filter', value: 'infocontrols_patron4', description: 'Exploración mediante atributos' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 9
   **********************************/
  intro_prototipado9: {
    patterns: [
      // Términos clave y sinónimos
      "ingreso de texto y caracteres",     // Forma canónica
      "text and character input",          // Término en inglés
      "entrada de texto",                  // Forma simplificada
      "captura de texto",                  // Sinónimo regional
      "ingreso de caracteres",             // Variante
      "input de texto móvil",              // Término técnico + contexto
      "escritura en interfaces",           // Descripción funcional
      "teclados virtuales",                // Elemento clave
      
      // Preguntas naturales
      "qué es la entrada de texto en interfaces?",
      "de qué trata el ingreso de caracteres?",
      "cómo funciona el input de texto?",
      "podrías explicar text and character input?",
      "ke es ingreso de texto?",
      "q es captura de caracteres?",
      "para qué sirven los teclados virtuales?",
      "necesito guía sobre input de texto",
      "dime sobre entrada de texto",
      "cómo mejorar la entrada de texto?",
      
      // Errores comunes de escritura
      "ingreso de texto y caracteres",     // Original sin tilde
      "ingreso de texto y carácteres",     // Error de acentuación
      "text and character imput",          // Error común (n->m)
      "entrada de testo",                  // Error de teclado (x->s)
      "captura de carateres",              // Omisión de letra (c)
      "imput de texto",                    // Error común (n->m)
      "ingreso de caracter",               // Singular
      "teclados virtules",                 // Error de teclado (a->u)
      "escritura en intefaces",            // Omisión de letra (r)
      
      // Contexto móvil y UX
      "diseño de campos de texto móviles",
      "ux para ingreso de texto",
      "patrones de input móvil",
      "cómo diseñar inputs de texto",
      "teclados predictivos en ux",
      
      // Ejemplos y aplicaciones
      "ejemplos de input de texto",
      "cómo implementar campos de texto",
      "casos uso ingreso de caracteres",
      "validación de texto en interfaces",
      "autocompletado en móviles",
      
      // Términos relacionados
      "formularios móviles",               // Contexto común
      "keyboard design",                   // Término técnico
      "predictive text",                   // Función relacionada
      "corrección automática",             // Característica clave
      "input masks",                       // Técnica avanzada
      "gestión de errores en texto",       // Aspecto importante
      "diseño de text fields",             // Componente específico
      
      // Combinaciones con números
      "categoria 9",
      "9",
      "tema 9 ingreso texto",
      "punto 9 entrada caracteres",
      "9. text input",
      "unidad 9 input texto",
      
      // Variantes en inglés
      "what is text input in mobile ui?",
      "character input design",
      "mobile keyboard ux",
      "text entry best practices",
      "virtual keyboard patterns",
      "form design for mobile",
      
      // Búsquedas avanzadas
      "diferencia entre input y textarea",
      "importancia autocompletado en móviles",
      "patrón de corrección automática",
      "diseño de teclados contextuales",
      "ergonomía escritura móvil",
      "psicología ingreso de texto",
      
      // Patrones específicos
      "floating labels design",
      "input validation ux",
      "password field patterns",
      "search input design",
      "multiline text input",
      "numeric keypad design",
      
      // Búsquedas con errores creativos
      "ingreso de texto y caracter",       // Singular
      "text and caracter input",           // Error ortográfico
      "entrada de testo movil",            // Error de teclado
      "captura de carácteres",             // Error de acentuación
      "imput de texto en mobiles",         // Error doble
      "teclado virtual diseño"             // Combinación
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🖊️ Dominando la Entrada de Texto')
            .setDescription(
              "En el diseño de interfaces, la **entrada de texto y caracteres** es uno de los desafíos más críticos. Los usuarios tienen habilidades diversas y usan dispositivos en contextos variables: desde escribir con guientes hasta enviar mensajes rápidos en movimiento.\n\n" +
              "**¿Por qué es crucial?**\n" +
              "- Representa una de las interacciones más frecuentes\n" +
              "- Los errores frustran a los usuarios y abandonan tareas\n" +
              "- Diferentes culturas y dispositivos requieren soluciones flexibles\n\n" +
              "**Patrones esenciales que exploraremos:**"
            )
            .addFields(
              { name: '1. Teclados y Teclados Numéricos', value: 'Fundamentos de entrada física/virtual' },
              { name: '2. Entrada con Lápiz', value: 'Alternativa natural para escritura manual' },
              { name: '3. Cambiadores de Modo', value: 'Amplían funcionalidades sin ocupar espacio' },
              { name: '4. Indicador de Método de Entrada', value: 'Comunicación clara del modo activo' },
              { name: '5. Autocompletado y Predicción', value: 'Asistencia inteligente para reducir esfuerzo' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Ingreso de texto y caracteres | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Teclados y Teclados Numéricos\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#0078FF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado9_menu')
              .setPlaceholder('Elige un patrón de Entrada de Texto...')
              .addOptions(
                [
                  { label: '1. Teclados y Teclados Numéricos', value: 'tandcinput_patron1', description: 'Fundamentos de entrada física/virtual' },
                  { label: '2. Entrada con Lápiz', value: 'tandcinput_patron2', description: 'Alternativa natural para escritura manual' },
                  { label: '3. Cambiadores de Modo', value: 'tandcinput_patron3', description: 'Amplían funcionalidades sin ocupar espacio' },
                  { label: '4. Indicador de Método de Entrada', value: 'tandcinput_patron4', description: 'Comunicación clara del modo activo' },
                  { label: '5. Autocompletado y Predicción', value: 'tandcinput_patron5', description: 'Asistencia inteligente para reducir esfuerzo' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 10
   **********************************/
  intro_prototipado10: {
    patterns: [
      // Términos clave y sinónimos
      "controles interactivos",            // Forma canónica
      "interactive controls",              // Término en inglés
      "elementos interactivos",            // Sinónimo común
      "componentes táctiles",              // Enfoque móvil
      "controles ui",                      // Abreviatura técnica
      "widgets interactivos",              // Término técnico
      "patrones de interacción",           // Concepto relacionado
      "diseño de controles",               // Perspectiva de diseño
      
      // Preguntas naturales
      "qué son los controles interactivos?",
      "de qué trata interactive controls?",
      "cómo funcionan los elementos interactivos?",
      "podrías explicar controles?",
      "ke son componentes táctiles?",
      "para qué sirven los controles ui?",
      "introducción a controles",
      
      // Errores comunes de escritura
      "controles interactivos",            // Original sin tilde
      "controles interactibos",            // Error de teclado (v->b)
      "interactive controles",             // Mezcla idiomas
      "componentes tactiles",              // Sin acento
      "controles UI",                      // Mayúsculas
      "widgets interativos",               // Omisión de letra (c)
      "controlas interactivos",            // Error de teclado (e->a)
      
      // Contexto móvil y UX
      "diseño de controles táctiles",
      "ux para elementos interactivos",
      "mejores prácticas controles",
      "ergonomía controles interactivos",
      
      // Ejemplos y aplicaciones
      "ejemplos de controles interactivos",
      "casos uso controles",
      "lo de deslizar controles",
      "la parte de los interruptores",
      "eso de los controles que responden",
      "dime sobre elementos que se tocan",
      "hablame de controles táctiles",
      "esas cosas que haces clic en la app",
      
      // Combinaciones con números
      "categoria 10",
      "10",
      "tema 10 controles",
      "punto 10 elementos interactivos",
      "10. interactive controls",
      "unidad 10 patrones interactivos",
      
      // Variantes en inglés
      "what are interactive controls?",
      "mobile interaction patterns",
      "touch controls design",
      "ui components best practices",
      "interactive widgets examples",
      "mobile control design",
      
      // Búsquedas avanzadas
      "diferencia entre gestos y controles",
      "importancia feedback en controles",
      "patrón de steppers móviles",
      "diseño de controles accesibles",
      "psicología interacción táctil",
      "evolución controles móviles",
      
      // Patrones específicos
      "floating action button design",
      "toggle switch ux",
      "slider control best practices",
      "radio button vs checkbox",
      "segmented control ios",
      "bottom navigation patterns",
      
      // Tendencias actuales
      "controles neumórficos",
      "microinteracciones en controles",
      "controles de voz interactivos",
      "dark mode para controles",
      "controles hápticos avanzados",
      "interacción sin toque físico",
      
      // Búsquedas con errores creativos
      "controles inter-actibos",           // Múltiples errores
      "interactivos controlas",            // Inversión
      "categoria 10 controles",            // Combinación básica
      "elementos interativos",             // Omisión de letra
      "widges interactivos",               // Omisión de letra
      "controles tactiles mobiles"         // Sin acento + error
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🚀 Controles Interactivos: Tu Kit de Herramientas')
            .setDescription(
              "Los **Controles Interactivos Generales** son componentes fundamentales que permiten a los usuarios realizar acciones en interfaces. Son como los \"bloques Lego\" de la experiencia digital: cada uno tiene una función específica y su uso adecuado determina si la interacción será fluida o frustrante.\n\n" +
              "**¿Por qué son cruciales?**\n" +
              "En pantallas pequeñas, cada control debe justificar su existencia. Un diseño efectivo:\n" +
              "✅ Reduce la carga cognitiva\n" +
              "✅ Minimiza errores de toque\n" +
              "✅ Acelera las tareas cotidianas\n\n" +
              "**Patrones que exploraremos:**"
            )
            .addFields(
              { name: 'Directional Entry', value: 'Componentes clave para ejecutar acciones' },
              { name: 'Press-and-Hold', value: 'Espacios para ingresar datos' },
              { name: 'Focus & Cursors', value: 'Elección de una opción entre varias' },
              { name: 'Other Hardware Key', value: 'Selección de múltiples opciones simultáneamente' },
              { name: 'Accesskeys', value: 'Alternancia entre dos estados' },
              { name: 'Dialer', value: 'Selección de un valor dentro de un rango' },
              { name: 'On-Screen Gestures', value: 'Elección de fechas y horas específicas' },
              { name: 'Kinesthetic Gestures', value: 'Opciones que aparecen según el contexto' },
              { name: 'Remote Gestures', value: 'Interacciones basadas en movimientos' }
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles interactivos | Selecciona una subcategoria:\n➡️ @DesAIgn Sensei Botones Acciónales\n⬅️@DesAIgn Sensei Menú Prototipado' }
            )
            .setColor('#F8A78C')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado10_menu')
              .setPlaceholder('Elige un patrón de Controles Interactivos...')
              .addOptions(
                [
                  { label: 'Directional Entry', value: 'genintercontr_patron1', description: 'Componentes clave para ejecutar acciones' },
                  { label: 'Press-and-Hold', value: 'genintercontr_patron2', description: 'Espacios para ingresar datos' },
                  { label: 'Focus & Cursors', value: 'genintercontr_patron3', description: 'Elección de una opción entre varias' },
                  { label: 'Other Hardware Key', value: 'genintercontr_patron4', description: 'Selección de múltiples opciones simultáneamente' },
                  { label: 'Accesskeys', value: 'genintercontr_patron5', description: 'Alternancia entre dos estados' },
                  { label: 'Dialer', value: 'genintercontr_patron6', description: 'Selección de un valor dentro de un rango' },
                  { label: 'On-Screen Gestures', value: 'genintercontr_patron7', description: 'Elección de fechas y horas específicas' },
                  { label: 'Kinesthetic Gestures', value: 'genintercontr_patron8', description: 'Opciones que aparecen según el contexto' },
                  { label: 'Remote Gestures', value: 'genintercontr_patron9', description: 'Interacciones basadas en movimientos' }
                  
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 11
   **********************************/
  intro_prototipado11: {
    patterns: [
      // Términos clave bilingües
      "input and selection",               // Término inglés original
      "entrada y selección",               // Término español
      "input y selection",                 // Híbrido
      "entrada and selección",             // Híbrido alternativo
      
      // Variaciones en español
      "entrada y seleccion",               // Sin acento
      "entrad y selección",                // Omisión de letra
      "entrada selección",                 // Sin conjunción
      "captura y selección",               // Sinónimo regional
      "ingreso y elección",                // Variante semántica
      "datos y opciones",                  // Descripción funcional
      "formularios móviles",               // Contexto común
      
      // Variaciones en inglés
      "input & selection",                 // Con símbolo
      "imput and selection",               // Error común (n->m)
      "input and selección",               // Híbrido
      "data entry and choice",             // Sinónimo descriptivo
      "text input and picks",              // Término coloquial
      "mobile form inputs",                // Contexto específico
      
      // Preguntas naturales
      "qué es input and selection?",
      "de qué trata entrada y selección?",
      "cómo funcionan los formularios móviles?",
      "podrías explicar input y selección?",
      "ke es entrada y seleccion?",
      "q es captura y elección?",
      "para qué sirve el diseño de formularios?",
      "necesito guía sobre selección móvil",
      
      // Errores comunes de escritura
      "imput and selection",               // Error común (n->m)
      "entrada y slección",                // Omisión de letra (e)
      "input and selecion",                // Omisión de letra (c)
      "entrad y selecion",                 // Múltiples omisiones
      "inpunt and selection",              // Error de teclado (t->u)
      "entrada y selecsión",               // Error ortográfico
      "input & selección",                 // Símbolo híbrido
      
      // Contexto específico
      "diseño de campos de entrada",
      "patrones para selección móvil",
      "ux para formularios",
      "mejores prácticas input móvil",
      "selección en dispositivos pequeños",
      "componentes de selección ui",
      "accesibilidad en formularios",
      
      // Ejemplos concretos
      "campos de texto y selectores",
      "diseño de dropdowns móviles",
      "radio buttons y checkboxes",
      "sliders para selección",
      "toggle switches en formularios",
      "picker de fechas móvil",
      "búsqueda y filtrado",
      
      // Términos relacionados
      "form design ux",                    // Ámbito general
      "text fields and pickers",           // Componentes específicos
      "selection controls material",       // Guía de diseño
      "mobile input patterns",             // Categoría de patrones
      "formularios accesibles",            // Enfoque importante
      "ergonomía de entrada",              // Factor humano
      
      // Expresiones coloquiales
      "eso de llenar formularios",
      "la parte de escribir y seleccionar",
      "eso de los menús desplegables",
      "dime sobre campos de formulario",
      "hablame de seleccionar en móviles",
      "esas pantallas para ingresar datos",
      
      // Combinaciones con números (si aplica)
      "categoria 11",                     // Asumiendo secuencia numérica
      "tema 11 entrada",
      "punto 11 selección",
      "11. input and selection",
      "evolución controles entrada",
      // Búsquedas con errores creativos
      "imput and selecion",                // Errores múltiples
      "entrad y slección",                 // Omisiones
      "input & selecion",                  // Híbrido con error
      "datos y opcione",                   // Singular
      "formularios mobiles"                // Sin tilde
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⌨️ Input & Selection: Domina la Entrada Móvil')
            .setDescription(
              "**Input & Selection** son los cimientos de la interacción donde los usuarios crean, eligen y controlan. En pantallas de todos los tamaños, cada toque o clic cuenta y los errores cuestan tiempo y paciencia.\n\n" +
              "**¿Por qué es crucial?**\n" +
              "El 40% de las tareas involucran entrada de datos. Un diseño pobre:\n" +
              "❌ Aumenta errores de escritura\n" +
              "❌ Frustra con correcciones tediosas\n" +
              "❌ Abandona procesos completos\n\n" +
              "**Patrones esenciales que exploraremos:**"
            )
            .addFields(
              { name: 'Input Areas', value: 'Campos de Entrada' },
              { name: 'Form Selections', value: 'Selecciones en Formularios' },
              { name: 'Mechanical Style Controls', value: 'Controles Mecánicos' },
              { name: 'Clear Entry', value: 'Borrado Inteligente' }
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Input & Selection|\n➡️ @DesAIgn Sensei Input Areas\n⬅️@DesAIgn Sensei Prototipado\n⬅️⬅️@DesAIgn Sensei Menú principal'}
            )
            .setColor('#0047FF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado11_menu')
              .setPlaceholder('Elige un patrón de Input & Selection...')
              .addOptions(
                [
                  { label: 'Input Areas', value: 'inselec_patron1', description: 'Campos de Entrada' },
                  { label: 'Form Selections', value: 'inselec_patron2', description: 'Selecciones en Formularios' },
                  { label: 'Mechanical Style Controls', value: 'inselec_patron3', description: 'Controles Mecánicos' },
                  { label: 'Clear Entry', value: 'inselec_patron4', description: 'Borrado Inteligente' }
                ]
              )
          )
        ]
      };
    }
  },
  
  /*********************************
   *  CATEGORIA 12
   **********************************/
  intro_prototipado12: {
    patterns: [
      // Términos clave y sinónimos
      "audio y vibración",
      "audio y vibracion",                // Sin acento
      "sonido y vibración",               // Sinónimo común
      "retroalimentación sensorial",      // Descripción conceptual
      "vibración y sonido",               // Inversión
      
      // Preguntas naturales
      "qué es audio y vibración en UX?",
      "podrías explicar sonido y vibración?",
      "ke es háptica y audio?",
      "q es vibración?",
      
      // Errores comunes de escritura
      "audio y vibracion",                // Sin tilde
      "audo y vibración",                 // Omisión de letra (i)
      "audio y vibrasión",                // Error ortográfico
      "sonido y vibracion",               // Sin tilde
      "retroalimentación sensoral",       // Omisión de letra (i)
      "vibración y sonio",                // Omisión de letra (d)
      
      // Ejemplos y aplicaciones
      "ejemplos de feedback háptico",
      "cómo diseñar vibraciones efectivas",
      "sonidos para notificaciones",
      "patrones para alertas táctiles",
      "sistemas de alerta multisensorial",
      "vibración al tocar botones",
      "feedback auditivo en apps",
      
      // Términos relacionados
      "tactile alerts",                   // Alertas táctiles
      "system sounds",                    // Sonidos del sistema
      "notification design",              // Diseño de notificaciones
      "vibration patterns",               // Patrones de vibración
      "sound cues in ui",                 // Señales sonoras
      
      // Expresiones coloquiales
      "eso de las vibraciones del celular",
      "lo de los soniditos de las apps",
      "la parte que hace ruido y vibra",
      "eso de las alertas que sientes",
      "dime sobre el zumbido del móvil",
      "hablame de las vibraciones al tocar",
      "esas sensaciones táctiles en apps",
      
      // Combinaciones con números (si aplica)
      "categoria 12",
      "12",
      "tema 12 feedback",
      "punto 12 retroalimentación",
      "12. audio y vibración",
      
      // Variantes en inglés
      "audio and vibration",
      "mobile vibration ux",

      // Búsquedas con errores creativos
      "audio y vibracion",                // Sin tilde
      "audo y vibrasión",                 // Múltiples errores
      "sonido y vibracion",               // Sin tilde
      "retroalimentacion sensorial",      // Sin tilde
      "vibración y sonio"                 // Omisión de letra (d)
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎧 Audio y Vibración en Interfaces')
            .setDescription(
              '¿Alguna vez te has preguntado cómo los dispositivos nos atrapan sin que los miremos? Aquí es donde el audio y la vibración, o la "háptica", entran en juego. No se trata solo de hacer ruido, ¡sino de crear una experiencia sensorial completa y efectiva para el usuario! \n\n' +
              '**¿Por qué es crucial?** 🤔\n' +
              'Imagina que tu usuario está en un entorno ruidoso, conduciendo, o simplemente tiene el teléfono en el bolsillo. En estas situaciones, las señales visuales no son suficientes. El audio y la vibración actúan como superpoderes que permiten a la interfaz comunicarse contigo incluso cuando no la miras. Refuerzan la comprensión, dirigen la atención hacia acciones importantes y son vitales para la accesibilidad, ¡especialmente para usuarios con visión limitada! \n\n' +
              'Este capítulo te guiará a través de los patrones clave para dominar estos elementos. Aquí tienes un vistazo de lo que cubriremos:\n\n'
            )
            .addFields(
              {
                name: '**Tonos**',
                value: 'La forma en que los sonidos no verbales nos dan feedback o alertas.',
                inline: false
              },
              {
                name: '**Entrada de Voz**',
                value: 'Cuando hablas con tu dispositivo para controlarlo o escribir.',
                inline: false
              },
              {
                name: '**Lectura de Voz**',
                value: 'Cuando tu dispositivo te lee el contenido de la pantalla.',
                inline: false
              },
              {
                name: '**Notificaciones de Voz**',
                value: 'Alertas y recordatorios que escuchas sin mirar.',
                inline: false
              },
              {
                name: '**Vibración**',
                value: 'La magia de la vibración para enfatizar interacciones.',
                inline: false
              }
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Audio y Vibración|\n➡️ @DesAIgn Sensei Tonos\n⬅️@DesAIgn Sensei Prototipado\n⬅️⬅️@DesAIgn Sensei Menú principal'}
            )
            .setColor('#A83DFF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado12_menu')
              .setPlaceholder('Elige un patrón de Audio y Vibración...')
              .addOptions(
                [
                  { label: 'Tonos', value: 'audiovibration_patron1', description: 'La forma en que los sonidos no verbales nos dan feedback o alertas.' },
                  { label: 'Entrada de Voz', value: 'audiovibration_patron2', description: 'Cuando hablas con tu dispositivo para controlarlo o escribir.' },
                  { label: 'Lectura de Voz', value: 'audiovibration_patron3', description: 'Cuando tu dispositivo te lee el contenido de la pantalla.' },
                  { label: 'Notificaciones de Voz', value: 'audiovibration_patron4', description: 'Alertas y recordatorios que escuchas sin mirar.' },
                  { label: 'Vibración', value: 'audiovibration_patron5', description: 'La magia de la vibración para enfatizar interacciones.' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 13
   **********************************/
  intro_prototipado13: {
    patterns: [
      // Combinaciones básicas en español
      "pantallas y luces",
      "pantallas y sensores",
      "luces y sensores",
      "pantallas, luces y sensores",
      "pantallas luces sensores",          // Sin comas
      "pantallas + luces + sensores",      // Con símbolos
      
      // Variaciones con errores
      "pantallas y luces",                 // Original
      "pantallas y luses",                 // Error de teclado (c->s)
      "pantallas y sensores",              // Original
      "pantallas y censores",              // Error ortográfico (s->c)
      "luces y sensores",                  // Original
      "luces y censores",                  // Error ortográfico
      "pantallas luces y sensores",        // Sin coma
      "pantallas, luces y censores",       // Error múltiple
      
      // Términos en inglés y mezclas
      "screens, lights, and sensors",      // Forma canónica inglés
      "screens lights sensors",            // Sin comas
      "pantallas, lights, y sensores",     // Híbrido
      "screens, luces, and sensores",      // Híbrido
      "displays, lights, sensors",         // Sinónimo
      
      // Preguntas naturales
      "qué son pantallas, luces y sensores en prototipado?",
      "de qué trata screens, lights, and sensors?",
      "cómo funcionan pantallas y sensores?",
      "podrías explicar luces y sensores?",
      "ke es pantallas y luces?",
      "q es screens and sensors?",
      "para qué sirven estos componentes?",
      "háblame de screens, lights, and sensors",
      "Importancia de las pantallas, luces y sensores",
      
      // Expresiones coloquiales
      "eso de las pantallas y sensores",
      "lo de las luces del dispositivo",
      "la parte de los sensores móviles",
      "dime sobre las pantallas adaptativas",
      "hablame de los sensores y luces",
      "esas cosas que miden la luz",
      
      // Números y categorías
      "categoria 13",
      "13",
      "tema 13 componentes",
      "punto 13 pantallas",
      "13. screens lights sensors",
      "unidad 13 hardware ui",
      
      // Errores creativos
      "pantallas y luces",                 // Original
      "pantallas y luces",                 // Original
      "pantallas y luses",                 // Error (c->s)
      "pantallas y sensores",              // Original
      "pantallas y zensores",              // Error (s->z)
      "luces y sensores",                  // Original
      "luces y censores",                  // Error (s->c)
      "pantallas luces sensores",          // Sin comas
      "pantallas, luces y censores",       // Error múltiple
      "screems, lights, sensors",          // Error inglés (n->m)
      "pantallas, luces y sensore",        // Singular
      
      // Patrones y aplicaciones
      "Patrones de pantallas, luces y sensores",
      "ui para sensores",
      "integración sensores en ui",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('¡Explora el Corazón Sensorial de tu Interfaz Móvil: Pantallas, Luces y Sensores! 💡📱🌍')
            .setDescription(
              'En el mundo del diseño móvil, la pantalla, las luces indicadoras y los sensores son los elementos clave que dan vida a la interacción. Son mucho más que componentes; son la ventana principal a través de la cual los usuarios perciben, entienden y se conectan con tu aplicación y el dispositivo.\n\n' +
              '**¿Por qué son tan importantes?** 🤔\n' +
              'La pantalla es el lienzo donde ocurre toda la magia, y hasta la más mínima degradación puede arruinar la experiencia. Las luces, aunque pequeñas, ofrecen información crucial de un vistazo, sin necesidad de encender la pantalla. Y los sensores, ¡ah, los sensores!, son el cerebro que permite que tu aplicación entienda el entorno y al usuario, haciendo que la experiencia sea proactiva y no solo reactiva. Estos elementos son fundamentales para la accesibilidad, la adaptabilidad y la eficiencia de tu diseño.\n\n' +
              'Este capítulo te sumergirá en cómo aprovechar al máximo estas poderosas herramientas. Aquí tienes un adelanto de los patrones que exploraremos:\n\n'
            )
            .addFields(
              {
                name: "1. ☀️ Brillo de Pantalla",
                value: "Empodera al usuario para que vea con claridad en cualquier situación.",
                inline: true
              },
              {
                name: "2. 📱 Orientación",
                value: "Adapta la interfaz según cómo el usuario sostenga el dispositivo.",
                inline: true
              },
              {
                name: "3. 🌍 Ubicación",
                value: "Ofrece experiencias contextuales basadas en la ubicación.",
                inline: true
              },
              {
                name: "4. 💡 Indicador LED",
                value: "Luces que comunican mensajes importantes sin interacción.",
                inline: true
              }
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Pantallas, luces y sensores|\n➡️ @DesAIgn Sensei Brillo de pantalla\n⬅️@DesAIgn Sensei Prototipado\n⬅️⬅️@DesAIgn Sensei Menú principal'}
            )
            .setColor('#FF3DCE')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado13_menu')
              .setPlaceholder('Elige un patrón de Pantallas, Luces y Sensores...')
              .addOptions(
                [
                  { label: '1. Brillo de Pantalla', value: 'sls_patron1', description: 'Empodera al usuario para que vea con claridad en cualquier situación.' },
                  { label: '2. Orientación', value: 'sls_patron2', description: 'Adapta la interfaz según cómo el usuario sostenga el dispositivo.' },
                  { label: '3. Ubicación', value: 'sls_patron3', description: 'Ofrece experiencias contextuales basadas en la ubicación.' },
                  { label: '4. Indicador LED', value: 'sls_patron4', description: 'Luces que comunican mensajes importantes sin interacción.' }
                ]
              )
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 14
   **********************************/


  intro_prototipado14: {
    patterns: [
      "sketching", "bocetaje", "guía de sketching", "menú de sketching", "aprender a bocetar",
      "baja fidelidad", "low-fi sketching", "prototipado en papel", "bocetaje en papel"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✍️ Guía de Sketching: De la Idea al Prototipo en Papel')
            .setDescription(
              "¡Bienvenido a la guía definitiva de **sketching en papel**! Esta es tu base para transformar ideas abstractas en prototipos tangibles y funcionales.\n\n" +
              "El sketching no es sobre dibujar perfecto, es sobre **pensar con claridad**. Aquí aprenderás el proceso completo, paso a paso, para que puedas empezar a validar tus diseños de forma rápida y económica.\n\n" +
              "✅ Aprende por qué el papel es tu mejor amigo.\n" +
              "✅ Descubre cómo preparar tu mente y tus herramientas.\n" +
              "✅ Crea y conecta pantallas para simular flujos reales.\n" +
              "✅ Valida tus ideas con usuarios sin escribir una línea de código.\n\n" +
              "**Selecciona un tema para comenzar tu viaje:**"
            )
            .addFields(
              { name: '1. Introducción al Sketching', value: 'El poder del papel y el lápiz.' },
              { name: '2. Preparación y Materiales', value: 'Tu kit de inicio y la mentalidad correcta.' },
              { name: '3. Creando tu Primera Pantalla', value: 'Guía práctica para tu primer boceto.' },
              { name: '4. Bocetando Flujos de Usuario', value: 'Conectando pantallas para crear experiencias.' },
              { name: '5. Probando tu Prototipo Sketching', value: 'Cómo obtener feedback valioso.' },
              { name: '6. Tips de sketching', value: 'Consejos de Sensei para mejorar.' }
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Sketching|\n➡️ @DesAIgn Sensei Introducción al Sketching\n⬅️@DesAIgn Sensei Prototipado\n⬅️⬅️@DesAIgn Sensei Menú principal'}
            )
            .setColor('#F5B700')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado14_menu')
              .setPlaceholder('Elige un paso de la guía de sketching...')
              .addOptions([
                {
                  label: 'Introducción al Sketching',
                  value: 'bajaFidelidad_patron1',
                  description: '¿Por qué empezar con papel y lápiz?',
                  emoji: '✏️'
                },
                {
                  label: 'Preparación y Materiales',
                  value: 'bajaFidelidad_patron2',
                  description: 'Lo que necesitas para empezar.',
                  emoji: '🛠️'
                },
                {
                  label: 'Creando tu Primera Pantalla',
                  value: 'bajaFidelidad_patron3',
                  description: 'Paso a paso para tu primer boceto.',
                  emoji: '✍️'
                },
                {
                  label: 'Bocetando Flujos de Usuario',
                  value: 'bajaFidelidad_patron4',
                  description: 'Conecta tus pantallas para contar una historia.',
                  emoji: '🔗'
                },
                {
                  label: 'Probando tu Prototipo Sketching',
                  value: 'bajaFidelidad_patron5',
                  description: 'Valida tus ideas con usuarios reales.',
                  emoji: '🗣️'
                },
                {
                  label: 'Tips y Buenas Prácticas',
                  value: 'bajaFidelidad_patron6',
                  description: 'Consejos para elevar tu técnica.',
                  emoji: '🚀'
                }
              ])
          )
        ]
      };
    }
  },

  /*********************************
   *  CATEGORIA 15
   **********************************/
  intro_prototipado15: {
    patterns: [
      'prototipado grayscale', 'empezar con grayscale', 'índice de grayscale', 'menú de caja gris',
      'caja gris', 'grayscale', 'prototipado en escala de grises', 'guía de grayscale', 'grayscale',
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🗺️ Tu Aventura en Grayscale: El Mapa Completo')
            .setDescription(
              '**¡Hola, futuro líder de diseño! Estás a punto de dominar una de las técnicas más poderosas del diseño UI: el prototipado en escala de grises.**\n\n' +
              'Piensa en esto no como una limitación, sino como un superpoder. Te obliga a construir la **estructura ósea** de tu diseño, asegurando que sea fuerte y funcional antes de vestirlo con colores y estilos. Es el secreto para crear interfaces que no solo se ven bien, sino que *funcionan* de maravilla.\n\n' +
              '**Temas que vamos a dominar juntos:**'
            )
            .addFields(
              { name: '1. ¿Qué es Grayscale?', value: 'El "porqué" fundamental de esta técnica.' },
              { name: '2. Herramientas Gratuitas', value: 'Equipándote para el éxito con el software adecuado.' },
              { name: '3. Inspiración Estructural', value: 'De musas a mapas visuales y patrones.' },
              { name: '4. Paso 1: Del Papel al Píxel', value: 'Traduciendo tu visión y sentando las bases.' },
              { name: '5. Paso 2: Jerarquía en Sombras', value: 'El arte de dirigir la atención del usuario.' },
              { name: '6. Paso 3: Zonas Interactivas', value: 'Definiendo botones, inputs y componentes.' },
              { name: '7. Paso 4: Contenido Realista', value: 'La importancia de usar texto más allá del "Lorem Ipsum".' },
              { name: '8. Paso 5: Conectando Flujos', value: 'Dando vida a tu prototipo con interacciones.' },
              { name: '9. Paso Final: Revisión y Futuro', value: 'Pulido, feedback y preparación para el color.' }
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Grayscale|\n➡️ @DesAIgn Sensei Qué es Grayscale\n⬅️@DesAIgn Sensei Prototipado\n⬅️⬅️@DesAIgn Sensei Menú principal'}
            )
            .setColor('#9A4EFF')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId('intro-prototipado15_menu')
              .setPlaceholder('Elige un tema de Grayscale para empezar...')
              .addOptions([
                {
                  label: '¿Qué es el Prototipado Grayscale?',
                  value: 'grayscale_patron1',
                  description: 'Entiende la filosofía y el poder detrás del método.'
                },
                {
                  label: 'Herramientas Gratuitas',
                  value: 'grayscale_patron2',
                  description: 'Un listado de software para que empieces sin gastar nada.'
                },
                {
                  label: 'Inspiración Estructural',
                  value: 'grayscale_patron3',
                  description: 'Aprende a buscar inspiración en la estructura, no en la estética.'
                },
                {
                  label: 'Paso 1: Del Papel al Píxel',
                  value: 'grayscale_patron4',
                  description: 'Cómo empezar a digitalizar tus bocetos en escala de grises.'
                },
                {
                  label: 'Paso 2: Jerarquía en Sombras',
                  value: 'grayscale_patron5',
                  description: 'Usa el contraste y el tamaño para guiar la mirada del usuario.'
                },
                {
                  label: 'Paso 3: Zonas Interactivas',
                  value: 'grayscale_patron6',
                  description: 'Define botones, inputs y otros componentes funcionales.'
                },
                {
                  label: 'Paso 4: Contenido que Cuenta Historias',
                  value: 'grayscale_patron7',
                  description: 'Por qué y cómo usar contenido realista en tus prototipos.'
                },
                {
                  label: 'Paso 5: Tejiendo la Experiencia',
                  value: 'grayscale_patron8',
                  description: 'Conecta tus pantallas para crear un flujo de usuario interactivo.'
                },
                {
                  label: 'Paso Final: Revisión y Futuro',
                  value: 'grayscale_patron9',
                  description: 'Autocrítica, feedback y cómo seguir después del grayscale.'
                }
              ]
            )
          )
        ]
      };
    }
  }
};

