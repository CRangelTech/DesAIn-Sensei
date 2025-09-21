const { EmbedBuilder } = require('discord.js');

module.exports = {

  U1_tema1: {
    patterns: 
    [
      'historia', 'evolucion', 'origen', 'historia y evolución de la ihc'
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🕰️ Historia y evolución de la IHC')
            .setDescription('La historia de la IHC es la crónica de cómo hemos humanizado la tecnología, pasando de darle órdenes a colaborar con ella.')
            .addFields(
              { name: '🔹 Años 60-70: La Génesis', value: '• **Concepto:** La computación era para expertos. La interacción era un monólogo con la máquina.\n• **Hitos:** Ivan Sutherland con **Sketchpad** (precursor del CAD) y Douglas Engelbart con **"La Madre de Todos los Demos"**, que introdujo el ratón, las ventanas y la hipermedia.' },
              { name: '🔹 Años 80: La Revolución Gráfica', value: '• **Concepto:** Nace el paradigma WIMP (Windows, Icons, Menus, Pointer).\n• **Hitos:** **Xerox PARC** inventa la GUI, pero es **Apple** con el Lisa y el Macintosh quien la populariza, haciendo la computación accesible para las masas.' },
              { name: '🔹 Años 90: La Era de la Web', value: '• **Concepto:** El desafío se traslada a la navegación y la arquitectura de la información en un espacio caótico.\n• **Hitos:** La explosión de la World Wide Web. Surgen los "gurús" de la usabilidad como **Jakob Nielsen**, que empiezan a definir reglas para el diseño web.' },
              { name: '🔹 2000s en adelante: Ubicuidad e Intangibilidad', value: '• **Concepto:** La computación se vuelve móvil, táctil, conversacional y ambiental (IoT).\n• **Hitos:** Interfaces táctiles, asistentes de voz, y el auge del diseño centrado en el usuario como factor clave de negocio.' },
              { name: '📌 Caso práctico: El iPhone (2007)', value: 'No fue el primer smartphone, pero fue el primero en integrar una **interfaz multitáctil capacitiva** de forma magistral, eliminando el teclado físico. Redefinió las expectativas del usuario para siempre, demostrando que una IHC superior era la ventaja competitiva definitiva.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "que es ihc"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

  U1_tema2: {
    patterns: ['que es ihc', 'conceptos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('💡 ¿Qué es la Interacción Humano-Computadora (IHC)?')
            .setDescription('Según la ACM, la IHC es una disciplina preocupada por el **diseño, evaluación e implementación** de sistemas computacionales interactivos para el uso humano y con el estudio de los mayores fenómenos que los rodean. Es una ciencia inherentemente **interdisciplinaria**.')
            .addFields(
              { name: '🧩 Pilares Fundamentales', value: '• **Usuario:** ¿Cuáles son sus modelos mentales, capacidades físicas y cognitivas? (Psicología)\n• **Tarea:** ¿Cuál es el objetivo final y los pasos para alcanzarlo? (Análisis de Tareas)\n• **Contexto:** ¿En qué entorno físico, social y organizacional ocurre la interacción? (Etnografía)\n• **Tecnología:** ¿Cuáles son las capacidades y limitaciones del hardware y software? (Ciencias de la Computación)' },
              { name: '🎯 Objetivos Clave de la IHC', value: '• **Efectividad:** Que los usuarios puedan lograr sus metas.\n• **Eficiencia:** Que lo hagan con el mínimo esfuerzo y tiempo.\n• **Seguridad:** Prevenir errores y proteger al usuario.\n• **Utilidad:** Que el sistema provea las funciones necesarias.\n• **Satisfacción:** Que la experiencia sea agradable y positiva.' },
              { name: '👀 Ejemplo cotidiano extendido', value: 'Pides un café en la app de Starbucks: Defines tu objetivo (tarea), usas la app en tu móvil mientras caminas (contexto y tecnología), como un cliente frecuente con expectativas claras (usuario). La app debe ser eficiente, segura (para el pago) y satisfactoria para que repitas la compra.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "psicologia cognitiva"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

  U1_tema3: {
    patterns: ['psicologia cognitiva', 'mente'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧠 Psicología Cognitiva: Diseñando para la Mente')
            .setDescription('Las mejores interfaces no fuerzan al usuario a pensar como un ordenador; están diseñadas para pensar como un humano. Para ello, usamos principios de la psicología cognitiva.')
            .addFields(
              { name: '🧠 Memoria de Trabajo y "Chunking"', value: 'La memoria a corto plazo es limitada (4±1 "chunks" o fragmentos de información). \n• **Aplicación:** Agrupa información relacionada (como en un formulario de dirección) y no muestres más de 5-7 opciones en un menú para facilitar la elección.' },
              { name: '👁️ Atención Selectiva y Guiado', value: 'Nos enfocamos en lo que parece importante e ignoramos el resto ("ceguera por falta de atención").\n• **Aplicación:** Usa el contraste, el color y el espacio en blanco para crear una jerarquía visual clara que guíe el ojo del usuario hacia las acciones principales.' },
              { name: '⚖️ Carga Cognitiva: El Esfuerzo Mental', value: '• **Intrínseca:** Dificultad inherente a la tarea.\n• **Extrínseca:** Esfuerzo extra causado por un mal diseño. ¡Esta es la que debemos eliminar!\n• **Germane:** Esfuerzo dedicado a aprender y construir modelos mentales.\n• **Aplicación:** Simplifica procesos, usa patrones conocidos y automatiza tareas para reducir la carga extrínseca.' },
              { name: '📱 Ejemplo Práctico: Figma vs. Photoshop', value: 'Ambos son complejos (alta carga intrínseca). Sin embargo, Figma es a menudo percibido como más fácil de aprender porque su interfaz reduce la carga extrínseca: muestra solo las herramientas contextuales necesarias, simplificando la toma de decisiones para el nuevo usuario.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "ergonomia"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

    U1_tema4: {
    patterns: ['ergonomia', 'diseno', 'accesibilidad'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🪑 Ergonomía y Accesibilidad (A11Y)')
            .setDescription('Un buen diseño es ergonómico y accesible. La ergonomía busca el confort y la eficiencia; la accesibilidad asegura que todos, sin importar sus capacidades, puedan usarlo.')
            .addFields(
              { name: '💪 Ergonomía Física', value: 'Se enfoca en reducir el estrés corporal.\n• **Diseño Móvil:** La "Thumb Zone" o Zona del Pulgar. Las acciones principales deben estar en el arco natural del pulgar.\n• **Hardware:** Diseño de teclados, ratones y posturas frente al monitor.' },
              { name: '🧠 Ergonomía Cognitiva', value: 'Se enfoca en reducir la carga mental.\n• **Claridad:** La interfaz debe ser predecible y la información fácil de entender.\n• **Consistencia:** Mantener patrones y significados consistentes en todo el sistema para no forzar al usuario a reaprender.' },
              { name: '♿ Accesibilidad (A11Y)', value: 'Diseñar para todos es una obligación ética y legal.\n• **Principios WCAG:** Perceptible, Operable, Comprensible y Robusto.\n• **Ejemplos prácticos:** Suficiente contraste de color para daltónicos, texto alternativo (alt text) en imágenes para lectores de pantalla, y navegación completa por teclado.' },
              { name: '❌ Error Común', value: 'Elegir una paleta de colores "bonita" pero con bajo contraste (ej. gris claro sobre blanco), lo que la hace ilegible para usuarios con debilidad visual y cansada para el resto.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "ciclo interaccion"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

  U1_tema5: {
    patterns: ['ciclo interaccion', 'proceso'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔄 Ciclo de Interacción: El Modelo de Norman')
            .setDescription('Toda interacción es un diálogo entre el usuario y el sistema. El Modelo de Acción de Don Norman nos da un mapa de este diálogo, ayudándonos a encontrar dónde se rompe la comunicación.')
            .addFields(
              { name: '🌉 El Golfo de Ejecución', value: 'Es la brecha entre la **intención** del usuario y las **acciones** que la interfaz le permite realizar. \n• **Pregunta clave:** ¿El usuario sabe qué hacer? ¿La interfaz deja claro cómo hacerlo?' },
              { name: '🌉 El Golfo de Evaluación', value: 'Es la brecha entre el **estado del sistema** y la capacidad del usuario para **percibirlo e interpretarlo**. \n• **Pregunta clave:** ¿El sistema ha comunicado lo que pasó? ¿El usuario entiende el resultado?' },
              { name: '📋 Los 7 Pasos del Ciclo', value: '1. **Meta:** Formar el objetivo.\n2. **Intención:** Planear la acción.\n3. **Secuencia:** Especificar los pasos.\n4. **Ejecución:** Realizar los pasos en la interfaz. *(Cruzar el Golfo de Ejecución)*\n5. **Percepción:** Ver el estado del sistema.\n6. **Interpretación:** Entender qué pasó.\n7. **Evaluación:** Comparar el resultado con la meta. *(Cruzar el Golfo de Evaluación)*' },
              { name: '🧭 Ejemplo', value: 'Quieres adjuntar un archivo (Meta). Buscas un icono de clip (Intención y Secuencia), pero no lo encuentras (¡Golfo de Ejecución!). Finalmente, ves un botón que dice "Añadir". Haces clic (Ejecución). Aparece el nombre del archivo (Percepción e Interpretación). Misión cumplida (Evaluación).' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "usabilidad"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },
  
  U1_tema6: {
    patterns: ['introduccion a la usabilidad', 'facil uso', 'heuristicas'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✅ Introduccion a la Usabilidad: Las 10 Heurísticas de Nielsen')
            .setDescription('La usabilidad, definida por la norma ISO 9241-11, es el grado en que un producto puede ser usado por usuarios específicos para lograr metas con **efectividad, eficiencia y satisfacción**. Las 10 heurísticas de Jakob Nielsen son la guía más famosa para evaluarla.')
            .addFields(
              { name: '1️⃣ Visibilidad del estado del sistema', value: 'Informa al usuario sobre lo que está sucediendo (ej. barras de progreso, indicadores de carga).' },
              { name: '2️⃣ Relación entre el sistema y el mundo real', value: 'Habla el lenguaje del usuario, no el del sistema. Usa convenciones familiares.' },
              { name: '3️⃣ Control y libertad del usuario', value: 'Permite deshacer y rehacer. Ofrece "salidas de emergencia" claras.' },
              { name: '4️⃣ Consistencia y estándares', value: 'No hagas que los usuarios se pregunten si diferentes palabras o acciones significan lo mismo.' },
              { name: '5️⃣ Prevención de errores', value: 'El mejor diseño previene problemas antes de que ocurran (ej. una confirmación antes de borrar).' },
              { name: '6️⃣ Reconocimiento antes que recuerdo', value: 'Haz objetos, acciones y opciones visibles. El usuario no debería tener que recordar información.' },
              { name: '7️⃣ Flexibilidad y eficiencia de uso', value: 'Permite a los usuarios personalizar acciones frecuentes. Ofrece atajos para expertos (accelerators).' },
              { name: '8️⃣ Diseño estético y minimalista', value: 'Las interfaces no deben contener información irrelevante o raramente necesitada.' },
              { name: '9️⃣ Ayudar a los usuarios a reconocer, diagnosticar y recuperarse de errores', value: 'Los mensajes de error deben ser claros, en lenguaje plano y sugerir una solución.' },
              { name: '🔟 Ayuda y documentación', value: 'Aunque es mejor que el sistema se use sin ayuda, esta debe ser fácil de buscar y estar enfocada en la tarea.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "ux"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

  U1_tema7: {
    patterns: ['ux', 'experiencia'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✨ Experiencia de Usuario (UX): La Suma de Todo')
            .setDescription('La UX no es un componente, es la percepción y sentimiento total que una persona tiene al usar un producto, sistema o servicio. Es el "porqué" alguien elige tu producto sobre otro. Abarca todas las heurísticas de usabilidad, pero añade la capa de emoción y valor.')
            .addFields(
              { name: '🍯 El Panal de la UX (Peter Morville)', value: 'Una buena UX debe ser:\n• **Útil:** ¿Satisface una necesidad?\n• **Usable:** ¿Es fácil de usar?\n• **Encontrable (Findable):** ¿La información es fácil de navegar y localizar?\n• **Creíble:** ¿Confío en ti y en tu producto?\n• **Deseable:** ¿El diseño evoca emoción y aprecio?\n• **Accesible:** ¿Puede ser usado por personas con discapacidades?\n• **Valioso (Valuable):** ¿Aporta valor al negocio y al usuario?' },
              { name: '🏆 Caso de éxito: Airbnb', value: 'La UX de Airbnb va más allá de reservar un lugar. Genera **confianza** (creíble) con perfiles y reseñas. Es **deseable** gracias a fotografías de alta calidad. Y es **valioso** porque ofrece una experiencia de viaje única, no solo un alojamiento.' },
              { name: '📈 Conexión con negocios', value: 'Una inversión en UX no es un gasto, es un motor de crecimiento. Reduce costos de soporte, aumenta la tasa de conversión, mejora la retención y el **Valor de Vida del Cliente (LTV)**, y convierte a los usuarios en promotores de la marca.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "UI"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

  U1_tema8: {
    patterns: ['ui', 'interfaz grafica', 'interfaz de usuario'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🖥️ User Interface (UI): El Arte de la Interacción')
            .setDescription('La Interfaz de Usuario es el punto de contacto tangible y visual donde un usuario interactúa con un producto. Es el puente que hace que la funcionalidad subyacente (la UX) sea accesible y agradable. Si la UX es el plan de la casa, la UI son los muebles, el color de las paredes y los interruptores de luz.')
            .addFields(
              { name: '🎨 Principios de Diseño Visual', value: 'Una buena UI se rige por principios atemporales:\n• **Contraste:** Para dirigir la atención y crear jerarquía.\n• **Repetición:** Para unificar y fortalecer el diseño.\n• **Alineación:** Para crear orden y una conexión visual entre elementos.\n• **Proximidad:** Para agrupar elementos relacionados y comunicar estructura.' },
              { name: '🕹️ Diseño de Interacción (IxD)', value: 'La UI no es estática, responde a la entrada del usuario.\n• **Affordances:** Pistas visuales sobre cómo se debe usar un elemento (un botón "parece" pulsable).\n• **Feedback:** La respuesta del sistema a una acción (un botón cambia de color al hacer clic).\n• **Estado:** Cómo se ve la interfaz en diferentes momentos (estado vacío, estado de carga, estado de error).' },
              { name: '⚠️ Advertencia Clave', value: 'Una UI excepcional no puede salvar una UX deficiente, pero una UI deficiente puede arruinar una UX brillante. La belleza sin usabilidad es solo decoración.' }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "tipos interfaces"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  },

  U1_tema9: {
    patterns: ['tipos interfaces', 'cli gui'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧭 Tipos de Interfaces: Más Allá de la Pantalla')
            .setDescription('La forma en que nos comunicamos con la tecnología está en constante evolución. No existe una "mejor" interfaz, solo la más apropiada para el usuario, la tarea y el contexto.')
            .addFields(
              { name: '⌨️ CLI (Command Line Interface)', value: '• **Descripción:** Interacción basada en texto.\n• **Pros:** Potente, rápida, automatizable, bajo consumo de recursos.\n• **Contras:** Curva de aprendizaje alta, baja "descubribilidad".\n• **Ej: Git, Docker, Terminal.' },
              { name: '🖱️ GUI (Graphical User Interface)', value: '• **Descripción:** Interacción con elementos visuales.\n• **Pros:** Intuitiva, fácil de aprender, feedback visual directo.\n• **Contras:** Puede ser menos eficiente para tareas repetitivas, consume más recursos.\n• **Ej: Windows, macOS, Android.' },
              { name: '🎤 VUI (Voice User Interface)', value: '• **Descripción:** Interacción a través de la voz.\n• **Pros:** Manos libres, natural para consultas simples, accesible.\n• **Contras:** Ambigüedad del lenguaje, problemas con acentos y ruido, preocupaciones de privacidad.\n• **Ej: Siri, Alexa, Google Assistant.' },
              { name: '✋ NUI (Natural User Interface)', value: '• **Descripción:** Usa acciones que el cuerpo ya conoce (gestos, tacto, mirada).\n• **Pros:** Altamente inmersiva, curva de aprendizaje muy baja para acciones simples.\n• **Contras:** Fatiga física ("brazo de gorila"), falta de precisión para tareas complejas.\n• **Ej: Pantallas multitouch, Kinect, VR/AR.' },
              { name: '📈 El Futuro: Interfaces Multimodales', value: 'La tendencia no es elegir una, sino combinarlas. Imagina editar un video usando la voz para comandos ("corta aquí"), el tacto para arrastrar clips (GUI/NUI) y el teclado para nombres precisos (CLI). Esa es la verdadera sinergia Humano-Computadora.' }
            )
            .setFooter({ text: '✅ ¡Has completado la Unidad 1!\n➡️ @DesAIgn Sensei "menu"\n🔙 @DesAIgn Sensei Temario' })
            .setColor('#3A5A92')
        ]
      };
    }
  }
};