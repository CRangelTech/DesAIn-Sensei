const { EmbedBuilder } = require('discord.js');

module.exports = {

  audiovibration_patron1: {
    patterns: [
      "patrón de tonos",
      "feedback con sonidos",
      "sonidos en diseño de interfaces",
      "tonos",
      "tono"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Tonos: Más Allá del Simple Bip 🔊')
            .setDescription(
              'Los tonos son sonidos no verbales que tu interfaz usa para darte feedback o alertarte sobre algo. Piensa en ellos como pequeñas señales auditivas que confirman una acción o te avisan de una condición. El desafío es que no se vuelvan confusos, se pierdan en el ruido de fondo o sean tan frecuentes que los ignoremos por completo. \n\n' +
              '**Consejos Clave para Diseñar con Tonos:**\n' +
              '* **Feedback Inmediato:** Usa tonos para confirmar acciones directas del usuario, como pulsar un botón o hacer un gesto. Son especialmente útiles en pantallas táctiles que no tienen el "clic" físico de una tecla. \n' +
              '* **Alertas Inteligentes:** Las alertas te notifican sobre eventos independientes de tus acciones (ej. un SMS o una cita). Asegúrate de que las notificaciones visuales persistan hasta que el usuario las descarte. \n' +
              '* **Apoyo Visual y Táctil:** Un tono siempre debe ir acompañado de al menos un componente visual o táctil. Si suena una alerta, ¡que haya un elemento claro en pantalla que la explique! \n' +
              '* **Precaución con los Recordatorios:** No abuses de los tonos repetitivos. Úsalos solo para situaciones muy sensibles al tiempo, como una alarma. Para mensajes de menor prioridad, un solo aviso suele ser suficiente. \n' +
              '* **Silenciado Inteligente:** Permitir silenciar la parte auditiva de una alerta sin descartar la condición completa es vital. Por ejemplo, al desbloquear el dispositivo se puede silenciar el tono, pero la notificación visual permanece. \n' +
              '* **Coherencia en el Sonido:** El tipo de tono debe corresponder a la acción. Un "clic" para una pulsación de tecla, un "zumbido" para un error. \n' +
              '* **Evita Sobrecargar:** Nunca reproduzcas más de un tono a la vez. No necesitas más de un sonido para captar la atención del usuario. \n' +
              '* **Ajuste al Entorno:** En lugar de simplemente hacer los sonidos más fuertes en ambientes ruidosos, considera ajustar el tono o usar variaciones que se perciban mejor. \n\n' +
              '**🚨 ¡Cuidado con la Fatiga de Alarma! 🚨**\n' +
              'Este es el mayor riesgo. Si tus sonidos son demasiado genéricos, comunes o similares a otros en el entorno, el cerebro del usuario puede empezar a filtrarlos como "ruido", haciendo que ignore alertas críticas, incluso de forma inconsciente. Usa la menor cantidad posible de sonidos diferentes. \n' +
              'Por otro lado, la falta total de feedback auditivo, especialmente para errores o respuestas demoradas, es un riesgo. Los usuarios podrían pensar que su acción se completó cuando no fue así.\n\n\nSonidos que informen, no que agoten.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Audio y Vibración ⟹ Tonos|\n➡️ @DesAIgn Sensei Entrada de voz\n⬅️@DesAIgn Sensei Audio y Vibración'}
            )
            .setColor('#A83DFF')
        ]
      };
    }
  },

  audiovibration_patron2: {
    patterns: [
      "patrón de entrada de voz",
      "control por voz en dispositivos",
      "voz a texto en apps",
      "entrada de voz",
      "entrada de vos"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Entrada de Voz: El Dispositivo te Escucha 🗣️')
            .setDescription(
              'La entrada de voz permite a los usuarios controlar el dispositivo o ingresar texto sin la necesidad de manipularlo físicamente. Piensa en la conveniencia de decirle a tu teléfono que haga una llamada mientras tus manos están ocupadas. \n\n' +
              '**¿Por qué es tan valiosa en el móvil?**\n' +
              'Los dispositivos están en una posición única para aprovechar la voz como mecanismo de entrada. Son omnipresentes, lo que satisface la demanda de métodos de entrada alternativos para usuarios con baja visión o dificultades motoras. Además, por seguridad, como al usar la navegación mientras conduces, se necesita un control "manos libres" y "ojos libres". Muchos ya cuentan con hardware optimizado para comunicaciones de voz. \n\n' +
              '**Consideraciones para el Diseño de Entrada de Voz:**\n' +
              '* **UI de Voz Completa:** La entrada de voz debe ser parte de una interfaz de usuario de voz completa, no solo un paso aislado. La comunicación debe ser clara y concisa, y los cambios de estado deben anunciarse, ya que el usuario no puede mirar la pantalla. \n' +
              '* **Comandos de Voz vs. Voz a Texto:**\n' +
              '    * **Comando de Voz:** Para un número limitado de comandos preestablecidos (ej. "Llamar a mamá"). Requiere que el usuario hable las frases exactas. \n' +
              '    * **Voz a Texto (Reconocimiento de Voz):** Permite dictar texto arbitrario. Preferiblemente, usa sistemas "independientes del usuario" que no requieran configuración de perfil de voz. \n' +
              '* **Activación Inteligente:** Escuchar constantemente la voz gasta batería y puede llevar a activaciones accidentales. Considera una pulsación de tecla para activar el modo de entrada de voz, como una pulsación larga del botón del altavoz. \n' +
              '* **Confirmación de Comando:** Después de la entrada, reproduce el comando interpretado por el sistema y ofrece una breve pausa para que el usuario pueda corregir o cancelar antes de que se ejecute. \n' +
              '* **Transición Fluida:** Diseña cuidadosamente cómo el usuario cambia entre el comando de voz y el dictado de texto. \n' +
              '* **Salida Sencilla:** Proporciona un método fácil para salir del modo de entrada de voz y volver a la entrada por teclado o pantalla táctil, sin abandonar el proceso actual. '
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Audio y Vibración ⟹ Entrada de voz |\n➡️ @DesAIgn Sensei Lectura de Voz\n⬅️@DesAIgn Sensei Tonos\n⬅️⬅️@DesAIgn Sensei Audio y Vibración'}
            )
            .setColor('#A83DFF')
        ]
      };
    }
  },

  audiovibration_patron3: {
    patterns: [
      "patrón de lectura de voz",
      "voicereadback",
      "lectura de voz"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Lectura de Voz: Tu Interfaz, Tu Narrador Personal 📖🎧')
            .setDescription(
              'La lectura de voz, o "Voice Readback", es la capacidad de un dispositivo móvil para leer en voz alta el texto que se muestra en la pantalla. Es una función esencial para la accesibilidad, permitiendo que usuarios que no pueden ver o leer la pantalla accedan y comprendan el contenido. \n\n' +
              '**Guía Práctica para la Implementación de Lectura de Voz:**\n' +
              '* **Canal de Salida Integral:** Cuando la entrada de voz se utiliza como una interfaz de usuario completa, la lectura de voz se convierte en su canal de salida principal. \n' +
              '* **Comunicación Clara del Estado:** Asegúrate de que los cambios de estado de la interfaz se comuniquen claramente a través de la voz, ya que el usuario no puede ver la pantalla para entender lo que sucede. \n' +
              '* **Mejora de la Comprensión:** Para que la voz sintética sea más fácil de entender, inserta pausas gramaticales. Esto mejora la retención de la información auditiva por parte del usuario. \n' +
              '* **Confirmación de Entradas:** Después de que el usuario ingresa un comando por voz, el sistema debe leer en voz alta cómo interpretó ese comando antes de ejecutarlo. Ofrece una breve pausa después de la lectura para que el usuario tenga la oportunidad de corregir o cancelar si es necesario. \n' +
              '* **Ejemplos Comunes:** Un ejemplo claro de lectura de voz es la dirección giro a giro en una aplicación de navegación, que te guía sin que tengas que mirar el mapa. '
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Audio y Vibración ⟹ Lectura de Voz|\n➡️ @DesAIgn Sensei Notificaciones de Voz\n⬅️@DesAIgn Sensei Entrada de voz\n⬅️⬅️@DesAIgn Sensei Audio y Vibración'}
            )
            .setColor('#A83DFF')
        ]
      };
    }
  },

  audiovibration_patron4: {
    patterns: [
      "patrón de notificaciones de voz",
      "notificaciones de voz"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Notificaciones de Voz: Tu Dispositivo te Habla Directamente 🗣️🔔')
            .setDescription(
              'Las notificaciones de voz permiten que los dispositivos te informen sobre condiciones, alarmas, alertas y contenido relevante o sensible al tiempo sin que necesites mirar la pantalla. Son increíblemente útiles cuando no tienes el dispositivo en la mano o no puedes mirarlo. \n\n' +
              '**Pautas para Notificaciones de Voz Efectivas:**\n' +
              '* **Claridad y Concisión:** Utiliza una sintaxis clara y mantén los mensajes cortos y simples. El objetivo es que la información se capte rápidamente. \n' +
              '* **Considera el Ruido Ambiental (Relación Señal/Ruido):** Para que un mensaje de voz se entienda bien en un entorno ruidoso, el nivel del habla debe ser al menos 6 decibelios (dB) más alto que el ruido de fondo. Ten en cuenta que en niveles altos de ruido, la inteligibilidad de la voz sintética disminuye y las consonantes pueden confundirse fácilmente. \n' +
              '* **Mejora el Reconocimiento del Habla:**\n' +
              '    * Las palabras se reconocen mejor en contexto (dentro de una oración) que aisladas, especialmente en entornos ruidosos. \n' +
              '    * Usa palabras comunes y familiares para el usuario para aumentar el reconocimiento. \n' +
              '    * Si el usuario tiene conocimiento previo del tema de la oración, su capacidad de reconocimiento mejora. \n' +
              '* **Ejemplos de Uso:** Piensa en recordatorios para tomar medicamentos, o el dispositivo pidiéndote que repitas tu última entrada porque no la entendió. \n' +
              '* **Independencia Visual:** Estas notificaciones son vitales para mantener al usuario informado cuando su atención visual está en otra parte o cuando el dispositivo está fuera de su vista. '
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Audio y Vibración ⟹ Notificaciones de Voz|\n➡️ @DesAIgn Sensei Vibración\n⬅️@DesAIgn Sensei Lectura de Voz\n⬅️⬅️@DesAIgn Sensei Audio y Vibración'}
            )
            .setColor('#A83DFF')
        ]
      };
    }
  },

  audiovibration_patron5: {
    patterns: [
      "patrón de salida háptica",
      "haptic output",
      "salida háptic",
      "vibración",
      "vibracion"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Vibración ó Salida Háptica: Siente tu Interfaz 🖐️✨')
            .setDescription(
              'La salida háptica se refiere a las alertas vibratorias y el feedback táctil que un dispositivo proporciona para asegurar la percepción y enfatizar los mecanismos de la interfaz de usuario. Nuestro cuerpo, especialmente la piel, es muy sensible a la presión, lo que nos permite sentir estas vibraciones estemos donde estemos, sosteniendo el dispositivo o llevándolo en el bolsillo. \n\n' +
              '**Beneficios y Recomendaciones para la Háptica:**\n' +
              '* **Soporte Multi-Sensorial:** La háptica es un excelente respaldo cuando los canales visuales y auditivos están sobrecargados. El sentido del tacto puede responder tan rápido como el oído y más rápido que la vista, lo que la hace ideal en entornos ruidosos o con visibilidad limitada. \n' +
              '* **Usos Comunes:** Se utiliza para una vibración localizada al pulsar una tecla, un tono de llamada configurado en vibración, o como respuesta en aplicaciones (ej. sentir una vibración cuando "pescas" algo en un juego). \n' +
              '* **Gestión de Batería:** La háptica puede consumir rápidamente la batería. Siempre ofrece la opción de activar o desactivar la retroalimentación háptica. \n' +
              '* **Evita la Sobrecarga:** Si abusas de la háptica, el usuario puede acostumbrarse y empezar a ignorar las respuestas, reduciendo su atención. Úsala de forma apropiada. \n' +
              '* **Coexistencia con el Audio:** Si combinas vibración con tonos, asegúrate de que no entren en conflicto. \n' +
              '* **Vibraciones Repetidas:** Las alertas hápticas deben vibrar repetidamente. Una sola vibración podría ser interpretada como un accidente de percepción y la alerta se perdería. \n' +
              '* **Prioridad del Audio:** El audio tiene prioridad sobre la háptica, especialmente durante la reproducción de medios o llamadas. Nunca interrumpas una llamada para reproducir una alerta háptica. \n' +
              '* **Fatiga de Alarma Háptica:** Al igual que con los tonos, la háptica genérica o muy común puede causar fatiga de alarma, haciendo que el usuario descarte la alerta. Evita usar una simple vibración para todo. \n' +
              '* **No Multiples Vibraciones:** Evita reproducir múltiples vibraciones a la vez. Aunque el dispositivo lo soporte, generalmente no se perciben con precisión y pueden convertirse en ruido. '
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Audio y Vibración ⟹ Vibración|\n⬅️@DesAIgn Sensei Notificaciones de Voz\n⬅️⬅️@DesAIgn Sensei Audio y Vibración'}

            )
            .setColor('#A83DFF')
        ]
      };
    }
  }
};
