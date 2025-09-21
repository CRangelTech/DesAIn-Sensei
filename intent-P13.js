const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  sls_patron1: {
    patterns: [
      "¿qué son los controles de brillo de pantalla?",
      "patrón de brillo de pantalla",
      "brillo de pantalla",
      "controles de brillo de pantalla"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Controles de Brillo de Pantalla: Visibilidad Siempre al Máximo ☀️🌙')
            .setDescription(
              'Aunque la mayoría de los dispositivos modernos ajustan el brillo de la pantalla automáticamente, es fundamental que el usuario siempre tenga la opción de modificarlo manualmente. La visibilidad de la pantalla es la clave de la interacción, y cualquier degradación en su rendimiento puede hacer que tu interfaz sea incómoda o incluso ilegible.\n\n' +
              '**Guía Práctica para la Gestión del Brillo:**\n' +
              '* **Control Manual Indispensable:** Por muy buena que sea la función de brillo automático, los usuarios necesitan la capacidad de anularla. Piensa en situaciones como la luz solar directa, ambientes con poca luz o la necesidad de privacidad en un espacio público.\n' +
              '* **Acceso Sencillo:** Los controles de brillo deben ser fáciles de encontrar y ajustar. Ubicaciones comunes incluyen los ajustes rápidos (como la barra de notificaciones) o la configuración principal de la pantalla.\n' +
              '* **Impacto en la Batería:** Considera cómo el aumento del brillo afecta la duración de la batería del dispositivo. Si es relevante, informa al usuario sobre este impacto cuando ajuste el brillo a niveles muy altos.\n' +
              '* **Comodidad y Legibilidad:** El objetivo principal es asegurar que el contenido de la pantalla sea legible y cómodo de ver en una amplia variedad de condiciones de iluminación. Un buen diseño de brillo se adapta al entorno del usuario, no al revés.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Pantallas, luces y sensore ⟹ Brillo de pantalla|\n➡️ @DesAIgn Sensei Orientación de pantalla\n⬅️@DesAIgn Sensei Pantallas, luces y sensore'}
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },

  sls_patron2: {
    patterns: [
      "¿Qué es la orientación en interfaces móviles?",
      "Patrón de orientación de pantalla",
      "Modo retrato y paisaje",
      "Adaptación a la rotación del dispositivo",
      "orientation de pantala",
      "orientación de pantalla"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Orientación: Tu Interfaz se Adapta a Cada Giro 🔄')
            .setDescription(
              'Algunos de los dispositivos deben permitir cambios de orientación, es decir, la capacidad de mostrar contenido tanto en formato vertical (retrato) como horizontal (paisaje). Esto asegura que la información se presente de la manera más legible y cómoda para el usuario, sin importar cómo sostenga el dispositivo. La mayoría de los móviles detectan esto automáticamente, pero la flexibilidad es clave.\n\n' +
              '**Recomendaciones para un Diseño Adaptativo a la Orientación:**\n' +
              '* **Flexibilidad Crucial:** El contenido de tu aplicación debe adaptarse de forma fluida y elegante a ambas orientaciones. Esto es vital para la usabilidad, ya que los usuarios sujetan el dispositivo de diferentes maneras para distintas tareas (por ejemplo, escribir en horizontal, leer en vertical).\n' +
              '* **Detección Automática con Sensores:** Los dispositivos modernos utilizan acelerómetros o giroscopios para detectar automáticamente cuándo el usuario gira el teléfono. Asegúrate de que tu interfaz responda a esta detección.\n' +
              '* **Control Manual Indispensable:** Es fundamental proporcionar siempre una opción para que el usuario bloquee la orientación de la pantalla (por ejemplo, un botón de "bloqueo de rotación" en los ajustes rápidos). Esto evita rotaciones no deseadas cuando el usuario está recostado o en una posición incómoda.\n' +
              '* **Contenido Adaptado:** Asegúrate de que los diseños, imágenes y el texto se reorganicen correctamente y permanezcan legibles en todas las orientaciones compatibles. Evita que el contenido se recorte o distorsione.\n' +
              '* **Puntos de Contacto Accesibles:** Verifica que los elementos táctiles (botones, enlaces) sigan siendo fáciles de alcanzar y tengan un tamaño adecuado en ambas orientaciones.\n' +
              '* **Métodos de Entrada:** Considera cómo los teclados virtuales y otros métodos de entrada se adaptan a las diferentes orientaciones para mantener una experiencia de usuario fluida.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Pantallas, luces y sensore ⟹ Orientación de pantalla|\n➡️ @DesAIgn Sensei Ubicación\n⬅️@DesAIgn Sensei Brillo de pantalla\n⬅️⬅️@DesAIgn Sensei Pantallas, luces y sensore'}
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },

  sls_patron3: {
    patterns: [
      "patrón de ubicación",
      "servicios de localización en apps",
      "gps en móviles",
      "ubicación",
      "ubicacion"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Ubicación: Tu App en el Mapa del Mundo del Usuario 📍🌐')
            .setDescription(
              'La capacidad de los dispositivos para determinar su ubicación (ya sea por GPS, triangulación de celdas o Wi-Fi) es una de sus características más poderosas. La disponibilidad y precisión de esta información deben ser comunicadas de forma clara al usuario, ya que la ubicación puede activar funciones o notificaciones clave.\n\n' +
              '**Consejos para Integrar la Ubicación en tu Diseño:**\n' +
              '* **Transparencia Total:** Informa al usuario de manera clara y concisa cuándo tu aplicación está utilizando los servicios de ubicación y, lo que es más importante, por qué. Ofrece controles sencillos para activar o desactivar el acceso a la ubicación, tanto a nivel de aplicación como global.\n' +
              '* **Niveles de Precisión:** Ten en cuenta que existen diferentes grados de precisión en la ubicación (GPS, Wi-Fi, torres celulares). Si es relevante para la experiencia, considera comunicar al usuario el nivel de precisión que se está utilizando (por ejemplo, "baja precisión", "alta precisión").\n' +
              '* **Privacidad Ante Todo:** Aborda las preocupaciones de privacidad explicando cómo se utilizan los datos de ubicación y si se comparten. Los usuarios deben tener un control granular sobre sus datos de localización.\n' +
              '* **Activadores Contextuales:** La ubicación es un excelente disparador para notificaciones o contenido contextual. Por ejemplo, "Estás cerca de tu cafetería favorita" o "Alerta meteorológica para tu zona actual".\n' +
              '* **Impacto en la Batería:** Advierte a los usuarios que el rastreo continuo de la ubicación puede agotar la batería del dispositivo.\n' +
              '* **Manejo de la Ausencia de Ubicación:** Diseña tu aplicación para situaciones en las que la información de ubicación no esté disponible o el usuario haya denegado el permiso. La aplicación debe seguir siendo funcional, quizás ofreciendo la opción de ingresar la ubicación manualmente.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Pantallas, luces y sensore ⟹ Ubicación|\n➡️ @DesAIgn Sensei Indicador LED\n⬅️@DesAIgn Sensei Orientación de pantalla\n⬅️⬅️@DesAIgn Sensei Pantallas, luces y sensore'}
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },

  sls_patron4: {
    patterns: [
      "patrón de luz led",
      "indicadores luminosos",
      "luz led para notificaciones",
      "led",
      "luz led",
      "indicador led"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('LED: La Pequeña Luz que Dice Mucho 🔵🟢🔴')
            .setDescription(
              'El LED (diodo emisor de luz) es una pequeña luz de bajo consumo que se utiliza en los dispositivos para indicar estados y el estado de la batería, la conectividad y las alertas. Aunque a veces pasa desapercibido, es una herramienta poderosa para comunicar información de un vistazo, especialmente cuando la pantalla principal está apagada o el dispositivo no está en las manos del usuario.\n\n' +
              '**Uso Estratégico del LED en tu Diseño:**\n' +
              '* **Componente Visual Indispensable:** Una notificación LED siempre debe tener un significado visual que no requiera el uso de la pantalla principal. Su propósito es ser informativa incluso cuando la pantalla está apagada.\n' +
              '* **Propósito Principal:** Los LEDs son excelentes para ofrecer notificaciones pasivas y rápidas. Piensa en el teléfono en el bolsillo o en la mesa, donde una luz intermitente puede indicar un mensaje nuevo o una llamada perdida sin molestar.\n' +
              '* **Codificación por Colores:** Si el dispositivo lo soporta, utiliza diferentes colores para indicar distintos tipos de notificaciones. Por ejemplo, verde para carga completa, azul para un mensaje nuevo, rojo para batería baja. Mantén la coherencia en el significado de los colores en todo el sistema y en tu aplicación.\n' +
              '* **Patrones de Parpadeo:** Los patrones de parpadeo (lento para carga, rápido para una alerta urgente) pueden transmitir información adicional de forma eficiente.\n' +
              '* **Minimalismo:** Evita la tentación de sobrecargar el uso del LED. Demasiadas luces parpadeando pueden ser distractoras o confusas. Resérvalo para alertas importantes y pasivas.\n' +
              '* **Control del Usuario:** Permite a los usuarios personalizar o desactivar las notificaciones LED para eventos específicos si las encuentran molestas.\n' +
              '* **Complemento, No Sustituto:** El LED debe complementar, no reemplazar, otros mecanismos de alerta como el audio, la vibración y las notificaciones en pantalla. Trabajan juntos para una experiencia completa.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Pantallas, luces y sensore ⟹ Indicador LED|\n⬅️@DesAIgn Sensei Ubicación\n⬅️⬅️@DesAIgn Sensei Pantallas, luces y sensore'}
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  }
};