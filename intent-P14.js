const { EmbedBuilder } = require('discord.js');

module.exports = {
  // INTENT 1: La Introducción Inspiradora
  bajaFidelidad_patron1: {
    patterns: ['empezar con sketching', 'qué es el sketching en papel', 'introducción al bocetaje', 'por qué bocetar en papel',
        'introducción al sketching', 'introduccion al sketching', 'introducción del sketching', 'introduccion del sketching'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✏️ El Poder del Papel: ¡Tu Aventura en Baja Fidelidad Comienza!')
            .setDescription(
              '¡Hola, futuro genio del UI! Antes de abrir cualquier software, los grandes diseñadores empiezan con la herramienta más poderosa y ágil: **el lápiz y el papel**.\n\n'+
              'El **bocetaje (sketching)** es el arte de visualizar ideas rápidamente. No se trata de hacer dibujos bonitos, sino de **pensar visualmente** y explorar soluciones sin miedo a equivocarse.\n\n'+
              '**¿Por qué amarás el sketching?**\n'+
              '• **⚡ Velocidad Pura:** Pasa de una idea en tu mente a algo tangible en segundos.\n'+
              '• **💸 Costo Cero:** Olvídate de licencias caras. El papel es tu lienzo.\n'+
              '• **🧠 Foco en la Estructura:** Te obliga a pensar en el *qué* y el *porqué* antes que en los colores y las sombras.\n'+
              '• **🤝 Colaboración Instantánea:** Es la forma más fácil de compartir y discutir una idea con tu equipo.\n\n'+
              'En esta guía, te llevaré de la mano para que pierdas el miedo a la hoja en blanco y la conviertas en tu mejor aliada.'
            )
            .setFooter({
              text: '📍 Menú Principal ⟹ Prototipado ⟹ Sketching ⟹ Introducción al Sketching\n➡️ Escribe "@DesAIgn Sensei Preparación y Materiales" para continuar.'
            })
            .setColor('#F5B700')
        ]
      };
    }
  },

  // INTENT 2: Preparación - Materiales y Mentalidad
  bajaFidelidad_patron2: {
    patterns: ['materiales para bocetar', 'qué necesito para sketching', 'preparación para bocetar', 'herramientas de sketching', 'preparación y materiales' ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🛠️ Prepara tu Arsenal Creativo: Materiales y Mentalidad')
            .setDescription(
              '¡Manos a la obra! Para empezar a bocetar como un profesional, no necesitas un estudio de arte. Solo un par de cosas y la mentalidad correcta.\n\n'+
              '**Tu Kit de Inicio Esencial:**\n• **📄 Papel:** ¡Cualquiera sirve! Hojas de impresora, un cuaderno, servilletas... ¡No te limites!\n'+
              '• **✒️ Herramientas de Escritura:**\n  - **Lápiz/Portaminas:** Ideal para trazos suaves y detalles iniciales.\n'+
              '  - **Bolígrafo de Tinta Negra (fino):** Bueno para definir elementos clave.\n'+
              '  - **Marcador Grueso (tipo Sharpie):** ¡El arma secreta! Te fuerza a ignorar los detalles y enfocarte en la estructura general.\n\n'+
              '**La Mentalidad Correcta (¡Esto es CLAVE!):**\n'+
              '• **🎯 Define un Objetivo:** Antes de dibujar, pregúntate: *¿Qué problema resuelve esta pantalla? ¿Cuál es la acción principal que el usuario debe realizar?*\n'+
              '• **🚫 Olvida la Perfección:** ¡Esto no es arte, es comunicación! Los tachones y las líneas torcidas son medallas de honor que demuestran exploración.\n'+
              '• **📦 Piensa en Cajas y Líneas:** Todo en una UI puede simplificarse. Una imagen es un cuadro con una X, un texto es un conjunto de líneas horizontales.'
            )
            .setFooter({
              text: '📍 Menú Principal ⟹ Prototipado ⟹ Sketchingd ⟹ Preparación y Materiales\n➡️ Escribe "@DesAIgn Sensei bocetar una pantalla" para el siguiente paso.'
            })
            .setColor('#F5B700')
        ]
      };
    }
  },
  
  // INTENT 3: La Práctica - Creando la Primera Pantalla
  bajaFidelidad_patron3: {
    patterns: ['cómo hacer mi primer boceto en papel', 'bocetar una pantalla', 'pasos para dibujar una interfaz', 'mi primer sketch ui', 'cómo hacer mi primer boceto en papel'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✍️ De la Idea a la Tinta: Creando tu Primera Pantalla')
            .setDescription(
              '¡Es hora de que la tinta fluya! Vamos a estructurar tu primera pantalla paso a paso. Imagina que estamos diseñando una pantalla de inicio de sesión.\n\n'+
              '**Guía Paso a Paso:**\n\n'+
              '**1. Dibuja el Contenedor (El Frame)**\n'+
              '   - Traza un rectángulo que represente la pantalla de un dispositivo móvil. Esto te da límites y contexto.\n\n'+
              '**2. Establece la Jerarquía Visual**\n'+
              '   - ¿Qué es lo más importante? El logo y el título. Dibújalos en la parte superior, más grandes que el resto.\n\n'+
              '**3. Usa Contenido de Relleno (Placeholders)**\n'+
              '   - **Inputs:** Dibuja dos rectángulos para "Email" y "Contraseña". Escribe el nombre del campo encima o dentro.\n'+
              '   - **Texto:** Para cualquier párrafo o descripción, usa líneas horizontales (Lorem Ipsum en versión rápida).\n'+
              '   - **Imágenes/Logos:** Dibuja un cuadro con una "X" dentro para representar cualquier elemento visual.\n\n'+
              '**4. Añade los Controles de Acción (CTA)**\n'+
              '   - Dibuja un botón rectangular bien visible que diga "Iniciar Sesión". Este es tu *Call to Action* principal.\n'+
              '   - Añade un enlace de texto debajo, como "¿Olvidaste tu contraseña?".\n\n'+
              '¡Felicidades! Acabas de crear un boceto de baja fidelidad. Es rápido, claro y comunica la función de la pantalla sin distracciones.'
            )
            .setFooter({
              text: '📍 Menú Principal ⟹ Prototipado ⟹ Sketching ⟹ Creando tu Primera Pantalla en Papel\n➡️ Escribe "@DesAIgn Sensei Cómo bocetar flujos" para conectar tus ideas.'
            })
            .setColor('#F5B700')
        ]
      };
    }
  },

  // INTENT 4: Conectando Ideas - Bocetando Flujos
  bajaFidelidad_patron4: {
    patterns: ['cómo bocetar flujos', 'prototipar flujos en papel', 'conectar pantallas en sketching', 'user flow en papel', 'como bocetar flujos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔗 Conectando los Puntos: Bocetando Flujos de Usuario')
            .setDescription(
              'Una aplicación es más que una sola pantalla; es un viaje. Bocetar flujos te permite diseñar esa experiencia completa y encontrar problemas de navegación desde el inicio.\n\n'+
              '**El Método: Una Pantalla por Hoja**\nLa técnica más efectiva es usar una hoja de papel (o una nota adhesiva grande) para cada pantalla clave de tu flujo.\n\n'+
              '**Ejemplo de Flujo: Registro de Usuario**\n'+
              '1.  **Pantalla 1: Bienvenida**\n'+
              '    - Boceta una pantalla con un logo, un saludo y dos botones: "Registrarse" y "Iniciar Sesión".\n'+
              '2.  **Pantalla 2: Formulario de Registro**\n'+
              '    - En una nueva hoja, dibuja los campos: Nombre, Email, Contraseña. Dibuja un botón "Crear Cuenta".\n'+
              '3.  **Pantalla 3: Verificación de Email**\n    - En una tercera hoja, diseña un mensaje que diga "¡Casi listo! Revisa tu email para verificar tu cuenta."\n\n'+
              '**¿Cómo se Conecta Todo?**\n'+
              '• **Anota las Interacciones:** Al lado del botón "Registrarse" en la Pantalla 1, dibuja una flecha y escribe "Va a Pantalla 2".\n'+
              '• **Simula la Experiencia:** Coloca tus bocetos en una mesa y usa tu dedo para "tocar" los botones, cambiando a la hoja correspondiente. ¡Acabas de crear un **prototipo de papel interactivo**!'
            )
            .setFooter({
              text: '📍 Menú Principal ⟹ Prototipado ⟹ Sketching\n➡️ Escribe "@DesAIgn Sensei Probar prototipo sketching" para aprender a validarlo.'
            })
            .setColor('#F5B700')
        ]
      };
    }
  },

  // INTENT 5: Validación y Feedback
  bajaFidelidad_patron5: {
    patterns: ['probar prototipo de papel', 'feedback para sketching', 'testear', 'validar bocetos', "probar prototipo de papel", 'probar prototipo sketching'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🗣️ El Papel Habla: Probando tu Prototipo con Usuarios')
            .setDescription(
              'Tus bocetos no tienen valor real hasta que alguien más intenta usarlos. Probar tus prototipos de papel es barato, rápido y revela problemas críticos de usabilidad.\n\n'+
              '**La Técnica del "Mago de Oz"**\n'+
              'Necesitas dos personas: un **usuario** y tú, que actuarás como la **"computadora"**.\n\n'+
              '1.  **Prepara el Escenario:** Dale una tarea clara al usuario. Por ejemplo: *"Imagina que quieres registrarte en esta nueva app. Muéstrame cómo lo harías."*\n'+
              '2.  **El Usuario Actúa:** El usuario señalará con su dedo dónde tocaría. No le des pistas.\n'+
              '3.  **Tú Eres la Computadora:** Cuando el usuario "toque" un botón en tu boceto, tú cambiarás la hoja de papel por la pantalla correspondiente a esa acción.\n\n'+
              '**Qué Observar y Preguntar:**\n'+
              '• **Silencio Incómodo:** ¿Hay momentos en que el usuario duda o no sabe qué hacer? ¡Apunta eso!\n'+
              '• **Expectativas vs. Realidad:** Pregunta: *"¿Qué esperabas que sucediera al tocar ahí?"*\n'+
              '• **Escucha Activa:** No defiendas tu diseño. Tu único objetivo es **aprender** de la perspectiva del usuario. El boceto es desechable, el aprendizaje no.'
            )
            .setFooter({
              text: '📍 Estas en: Menú Principal ⟹ Prototipado ⟹ Sketching|\n➡️ Escribe "@DesAIgn Sensei tips de sketching" para pulir tu técnica.'
            })
            .setColor('#F5B700')
        ]
      };
    }
  },

  // INTENT 6: Consejos Pro
  bajaFidelidad_patron6: {
    patterns: ['tips de sketching', 'consejos para bocetar', 'buenas prácticas de sketching', 'mejorar mis bocetos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🚀 Tips de Sensei: Eleva tu Técnica de Bocetaje')
            .setDescription(
              'Has dominado los fundamentos. Ahora, aquí tienes algunos consejos y trucos para que tus sesiones de sketching sean aún más efectivas y profesionales.\n\n'+
              '• **Anota Todo (Annotate):** No confíes en tu memoria. Usa los márgenes para escribir notas sobre interacciones, gestos, dudas o ideas que surjan.\n\n'+
              '• **Usa Post-its para Elementos Dinámicos:** ¿Necesitas mostrar un menú desplegable, un tooltip o un modal? ¡Dibújalo en una nota adhesiva y pégala sobre tu boceto cuando sea necesario!\n\n'+
              '• **Un Estado por Boceto:** No intentes mostrar múltiples estados (ej. un botón normal y su estado :hover) en el mismo dibujo. Es más claro usar bocetos separados.\n\n'+
              '• **No Borres, Repite:** Si no te gusta un boceto, ¡no uses la goma de borrar! Táchalo y dibuja una nueva versión al lado. Esto crea un registro visual de tu proceso de pensamiento.\n\n'+
              '• **Firma y Fecha:** Es una buena práctica fechar y titular tus flujos de bocetos. Te ayudará a mantener el orden cuando tengas docenas de exploraciones.\n\n'+
              'Recuerda: el sketching es una habilidad que mejora con la práctica. **¡Sigue dibujando, sigue explorando y sigue aprendiendo!**'
            )
            .setFooter({
              text: '📍 Estas en: Menú Principal ⟹ Prototipado ⟹ Sketching\n✅ ¡Has completado la guía de sketching! Vuelve a Prototipado para explorar otros temas:\n⬅️@DesAIgn Sensei Sketching\n⬅️⬅️@DesAIgn Sensei Prototipado'
            })
            .setColor('#F5B700')
        ]
      };
    }
  }
};