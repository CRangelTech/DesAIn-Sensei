const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  drilldown_patron1: {
    patterns: ["patrón link", "cómo usar links", "hipervínculos", "link", "enlace", "enlaces"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔗 Patrón: Link')
            .setDescription(
              'Piensa en un **Link** (enlace o hipervínculo) como el hilo fundamental que teje la red de información. Es la forma más simple y directa de "profundizar" (hacer drilldown) y navegar a otra ubicación, ya sea una nueva página o un estado diferente dentro de la misma aplicación.\n' +
              'En el diseño móvil, donde cada píxel cuenta, los enlaces son como susurros: te ofrecen acceso a más información sin gritar ni abarrotar la pantalla.\n\n' +
              'Un enlace se presenta típicamente como un texto con un estilo distintivo, como un subrayado o un color diferente, para comunicar que es interactivo.\n' +
              'Es crucial que un enlace cambie de apariencia para reflejar sus diferentes estados: un color para los no visitados, otro para los ya visitados y un tercero para el momento en que está siendo presionado.\n' +
              'Esta retroalimentación visual es una conversación silenciosa con el usuario que le confirma que su acción ha sido registrada y le ayuda a no perderse.\n\n' +
              'Una mala práctica muy común en el diseño móvil es hacer los enlaces demasiado pequeños o agruparlos muy juntos. Esto provoca el clásico "problema del dedo gordo", donde el usuario presiona accidentalmente el enlace equivocado, generando una gran frustración.\n' +
              'Además, nunca uses textos genéricos como "Haz clic aquí", ya que no ofrecen contexto sobre el destino y son un gran problema de accesibilidad.\n\n' +
              '🎯 **Principio clave:** Un enlace es una promesa. El texto que contiene le promete al usuario lo que encontrará al otro lado. Sé descriptivo y honesto. "Ver detalles del pedido" es una promesa clara y útil.\n' +
              '"Aquí" no es una promesa, es un misterio, y en el diseño de interfaces, los misterios solo generan desconfianza y confusión.\n'
            )
            .setFooter(
              {text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Drilldown ⟹ Link|\n➡️ @DesAIgn Sensei Button\n⬅️@DesAIgn Sensei Drilldown\n⬅️⬅️@DesAIgn Sensei Prototipado'}
            )
            .setColor('#00E3E3')
        ]
      };
    }
  },
  
  drilldown_patron2: {
    patterns: ["diseño de botones", "patrón button", "botones móviles", "button", "botón", "buttons", "boton" ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🟢 Patrón: Button')
            .setDescription(
              'Si un enlace es una invitación a ir a otro lugar, un **Button** (botón) es un llamado claro a la acción.\n' +
              'Es un interruptor que el usuario presiona para que algo suceda aquí y ahora: enviar datos, iniciar un proceso, cambiar un estado o confirmar una decisión crítica. \n' +
              'Su propósito no es navegar, sino manipular la aplicación.\n\n' +
              'Un botón debe *parecer* un botón. Necesita tener límites claros y una etiqueta concisa que describa la acción que realizará (ej. "Guardar", "Eliminar", "Enviar")\n' +
              'Esta etiqueta verbal es fundamental. Al ser presionado, el botón debe ofrecer una retroalimentación visual inmediata, como un cambio de color o un efecto de hundimiento, para confirmarle al usuario que su toque fue registrado.\n' +
              'Existen también botones especializados como los "radio buttons" (para elegir una única opción de un grupo) y las "checkboxes" (para seleccionar una o varias opciones).\n\n' +
              'Es una muy mala práctica usar botones para la simple navegación. Un botón con la etiqueta "Inicio" que solo te lleva a la página principal es un uso incorrecto del patrón; un simple enlace de texto sería mucho más apropiado y semánticamente correcto.\n' +
              'Reservar los botones para las acciones crea una interfaz más predecible y fácil de entender.\n\n' +
              '❌ **Error común:** Usar un botón cuando necesitas un enlace. Si la única función es "ir a otro lugar", usa un enlace. Los botones son para *hacer* cosas.\n' +
              'Confundir estos roles es como intentar usar un martillo para girar un tornillo. Puede que a veces funcione, pero no es la herramienta correcta y el resultado siempre será torpe e ineficiente.\n'+
              'Inicia acciones inmediatas (no es un "link importante"). *"Un botón no pide, actúa"*.\n\n' +
              
              '**Diseño efectivo:**\n' +
              '- 📏 **Tamaño**: Mínimo 10mm para touch, altura ≈ 2x texto base\n' +
              '- 🎨 **Feedback visual**: Estado "presionado" al interactuar\n' +
              '- 🚫 **Inactividad**: Deshabilita botones si faltan datos (con texto explicativo)\n' +
              '- ⚠️ **Antipatrón**: ¡Nunca hagas el botón por defecto destructivo! (ej: "Borrar todo")\n\n'
              
            )
            .setFooter(
              {text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Drilldown ⟹ Button|\n➡️ @DesAIgn Sensei Indicator\n⬅️@DesAIgn Sensei Link\n⬅️⬅️@DesAIgn Sensei Drilldown'}
            )
            .setColor('#00E3E3')
        ]
      };
    }
  },
  
  drilldown_patron3: {
    patterns: ["qué es un indicator", "indicadores móviles", "patrón indicator", "indicador", "indicator", "indicador", "indicadores"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎯 Patrón: Indicator')
            .setDescription(
              '¿Cómo sabe un usuario que hay más para ver o que una acción es posible sin necesidad de leer un manual? A través de un **Indicator** (indicador).\n' +
              'Es una pequeña y sutil señal visual que comunica un estado o una interacción disponible de un solo vistazo. Es la flecha que te dice "puedes expandir esto" o el punto rojo que te notifica "tienes 3 mensajes nuevos".\n\n' +
              'Los indicadores proporcionan información suplementaria de forma rápida y eficiente. Pueden mostrar un estado (como un punto verde para "en línea"), una cantidad (un número en un círculo sobre el icono de una app) o una "affordance", es decir, una pista sobre una posible interacción (como la flecha de un menú desplegable).\n' +
              'Su diseño debe ser simple, universalmente comprendido si es posible, y deben estar ubicados junto al elemento al que se refieren para que la relación sea obvia.\n\n' +
              'Ten mucho cuidado con inventar nuevos indicadores. Los usuarios dependen de convenciones ya establecidas. Crear un nuevo símbolo para una acción común como "expandir" o "eliminar" solo generará confusión y dudas.\n' +
              'La originalidad aquí no es una virtud; la claridad lo es todo. Si un indicador no es inmediatamente obvio, fracasa en su propósito.\n\n' +
              '💡 **Consejo de mentor:** Un buen indicador es como una señal de tráfico universal. No importa el idioma que hables, entiendes lo que significa un semáforo en rojo o una señal de stop.\n' +
              'Aspira a esa misma claridad instantánea. Utiliza símbolos y convenciones que tus usuarios ya conocen por su experiencia en otras aplicaciones. Tu objetivo no es ser ingenioso, es ser invisiblemente útil, "Es más que un link, menos que un botón"*.\n'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Drilldown ⟹ Indicator|\n➡️ @DesAIgn Sensei Icon\n⬅️@DesAIgn Sensei Button\n⬅️⬅️@DesAIgn Sensei Drilldown'}
            )
            .setColor('#00E3E3')
        ]
      };
    }
  },
  
  drilldown_patron4: {
    patterns: ["diseño de iconos", "patrón icon", "iconos móviles", "icon", "icono", "iconos"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🖼️ Patrón: Icon')
            .setDescription(
              'En el limitado lienzo de una pantalla móvil, un **Icon** (icono) es una herramienta increíblemente poderosa. Es una representación gráfica compacta que puede comunicar una acción, un objeto o una idea compleja sin necesidad de palabras, ahorrando un espacio valiosísimo. Un icono bien diseñado trasciende el lenguaje.\n\n' +
              'Los iconos se usan para representar acciones (una papelera para "Eliminar"), objetos (una impresora para "Imprimir") o conceptos de navegación (una casa para "Inicio"). La clave para su éxito es su reconocimiento. Un icono solo es efectivo si el usuario puede entender su significado de forma casi instantánea.\n' +
              'Si hay la más mínima duda, el icono debe ir acompañado de una etiqueta de texto. Esta combinación de icono y texto ofrece lo mejor de ambos mundos: reconocimiento rápido para usuarios experimentados y claridad para los nuevos.\n\n' +
              'El mayor error posible es asumir que tus usuarios entenderán un icono abstracto o poco común. Lo que es obvio para ti como diseñador, puede ser un completo enigma para otra persona. Un icono sin etiqueta es una apuesta, y es una apuesta que a menudo se pierde, dejando al usuario confundido y frustrado.\n\n' +
              '> ❌ **Error común:** El "icono misterioso. Es ese icono que crees que es brillante y súper minimalista, pero que tus usuarios no tienen ni idea de lo que significa. A menos que tu icono sea tan universal como una lupa para "buscar" o un sobre para "email", acompáñalo *siempre* de una etiqueta de texto. La claridad debe triunfar sobre la estética minimalista, sin excepción.\n'+
              
              '**Tipos:**\n' +
              '- **Fixed**: Representación clara de una función (ej: ✉️ Correo)\n' +
              '- **Status**: Cambia con el estado (ej: WiFi activo/desactivado)\n' +
              '- **Interactive**: Acción directa (ej: botón de brillo)\n\n' +
              '**Claves de diseño:**\n' +
              '- 🏷️ **Etiquetas**: Siempre incluye texto bajo el icono (centrado, sin saltos)\n' +
              '- 🔄 **Feedback**: Cambio visual inmediato al interactuar (ej: color)\n' +
              '- ⚠️ **Antipatrón**: ¡Nunca uses thumbnails como iconos! Pierden forma distintiva.'
              
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Drilldown ⟹ Icon|\n➡️ @DesAIgn Sensei Stack of items\n⬅️@DesAIgn Sensei Indicator\n⬅️⬅️@DesAIgn Sensei Drilldown'}
            )
            .setColor('#00E3E3')
        ]
      };
    }
  },
  
  drilldown_patron5: {
    patterns: ["stack of items", "pilas de contenido", "patrón de pilas", "pila", "pila de elementos", "pila de contenido", "pila"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🃏 Patrón: Stack of Items ó Pila de elementos')
            .setDescription(
              'Imagina un mazo de cartas o una pila de fotos sobre una mesa. El patrón **Stack of Items** (pila de elementos) simula esta disposición física para mostrar un gran conjunto de elementos (como contactos, documentos o imágenes) de una forma compacta, visualmente atractiva e interactiva.\n' +
              'Es una manera de gestionar la abundancia de información sin abrumar al usuario.\n\n' +
              'La interacción principal se basa en gestos directos, como deslizar o "lanzar" el elemento superior de la pila para descartarlo o moverlo, revelando así el siguiente.\n' +
              'Este patrón es ideal para tareas de clasificación rápida ("me gusta / no me gusta", "archivar / eliminar").\n' +
              'Es fundamental que la física de la animación sea creíble y satisfactoria, con un movimiento que responda a la velocidad y dirección del gesto del usuario. Al llegar al final de la pila, debe mostrarse un estado final claro que indique que no hay más elementos.\n\n' +
              'Una mala implementación sería no proporcionar retroalimentación durante el gesto. El usuario debe ver cómo el elemento se inclina y se mueve a medida que lo arrastra, antes de soltarlo. Esta vista previa de la acción le da control y confianza en el resultado.\n' +
              'Simplemente hacer que el elemento desaparezca al final del gesto es una experiencia mucho menos rica e informativa.\n\n' +
              '> 💡 **Consejo de mentor:** La magia de este patrón está en la sensación de fisicalidad. No estás solo diseñando una lista, estás diseñando un objeto tangible.\n' +
              'Presta muchísima atención a los detalles de la animación: la inercia, la rotación del elemento al arrastrarlo, el efecto de "caída" del siguiente elemento en la pila. Son estos pequeños detalles los que transforman una simple interacción en una experiencia memorable y deliciosa.\n'+
              '**Diseño efectivo:**\n' +
              '- 🎬 **Animación**: Transición fluida al desplegarse (¡essential!)\n' +
              '- 🏷️ **Etiquetado**: Texto bajo la pila cerrada (ej: "Vacaciones 2023")\n' +
              '- 👆 **Interacción**: Solo para touch/pen. ¡Evítalo en scroll-and-select!\n\n' +
              '**Advertencias (Fig 6-22):**\n' +
              '- ⚠️ **Antipatrón 1**: Si no es suave en todos los dispositivos, no lo uses.\n' +
              '- ⚠️ **Antipatrón 2**: Nunca uses un ícono genérico (ej: carpeta) sin contexto.\n'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Drilldown ⟹ Stack of items|\n➡️ @DesAIgn Sensei Annotation\n⬅️@DesAIgn Sensei Icon\n⬅️⬅️@DesAIgn Sensei Drilldown'}
            )
            .setColor('#00E3E3')
        ]
      };
    }
  },
  
  drilldown_patron6: {
    patterns: ["anotaciones", "patrón annotation", "pinpoints en UX", "annotations", "annotation", "anotación", "anotacion"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📌 Patrón: Annotation')
            .setDescription(
              'Una **Annotation** (anotación) es como una pequeña nota adhesiva o un "tooltip" que aparece para proporcionar información adicional sobre un elemento específico de la interfaz.\n' +
              'Su gran valor es que ofrece detalles contextuales justo donde se necesitan y cuando se necesitan, sin forzar al usuario a navegar a otra pantalla.\n' +
              'Es ideal para explicar iconos, etiquetar puntos en un mapa o mostrar datos en un gráfico.\n\n' +
              'Generalmente, una anotación se activa al tocar un "pinpoint" o un punto de interés en la pantalla. Se compone de un "pinpoint" (el punto que se toca, que puede ser un icono, un punto en un mapa, etc.) y un "label" (la etiqueta con la información, que aparece cerca).\n' +
              'La etiqueta debe ser breve y directa, ya que no está diseñada para contener grandes cantidades de texto. Visualmente, la etiqueta debe parecer que "flota" por encima del contenido principal, usando sombras o bordes para diferenciarse claramente.\n\n' +
              'Una mala práctica es hacer que las etiquetas de las anotaciones sean demasiado grandes o que contengan tanta información que se salgan de la pantalla o necesiten scroll.\n' +
              ' Una anotación debe ser concisa. Si necesitas mostrar más información, la anotación puede contener un enlace o un botón que lleve al usuario a una vista de detalles más completa.\n\n' +
              '🎯 **Principio clave:** Una anotación debe ser un susurro, no un discurso. Su propósito es aclarar, no abrumar. Debe aparecer y desaparecer con gracia, proporcionar información de un vistazo y, si es necesario, ofrecer una puerta de entrada a una exploración más profunda. Mantenla breve, contextual y directa.\n'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Drilldown ⟹ Annotation|\n➡️ @DesAIgn Sensei When to Use Links, Buttons, and Icons\n⬅️@DesAIgn Sensei Stack of items\n⬅️⬅️@DesAIgn Sensei Drilldown' }
            )
            .setColor('#00E3E3')
        ]
      };
    }
  }
};