const { EmbedBuilder } = require('discord.js');

module.exports = {
  vdi_patron1: {
    patterns: ['lista vertical', 'qué es una lista vertical', 'vertical list', 'patrón de lista vertical'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Vertical List: La Columna Vertebral de la Información Móvil 📊')
            .setDescription(
              'El patrón de la **Lista Vertical** es un pilar en el diseño de interfaces, fundamental para mostrar colecciones de información de forma clara y eficiente. Su esencia radica en presentar los elementos uno debajo del otro, lo que invita a un **flujo de lectura natural y un escaneo rápido** por parte del usuario. Este diseño brilla cuando cada ítem no es solo un título, sino que contiene detalles significativos que deben ser visibles de inmediato, sin clics adicionales. Imagina tu bandeja de entrada de correos o tu lista de contactos: cada entrada te ofrece una instantánea de la información más relevante.' +
              '\n\n**¿Cuándo es tu mejor aliado?** 🤔\n' +
              '  * Cuando cada elemento tiene **múltiples atributos** que necesitas mostrar de un vistazo (ej: nombre, fecha, breve descripción).\n' +
              '  * Para facilitar el **escaneo rápido** y la digestión de grandes volúmenes de datos.\n' +
              '  * En escenarios donde la **lectura secuencial** es prioritaria, como un feed de noticias o una lista de artículos.' +
              '\n\n**Claves para un Diseño Estelar:** ✨\n' +
              '  * **Espaciado Intuitivo:** Utiliza el espacio en blanco inteligentemente entre los ítems y dentro de ellos. Esto evita la saturación visual y permite que cada entrada "respire".\n' +
              '  * **Jerarquía Tipográfica:** Varía el tamaño, peso y color de la fuente para guiar la atención del usuario. Por ejemplo, el título principal puede ser audaz y grande, mientras que los detalles secundarios son más sutiles.\n' +
              '  * **Consistencia:** Mantén un diseño coherente para cada elemento de la lista. Esto construye familiaridad y reduce la carga cognitiva. \n' +
              '  * **Claridad del Contenido:** Asegúrate de que cada entrada sea lo suficientemente concisa y clara como para que el usuario capte su propósito al instante. Evita el "ruido" innecesario.' +
              '\n\nImplementar correctamente este patrón garantiza una experiencia de usuario fluida y predecible, y predecible en este contexto es absolutamente bueno por que aprovechas la forma natural en que interactuamos con nuestros dispositivos.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Vertical List |\n➡️ @DesAIgn Sensei Infinite List\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron2: {
    patterns: ['lista infinita', 'qué es una lista infinita', 'infinite list', 'patrón de lista infinita'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Infinite List: El Flujo Sin Interrupciones de Contenido Dinámico ♾️')
            .setDescription(
              'La **Lista Infinita**, también conocida como "scroll infinito", es el patrón por excelencia para presentar **contenido ilimitado o vasto** que se actualiza constantemente. Su magia reside en cargar progresivamente más elementos a medida que el usuario se desplaza hacia abajo, creando una experiencia **fluida e ininterrumpida**. Piensa en tu feed de Instagram, Twitter o Facebook: nunca parece terminar, invitándote a seguir explorando sin las pausas de la paginación tradicional.' +
              '\n\n**¿Por qué usarla?** 👇\n' +
              '  * **Engagement Continuo:** Mantiene al usuario inmerso al eliminar los clics en "cargar más" o los cambios de página.\n' +
              '  * **Descubrimiento:** Ideal para plataformas donde el usuario busca explorar y encontrar nuevo contenido sin un objetivo fijo.\n' +
              '  * **Contenido Dinámico:** Perfecta para feeds de noticias, blogs o cualquier fuente de información que crece constantemente.' +
              '\n\n**Consideraciones Críticas para una Experiencia Óptima:** ⚠️\n' +
              '  * **Rendimiento es Clave:** La carga de datos debe ser asíncrona y altamente optimizada. Un retraso aquí puede causar "saltos" en la interfaz o ralentizaciones que frustran al usuario.\n' +
              '  * **Gestión de Memoria:** Asegúrate de que la aplicación maneje eficientemente la memoria, descargando los elementos fuera de vista si es necesario para evitar bloqueos, especialmente en dispositivos con recursos limitados.\n' +
              '  * **Navegación Retrospectiva:** ¿Cómo vuelve el usuario a un punto anterior? La ausencia de un "final" puede dificultar el regreso a un elemento visto hace mucho tiempo. Considera:\n' +
              '      * **Guardar Posición:** Si es posible, guarda la posición de scroll del usuario.\n' +
              '      * **Marcadores:** Permite a los usuarios marcar o guardar elementos importantes.\n' +
              '      * **"Volver Arriba":** Un botón flotante para regresar rápidamente al inicio de la lista puede ser muy útil en listas extremadamente largas.\n' +
              '  * **No para Contenido con "Fin":** Evita este patrón si el usuario necesita llegar al final de una lista (ej: resultados de búsqueda específicos, opciones de configuración finitas) o si el pie de página es importante.' +
              '\n\nLa lista infinita es una herramienta poderosa para el engagement, pero su éxito reside en un equilibrio perfecto entre fluidez técnica y una navegación predecible para el usuario.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Infinite List |\n➡️ @DesAIgn Sensei Thumbnail list\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron3: {
    patterns: ['lista de miniaturas', 'thumbnail list', 'patrón de miniaturas'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Thumbnail list o Lista de Miniaturas: El Poder del Reconocimiento Visual al Instante 🖼️✨')
            .setDescription(
              'El patrón de la **Lista de Miniaturas** es una joya del diseño de interfaces cuando la información principal que deseas transmitir es **inherentemente visual**. En lugar de texto extenso, este patrón presenta colecciones de elementos a través de pequeñas imágenes (miniaturas), permitiendo que los usuarios escanen y reconozcan lo que buscan de manera **intuitiva y veloz**. Piensa en la galería de tu teléfono, un catálogo de productos en una tienda online, o incluso la selección de juegos en una plataforma; la imagen es el punto de entrada clave.' +
              '\n\n**¿Cuándo brilla este patrón?** 💡\n' +
              '  * En **galerías de fotos y videos**, donde el contenido visual es el protagonista.\n' +
              '  * Para **catálogos de productos** en e-commerce, facilitando la comparación visual y el descubrimiento.\n' +
              '  * En listados de **aplicaciones o juegos**, donde el ícono es el identificador principal.\n' +
              '  * Cuando la **rapidez en la selección** basada en la imagen es crucial.' +
              '\n\n**Consejos Esenciales para Miniaturas Efectivas:** 🎨\n' +
              '  * **Claridad y Distinción:** Asegúrate de que cada miniatura sea clara y única, incluso en tamaños reducidos. Debe representar fielmente el contenido al que enlaza.\n' +
              '  * **Relevancia Visual:** Evita imágenes genéricas o abstractas que no aporten valor de reconocimiento. La miniatura debe ser un "gancho" visual.\n' +
              '  * **Uniformidad (con Variación Útil):** Mantén un tamaño y una proporción consistentes para las miniaturas, pero permite que el contenido visual de cada una sea lo suficientemente variado como para diferenciarse.\n' +
              '  * **Área de Tap Suficiente:** Hablando de dispositivos con patallas touch, asegúrate de que el área táctil de cada miniatura sea generosa para evitar errores al tocar.\n' +
              '  * **Etiquetas Breves (si aplica):** Un texto muy corto debajo o junto a la miniatura puede complementar la imagen si es necesario, pero siempre manteniendo la primacía visual.' +
              '\n\nImplementar este patrón de forma efectiva puede reducir drásticamente la carga cognitiva del usuario y acelerar su proceso de toma de decisiones, haciendo que la exploración de contenido visual sea una experiencia ágil y gratificante.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Thumbnail list |\n➡️ @DesAIgn Sensei Fisheye list\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron4: {
    patterns: ['lista ojo de pez', 'fisheye list', 'patrón ojo de pez'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Lista Ojo de Pez o en inglés Fisheye List: Resaltando el Foco sin Perder el Contexto 🔎')
            .setDescription(
              'El patrón de la **Lista Ojo de Pez** es una solución ingeniosa y visualmente dinámica para manejar **listas extensas y densas** en pantallas móviles donde el espacio es un recurso limitado. Su funcionamiento es fascinante: el elemento que está actualmente en foco (ya sea por selección o por la posición de scroll) se **expande visualmente**, mostrando más detalles y ocupando un espacio más prominente. Mientras tanto, los elementos adyacentes se comprimen o se muestran en un tamaño reducido, pero nunca desaparecen por completo. Esto crea un efecto similar al de una lente de ojo de pez, donde el centro está magnificado y los bordes se ajustan para mantener la perspectiva.' +
              '\n\n**¿Cuándo considerar este patrón?** 🎯\n' +
              '  * Para **listas muy largas** donde el usuario necesita explorar una gran cantidad de ítems, como directorios alfabéticos (ej: contactos, listas de reproducción de música con miles de canciones).\n' +
              '  * Cuando el **contexto de los elementos circundantes** es útil, pero el foco en el ítem actual es primordial.\n' +
              '  * En situaciones donde se desea una **navegación lineal fluida** con un indicador visual claro del punto actual.' +
              '\n\n**Claves para una Implementación Exitosa:** 💡\n' +
              '  * **Transiciones Suaves:** La expansión y compresión de los elementos deben ser fluidas y rápidas para no distraer al usuario. Las animaciones sutiles son cruciales aquí.\n' +
              '  * **Legibilidad del Contexto:** Asegúrate de que, incluso en su estado comprimido, los elementos adyacentes sean mínimamente legibles o reconocibles. No deben convertirse en puro "ruido" visual.\n' +
              '  * **Claridad del Foco:** El elemento "magnificado" debe ser inconfundiblemente el punto de interés actual, mostrando la información más relevante de manera destacada.\n' +
              '  * **Interacción Intuitiva:** El deslizamiento o el tap en un elemento comprimido debería expandirlo de manera predecible.\n' +
              '  * **Rendimiento:** Dada la naturaleza dinámica de las expansiones, optimiza el rendimiento para evitar latencia o jaggies.' +
              '\n\nEste patrón es una excelente opción para equilibrar la visibilidad de un amplio rango de elementos con la necesidad de proporcionar detalles enriquecidos en el punto de interés actual, mejorando significativamente la orientación y la exploración en listas densas.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Fisheye list |\n➡️ @DesAIgn Sensei Carrusel\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron5: {
    patterns: ['carrusel', 'carousel', 'patrón de carrusel'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Carrusel: La Vitrina Horizontal para Contenido Destacado 🎠')
            .setDescription(
              'El **Carrusel** es un patrón de interfaz que organiza el contenido en una fila horizontal, permitiendo al usuario **deslizarse o "pasar" entre los elementos**. Su gran ventaja radica en la capacidad de mostrar un grupo de elementos relacionados —como imágenes promocionales, productos destacados, titulares de noticias o testimonios— en un **espacio compacto** sin consumir excesivo espacio vertical en la pantalla. Es una forma muy efectiva de presentar múltiples opciones o piezas de contenido de una manera visualmente atractiva, invitando a la exploración.' +
              '\n\n**¿Cuándo es el Carrusel tu mejor elección?** 🖼️\n' +
              '  * Para mostrar **ofertas o promociones** en la parte superior de una pantalla de inicio.\n' +
              '  * En **galerías de imágenes o videos** dentro de un espacio limitado.\n' +
              '  * Para presentar **categorías de productos** o secciones destacadas.\n' +
              '  * Cuando el objetivo es **"descubrir"** contenido, más que buscar algo específico.' +
              '\n\n**Puntos Clave para un Carrusel Exitoso:** ✨\n' +
              '  * **Indicadores Visuales Claros:** Es fundamental que el usuario sepa que hay más contenido disponible. Utiliza:\n' +
              '      * **Puntos de Paginación:** Pequeños círculos o líneas en la parte inferior que representan cada diapositiva y el progreso.\n' +
              '      * **Vista Parcial del Siguiente Elemento:** Mostrar ligeramente el borde del próximo elemento anima al deslizamiento.\n' +
              '      * **Flechas de Navegación:** Para control explícito, especialmente en carruseles de escritorio o tablets.\n' +
              '  * **Contenido Autocontenido:** Asegúrate de que cada elemento del carrusel tenga sentido por sí mismo, sin depender excesivamente de los elementos vecinos.\n' +
              '  * **Evita Esconder Contenido Crítico:** **Advertencia importante:** No coloques información vital que el usuario *debe* ver dentro de un carrusel. Los usuarios a menudo no deslizan o no ven todos los elementos. Un carrusel es ideal para contenido "secundario" o de "descubrimiento", no para funcionalidades o mensajes esenciales.\n' +
              '  * **Navegación Controlada por el Usuario:** Generalmente, es mejor que el usuario inicie el avance del carrusel. Los carruseles de auto-avance pueden ser disruptivos y difíciles de controlar para algunos usuarios.\n' +
              '  * **Área de Tap Suficiente:** Asegúrate de que el área de interacción para deslizar o tocar sea cómoda y responsiva.' +
              '\n\nEl carrusel es una herramienta poderosa para la presentación de contenido curado, siempre que se use con sabiduría para complementar, no para ocultar, la información principal.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Carrusel |\n➡️ @DesAIgn Sensei Grid\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron6: {
    patterns: ['rejilla', 'grid', 'patrón de rejilla'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Grid/Rejilla: Organizando la Densidad Visual con Precisión 🧱')
            .setDescription(
              'El patrón de **Rejilla** o "Grid" organiza el contenido en una **estructura bidimensional de filas y columnas**, similar a una cuadrícula. Esta disposición es extraordinariamente eficaz para presentar una **gran cantidad de elementos visuales en un espacio compacto**, permitiendo que el usuario escanee, compare y seleccione opciones con una eficiencia notable. Piensa en tu pantalla de inicio con los íconos de tus aplicaciones, una galería de fotos en miniatura, o un catálogo de productos en una tienda online: la rejilla maximiza la visibilidad de múltiples elementos a la vez.' +
              '\n\n**¿Por qué elegir el patrón de Rejilla?** 📸\n' +
              '  * **Optimización del Espacio:** Permite mostrar muchos elementos en una sola vista, reduciendo la necesidad de scroll vertical.\n' +
              '  * **Comparación Rápida:** Ideal para cuando los usuarios necesitan comparar visualmente varias opciones, como estilos de ropa o tipos de productos.\n' +
              '  * **Reconocimiento Visual:** Potencia la identificación rápida de elementos a través de imágenes o iconos prominentes.\n' +
              '  * **Experiencia Coherente:** Proporciona una estructura predecible y fácil de entender para el usuario.' +
              '\n\n**Pautas Clave para un Diseño de Rejilla Efectivo:** ✨\n' +
              '  * **Uniformidad de Celdas:** Aunque el contenido varíe, mantener un tamaño y una proporción consistentes para las celdas de la rejilla crea orden y facilita el escaneo.\n' +
              '  * **Claridad de Elementos:** Cada elemento dentro de la rejilla debe ser claramente distinguible. Si hay texto, que sea conciso y legible incluso en el tamaño de celda reducido.\n' +
              '  * **Espaciado (Gutter):** El espacio entre las celdas es crucial. Un "gutter" adecuado evita la sobrecarga visual y permite que cada elemento "respire", mejorando la legibilidad y la distinción.\n' +
              '  * **Interacción Clara:** Asegúrate de que el área de interacción para cada elemento de la rejilla sea lo suficientemente grande y responsiva al tacto.\n' +
              '  * **Cuidado con el Texto Extenso:** La rejilla es poderosa para elementos visuales, pero no es ideal si cada ítem requiere extensas descripciones textuales en la vista inicial. Prioriza el impacto visual.' +
              '\n\nLa rejilla es un patrón fundamental para gestionar la densidad de información visual y ofrecer una experiencia de exploración ágil y atractiva, especialmente en aplicaciones con grandes colecciones de contenido gráfico.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Grid |\n➡️ @DesAIgn Sensei Film Strip\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron7: {
    patterns: ['tira de película', 'film strip', 'patrón de tira de película'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Film strip: Navegación Visual con Contexto Continuo 🎞️')
            .setDescription(
              'El patrón de la **Tira de Película** es una forma elegante y altamente funcional de navegar a través de una **secuencia de elementos predominantemente visuales**, como imágenes o videos. Se distingue por presentar un **elemento principal, ampliado y en foco**, ocupando la mayor parte de la pantalla, mientras que a sus lados se muestran **previsualizaciones más pequeñas** de los elementos anteriores y siguientes de la secuencia. Esto permite al usuario no solo sumergirse en el detalle del elemento actual, sino también mantener una clara noción del contexto circundante, anticipando lo que viene o recordando lo que acaba de pasar.' +
              '\n\n**¿Dónde se luce este patrón?** 📸\n' +
              '  * En **aplicaciones de fotografía** para revisar y seleccionar imágenes.\n' +
              '  * En **editores de video** para navegar entre clips.\n' +
              '  * Para mostrar **detalles de productos** con múltiples vistas o ángulos.\n' +
              '  * En cualquier escenario donde la **previsualización secuencial** de contenido visual es clave para la decisión del usuario.' +
              '\n\n**Guía para una Tira de Película Impactante:** ✨\n' +
              '  * **Miniaturas Informativas:** Las previsualizaciones en la tira deben ser lo suficientemente claras y reconocibles para que el usuario pueda identificarlas fácilmente, incluso a menor escala. No son solo adornos, son herramientas de navegación.\n' +
              '  * **Transiciones Fluidas:** La experiencia de deslizar y el cambio del elemento principal debe ser suave y sin interrupciones. Las animaciones sutiles son cruciales para una sensación de continuidad.\n' +
              '  * **Indicador de Foco:** Asegúrate de que el elemento principal (el que está magnificado) sea inconfundiblemente el que está en foco, quizás con un marco o una ligera sombra.\n' +
              '  * **Claridad en la Interacción:** El gesto de deslizar debe ser el método principal de navegación, y este debe ser intuitivo.\n' +
              '  * **Carga Optimista:** Si es posible, precarga los elementos adyacentes para una experiencia instantánea al deslizar, pero sin comprometer el rendimiento general.' +
              '\n\nLa tira de película es una herramienta poderosa para ofrecer una experiencia de navegación inmersiva y contextualizada, ideal para cuando la secuencia y la previsualización visual son esenciales para la interacción del usuario.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Film Strip |\n➡️ @DesAIgn Sensei Slideshow\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron8: {
    patterns: ['presentación de diapositivas', 'slideshow', 'patrón de presentación'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Slideshow: Guiando la Narrativa Paso a Paso ➡️')
            .setDescription(
              'El patrón de **Presentación de Diapositivas** o "Slideshow" es una forma controlada de revelar contenido, donde cada "diapositiva" ocupa la mayor parte de la pantalla, y el usuario avanza o retrocede para revelar el siguiente elemento. Su fortaleza reside en la capacidad de **controlar el ritmo de consumo de la información**, guiando al usuario a través de una secuencia definida. Es ideal para tutoriales, introducciones a aplicaciones, o para narrar una historia visualmente, asegurando que el usuario se enfoque en una única pieza de información a la vez.' +
              '\n\n**¿Cuándo es ideal un Slideshow?** 💡\n' +
              '  * Para **tutoriales o guías paso a paso** donde el orden es crítico.\n' +
              '  * En **introducciones a nuevas funcionalidades** o aplicaciones.\n' +
              '  * Para **exhibiciones de imágenes** que cuentan una historia o un recorrido.\n' +
              '  * Cuando se necesita **enfatizar un mensaje** o contenido por cada pantalla.' +
              '\n\n**Consejos Cruciales para un Slideshow Efectivo:** ✨\n' +
              '  * **Navegación Clara:** Proporciona indicaciones inequívocas para avanzar y retroceder. Esto incluye:\n' +
              '      * **Botones de "Siguiente" y "Anterior":** Siempre visibles y fáciles de tocar.\n' +
              '      * **Indicadores de Progreso:** Pequeños puntos, una barra de progreso o un contador (ej: "1 de 5") que muestran la posición actual y la longitud total de la presentación.\n' +
              '  * **Contenido Conciso:** Cada diapositiva debe tener un mensaje claro y directo. Evita sobrecargar la pantalla con demasiado texto o demasiados elementos visuales. Menos es más en este contexto.\n' +
              '  * **Llamadas a la Acción (si aplica):** Si hay una acción deseada al final de una secuencia o diapositiva, hazla prominente.\n' +
              '  * **Evita la Auto-Reproducción Forzada:** Aunque algunos slideshows se reproducen automáticamente, generalmente es mejor darle al usuario el control total sobre el avance. Si hay auto-avance, que se pueda pausar o detener fácilmente.\n' +
              '  * **No para Exploración Libre:** Este patrón no es adecuado si el usuario necesita saltar entre elementos sin un orden. Es para una **progresión lineal**.' +
              '\n\nUna presentación de diapositivas bien diseñada guía al usuario de manera efectiva a través de un contenido estructurado, garantizando que el mensaje se reciba de forma clara y sin distracciones, siempre que el contenido se beneficie de una progresión paso a paso.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Slideshow |\n➡️ @DesAIgn Sensei Infinite Area\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron9: {
    patterns: ['área infinita', 'infinite area', 'patrón de área infinita'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Área Infinita: El Lienzo Sin Límites para la Exploración Detallada 🗺️')
            .setDescription(
              'El patrón de **Área Infinita** dota al usuario de un **lienzo virtualmente ilimitado** donde puede desplazarse libremente en cualquier dirección (horizontal y vertical), así como aplicar zoom para explorar un contenido vasto y complejo. Este patrón es la solución predilecta para interfaces que manejan información que no puede ser contenida en una sola pantalla, como mapas geográficos, diagramas de red intrincados, planos arquitectónicos, infografías extensas o pizarras colaborativas.' +
              '\n\n**¿Cuándo es indispensable un Área Infinita?** 🌐\n' +
              '  * Para **mapas y navegación GPS**, donde el usuario necesita explorar grandes territorios.\n' +
              '  * En **diagramas complejos** (flujos de trabajo, árboles genealógicos) que superan el tamaño de la pantalla.\n' +
              '  * Para **aplicaciones de dibujo o diseño**, ofreciendo un espacio de trabajo sin restricciones.\n' +
              '  * Cuando la **interacción espacial** y el zoom son fundamentales para entender la información.' +
              '\n\n**Estrategias para un Área Infinita Dominada:** 🧭\n' +
              '  * **Orientación Constante:** La mayor dificultad es la desorientación. Proporciona herramientas claras para que el usuario sepa "dónde está" en el gran lienzo:\n' +
              '      * **Minimapa:** Una vista pequeña y general del lienzo que muestre la posición actual del usuario.\n' +
              '      * **Coordenadas o Etiquetas:** Indicadores contextuales (ej: nombres de calles en un mapa).\n' +
              '  * **Controles de Zoom y Paneo Intuitivos:** Los gestos de pellizco para zoom y arrastre para paneo deben ser fluidos, responsivos y predecibles. Considera también botones de zoom in/out si los gestos no son suficientes para todos los usuarios.\n' +
              '  * **Rendimiento Robusto:** La carga y renderización de contenido deben ser extremadamente eficientes para evitar lag, especialmente al hacer zoom o desplazarse rápidamente por áreas densas.\n' +
              '  * **Puntos de Interés (POI):** Permite a los usuarios marcar, guardar o navegar rápidamente a puntos de interés específicos dentro del área.\n' +
              '  * **Carga Progresiva/Tiles:** Similar a los mapas, carga solo las partes del lienzo que son visibles o que el usuario está a punto de ver, para optimizar el rendimiento.\n' +
              '  * **Capas de Información:** Si el contenido es muy denso, permite que el usuario active o desactive diferentes "capas" de información para reducir el ruido visual.' +
              '\n\nEste patrón es una potencia para la visualización y manipulación de conjuntos de datos espacialmente organizados o información que requiere un alto grado de detalle y libertad de exploración no lineal.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Infinite Area |\n➡️ @DesAIgn Sensei Select list\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  },
  vdi_patron10: {
    patterns: ['lista de selección', 'select list', 'patrón de lista de selección'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('Select list o en español Lista Seleccionable: Facilitando Elecciones Claras y Sin Errores ✅')
            .setDescription(
              'El patrón de **Lista de Selección** se implementa cuando el usuario necesita **elegir uno o varios elementos de un conjunto predefinido de opciones**. A diferencia de las listas meramente informativas, el objetivo principal aquí es la interacción activa del usuario para realizar una elección. Los elementos de la lista suelen ir acompañados de **controles interactivos explícitos** como:\n' +
              '  * **Casillas de verificación (Checkboxes):** Para permitir **selecciones múltiples** (ej: elegir ingredientes en una pizza, seleccionar varios correos).\n' +
              '  * **Botones de radio (Radio Buttons):** Para garantizar una **única selección** de entre varias opciones mutuamente excluyentes (ej: elegir un método de pago, seleccionar un perfil de usuario).' +
              '\n\n**Principios Fundamentales para una Lista de Selección Excelente:** 👍\n' +
              '  * **Asociación Inequívoca:** La conexión entre el control de selección (la casilla o el botón de radio) y el elemento al que se refiere debe ser cristalina. Evita que el selector "flote" lejos del texto o la imagen; debe estar pegado o muy cerca del contenido que representa.\n' +
              '  * **Visibilidad del Estado de Selección:** El estado (seleccionado vs. no seleccionado) debe ser instantáneamente claro y distinguible para *todos* los usuarios, en *todas* las condiciones (ej: diferentes iluminaciones, usuarios con daltonismo). No confíes solo en el color; usa cambios de forma, iconos o marcas de verificación explícitas.\n' +
              '  * **Prevención de Errores Explícitos:** Si hay reglas que limitan las selecciones (ej: solo puedes elegir hasta 3 opciones), es crucial **inhabilitar o atenuar visualmente** las opciones no disponibles una vez que se alcanza el límite. Es mucho mejor prevenir que el usuario intente una acción inválida y luego mostrar un mensaje de error. *¡Haz que los errores sean imposibles de alcanzar!*.\n' +
              '  * **Mensajes de Error No Intrusivos:** Si un mensaje de error es absolutamente necesario, colócalo de forma prominente pero fuera del foco principal, y *evita los cuadros de diálogo modales* que requieran una acción para ser descartados.\n' +
              '  * **Claridad del Propósito:** Si el usuario solo puede hacer una selección, deja claro desde el principio que las opciones son mutuamente excluyentes. Si puede hacer varias, que sea igualmente obvio.' +
              '\n\nUna lista de selección bien diseñada empodera al usuario para tomar decisiones de forma eficiente y sin frustraciones, guiándolo a través de las opciones disponibles con claridad y control.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Visualización de información ⟹ Fisheye list | Este es el último tema de Visualización de información\n⬅️@DesAIgn Sensei Infinite Area\n⬅️@DesAIgn Sensei Visualización de información' }
            )
            .setColor('#00F5A8')
        ]
      };
    }
  }
};