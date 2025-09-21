const { EmbedBuilder } = require('discord.js');

module.exports = {

  // PATRÓN 1:
  genintercontr_patron1: {
    patterns: [
      "patrón directional entry",
      "entrada direccional",
      "d-pad ui",
      "directional entry"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
          .setTitle('🧭 Directional Entry: Navegando sin Tocar la Pantalla')
          .setDescription(
            'Antes de que las pantallas táctiles lo dominaran todo, navegábamos por los menús de nuestros teléfonos con una cruceta o D-pad (Directional Pad). Este patrón, **Directional Entry**, se refiere precisamente a ese método de control: usar botones físicos de dirección (arriba, abajo, izquierda, derecha) y un botón central de "seleccionar" para moverse por una interfaz. Aunque parezca antiguo, sigue siendo fundamental para dispositivos sin pantalla táctil o como un método de control alternativo.\n\n' +
            'El funcionamiento se basa en mover el "foco" de un elemento interactivo a otro en una secuencia predecible. Al presionar "abajo", el foco salta al siguiente elemento lógico debajo del actual.\n' +
            'El elemento enfocado debe destacarse visualmente de forma muy clara para que el usuario siempre sepa dónde está. Este método es ideal para listas, cuadrículas y menús simples donde la navegación es principalmente vertical u horizontal.\n' +
            'El sistema debe ser lo suficientemente inteligente como para "envolver" la navegación; por ejemplo, al llegar al final de una lista y presionar "abajo", el foco debería saltar al inicio de la misma.\n\n' +
            'Una mala práctica es diseñar una disposición de elementos en pantalla que no tenga un orden de navegación lógico. Si al presionar "derecha" el foco salta a un elemento que está visualmente arriba y a la izquierda, la experiencia se vuelve caótica e impredecible, rompiendo por completo la confianza del usuario en el sistema.\n\n' +
            '🎯 **Principio clave:** La predictibilidad es la base de la confianza. La navegación direccional debe seguir el orden visual de los elementos en pantalla. Arriba va arriba, abajo va abajo. Cualquier desviación de esta lógica rompe el modelo mental del usuario y genera frustración.\n\n' +
            '💡 **Consejo de mentor:** Cuando diseñes para D-pad, piensa como un jugador de ajedrez. Cada movimiento debe tener un destino claro y lógico. Cierra los ojos e imagina cómo se movería el foco. ¿Es el camino que trazas con tu mente el mismo que sigue la interfaz? Si no lo es, tienes que ajustar tu diseño.\n' 
          )
          .setFooter(
            { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Directional Entry|\n➡️ @DesAIgn Sensei Press-and-Hold\n⬅️@DesAIgn Sensei Controles Interactivos Generales\n⬅️⬅️@DesAIgn Sensei Prototipado' }
          )
            
          .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 2:
  genintercontr_patron2: {
    patterns: [
      "patrón press-and-hold",
      "pulsación larga",
      "mantener presionado ui",
      "press-and-hold"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
          .setTitle('👆 Press-and-Hold: Desbloqueando Acciones Ocultas')
          .setDescription(
              'Imagina que una simple pulsación es llamar a la puerta, pero **Press-and-Hold** (mantener presionado) es usar una llave secreta para abrir un compartimento oculto. Este patrón asigna una función secundaria a un botón o elemento que se activa solo cuando el usuario lo mantiene presionado durante un breve instante. Es una forma de añadir profundidad a la interfaz sin necesidad de añadir más botones.\n\n' +
              'Su uso más común es para acceder a menús contextuales (como las opciones de "copiar" y "pegar" al mantener presionado sobre un texto) o para activar funciones relacionadas pero menos frecuentes. Por ejemplo, una pulsación corta en la tecla -5- escribe el número, pero mantenerla presionada podría abrir el navegador web del teléfono. \n' +
              'Es crucial que el sistema ofrezca una retroalimentación clara de que está registrando la pulsación larga, normalmente a través de una pequeña vibración o una animación que indique que el "temporizador" para la acción secundaria está corriendo.\n\n' +
              'El mayor error es esconder funciones esenciales o de uso frecuente detrás de una pulsación larga. Este tipo de interacción tiene una baja "descubribilidad", lo que significa que muchos usuarios podrían no encontrarla nunca. Debe usarse para acciones secundarias o atajos de "power user", no para tareas fundamentales.\n\n' +
              '❌ **Error común:** Ocultar funciones primarias con este patrón. Si una tarea es fundamental para el uso de tu aplicación, su acceso debe ser directo y visible. No obligues a tus usuarios a jugar a las adivinanzas manteniendo presionados todos los botones para ver qué pasa.\n\n' +
              '💡 **Consejo de mentor:** Cuando implementes el Press-and-Hold, el tiempo lo es todo. El retardo antes de que se active la acción secundaria debe ser lo suficientemente largo para evitar activaciones accidentales, pero lo suficientemente corto para que no se sienta lento. Generalmente, un retardo de entre medio segundo y un segundo funciona bien.\n'
          )
          .setFooter(
            { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Press-and-Hold|\n➡️ @DesAIgn Sensei Focus & Cursors\n⬅️@DesAIgn Sensei Directional Entry\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
          )
          
          .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 3:
  genintercontr_patron3: {
    patterns: [
      "patrón focus & cursors",
      "foco y cursores",
      "manejo del foco en ui",
      "focus & cursors"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎯 Focus & Cursors: El Foco de la Atención')
            .setDescription(
              'En el teatro de la interfaz, el **Focus** (foco) es el actor principal. Es el indicador visual que le dice al usuario qué elemento de la pantalla está actualmente activo y listo para recibir una orden. El **Cursor**, por su parte, es la varita mágica que le permite al usuario mover ese foco. Comprender y diseñar bien estos dos conceptos es fundamental para crear una experiencia de usuario clara y sin ambigüedades.\n\n' +
              'El "foco" debe ser inequívocamente claro. El elemento enfocado necesita un tratamiento visual distintivo (un borde resaltado, un cambio de color de fondo, etc.) que lo separe del resto. Un "cursor", que no siempre es visible y depende del método de entrada (como un D-pad o un trackball), es lo que permite al usuario navegar y cambiar el foco. En la entrada de texto, el cursor toma la forma de una barra parpadeante que indica dónde aparecerá el siguiente carácter.\n\n' +
              'La mala práctica más grave es tener un "foco fantasma", es decir, que ningún elemento en la pantalla parezca estar seleccionado. Esto deja al usuario completamente perdido, sin saber dónde está o qué pasará si presiona el botón de "seleccionar". La otra es tener un foco que no sea visible, por ejemplo, si el color de resaltado es demasiado similar al color de fondo del elemento.\n\n' +
              '🎯 **Principio clave:** Siempre debe haber un foco, y ese foco siempre debe ser visible. Un usuario nunca debería tener que adivinar qué elemento está activo. La claridad del foco es directamente proporcional a la confianza del usuario en la interfaz.\n\n' +
              '❌ **Error común:** Perder el foco después de una acción. Cuando un usuario cierra un diálogo o completa una tarea, el foco debe regresar a un lugar lógico y predecible (normalmente, el elemento que inició la acción), no desaparecer o saltar a la parte superior de la página de forma arbitraria.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Focus & Cursors|\n➡️ @DesAIgn Sensei Other Hardware Keys\n⬅️@DesAIgn Sensei Press-and-Hold\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 4: SELECTORES MÚLTIPLES
  genintercontr_patron4: {
    patterns: [
      "patrón other hardware keys",
      "otras teclas de hardware",
      "diseño para botones físicos",
      "other hardware keys"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔩 Other Hardware Keys: Más Allá de la Pantalla')
            .setDescription(
              'Aunque vivimos en la era táctil, los botones físicos (**Hardware Keys**) siguen siendo una parte vital de la experiencia móvil. Nos referimos a las teclas de volumen, el botón de la cámara, el interruptor de silencio o cualquier otro botón físico que no sea parte del D-pad principal. Estos botones ofrecen una ventaja táctil innegable: puedes usarlos sin mirar la pantalla, sintiendo el "clic" como confirmación.\n\n' +
              'La clave al diseñar para estas teclas es la consistencia y la contextualización. La función de un botón físico puede cambiar dependiendo de la aplicación que esté activa. Por ejemplo, los botones de volumen normalmente controlan el volumen del timbre, pero durante una llamada controlan el volumen del auricular, y en la app de la cámara, pueden actuar como disparador o para hacer zoom. Tu aplicación debe aprovechar estas teclas de una manera que se sienta natural y coherente con el contexto de la tarea.\n\n' +
              'Una mala práctica es secuestrar la función esperada de un botón de hardware para una acción no relacionada y sorprendente. Por ejemplo, si un usuario presiona el botón de "subir volumen" y en lugar de eso la aplicación pasa a la siguiente canción, se rompe una convención fundamental y se genera confusión. Las funciones personalizadas deben ser lógicas y, si es posible, configurables por el usuario.\n\n' +
              '🎯 **Principio clave:** Respeta las convenciones. Los usuarios tienen expectativas muy arraigadas sobre lo que hacen las teclas de hardware. Desviarse de estas convenciones debe hacerse con extrema precaución y solo cuando el beneficio para el usuario sea claro y significativo.\n\n' +
              '💡 **Consejo de mentor:** Ofrece atajos, no sorpresas. Usa las teclas de hardware para potenciar la experiencia, no para reinventarla. Permitir que el botón de la cámara inicie la app de la cámara incluso con el teléfono bloqueado es un atajo potente y esperado. Hacer que ese mismo botón borre un mensaje sería una sorpresa destructiva.\n'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Other Hardware Keys|\n➡️ @DesAIgn Sensei Accesskeys\n⬅️@DesAIgn Sensei Focus & Cursors\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 5: CONMUTADORES BINARIOS
  genintercontr_patron5: {
    patterns: [
      "patrón accesskeys",
      "teclas de acceso",
      "atajos de teclado ui",
      "accesskeys"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⌨️ Accesskeys: Atajos para Power Users')
            .setDescription(
              'Las **Accesskeys** (teclas de acceso) son atajos de teclado, normalmente numéricos, que permiten al usuario saltar directamente a una función o elemento de la interfaz sin tener que navegar hasta él paso a paso con el D-pad.' +
              'Son el teletransporte de la navegación, diseñadas para usuarios frecuentes que han aprendido la disposición de la interfaz y quieren la máxima eficiencia.\n\n' +
              'Normalmente, se muestra un pequeño número junto a cada elemento interactivo del menú. Al presionar la tecla numérica correspondiente en el teclado del dispositivo, se activa esa función inmediatamente.' +
              'Este patrón es especialmente útil en dispositivos con teclado físico y sin pantalla táctil. Es una capa de interacción adicional que convive con la navegación direccional estándar, ofreciendo una ruta rápida para los "power users".\n\n' +
              'El error más grave al implementar Accesskeys es que no sean consistentes. Si en una pantalla el número "1" corresponde a "Bandeja de entrada" y en otra pantalla completamente diferente el "1" corresponde a "Eliminar", se crea una receta para el desastre.' +
              'La asignación de números a funciones comunes debe ser la misma en toda la aplicación para que el usuario pueda crear una memoria muscular fiable.\n\n' +
              '❌ **Error común:** La inconsistencia. Si un usuario aprende un atajo, espera que funcione siempre de la misma manera. Cambiar el significado de una Accesskey en diferentes contextos es peor que no tener ninguna, porque rompe la confianza y puede llevar a errores graves.\n\n' +
              '💡 **Consejo de mentor:** Las Accesskeys son para acelerar, no para confundir.' +
              'Asigna los números más bajos (1, 2, 3...) a las funciones más comunes y utilizadas. Y mantén esas asignaciones sagradas a lo largo de toda la experiencia de tu producto. La consistencia es la clave del aprendizaje y la eficiencia.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Accesskeys|\n➡️ @DesAIgn Sensei Dialer\n⬅️@DesAIgn Sensei Other Hardware Keys\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 6:
  genintercontr_patron6: {
    patterns: [
      "patrón dialer",
      "diseño de marcador telefónico",
      "teclado numérico ui",
      "dialer"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('☎️ Dialer: El Corazón de la Comunicación')
            .setDescription(
              'El **Dialer** (marcador telefónico) es uno de los patrones de interfaz más antiguos y reconocibles del mundo móvil. Es, en esencia, un teclado numérico optimizado para una tarea muy específica: introducir un número de teléfono para iniciar una llamada. Aunque su función principal es simple, su diseño implica varias consideraciones importantes.\n\n' +
              'Un buen Dialer no solo muestra los números. A menudo integra funciones secundarias en las teclas a través del "Press-and-Hold". Por ejemplo, mantener presionada la tecla "1" podría llamar directamente al buzón de voz. Además, a medida que el usuario escribe, el Dialer debe interactuar con otros sistemas, como la lista de contactos, para ofrecer sugerencias de autocompletado en tiempo real (un método conocido como T9-style disambiguation).' +
              'Esto transforma el Dialer de un simple teclado a una potente herramienta de búsqueda.\n\n' +
              'Una mala práctica es no proporcionar una retroalimentación auditiva (tonos DTMF) o háptica (vibración) al presionar las teclas. Esta retroalimentación multisensorial es una convención muy fuerte que confirma al usuario que la pulsación ha sido registrada, especialmente útil cuando se marca sin mirar directamente la pantalla. Eliminarla degrada la experiencia.\n\n' +
              '🎯 **Principio clave:** Un Dialer es más que un campo de entrada, es un centro de inicio de comunicaciones. Su diseño debe ser rápido, eficiente y reducir la carga cognitiva del usuario anticipando sus necesidades con funciones como el autocompletado de contactos.\n\n' +
              '💡 **Consejo de mentor:** Piensa en el Dialer no solo como una herramienta para *iniciar* llamadas, sino también para *gestionar* la comunicación. Integra de forma inteligente el acceso a la lista de llamadas recientes, los contactos favoritos y la búsqueda. Cuanto menos tenga que salir el usuario del Dialer para encontrar a quién quiere llamar, mejor será tu diseño.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Dialer|\n➡️ @DesAIgn Sensei On-screen Gestures\n⬅️@DesAIgn Sensei Accesskeys\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 7:
  genintercontr_patron7: {
    patterns: [
      "patrón on-screen gestures",
      "gestos en pantalla",
      "diseño de gestos táctiles",
      "on-screen gestures"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🖐️ On-screen Gestures: El Lenguaje de las Manos')
            .setDescription(
              'Los **On-screen Gestures** (gestos en pantalla) son el lenguaje nativo de los dispositivos táctiles. En lugar de pulsar botones, el usuario interactúa directamente con los elementos de la interfaz usando movimientos de los dedos como deslizar, pellizcar, arrastrar o tocar. Este patrón crea una experiencia de usuario más fluida, directa y envolvente.\n\n' +
              'Existen gestos para una gran variedad de acciones: un "swipe" o deslizamiento para navegar entre fotos o descartar notificaciones; "pinch to zoom" para ampliar o reducir un mapa o una imagen; y "drag and drop" para mover elementos por la pantalla. El éxito de un diseño basado en gestos depende de dos cosas: que el gesto sea ergonómico y fácil de realizar, y que la interfaz ofrezca pistas sutiles (affordances) que sugieran la posibilidad de la interacción gestual.\n\n' +
              'El error más grave es crear gestos personalizados que no son intuitivos o que entran en conflicto con los gestos estándar del sistema operativo. Los usuarios llegan a tu aplicación con un conocimiento previo de cómo funcionan los gestos comunes (deslizar para desbloquear, pellizcar para hacer zoom). Contradecir estas convenciones es como cambiar el significado de las palabras en medio de una conversación: solo crea frustración.\n\n' +
              '❌ **Error común:** La falta de "descubribilidad". Si una función importante solo es accesible a través de un gesto oculto, la mayoría de los usuarios nunca la encontrará. Los gestos no deben ser un secreto. O se basan en convenciones universales o la interfaz debe enseñar al usuario cómo realizarlos la primera vez.\n\n' +
              '🎯 **Principio clave:** Un buen gesto debe sentirse como una extensión natural de la intención del usuario. Arrastrar un archivo a la papelera es una metáfora directa del mundo real. Pellizcar para hacer algo más pequeño se siente lógico. Busca esta conexión directa entre el movimiento y el resultado para crear interacciones poderosas.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ On-screen Gestures|\n➡️ @DesAIgn Sensei Kinesthetic Gestures\n⬅️@DesAIgn Sensei Dialer\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 8: MENÚS CONTEXTUALES
  genintercontr_patron8: {
    patterns: [
      "patrón kinesthetic gestures",
      "gestos kinestésicos",
      "control por movimiento",
      "kinesthetic gestures"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🏃 Kinesthetic Gestures: La Interfaz es tu Cuerpo')
            .setDescription(
              'Los **Kinesthetic Gestures** (gestos kinestésicos o de movimiento) llevan la interacción un paso más allá: en lugar de tocar la pantalla, el usuario controla la interfaz moviendo el propio dispositivo. Es usar el acelerómetro y el giroscopio para que acciones como inclinar, agitar o girar el teléfono tengan un efecto directo en la aplicación. Es el control más físico e inmersivo de todos.\n\n' +
              'Este patrón se usa comúnmente en juegos, donde inclinar el dispositivo puede dirigir un coche o mover un personaje. Pero su uso no se limita al entretenimiento: agitar el teléfono para deshacer una acción, o levantarlo hacia la oreja para contestar una llamada son ejemplos de gestos kinestésicos que simplifican tareas comunes. La clave es mapear un movimiento físico simple y distintivo a una única acción lógica y clara.\n\n' +
              'El mayor riesgo de este tipo de interacción es la activación accidental. Un gesto demasiado sensible o demasiado común en el movimiento diario (como simplemente caminar) puede disparar acciones no deseadas constantemente, volviéndose extremadamente molesto. El gesto debe ser deliberado e inequívoco.\n\n' +
              '💡 **Consejo de mentor:** Empieza con sutileza. No bases toda tu aplicación en gestos de movimiento. Introdúcelos como atajos opcionales o para funciones "mágicas" que sorprendan y deleiten al usuario. Y siempre, siempre, ofrece una forma alternativa de realizar la misma acción a través de la interfaz táctil tradicional.\n\n' +
              '❌ **Error común:** Mapear el mismo gesto a diferentes acciones en diferentes contextos. Si agitar el teléfono sirve para barajar canciones en la app de música, no debería servir para borrar un correo en la app de email. La consistencia del gesto a través del sistema es fundamental para que el usuario pueda aprenderlo y confiar en él.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Kinesthetic Gestures|\n➡️ @DesAIgn Sensei Remote Gestures\n⬅️@DesAIgn Sensei On-screen Gestures\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  },

  // PATRÓN 9: GESTOS TÁCTILES
  genintercontr_patron9: {
    patterns: [
      "patrón remote gestures",
      "gestos remotos",
      "control sin contacto",
      "remote gestures"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✨ Remote Gestures: Controlando el Aire')
            .setDescription(
              'Los **Remote Gestures** (gestos remotos) son la frontera de la interacción. Aquí, el usuario no toca la pantalla ni mueve el dispositivo, sino que realiza gestos en el espacio, frente al dispositivo, que son capturados por la cámara o por sensores especializados. Es como ser un director de orquesta controlando la interfaz con movimientos de la mano.\n\n' +
              'Este patrón utiliza tecnologías de visión por computadora para interpretar los movimientos del usuario. Por ejemplo, mover la mano de lado a lado para pasar las páginas de un libro de recetas sin tener que tocar la pantalla con las manos sucias, o levantar la palma de la mano para pausar un vídeo.La interacción debe basarse en gestos grandes, claros y deliberados para evitar interpretaciones erróneas por parte del sistema.\n\n' +
              'El principal desafío de este patrón es la retroalimentación. Como no hay contacto físico, es absolutamente crucial que la interfaz responda instantáneamente al gesto del usuario, mostrando un cursor que sigue su mano o resaltando el elemento que está "apuntando". Sin esta retroalimentación visual constante, el usuario se siente desconectado y sin control, como si estuviera hablando con una pared.\n\n' +
              '🎯 **Principio clave:** En la interacción sin contacto, la retroalimentación visual lo es todo. El sistema debe "mostrarle" al usuario que lo está "viendo". Un cursor que sigue la mano o un resaltado que responde al gesto son el puente que conecta la intención del usuario con la acción de la máquina.\n\n' +
              '❌ **Error común:** La ambigüedad del gesto. Un gesto remoto debe ser único y estar mapeado a una sola acción. Si el mismo movimiento de la mano puede ser interpretado de varias maneras por el sistema, la interacción se volverá un ejercicio de frustración y azar.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Controles Interactivos Generales ⟹ Remote Gestures|\n⬅️@DesAIgn Sensei Kinesthetic Gestures\n⬅️⬅️@DesAIgn Sensei Controles Interactivos Generales' }
            )
            .setColor('#F8A78C')
        ]
      };
    }
  }
};