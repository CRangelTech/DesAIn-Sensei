const { EmbedBuilder } = require('discord.js');

module.exports = {

  mmi_patron1: {
    patterns: [
      "patrón windowshade",
      "cómo diseñar elementos expandibles",
      "interfaz tipo persiana",
      "windowshade",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🪟 Windowshade: Expansión en Contexto')
            .setDescription(
              'Imagina que tienes una lista de correos y quieres ver un resumen de cada uno sin tener que abrirlo en una nueva pantalla. El patrón **Windowshade** es como una persiana que bajas para revelar más detalles justo debajo del elemento, sin abandonar la página actual. Es una solución elegante para el espacio limitado.\n\n'+
              'Su funcionamiento es simple y poderoso: un elemento en una lista, a menudo el título de una sección , tiene un indicador (como una flecha hacia abajo) que le dice al usuario: "Aquí hay más". Al seleccionarlo, el área se expande verticalmente para mostrar información adicional, enlaces o incluso formularios. El mismo control que usaste para abrirlo, ahora con una flecha hacia arriba, te sirve para cerrarlo.\n'+
              ' Una decisión de diseño crucial es si permites que varios "windowshades" estén abiertos a la vez ("all-open") o si al abrir uno se cierran los demás ("one-open"). La elección correcta depende completamente de la tarea del usuario y del tipo de información .\n\n'+
              'Una mala práctica es usar este patrón sin un contenedor visual claro. Si simplemente expandes un texto sin un borde o un fondo que defina el área, el usuario puede confundirse y no entender qué parte de la interfaz es interactiva. Tampoco debes permitir que el contenido expandido sea mucho más grande que la pantalla, ya que esto puede hacer que el usuario se sienta perdido.\n\n'+
              '💡 **Consejo de mentor:** El secreto del Windowshade está en la transición. Usa una animación sutil al abrir y cerrar. Este movimiento le comunica visualmente al usuario que no ha cambiado de página, sino que simplemente ha desplegado un compartimento en el mismo lugar, te hace sentir más en control.\n\n'+
              '**Diseño clave:**  \n' +
              '▸ **Límites definidos:** Usa cajas o líneas para delimitar el área expandible.\n' +
              '▸ **Política de apertura:** Decide entre:  \n' +
              '   • *Una-abierta* (ideal para listas)  \n' +
              '   • *Todas-abiertas* (para búsquedas facetadas)  \n' +
              '▸ **Sin scroll automático:** La expansión ocurre en su lugar aunque salga del viewport\n\n' +
              '**🚫 Errores comunes:**  \n' +
              '- Expandir sin límites visuales  \n' +
              '- Hacer áreas más grandes que el viewport  \n' +
              '- Olvidar cambiar el indicador (▲ al abrir, ▼ al cerrar)  \n' +
              '- Animación brusca (mejor transición suave)\n\n' +
              '**Cuidado:**  \n' +
              '> *"No confundir con Fisheye List. Windowshade requiere acción explícita del usuario, ideal para dispositivos táctiles sin estado hover."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Mostrar más información ⟹ Windowshade|\n➡️ @DesAIgn Sensei Pop-Up\n⬅️@DesAIgn Sensei Mostrar más información\n⬅️⬅️@DesAIgn Sensei Prototipado' }
            )
            .setColor('#C5FF3D')
        ]
      };
    }
  },

  mmi_patron2: {
    patterns: [
      "diseño de pop ups móviles",
      "patrón pop up",
      "cuándo usar diálogos modales",
      "pop-up",
      "pop up"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🪟 Pop-Up: Información en Primer Plano')
            .setDescription(
              'Un **Pop-Up** es como poner un foco de luz sobre el escenario: oscurece todo lo demás y obliga al público a mirar una sola cosa. En diseño de interfaces, es una pequeña ventana "hija" que aparece encima de la página principal para presentar información o acciones importantes, sin perder el contexto de fondo .\n\n'+
              'Los pop-ups casi siempre deben ser *modales*. Esto significa que bloquean la interacción con la página padre, que se ve oscurecida detrás, hasta que el pop-up es cerrado. Esto garantiza que el usuario preste toda su atención a la tarea en cuestión, ya sea un inicio de sesión  o una confirmación.\n'+
              'Pueden ser flotantes o estar anclados a un borde de la pantalla, lo cual es muy útil en dispositivos con botones de software ("soft keys") en la parte inferior. Es fundamental que siempre haya una forma clara de cerrarlos, ya sea con un icono de "X" o un botón de "Cancelar" .\n\n'+
              'La peor práctica que puedes cometer es permitir que un pop-up genere otro pop-up. Esto crea una cascada de ventanas modales que confunde y atrapa al usuario, rompiendo por completo el flujo de la interacción. Además, en dispositivos pequeños, a menudo es mejor buscar soluciones alternativas.\n\n'+
              '❌ **Error común:** El "pop-up del pop-up". Es una trampa mortal para la usabilidad. Un pop-up es una conversación enfocada con el usuario. Abrir un segundo pop-up es como si una persona te interrumpiera mientras ya estás interrumpiendo a alguien más. Mantén la interacción simple: una tarea, un pop-up. Cuando la tarea termine, ciérralo y devuelve al usuario al flujo principal.\n\n'+
              '**Reglas de oro:**  \n' +
              '✅ **Solo uno abierto** a la vez  \n' +
              '✅ **Dismissible siempre** (icono X o "Cancelar")  \n' +
              '✅ **Evitar scroll interno** (no para acuerdos legales largos)  \n' +
              '✅ **Acciones claras:** Botones visibles siempre \n\n' +
              '**Dato UX:**  \n' +
              '> *"En dispositivos con teclas soft, usa esas teclas para \'Cancelar\' en lugar de botones dentro del Pop-Up."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Mostrar más información ⟹ Pop-Up|\n➡️ @DesAIgn Sensei Lista Jerárquica\n⬅️@DesAIgn Sensei Windowshade\n⬅️⬅️@DesAIgn Sensei Mostrando más información' }
            )
            .setColor('#C5FF3D')
        ]
      };
    }
  },

  mmi_patron3: {
    patterns: [
      "listas jerárquicas móviles",
      "patrón hierarchical list",
      "diseño de árboles de navegación",
      "lista jerárquica",
      "lista jerarquica",
      "hierarchical list",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🌳 Hierarchical List ó Lista Jerárquica: Navegación en Profundidad')
            .setDescription(
              'Piensa en un sistema de archivos o en un árbol genealógico. Cuando tienes una gran cantidad de información y la estructura de "padres" e "hijos" es importante para el usuario, la **Lista Jerárquica** es tu mejor aliada. Permite presentar datos complejos de una forma que se puede comprender y navegar rápidamente, dejando que el usuario explore la estructura a su propio ritmo .\n\n'+
              'Su diseño se basa en la anidación visual: la posición y la sangría son los indicadores principales de la jerarquía. Los elementos "padre" tienen un indicador, como una flecha o un símbolo `+`, que muestra que se pueden expandir para revelar a sus "hijos." Es muy útil añadir un contador al lado del padre que indique cuántos hijos contiene.\n'+
              'Al abrirse, el indicador cambia (a una flecha hacia abajo o un `-`) para mostrar que ahora se puede contraer. Normalmente, una lista jerárquica no debería tener más de tres niveles de profundidad, ya que más allá de eso la complejidad visual dificulta la comprensión .\n\n'+
              'Un error frecuente es mostrar la estructura interna de tu base de datos o usar la jerga de tu organización si esta no es relevante para el usuario final. La jerarquía debe tener sentido para quien la usa, no para quien la programó. Tampoco debes forzar una jerarquía en un conjunto de datos que no la tiene de forma natural, solo por usar este patrón.\n\n'+
              '🎯 **Principio clave:** La jerarquía debe servir al usuario, no a tu base de datos. No reveles la estructura interna de tu sistema solo porque existe. Pregúntate: ¿esta organización ayuda a mi usuario a encontrar lo que busca y a entender las relaciones entre los datos? La claridad para el usuario siempre debe triunfar sobre la lógica interna del sistema.\n'+
              '**Dos modelos clave:**  \n' +
              '1. **Padre seleccionable:** Ej: "Electrónicos" > [Todos Electrónicos]  \n' +
              '2. **Padre solo expansor:** Ej: "Región Este" > (lista de estados)  \n\n' +
              '**Indicadores esenciales:**  \n' +
              '▸ Flechas (▼ abierto, ▲ cerrado) o iconos +/−\n' +
              '▸ Contadores de items en categorías\n' +
              '▸ Líneas conectivas opcionales para jerarquía\n\n' +
              '**Interacción:**\n' +
              '- Tocar título del padre: expande/colapsa  \n' +
              '- Tocar elemento hijo: selecciona/abre detalle  \n\n' +
              '**🚫 Trampas a evitar:**  \n' +
              '- Más de 3 niveles de profundidad (complejiza la navegación)  \n' +
              '- Abrir todo automáticamente (sobrecarga pantalla)  \n' +
              '- Iconos no estándar para expandir/colapsar  \n' +
              '- Gestos complejos no descubribles  \n\n' +
              '**Consejo:**\n' +
              '> *"La posición es el principal indicador de relación jerárquica. Alinea elementos del mismo nivel."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Mostrar más información ⟹ Lista Jerárquica|\n➡️ @DesAIgn Sensei Returned Results\n⬅️@DesAIgn Sensei Pop-Up\n⬅️⬅️@DesAIgn Sensei Mostrando más información' }
            )
            .setColor('#C5FF3D')
        ]
      };
    }
  },

  mmi_patron4: {
    patterns: [
      "diseño de resultados de búsqueda",
      "patrón returned results",
      "cómo mostrar resultados móviles",
      "returned results",
      "resultados devueltos"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔎 Returned Results: Presentación de Hallazgos')
            .setDescription(
              'La página de **Resultados Devueltos** es el momento de la verdad en cualquier búsqueda. El usuario ha hecho una pregunta (ha buscado algo) y esta pantalla es tu respuesta. La forma en que la presentes determinará si el usuario se siente comprendido y exitoso, o si se frustra y abandona. El objetivo es mostrar el conjunto de datos filtrado de una manera significativa .\n\n'+
              'La presentación más común es una lista vertical ordenada. Sin embargo, los resultados también pueden mostrarse de forma contextual, como puntos sobre un mapa o marcadores en un gráfico. Es fundamental mostrar siempre los parámetros que generaron esos resultados (por ejemplo, el término de búsqueda) para que el usuario sepa por qué está viendo lo que ve. Los resultados deben estar numerados para dar un sentido de orden  y, si hay resultados patrocinados, deben diferenciarse claramente de los orgánicos (por ejemplo, no incluyéndolos en la numeración) .\n\n'+
              'El peor error es mostrar una página de "0 resultados" y dejar al usuario en un callejón sin salida. Un buen diseño resuelve el problema: puede ampliar automáticamente los parámetros de búsqueda (como la distancia en una búsqueda local) , corregir errores de ortografía  o usar búsquedas similares comunes para ofrecer alternativas. Es crucial informar siempre al usuario de que se ha realizado un cambio en su búsqueda original.\n\n'+
              '💡 **Consejo de mentor:** Una página de "0 resultados" es una oportunidad de oro para ser útil. En lugar de un muro, tu diseño debe ser un guía amigable. ¿No hay resultados? Expande la búsqueda, sugiere una corrección, ofrece alternativas. Transforma el "No encontré nada" en un "No encontré exactamente eso, pero ¿qué tal si intentamos esto?". Así conviertes un momento de frustración en una interacción colaborativa y útil.\n'+
              
              'Diseña resultados que:\n' +
              '- Muestran **orden y relevancia** (numerados, con %)\n' +
              '- Incluyen **metadatos clave**: ubicación, tipo, resumen\n' +
              '- Se integran con visualizaciones: mapas, gráficos\n\n' +
              '**Formatos efectivos:**  \n' +
              '▸ **Lista vertical:** Para resultados textuales  \n' +
              '▸ **Miniaturas:** Cuando las imágenes ayudan  \n' +
              '▸ **Anotaciones:** Para resultados sobre mapas/gráficos  \n' +
              '▸ **Resultados patrocinados:** Diferenciados claramente (Fig 4-16)  \n\n' +
              '**Elementos obligatorios:**  \n' +
              '- Términos de búsqueda visibles  \n' +
              '- Número total de resultados  \n' +
              '- Controles de paginación o "carga infinita"  \n\n' +
              '**💡 Innovaciones:**  \n' +
              '▸ *Búsqueda persistente:* Permite refinar parámetros desde resultados  \n' +
              '▸ *Visualización múltiple:* Alternar entre lista/mapa/gráfico  \n\n' +
              '**Consejo**  \n' +
              '> *"Un resultado vacío es una oportunidad para guiar al usuario, no un callejón sin salida."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Mostrar más información ⟹ Returned Results|\n⬅️@DesAIgn Sensei Lista Jerárquica\n⬅️⬅️@DesAIgn Sensei Mostrando más información' }
            )
            .setColor('#C5FF3D')
        ]
      };
    }
  }
};