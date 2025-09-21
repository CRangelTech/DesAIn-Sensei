const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  la_patron1: {
    patterns: [
      "diseño de pestañas móviles",
      "patrón tabs",
      "cómo implementar tabs",
      "tabs"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📂 Tabs: Organización por Pestañas')
            .setDescription(
              '**Problema:** Acceder rápidamente a 3-8 elementos en el mismo nivel jerárquico (ej: categorías de una app).\n\n' +
              '**Solución:**  \n' +
              'Pestañas basadas en la metáfora de carpetas físicas:\n' +
              '- **Una siempre activa** (indicada visualmente)\n' +
              '- **Labels claros:** Texto > iconos\n' +
              '- **Visible total:** Muestra todas las pestañas o indica que hay más\n\n' +
              '**Reglas de oro:**  \n' +
              '▸ **Entre 3-8 ítems:** Menos causa ambigüedad, más abruma  \n' +
              '▸ **Anclaje visual:** Usa contenedores o líneas para agrupar  \n' +
              '▸ **Scroll circular:** En dispositivos con scroll (←→), el último lleva al primero  \n' +
              '▸ **Posición centrada:** Al seleccionar una pestaña oculta, centrarla\n\n' +
              '**Errores catastróficos:**  \n' +
              '🚫 Usar dos filas de pestañas (confunde jerarquías)  \n' +
              '🚫 Refresh completo al cambiar pestaña (debe ser fluido)  \n' +
              '🚫 Pestañas verticales (no se reconocen como tales)  \n' +
              '🚫 Más de 8 ítems (mejor usar listas jerárquicas)  \n\n' +
              '**Consejo:**  \n' +
              '> *"Los tabs son muletas cognitivas: convierten arquitectura compleja en acceso instantáneo."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Lateral Access ⟹ Tabs|\n➡️ @DesAIgn Sensei Peel Away\n⬅️@DesAIgn Sensei Acceso Lateral\n⬅️⬅️@DesAIgn Sensei Prototipado' }
            )
            .setColor('#6E3BFF')
        ]
      };
    }
  },

  la_patron2: {
    patterns: [
      "efecto hoja despegable",
      "patrón peel away",
      "diseño 3d móvil",
      "peel away"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📜 Peel Away: La Magia del Papel Digital')
            .setDescription(
              'Imagina la esquina doblada de una página en un libro, invitándote a ver qué hay detrás. El patrón **Peel Away** recrea esta sensación orgánica, usando un efecto 3D para simular que la pantalla es un papel que el usuario puede "pelar" o voltear para revelar una segunda página con información o controles relacionados .\n\n' +
              'Este patrón establece una jerarquía clara y directa: el contenido principal está al frente, y la información secundaria (como ajustes o ayuda) está detrás. Funciona mejor en dispositivos táctiles, donde la interacción es más natural. La clave para que funcione es la *affordance* (la pista visual):\n' +
              'siempre debes mostrar una pequeña esquina de la página doblada para que el usuario descubra que la función existe. La interacción puede ser un simple toque en la esquina o, idealmente, un gesto de arrastrar que imita el acto físico de voltear la página .\n\n' +
              '**Advertencias:**  \n' +
              '> ⚠️ Nunca usar con contenido desplazable (rompe la ilusión 3D)  \n' +
              '> ⚠️ Evitar en webs (requiere mucha capacidad gráfica)  \n' +
              '> ⚠️ No mezclar interacciones (ej: arrastrar para abrir, tocar para cerrar)  \n\n'+
              '> 💡 **Consejo de mentor:** El encanto del Peel Away reside en su honestidad física. Si lo usas, la animación debe ser fluida y creíble, imitando el comportamiento del papel. Pero lo más importante: nunca lo escondas. La esquina doblada debe estar siempre visible. El placer del descubrimiento solo ocurre cuando la pista es lo suficientemente clara como para ser encontrada por uno mismo. No crees un secreto, crea una invitación.\n' 
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Lateral Access ⟹ Peel Away|\n➡️ @DesAIgn Sensei Simulated 3D Effects\n⬅️@DesAIgn Sensei Tabs\n⬅️⬅️@DesAIgn Sensei Acceso Lateral' }
            )
            .setColor('#6E3BFF')
        ]
      };
    }
  },

  la_patron3: {
    patterns: [
      "interfaces 3d móviles",
      "patrón simulated 3d effects",
      "diseño espacial móvil",
      "simulated 3d effects",
      "simulated 3d"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎲 Simulated 3D Effects: Profundidad Interactiva')
            .setDescription(
              '**Problema:** Ofrecer vistas alternativas o información relacionada mediante una experiencia espacial orgánica.\n\n' +
              '**Solución:**  \n' +
              'Objetos 3D simulados que responden a:\n' +
              '- **Gestos en pantalla:** Deslizar para rotar/voltear \n' +
              '- **Movimiento del dispositivo:** Acelerómetros para "mirar alrededor"\n' +
              '- **Punto de vista:** Visión por máquina para efectos de paralaje\n\n' +
              '**Ejemplos revolucionarios:**  \n' +
              '▸ **Cubos rotables:** Mostrar diferentes caras de información  \n' +
              '▸ **Elementos flotantes:** Deslizar para revelar contenido oculto detrás  \n' +
              '▸ "Asomarse" bajo bordes: Ver información contextual \n\n' +
              '**Implementación crítica:**  \n' +
              '- **Restringir ejes:** Solo un tipo de movimiento por objeto  \n' +
              '- **Física creíble:** Sombras, inercia, colisiones  \n' +
              '- **Entorno coherente:** Todos los elementos deben existir en el mismo espacio 3D  \n\n' +
              '**🚫 Errores fatales:**  \n' +
              '- Medio implementar 3D con elementos 2D estáticos  \n' +
              '- Usar menús para controlar rotación (¡debe ser gestual!)  \n' +
              '- Múltiples métodos de interacción simultáneos  \n' +
              '- Ignorar objetos al moverse (deben interactuar)  \n\n' +
              '**Consejo:**  \n' +
              '> *"Los efectos 3D exigen compromiso total: o todo tu UI vive en el espacio simulado, o no lo hagas."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Lateral Access ⟹ Simulated 3D Effects|\n➡️ @DesAIgn Sensei Pagination\n⬅️@DesAIgn Sensei Peel Away\n⬅️⬅️@DesAIgn Sensei Acceso Lateral' }
            )
            .setColor('#6E3BFF')
        ]
      };
    }
  },

  la_patron4: {
    patterns: [
      "navegación por páginas móvil",
      "patrón pagination",
      "diseño de paginación",
      "pagination",
      "paginación",
      "paginacion"
      
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📖 Pagination: Navegación por Páginas')
            .setDescription(
              'Cuando te enfrentas a una gran cantidad de contenido (un artículo largo, cientos de resultados de búsqueda), el scroll infinito no siempre es la mejor opción. La **Paginación** es el equivalente a numerar las páginas de un libro: le da al usuario un sentido claro de su ubicación, la extensión total del contenido y le proporciona controles para navegar entre las páginas de manera rápida y fácil .\n\n' +
              'Un buen widget de paginación debe ofrecer, en orden de prioridad, los siguientes controles: moverse a la página siguiente y anterior; saltar a páginas cercanas específicas (mostrando sus números); y saltar a la primera o última página . En dispositivos táctiles, esto puede complementarse con interacciones orgánicas, como tocar las esquinas de la pantalla o hacer un gesto de "pasar página". \n' +
              'La representación visual también puede ser orgánica, mostrando una pila de papeles cuyo grosor disminuye a medida que avanzas.\n\n' +
              'Evita sobrecargar la interfaz con todos los controles de paginación posibles. Intenta incluir solo el conjunto mínimo necesario para que sea fácil de encontrar y usar. Tampoco uses atajos de teclado que puedan causar acciones accidentales e irreversibles, como mapear la tecla "Arriba" para ir al "Inicio del documento", ya que no hay una forma clara de "deshacer" una acción de navegación.\n\n' +
              '🎯 **Principio clave:** La paginación es más que solo "Siguiente" y "Anterior". Es un sistema de orientación. Siempre debes responder tres preguntas para el usuario: ¿Dónde estoy? (ej. "Página 5"), ¿A dónde puedo ir? (ej. "Páginas 6, 7, 8..."), y ¿Cuánto me falta? (ej. "...de 27"). Responder estas preguntas transforma un viaje potencialmente infinito en un recorrido manejable y predecible.\n\n'+
              '**Anti-patrones:**  \n' +
              '❌ Mostrar pilas de páginas irreales \n' +
              '❌ Listas desplegables gigantes para saltar páginas  \n' +
              '❌ Mapear atajos riesgosos (ej: "Inicio" con flecha arriba)  \n' +
              '❌ Ignorar alternativas como "Lista Infinita" cuando es mejor'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Lateral Access ⟹ Pagination|\n➡️ @DesAIgn Sensei Location Within\n⬅️@DesAIgn Sensei Simulated 3D Effects\n⬅️⬅️@DesAIgn Sensei Acceso Lateral' }
            )
            .setColor('#6E3BFF')
        ]
      };
    }
  },

  la_patron5: {
    patterns: [
      "indicadores de posición móvil",
      "patrón location within",
      "cómo mostrar ubicación actual",
      "location within",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📍 Location Within: Tu Brújula Visual')
            .setDescription(
              'Cuando deslizas entre las pantallas de inicio de tu móvil o pasas las fotos de una galería, esa fila de pequeños puntos que te indica en qué pantalla te encuentras es el patrón **Location Within**.\n' +
              'Es un indicador visual pasivo, no interactivo, cuya única misión es que el usuario entienda su posición dentro de una serie de pantallas o vistas continuas.\n\n' +
              'La principal diferencia con la Paginación es que este indicador no es un control: no puedes hacer clic en los puntos para navegar. La navegación se realiza por otros medios, como un gesto de deslizamiento.\n' +
              'Existen dos tipos básicos: los indicadores gráficos (los puntos o barras son los más comunes) y los indicadores de texto (como "7/16"). Es crucial que la orientación del indicador gráfico coincida con la de la transición; si el carrusel es horizontal, los puntos deben estar en una fila horizontal.\n\n' +
              'El error más común es, simplemente, no usarlo para evitar "saturar" la página. Sin embargo, muchas de sus implementaciones son muy limpias y minimalistas, y su ausencia puede dejar al usuario desorientado, sin saber cuántas páginas hay en la secuencia ni en cuál de ellas se encuentra actualmente.\n\n' +
              '💡 **Consejo de mentor:** La belleza de este patrón está en la sutileza y fluidez de su feedback. Cuando el usuario pasa de una página a otra, el indicador no debe simplemente saltar de un punto al siguiente. Debe animarse, deslizarse suavemente de una posición a la otra. Esta pequeña transición conecta la acción del usuario con la reacción de la interfaz de una manera mucho más orgánica y satisfactoria.\n\n'+
             
              '**Diferencia clave Location Withi vs Pagination:**  \n' +
              'Este patrón solo INDICA posición, no incluye controles de navegación como el carrusel de instagram.\n\n' +
              '**Reglas de implementación:**  \n' +
              '▸ **Orientación coherente:** Horizontal para galerías horizontales  \n' +
              '▸ **Contraste claro:** Elemento actual destacado (color/tamaño)  \n' +
              '▸ **Transiciones suaves:** Deslizamiento entre posiciones (no saltos)  \n' +
              '▸ **Desvanecimiento opcional:** Ocultar tras inactividad, pero con modo de recuperar  \n\n' +
              '**Ejemplos de uso:**  \n' +
              '- Indicadores de home screens en OS (puntos bajo la pantalla)  \n' +
              '- Posición en slideshows de productos  \n' +
              '- Navegación en "Film Strip"  \n\n' +
              '**Insight del temao:**  \n' +
              '> *"La ubicación es un derecho del usuario, no un lujo. Los mejores indicadores son invisibles hasta que los necesitas."*'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Lateral Access ⟹ Location Within|\n⬅️@DesAIgn Sensei Pagination\n⬅️⬅️@DesAIgn Sensei Acceso Lateral' }
            )
            .setColor('#6E3BFF')
        ]
      };
    }
  }
};