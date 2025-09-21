const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  LIndicators_patron1: {
    patterns: ["ordered data", "formateo de datos", "datos estructurados"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📊 Patrón: Ordered Data')
            .setDescription(
              'Imagina que abres tu lista de contactos y no tienes idea de si está ordenada por nombre, por apellido o por los últimos añadidos.\n' +
              'Es confuso, ¿verdad? El patrón **Ordered Data** (Datos Ordenados) es una simple etiqueta que resuelve este problema, indicando claramente el criterio por el cual una lista de información está organizada.\n' +
              'Es una herramienta fundamental para dar claridad y un sentido de control al usuario.\n\n' +
              'Su implementación es sencilla: se trata de una etiqueta de texto, colocada normalmente al principio de la lista, que describe el método de ordenamiento actual (por ejemplo, "Ordenado por: Nombre, A-Z").\n' +
              'Esto elimina las suposiciones y permite al usuario entender la lógica de la información que está viendo de un solo vistazo.\n' +
              'Aunque puede combinarse con controles para cambiar el orden, su función principal y más básica es la de *informar* sobre el estado actual.\n\n' +
              'El mayor error es simplemente no usarlo. Dejar que el usuario adivine el orden de una lista, especialmente si es larga, es una falla de usabilidad que genera una carga cognitiva innecesaria.\n' +
              'La ausencia de esta etiqueta puede hacer que el usuario piense que la lista está desordenada o incluso que faltan elementos.\n\n' +
              '🎯 **Principio clave:** La información sin un orden visible es ruido. Este patrón transforma el ruido en una melodía comprensible al revelar la lógica detrás de la secuencia. Nunca asumas que el usuario adivinará cómo ordenaste los datos; díselo claramente.\n\n\n' +
              '💡 **Consejo de mentor:** Lleva este patrón un paso más allá. Mostrar "Ordenado por fecha" es bueno. Permitir que el usuario toque esa etiqueta para que aparezcan otras opciones ("Ordenar por nombre", "Ordenar por tamaño") es excelente. Así, no solo das información, sino también poder, que es el corazón de un gran diseño de interacción.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Etiquetas e Indicadores ⟹ Ordered Data|\n➡️ @DesAIgn Sensei Tooltip\n⬅️@DesAIgn Sensei Etiquetas e Indicadores\n⬅️⬅️@DesAIgn Sensei Prototipado' }
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },
  
  LIndicators_patron2: {
    patterns: ["tooltip móvil", "ayuda contextual", "información emergente"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('💡 Patrón: Tooltip')
            .setDescription(
              'Un **Tooltip** es como ese amigo servicial que te susurra una pista justo cuando la necesitas. Es una pequeña etiqueta descriptiva que aparece para aclarar la función de un elemento de la interfaz, como un icono o un botón cuyo propósito no es inmediatamente obvio. Su gran ventaja es que ofrece ayuda contextual sin abarrotar la pantalla con texto permanente.\n\n' +
              'En dispositivos táctiles, un tooltip se activa generalmente con una pulsación larga sobre el elemento. Existen dos variantes principales: el "banner", que es una tira de información que aparece en la parte superior o inferior de la pantalla; y la "burbuja de diálogo", que aparece junto al elemento en cuestión. Están diseñados para contener descripciones cortas y directas, no manuales de ayuda extensos.\n\n' +
              'La peor práctica es usar un tooltip para mostrar información crítica. Si el usuario *necesita* saber algo para completar una tarea o evitar un error, esa información debe estar visible permanentemente en la interfaz, no oculta en una ayuda contextual que puede que nunca descubra.\n\n' +
              '❌ **Error común:** Esconder información vital en un tooltip. Si el usuario necesita saber algo para no cometer un error, muéstralo directamente. Un tooltip es una ayuda opcional, no una instrucción obligatoria. Usarlo para información crítica es como escribir las instrucciones de una alarma de incendios en la letra pequeña de la parte de atrás.\n\n' +
              '💡 **Consejo de mentor:** La "pulsación larga" para revelar un tooltip es una interacción que no todos los usuarios conocen. No asumas que la descubrirán. En muchos casos, es más explícito y seguro usar un pequeño icono de "información" (i) que el usuario pueda tocar para mostrar el tooltip a voluntad.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Etiquetas e Indicadores ⟹ Tooltip|\n➡️ @DesAIgn Sensei Avatar\n⬅️@DesAIgn Sensei Ordered Data\n⬅️⬅️@DesAIgn Sensei Etiquetas e Indicadores' }
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },
  
  LIndicators_patron3: {
    patterns: ["avatares móviles", "iconos de contacto", "representación visual", "avatar"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👤 Patrón: Avatar')
            .setDescription(
              'Un **Avatar** es mucho más que una simple imagen. Es la representación gráfica de una persona o entidad, que transforma un nombre de usuario anónimo en una presencia humana y reconocible. Usar avatares en tu diseño hace que las interacciones se sientan más personales, directas y menos robóticas.\n\n' +
              'Generalmente es una imagen pequeña, cuadrada o circular, que se usa en listas de contactos, feeds de redes sociales o aplicaciones de mensajería para identificar rápidamente quién ha realizado una acción.\n' +
              'Permiten un reconocimiento mucho más rápido que leer un nombre. Además, un avatar puede llevar consigo indicadores de estado, como un punto verde para señalar que un usuario está "en línea". Es una buena práctica ofrecer avatares predeterminados para aquellos usuarios que no han subido una imagen propia, para evitar una apariencia vacía o rota.\n\n' +
              'Debes evitar hacer los avatares tan pequeños que sean irreconocibles. Si el rostro es solo un borrón de píxeles, pierde por completo su propósito de identificación rápida. Tampoco deben usarse para representar entidades que no son "sociales", como un documento o un archivo, ya que la metáfora de un "rostro" no aplicaría.\n\n' +
              '🎯 **Principio clave:** Los seres humanos estamos biológicamente programados para reconocer caras. Un avatar aprovecha este instinto para acelerar la comprensión y añadir un toque de calidez humana. Reemplaza texto (que se lee) por un rostro (que se reconoce).\n\n' +
              '💡 **Consejo de mentor:** Da a los usuarios el control sobre su identidad digital. Permíteles subir y editar su avatar fácilmente. Para quienes no lo hagan, diseña un conjunto de avatares predeterminados que sean atractivos y diversos, en lugar de usar una única silueta gris y anónima. Incluso un avatar por defecto forma parte de la personalidad de tu producto.\n'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Etiquetas e Indicadores ⟹ Avatar|\n➡️ @DesAIgn Sensei Wait Indicator\n⬅️@DesAIgn Sensei Tooltip\n⬅️⬅️@DesAIgn Sensei Etiquetas e Indicadores' }
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },
  
  LIndicators_patron4: {
    patterns: ["indicador de carga", "wait indicator", "progreso móvil", "waitindicator"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⏳ Patrón: Wait Indicator')
            .setDescription(
              'La pantalla se congela. ¿Se ha colgado la app? ¿Funciona? Esa micro-ansiedad es la que combate el **Wait Indicator** (Indicador de Espera). Es la señal universal para decir "un momento, por favor, estoy trabajando en ello". Es una pieza de feedback crucial que gestiona las expectativas del usuario y reduce la frustración durante los inevitables retrasos.\n\n' +
              'Su propósito es mostrar que un proceso se está ejecutando en segundo plano. Existen varias formas: el "spinner" o "throbber" (para esperas de duración indeterminada), la barra de progreso (cuando la duración es conocida y predecible) o simples etiquetas de texto como "Cargando...". Un indicador de espera no debería bloquear toda la interfaz a menos que sea absolutamente necesario (indicador modal).\n\n' +
              'El peor error es mostrar un indicador de espera que se congela. Un "spinner" que deja de girar es peor que no tener ninguno, porque le grita al usuario que la aplicación se ha roto. Además, nunca se debe mostrar una espera larga sin ofrecer una forma de cancelarla, a no ser que sea técnicamente imposible.\n\n' +
              '❌ **Error común:** Un indicador de espera sin salida. Si un proceso va a tardar más de unos segundos, el usuario debe tener un botón de "Cancelar" visible. Quitarle al usuario el control durante una espera incierta es una de las mayores fuentes de frustración en una interfaz.\n\n' +
              '💡 **Consejo de mentor:** Siempre que puedas, sé más específico que un simple "Cargando...". Si un proceso tiene varios pasos, informa al usuario: "Descargando archivos...", "Verificando...", etc. Esto no solo gestiona mejor la espera, sino que da una sensación de progreso real que hace que el tiempo parezca pasar más rápido.\n' 
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Etiquetas e Indicadores ⟹ Wait Indicator|\n➡️ @DesAIgn Sensei Reload, Synch, Stop\n⬅️@DesAIgn Sensei Avatar\n⬅️⬅️@DesAIgn Sensei Etiquetas e Indicadores' }
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  },
  
  LIndicators_patron5: {
    patterns: ["reload synch stop", "controles de sincronización", "botones remotos", "reload, synch, stop", "reload, synch and stop"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔄 Patrón: Reload, Synch, Stop')
            .setDescription(
             'Estos tres patrones le dan al usuario un control explícito sobre el estado de sus datos en un mundo conectado. Son acciones fundamentales:\n\n' +
              '- **Reload (Recargar):** Es la más simple. Le pide al sistema que vuelva a obtener la vista actual desde la fuente original. Es un "dame la última versión de esto".\n' +
              '- **Synch (Sincronizar):** Es un proceso más complejo. Implica una actualización bidireccional: envía los cambios locales al servidor y, a su vez, descarga los cambios remotos.Es un "pongámonos todos al día".\n' +
              '- **Stop (Parar):** Es el freno de emergencia. Permite al usuario cancelar una operación en curso, como una recarga o una sincronización.\n\n' +
              'Es vital que estos controles ofrezcan una retroalimentación clara de su estado. El icono de "Sincronizar", por ejemplo, debería estar estático en reposo, pero animarse (girar) mientras la sincronización está activa para indicar que el proceso está en marcha.\n\n' +
              '❌ **Error común:** No proporcionar un botón de "Parar". Si ofreces una acción de "Sincronizar" o "Recargar", *debes* ofrecer también una forma explícita de detenerla. Nunca le des al usuario el acelerador sin darle también el freno. Asumir que el usuario sabrá que volver a pulsar el mismo botón detendrá la acción es una mala práctica que genera confusión[cite: 1].\n\n' +
              '🎯 **Principio clave:** Sé explícito con las etiquetas. La iconografía para estas acciones (a menudo flechas circulares) puede ser ambigua. Acompaña siempre el icono con una etiqueta de texto clara ("Recargar", "Sincronizar", "Parar") para eliminar cualquier duda. La claridad siempre es más importante que la estética.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Etiquetas e Indicadores ⟹ Reload, Synch, Stop|\n⬅️@DesAIgn Sensei Wait Indicator\n⬅️⬅️@DesAIgn Sensei Etiquetas e Indicadores' }
            )
            .setColor('#FF3DCE')
        ]
      };
    }
  }
};