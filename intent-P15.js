const { EmbedBuilder } = require('discord.js');

module.exports = {
  grayscale_patron1: {
    patterns: ['qué es grayscale', 'por qué usar grayscale', 'qué es un prototipo de caja gris', 'importancia del grayscale',
      'que es grayscale', 'que es grayscale?', 'qué es grayscale?'
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🏗️ Grayscale: El Arquitecto Silencioso de tu Interfaz')
            .setDescription(
              '**Imagina que construyes un edificio. ¿Empezarías por elegir el color de las cortinas? ¡Claro que no! Primero necesitas los planos, la estructura, las vigas.\n' +
              'El prototipado grayscale es exactamente eso: el plano arquitectónico de tu diseño digital.**\n\n' +
              'Es una versión de tu interfaz de media a alta fidelidad que intencionadamente **omite el color, las imágenes finales y las tipografías elaboradas**, ¿Por qué? Porque el color puede enmascarar problemas de usabilidad. Si tu interfaz funciona bien en gris, funcionará aún mejor con color.\n' +
              'En su lugar, usamos diferentes tonos de gris, formas básicas y texto real (o casi real) para enfocarnos puramente en:\n\n' +
              '1.  **Jerarquía Visual:** ¿Qué es lo más importante en la pantalla? ¿Qué viene después? El contraste entre grises te fuerza a decidirlo sin la muleta del color.\n' +
              '2.  **Layout y Espaciado:** ¿Cómo respiran los elementos? ¿Hay suficiente espacio en blanco? Aquí defines el ritmo y la estructura de tu composición.\n' +
              '3.  **Flujo de Usuario:** ¿La navegación es intuitiva? ¿Los botones y enlaces están donde el usuario espera encontrarlos? Pruebas la lógica de la interacción.\n' +
              '4.  **Contenido:** ¿El texto cabe? ¿Los títulos son claros? Te centras en la legibilidad y la arquitectura de la información.\n\n' +
            '🎯 **Principio Clave:** El color es subjetivo y emocional; la estructura es objetiva y funcional. Al separar ambos, tomas decisiones más inteligentes. Resuelve primero el problema de la **claridad** y la **usabilidad**. El problema de la **estética** vendrá después, y será mucho más fácil de solucionar sobre una base sólida.\n\n' +
              '💡 **Consejo de mentor:** Enamórate del problema, no de tu solución visual. El grayscale te mantiene honesto y enfocado en la funcionalidad. Si tu diseño funciona en gris, funcionará de maravilla en color. Si no, el color solo será un maquillaje costoso para una mala estructura.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Qué es grayscale|\n➡️ @DesAIgn Sensei Herramientas para grayscale\n⬅️@DesAIgn Sensei Prototipado Grayscale' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron2: {
    patterns: ['herramientas para grayscale', 'software para prototipos grayscale', 'apps gratis para prototipar', 'dónde hago prototipos de caja gris'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🛠️ Tu Caja de Herramientas Digital (¡Gratis!)')
            .setDescription(
              '**No necesitas el software más caro para construir prototipos sólidos. De hecho, para el trabajo en grayscale, la herramienta es menos importante que la técnica. Aquí tienes un arsenal de opciones gratuitas excelentes para empezar.**\n\n' +
              'Cada una tiene sus ventajas. Te recomiendo probar al menos dos para encontrar la que mejor se adapte a tu flujo de trabajo:\n\n' +
              '1.  **Figma:** El estándar de la industria. Su plan gratuito es increíblemente generoso. Ideal por su enfoque colaborativo y su poder para crecer contigo hasta el diseño final.\n' +
              '2.  **Penpot:** La alternativa de código abierto a Figma. Potente, basada en web y respeta tu privacidad. ¡Una joya de la comunidad!\n' +
              '3.  **Quant-UX:** Enfocada en la analítica. Te permite no solo prototipar, sino también obtener mapas de calor de cómo los usuarios interactúan con tu diseño en escala de grises.\n' +
              '4.  **Proto.io:** Su plan gratuito es limitado pero excelente para prototipos con animaciones y transiciones complejas, incluso en grayscale.\n' +
              '5.  **Origami Studio (de Meta):** Si te interesa el diseño de interacciones avanzadas, esta es tu herramienta. Tiene una curva de aprendizaje, pero su poder es inmenso. Solo para Mac.\n' +
              '6.  **InVision:** Ofrece un plan gratuito para un prototipo. Es muy bueno para crear "hotspots" (zonas clicables) sobre diseños estáticos de forma rápida.\n' +
              '7.  **Balsamiq (Prueba Gratuita):** Aunque es más para wireframing de baja fidelidad, su estilo "boceto" te fuerza a pensar en la estructura. Su trial te puede servir para proyectos rápidos.\n' +
              '8.  **Google Slides o Keynote:** ¡No las subestimes! Para flujos simples, puedes usar formas y enlaces para crear un prototipo funcional y presentable en minutos.\n\n' +
              '💡 **Consejo de mentor:** La mejor herramienta es la que usas. No te paralices eligiendo. Empieza con Figma o Penpot. Dominar una te dará los fundamentos para usar cualquiera de las otras. El verdadero trabajo ocurre en tu cerebro, no en el software.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Herramientas para grayscale |\n➡️ @DesAIgn Sensei Inspiración para grayscale\n⬅️@DesAIgn Sensei Qué es grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}

            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron3: {
    patterns: ['inspiración para grayscale', 'ideas para prototipos', 'cómo generar ideas de layout', 'inspiración estructural'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🏛️ Inspiración Estructural: Roba como un Arquitecto')
            .setDescription(
              '**La inspiración para un prototipo grayscale no viene de Dribbble o Behance, llenos de colores y animaciones deslumbrantes. Eso sería como buscar ideas para los cimientos de un rascacielos en un catálogo de decoración. Debemos mirar más profundo.**\n\n' +
              'Tu objetivo es encontrar **patrones de diseño** y **soluciones estructurales** a problemas comunes. No busques estética, busca lógica. Aquí te digo cómo:\n\n' +
              '1.  **Analiza Apps que Usas Diario:** Haz capturas de pantalla de tus apps favoritas, pero aplícales un filtro de escala de grises en tu teléfono o en un editor. ¿Qué ves ahora? ¿Cómo guían tu ojo el tamaño y el peso de los textos y contenedores?\n\n' +
              '2.  **Estudia a los Gigantes:** Entra a sitios como **Stripe**, **Airbnb**, **Apple**. Ignora sus marcas y colores. Fíjate en cómo estructuran la información compleja. ¿Cómo presentan los precios? ¿Cómo diseñan un formulario largo? Son clases magistrales de claridad.\n\n' +
              '3.  **Consulta Librerías de Patrones:** Explora sitios como **UI-Patterns.com** o **Mobbin**. Son catálogos de soluciones a problemas de diseño específicos (ej. "checkouts", "onboarding", "feeds"). Analiza las diferentes aproximaciones a un mismo problema.\n\n' +
              '4.  **Piensa en Arquitectura y Tipografía:** ¿Cómo un periódico organiza miles de datos en una página? ¿Cómo la arquitectura de un museo guía a los visitantes? Estas disciplinas llevan siglos resolviendo problemas de jerarquía y flujo. Tu app es un espacio que necesita ser recorrido.\n\n' +
              '🎯 **Principio Clave:** No copies, **deconstruye**. Cuando veas una solución que te gusta, pregúntate: *¿Qué problema está resolviendo este layout? ¿Por qué pusieron este elemento aquí y no allá?* Tu prototipo gris es tu oportunidad para probar esas hipótesis estructurales, adaptándolas a tu propio proyecto.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Inspiración para grayscale |\n➡️ @DesAIgn Sensei Paso 1 de grayscale\n⬅️@DesAIgn Sensei Herramientas para grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },
  grayscale_patron4: {
    patterns: ['empezar prototipo grayscale', 'del papel al pixel', 'paso 1 de grayscale', 'cómo digitalizar mi boceto',
      'paso uno de grayscale', 'primer paso de grayscale'
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧗 Paso 1: Del Papel al Píxel - La Cimentación')
            .setDescription(
              '**Es hora de la verdad. Tu boceto en papel es el alma de tu idea, y ahora vamos a darle su primer cuerpo digital. No te preocupes por la perfección, enfócate en la traducción fiel de tu estructura.**\n\n' +
              'El objetivo de este paso es crear los "bloques de construcción" principales en tu herramienta de diseño (como Figma o Penpot).\n\n' +
              '1.  **Prepara tu Lienzo (Artboard):** Abre tu software y crea un nuevo frame o artboard. Usa un tamaño estándar para empezar (ej. iPhone 14: 390x844px o Web: 1440x1024px).\n\n' +
              '2.  **Establece una Paleta Gris Básica:** No te compliques. Define 3-4 tonos de gris para empezar. Por ejemplo:\n    * `#FFFFFF` (Blanco) para el fondo.\n    * `#F2F2F2` (Gris claro) para contenedores secundarios.\n    * `#808080` (Gris medio) para texto de cuerpo y bordes.\n    * `#333333` (Gris oscuro) para títulos principales.\n\n' +
              '3.  **Bloques de Contenido (Boxes):** Mira tu boceto. ¿Dónde están los grandes contenedores? ¿La barra de navegación? ¿El área de contenido principal? ¿Una barra lateral? Usa la herramienta de rectángulo (`R`) y dibuja estas "cajas grises" en tu lienzo. ¡No te preocupes por el tamaño exacto aún!\n\n' +
              '4.  **Nombra tus Capas:** Este es un hábito de profesional. Mientras creas cada rectángulo, nombra la capa de forma descriptiva (ej. "navbar-container", "main-content-area"). Créeme, tu "yo" del futuro te lo agradecerá inmensamente.\n\n' +
              '❌ **Error Común:** Intentar que el primer volcado digital sea perfecto y se alinee a una retícula precisa. ¡No! En esta fase, el objetivo es la **transferencia de la intención estructural**. Primero vacía las ideas de tu boceto al lienzo digital, luego refinaremos.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Paso 1 de Grayscale \n➡️ @DesAIgn Sensei Paso 2 de grayscale\n⬅️@DesAIgn Sensei Inspiración para grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron5: {
    patterns: ['jerarquía en grayscale', 'paso 2 de grayscale', 'cómo guiar la mirada del usuario', 'usar grises para jerarquía'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⚖️ Paso 2: Jerarquía en Sombras - Guía la Mirada')
            .setDescription(
              '**Ahora que tienes los bloques principales, vamos a esculpirlos. Tu pantalla es un escenario y tú eres el director. Debes decirle al público (tu usuario) exactamente a dónde mirar primero, segundo y tercero. En grayscale, tus herramientas son el contraste, el tamaño y el espacio.**\n\n' +
              'Piensa en tu prototipo como un mapa para los ojos del usuario. Las carreteras más importantes deben ser las más evidentes.\n\n' +
              '1.  **Identifica el Elemento Héroe:** En esta pantalla, ¿cuál es la acción o información MÁS importante? ¿Es un título? ¿Un botón de "Comprar"? ¿Una imagen destacada? A ese elemento, dale el mayor peso visual.\n\n' +
              '2.  **Aplica Contraste:** Usa tu gris más oscuro (`#333333`) para los elementos de máxima importancia (títulos principales, botones primarios). Usa el gris medio (`#808080`) para información secundaria (texto de cuerpo, etiquetas).\n\n' +
              '3.  **Juega con el Tamaño (Escala Tipográfica):** Define una escala simple. Por ejemplo:\n    * Título Principal (H1): 32pt, Bold\n    * Subtítulo (H2): 24pt, Bold\n    * Texto de Cuerpo: 16pt, Regular\n    * Texto Pequeño/Legal: 12pt, Regular\n    Aplica esta escala consistentemente.\n\n' +
              '4.  **Usa el Espacio en Blanco (Respiración):** Aumenta el espacio alrededor de los elementos más importantes. El espacio negativo es una herramienta activa. Agrupa elementos relacionados acercándolos y separa elementos distintos alejándolos. Pregúntate: *¿Mi diseño se siente apretado o respira con claridad?*\n\n' +
              '💡 **Consejo de mentor:** Una prueba rápida: aléjate de tu pantalla o entrecierra los ojos hasta que el texto sea ilegible. ¿Qué formas y bloques destacan más? ¿Son realmente los más importantes? Si no es así, necesitas ajustar tu jerarquía de contrastes y tamaños. Este truco revela la verdadera estructura visual de tu diseño.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Paso 2 de Grayscale \n➡️ @DesAIgn Sensei Paso 3 de grayscale\n⬅️@DesAIgn Sensei Paso 1 de grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron6: {
    patterns: ['definir zonas interactivas', 'paso 3 de grayscale', 'botones y inputs en grayscale', 'componentes clave'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👆 Paso 3: Zonas Interactivas y Componentes Clave')
            .setDescription(
              '**Un diseño no es una pintura, es una conversación. Ahora vamos a definir las partes con las que el usuario "hablará": los botones, los campos de texto, los menús... los componentes que piden una acción.**\n\n' +
              'El objetivo no es diseñarlos con detalle, sino demarcar su existencia, su estado y su importancia relativa.\n\n' +
              '1.  **Botones (Calls to Action):**\n    * **Primarios:** La acción principal de la pantalla (ej. "Enviar", "Añadir al carrito"). Hazlos sólidos y con el mayor contraste (fondo gris oscuro, texto blanco).\n    * **Secundarios:** Acciones alternativas (ej. "Cancelar", "Guardar borrador"). Dales menos peso: usa un borde gris oscuro con fondo blanco, o un color de fondo gris más claro.\n\n' +
              '2.  **Campos de Entrada (Inputs):** Dibuja rectángulos con un borde (stroke) de 1px de tu gris medio. Dentro, puedes escribir el texto de ejemplo o la etiqueta (ej. "Email", "Contraseña").\n\n' +
              '3.  **Íconos y Avatares:** Por ahora, reemplázalos con formas simples. Un círculo para un avatar de usuario. Un cuadrado con una cruz dentro para un ícono de "cerrar". La idea es reservar el espacio y la función, no diseñar el ícono en sí.\n\n' +
              '4.  **Tarjetas (Cards) y Listas:** Si tienes elementos que se repiten (como productos en una lista), diseña un solo componente "maestro" y duplícalo. Esto asegura consistencia. Dentro de la tarjeta, aplica la misma lógica de jerarquía: ¿qué dato es el más importante?\n\n' +
              '🎯 **Principio Clave:** El **Principio de Afordancia** (Affordance). Un elemento debe comunicar visualmente cómo se usa. Un botón debe parecer "clicable", un campo de texto debe parecer "editable". En grayscale, logras esto mediante convenciones visuales (forma, borde, contraste) que el usuario ya reconoce, incluso sin color.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Paso 3 de Grayscale \n➡️ @DesAIgn Sensei Paso 4 de grayscale\n⬅️@DesAIgn Sensei Paso 2 de grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron7: {
    patterns: ['contenido en grayscale', 'paso 4 de grayscale', 'texto para prototipos', 'no usar lorem ipsum'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✍️ Paso 4: Contenido que Cuenta Historias')
            .setDescription(
              '**"Lorem ipsum" es el enemigo de un buen prototipo. Es un marcador de posición que no te dice nada sobre la realidad. Tu diseño debe funcionar con contenido real, no con texto falso. Este paso es crucial para validar si tu layout realmente soporta el mensaje.**\n\n' +
              'No necesitas el texto final y aprobado por marketing, pero necesitas texto *realista*.\n\n' +
              '1.  **Escribe Títulos y Botones Reales:** En lugar de "Título de la Página", escribe lo que realmente diría, como "Crea tu Perfil de Artista". En lugar de "Botón", escribe "Publicar mi Portfolio". Esto revela inmediatamente si el texto es muy largo o poco claro.\n\n' +
              '2.  **Usa "Microcopy" Realista:** ¿Qué dice el texto de ayuda debajo de un campo de contraseña? Algo como "Mínimo 8 caracteres, una mayúscula y un número". Escríbelo. Este pequeño texto (microcopy) es vital para la usabilidad.\n\n' +
              '3.  **Simula Datos Variables:** Si diseñas una tarjeta de producto, no pongas "Nombre del Producto" en todas. Usa ejemplos variados: "Lámpara de Escritorio Arquitecto Modelo T-800", "Silla Ergonómica de Malla Transpirable", "Cuaderno Punteado A5". Esto te muestra cómo se comporta tu diseño con textos de diferentes longitudes.\n\n' +
              '4.  **Generadores de Contenido Inteligentes:** Si te falta inspiración, no recurras a Lorem Ipsum. Usa herramientas como `Lists.design` para obtener listas realistas de datos (nombres, países, etc.) o `Copy.ai` para generar borradores de texto coherentes. Tu objetivo es simular la **carga cognitiva** real del usuario.\n\n' +
              '❌ **Error Común:** Diseñar con texto corto y perfecto, solo para descubrir más tarde que los nombres de usuario reales son larguísimos, o que las descripciones de producto rompen tu layout. El contenido es parte del diseño, no algo que se "añade" al final. Pruébalo desde el principio.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Paso 4 de Grayscale \n➡️ @DesAIgn Sensei Paso 5 de grayscale\n⬅️@DesAIgn Sensei Paso 3 de grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}

            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron8: {
    patterns: ['conectar flujos en grayscale', 'paso 5 de grayscale', 'hacer prototipo interactivo', 'crear user flows'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔗 Paso 5: Tejiendo la Experiencia - Conectando Flujos')
            .setDescription(
              '**Tus pantallas son como islas. Hermosas, quizás, pero aisladas. Es hora de construir los puentes que las conecten y creen un archipiélago coherente: una experiencia de usuario. Vamos a hacer que tu prototipo sea "clicable".**\n\n' +
              'En Figma, Penpot o la herramienta que uses, esto se llama "Prototyping" o "Interaction".\n\n' +
              '1.  **Duplica y Adapta tus Pantallas:** ¿Qué pasa cuando el usuario hace clic en "Iniciar Sesión"? Necesitas una pantalla para eso. Duplica tu pantalla base y adáptala para cada paso clave del flujo que quieras probar.\n\n' +
              '2.  **Define el Flujo Principal (Happy Path):** No intentes conectar todo con todo. Empieza por el "camino feliz": la secuencia de pasos más común y exitosa que un usuario tomaría. Por ejemplo: Pantalla de Inicio ⟹ Clic en "Producto" ⟹ Pantalla de Detalle de Producto ⟹ Clic en "Añadir al Carrito".\n\n' +
              '3.  **Arrastra los "Noodles" (Conexiones):** Selecciona el elemento que quieres que sea clicable (ej. el botón "Iniciar Sesión"). Cambia al modo prototipo de tu herramienta. Verás un pequeño círculo en el borde del elemento. Haz clic y arrástralo hasta la pantalla de destino (la pantalla de inicio de sesión).\n\n' +
              '4.  **Configura la Interacción Básica:** Por ahora, usa las configuraciones más simples:\n    * **Trigger (Disparador):** `On Click` o `On Tap`.\n    * **Action (Acción):** `Maps To`.\n    * **Animation (Animación):** `Instant` o `Dissolve`. Evita animaciones complejas; distraen del propósito del grayscale.\n\n' +
              '💡 **Consejo de mentor:** Narra la historia mientras conectas. Di en voz alta: "El usuario está en el Home, quiere ver su perfil, así que hace clic en su avatar... y llega a la pantalla de Perfil". Este simple acto de verbalizar el flujo te ayudará a encontrar saltos lógicos o pasos que habías olvidado. Estás diseñando una conversación, no solo conectando imágenes.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Paso 5 de Grayscale \n➡️ @DesAIgn Sensei Paso 6 de grayscale\n⬅️@DesAIgn Sensei Paso 4 de grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}

            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  grayscale_patron9: {
    patterns: ['revisar prototipo grayscale', 'último paso de grayscale', 'qué hacer después del grayscale', 'finalizar prototipo de caja gris', 'paso 6 de grayscale', 'paso 6 grayscale'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🏁 Paso Final: El Veredicto del Gris y Próximos Pasos')
            .setDescription(
              '**¡Felicidades! Has construido algo increíble. Tienes en tus manos no solo un diseño, sino un argumento. Un argumento visual y funcional sobre cómo debería funcionar tu producto. Este no es el final, es el punto de control más importante.**\n\n' +
              'Antes de pensar en colores, revisemos y preparemos tu obra maestra en escala de grises.\n\n' +
              '1.  **Haz una Autocrítica Guiada:** Pon tu prototipo en modo presentación y realiza el flujo que creaste. Hazte estas preguntas:\n    * ¿En algún momento dudé sobre dónde hacer clic?\n    * ¿Se entiende el propósito de cada pantalla sin necesidad de explicación?\n    * ¿La jerarquía visual realmente me guía hacia la acción principal?\n\n' +
              '2.  **Prepárate para el Feedback:** El propósito de este prototipo es obtener retroalimentación *temprana y barata*. Compártelo con un colega, un amigo o (idealmente) un usuario potencial. Diles: "Imagina que quieres [lograr un objetivo]. ¿Cómo lo harías?". No defiendas tu diseño, solo observa y escucha.\n\n' +
              '3.  **Itera sobre la Estructura:** Basado en tu autocrítica y el feedback, es casi seguro que encontrarás cosas que mejorar. ¡Eso es bueno! Significa que el proceso funciona. Haz los ajustes necesarios en tu prototipo grayscale. Cambiar una caja gris es mil veces más fácil que cambiar un diseño final con colores, assets y código.\n\n' +
              '4.  **¿Y ahora qué?** Una vez que tu prototipo grayscale sea sólido, claro y funcional, y hayas validado su flujo principal, **AHORA SÍ**, estás listo para pasar a la siguiente etapa: el **Prototipado de Alta Fidelidad (Color y Estilo)**. La base que has construido hará que ese proceso sea más rápido, más fácil y con resultados infinitamente mejores.\n\n' +
              '🎯 **Principio Clave:** Tu prototipo en escala de grises es tu mejor seguro contra el desperdicio de tiempo. Es la herramienta que te permite fallar rápido y barato para poder acertar con confianza cuando realmente importa. Has aprendido a separar el "qué" (función) del "cómo se ve" (estética), y esa es la habilidad de un diseñador UI senior.'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Prototipado ⟹ Prototipado Grayscale ⟹ Paso 6 de Grayscale \n⬅️@DesAIgn Sensei Paso 5 de grayscale\n⬅️⬅️@DesAIgn Sensei Prototipado Grayscale'}

            )
            .setColor('#9A4EFF')
        ]
      };
    }
  }
};