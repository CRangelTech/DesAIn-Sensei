const { EmbedBuilder } = require('discord.js');

module.exports = {
  cyc_patron1: {
    patterns: [
      "patrón confirmation",
      "cómo implementar confirmaciones",
      "diálogos de confirmación móvil",
      "confirmación",
      "confirmacion",
      "confirmation"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✅ Confirmation: Decisiones con Consecuencias')
            .setDescription(
              "Imagina que estás a punto de borrar un archivo importante. En ese instante, la interfaz te pregunta: *'¿Estás realmente seguro?'*. Ese pequeño momento de pausa es el patrón **Confirmation**, un guardián que se interpone entre una acción y sus consecuencias, especialmente cuando estas son irreversibles.\n\n"+
              "Este patrón no es solo un pop-up, es un diálogo deliberado con el usuario. Su función es detener el flujo de una tarea para solicitar una decisión explícita, forzando al usuario a prestar atención y prevenir errores críticos. Se presenta de forma *modal*, bloqueando el resto de la interfaz hasta que se toma una decisión. Esto asegura que no puedas ignorarlo y accidentalmente pierdas datos o realices una acción que no querías.\n\n"+
              "El secreto de una buena confirmación está en su claridad y propósito. Los botones nunca deben ser un vago 'Sí' o 'No'. En su lugar, deben describir la acción que realizan: 'Eliminar Archivo', 'Guardar Cambios' o 'Salir sin Guardar'. Así, el usuario entiende perfectamente las consecuencias de cada elección sin tener que leer detenidamente el texto descriptivo, que a menudo se ignora en la prisa.\n\n"+
              "Pero cuidado, este patrón es un arma de doble filo. Si lo usas para acciones de bajo riesgo (como ampliar una imagen), solo conseguirás frustrar al usuario, interrumpiendo su camino sin una buena razón. Cada confirmación innecesaria es una piedra en el zapato de la experiencia de usuario.\n\n"+
              "🎯 **Principio clave:** Tu diseño debe dar poder, no crear obstáculos. Una confirmación es un escudo, no una barrera. Úsalo solo cuando el riesgo de un error del usuario sea mayor que la molestia de la interrupción."
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Control y Confirmación ⟹ Confirmación|\n➡️ @DesAIgn Sensei Sign On\n⬅️@DesAIgn Sensei Control y Confirmación\n⬅️⬅️@DesAIgn Sensei Prototipado' }
            )
            .setColor('#2D9BFF')
        ]
      };
    }
  },

  cyc_patron2: {
    patterns: [
      "diseño de login móvil",
      "patrón sign on",
      "autenticación en móviles",
      "sign on"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔑 Sign On: Acceso Inteligente')
            .setDescription(
              "El **Sign On** (o inicio de sesión) es mucho más que un formulario; es la puerta de entrada a la experiencia que has creado. En el diseño dispositivos, donde los dispositivos son extensiones personales, este patrón debe ser tratado con un cuidado especial, equilibrando seguridad y comodidad.\n\n"+
              "El error más grande es pensar que más seguridad siempre es mejor. Los dispositivos personales, a menudo ya protegidos por un código de acceso general. Añadir capas de autenticación a tu app sin una razón crítica (como en apps bancarias) puede ser redundante y molesto. A menudo, un recordatorio para que el usuario configure la seguridad del dispositivo es más útil que forzar un login en tu app.\n\n"+
              "Cuando la autenticación es necesaria, el contexto lo es todo. Si el sistema ya conoce al usuario (por ejemplo, en una segunda visita), ¿por qué pedirle su nombre de usuario de nuevo? Muestra su avatar y su nombre, y pide únicamente la contraseña. Esto no solo agiliza el proceso, sino que le da al usuario la confianza de que está en el lugar correcto.\n\n"+
              "❌ **Error común:** Importar directamente los paradigmas de escritorio. Por ejemplo, el campo de 'Confirmar contraseña' es una pesadilla en el móvil. La dificultad de escribir una contraseña compleja dos veces sin errores en un teclado virtual es tan alta que muchos usuarios simplemente no podrán completar el proceso. Busca alternativas más inteligentes y adaptadas al contexto.\n"
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Control y Confirmación ⟹ Sign On|\n➡️ @DesAIgn Sensei Exit Guard\n⬅️@DesAIgn Sensei Confirmación\n⬅️⬅️@DesAIgn Sensei Control y Confirmación' }
            )
            .setColor('#2D9BFF')
        ]
      };
    }
  },

  cyc_patron3: {
    patterns: [
      "cómo prevenir salidas accidentales",
      "patrón exit guard",
      "proteger al salir de una app",
      "exit guard"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🚪 Exit Guard: El Guardián de la Salida')
            .setDescription(
              "Estás escribiendo un correo largo y, de repente, tu pulgar roza el botón de 'Atrás'. Sientes un escalofrío. ¿Se ha perdido todo? El **Exit Guard** es el patrón diseñado para evitar exactamente ese momento de pánico. Es el guardián que aparece para decir: *'¡Espera! Si te vas ahora, perderás tu trabajo. ¿Estás seguro?'*.\n\n"+
              "Su función es interrumpir una acción de salida (de una pantalla, un proceso o la app entera) cuando esta podría causar una pérdida de datos catastrófica o irrecuperable. Se implementa como un diálogo modal que detiene la salida, informa al usuario de las consecuencias y le obliga a tomar una decisión consciente: continuar y perder los datos, o cancelar y volver a su tarea.\n\n"+
              "Este patrón es una medida de protección explícita y debe usarse con moderación. Su presencia se justifica solo en situaciones de alta criticidad, como en formularios de pago, editores de contenido complejo o procesos de configuración largos donde la recuperación de los datos sería imposible o muy frustrante.\n\n"+
              "Antes de implementar un Exit Guard, siempre debes preguntarte si existe una alternativa más elegante. ¿Puedes guardar automáticamente el trabajo del usuario como un borrador? Si un usuario puede salir de un editor de texto y, al volver, encontrar su borrador esperándolo, la necesidad de un Exit Guard desaparece. Esta protección invisible es a menudo una experiencia de usuario superior.\n\n"+
              "❌ **Error común:** Creer que toda salida necesita un guardián. Abusar de este patrón crea una sensación de encierro, como si la aplicación no quisiera dejarte ir. Úsalo solo como último recurso cuando la protección automática de datos (auto-guardado) no es factible o suficiente para prevenir una pérdida realmente grave."
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Control y Confirmación ⟹ Exit Guard|\n➡️ @DesAIgn Sensei Cancel Protection\n⬅️@DesAIgn Sensei Sign On\n⬅️⬅️@DesAIgn Sensei Control y Confirmación' }
            )
            .setColor('#2D9BFF')
        ]
      };
    }
  },

  cyc_patron4: {
    patterns: [
      "recuperar datos borrados",
      "patrón cancel protection",
      "protección contra cancelación",
      "cancel protection"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('↩️ Cancel Protection: Tu Red de Seguridad')
            .setDescription(
              "El patrón **Cancel Protection** es la máxima expresión de respeto por el tiempo y el esfuerzo del usuario. No se trata de un único componente, sino de una filosofía de diseño que busca proteger y preservar los datos del usuario de forma proactiva, perdonando los errores accidentales.\n\n"+
              "Imagina que estás llenando un formulario y accidentalmente presionas el botón 'Limpiar todos los campos'. En lugar de perder todo, aparece un botón de 'Deshacer' que te salva. O quizás abandonas un formulario a la mitad; cuando vuelves, la aplicación ha recordado todo lo que escribiste y te lo ofrece de nuevo. Eso es Cancel Protection en acción.\n\n"+
              "Este patrón se manifiesta de varias formas:\n\n"+
              "1.  **Protección Implícita:** Modificando sutilmente las interacciones para evitar desastres. Por ejemplo, si mantienes presionada la tecla de borrar, esta se detiene al llegar al final de un campo, en lugar de saltar al campo anterior y seguir borrando.\n\n"+
              "2.  **Repoblación de Datos:** Cuando un usuario regresa a una tarea o formulario que abandonó, el sistema rellena automáticamente la información que había ingresado previamente, dándole la opción de continuar o empezar de cero.\n\n"+
              "3.  **Protección Explícita:** Proporcionando herramientas directas de recuperación, como un botón 'Deshacer' después de una acción de borrado, o guardando automáticamente las entradas en el historial de autocompletar.\n\n"+
              "La clave está en anticipar los posibles fallos y construir una red de seguridad invisible. El usuario no debería tener que pensar en guardar; el sistema debería hacerlo por él.\n\n"+
              "🎯 **Principio clave:** El mejor diseño anticipa el error y lo perdona. No esperes a que el usuario grite '¡No!'; diseña sistemas que susurren 'Tranquilo, lo tengo guardado por si acaso'. El trabajo del usuario es sagrado y tu diseño debe protegerlo como tal."
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Control y Confirmación ⟹ Cancel Protection|\n➡️ @DesAIgn Sensei Timeout\n⬅️@DesAIgn Sensei Exit Guard\n⬅️⬅️@DesAIgn Sensei Control y Confirmación' }
            )
            .setColor('#2D9BFF')
        ]
      };
    }
  },

  cyc_patron5: {
    patterns: [
      "manejo de sesiones expiradas",
      "patrón timeout",
      "inactividad en móviles",
      "timeout"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⏳ Timeout: Seguridad en la Inactividad')
            .setDescription(
            "Estás realizando una transacción bancaria en tu móvil, pero te distraes y dejas el teléfono sobre la mesa. El patrón **Timeout** es el guardián silencioso que, tras un período de inactividad, bloquea la sesión para proteger tu información sensible de ojos ajenos.\n\n"+
            "Este patrón es fundamental en sistemas de alta seguridad o en dispositivos de acceso público (como kioscos), donde un usuario puede abandonar una sesión activa. Sin embargo, en el diseño, debemos evolucionar más allá del simple cronómetro, que es un legado del mundo de escritorio.\n\n"+
            "Un enfoque moderno y mucho más inteligente es usar los sensores del dispositivo. En lugar de un temporizador fijo, la aplicación puede usar el acelerómetro para detectar si el teléfono ha sido dejado sobre una superficie. Si es así, puede bloquear la sesión rápidamente, asumiendo que el usuario ya no le está prestando atención. Esto es contextualmente más relevante y menos intrusivo.\n\n"+
            "Cuando un timeout es inevitable, la experiencia debe ser fluida. Un diálogo modal debe aparecer explicando claramente la razón (*'Sesión bloqueada por inactividad'*), no con jerga técnica como *'Error de sesión'*. Y lo más importante: al re-autenticarse, el usuario debe ser devuelto exactamente al punto donde lo dejó, no a una página de inicio genérica. Perder el progreso después de un timeout es una de las experiencias más frustrantes.\n\n"+
            "💡 **Consejo de mentor:** El contexto es el rey. Antes de usar un cronómetro, pregúntate si el dispositivo ya sabe que el usuario no está ahí (¡los sensores son tus mejores aliados!). Y si debes interrumpir una sesión, hazlo con amabilidad: explica por qué, protege la información y guía al usuario de vuelta exactamente al mismo lugar. La seguridad nunca debe sentirse como un castigo."            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Control y Confirmación ⟹ Timeout|\n⬅️@DesAIgn Sensei Cancel Protection\n⬅️⬅️@DesAIgn Sensei Control y Confirmación' }
            )
            .setColor('#2D9BFF')
        ]
      };
    }
  }
};