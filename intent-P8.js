const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  infocontrols_patron1: {
    patterns: ["zoom y escala", "zoom and scale", "controles de zoom", "zoom & scale", "zoom and scale"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔎 Patrón: Zoom & Scale')
            .setDescription(
              '**Función:**  \n' +
              'Ajustar niveles de detalle en mapas, gráficos y datos densos. *"El zoom es el tercer eje de movimiento en pantallas"* (X, Y, Z).\n\n' +
              '**Implementaciones:**\n' +
              '- ➕/➖ **Botones en pantalla:** Zoom por pasos fijos\n' +
              '- 📏 **Escala interactiva:** Barra deslizante con indicadores (ej: país → manzana)\n' +
              '- ✌️ **Gestos:** "Pinch to zoom" o giros con un dedo\n' +
              '- 🔊 **Botones hardware:** Reproposicionar teclas (volumen = zoom)\n\n' +
              '**Reglas de oro:**\n' +
              '- 🎯 **Punto focal:** Centrar en vista o elemento activo\n' +
              '- ⏱️ **Feedback inmediato:** Mostrar nivel de zoom solicitado ANTES de cargar\n' +
              '- 🌐 **Indicador de escala:** Barra horizontal que ajuste unidades (km → m)\n' +
              '- 👻 **Ghost loading:** Imagen de baja resolución durante carga\n\n' +
              '**Antipatrones:**  \n' +
              '❌ Toggle entre solo 2 niveles (dobletap no es suficiente)  \n' +
              '❌ Demoras en carga sin Wait Indicator  \n' +
              '❌ Barras de escala verticales (¡siempre horizontales!)\n\n' +
              '*Ejemplo clave: Mapas que muestran escala dinámica y usan gestos "pinch".*'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Gestión controlada de información ⟹ Zoom & Scale|\n➡️ @DesAIgn Sensei Location Jump\n⬅️@DesAIgn Sensei Controles interactivos\n⬅️⬅️@DesAIgn Sensei Menú Prototipado'}
            )
            .setColor('#5D2E8C')
        ]
      };
    }
  },
  
  infocontrols_patron2: {
    patterns: ["location jump", "salto en listas", "índice alfabético"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🚀 Patrón: Location Jump')
            .setDescription(
              '**Función:**  \n' +
              'Acceso rápido a secciones en listas largas (ej: contactos A-Z). La versión digital del clásico Rolodex 📇.\n\n' +
              '**Tipos:**\n' +
              '- 🔤 **Índice de contenido:** Letras/números al costado\n' +
              '- ⚫ **Indicadores generales:** Puntos o íconos para conjuntos pequeños\n\n' +
              '**Interacción:**\n' +
              '- 🖱️ **Selección directa:** Tocar letra "M" para saltar a María\n' +
              '- 🧭 **Arrastre:** Deslizar indicador como barra de scroll\n\n' +
              '**Diseño efectivo:**\n' +
              '- 📏 **Barra discreta:** Inicialmente pequeña → se expande al interactuar\n' +
              '- 🎬 **Animación suave:** Scroll animado (0.5-1s) para cambios grandes\n' +
              '- 🎯 **Posición visible:** Resaltar ítem actual en el índice\n' +
              '- ❌ **Antipatrón:** ¡Nunca saltos instantáneos sin transición!\n\n' +
              '**Advertencias:**  \n' +
              '⚠️ Evitar botones interactivos junto al índice (riesgo de toques accidentales)  \n' +
              '⚠️ Índices con thumbnails no funcionan (mejor usar letras claras)\n\n' +
              '*Recomendación del libro: En listas verticales, ubicar el índice a la derecha y usar caracteres al 50% del tamaño normal para ahorrar espacio.*'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Gestión controlada de información ⟹ Location Jump|\n➡️ @DesAIgn Sensei Search Within\n⬅️@DesAIgn Sensei Zoom & Scale\n⬅️⬅️@DesAIgn Sensei Controles interactivos'}
            )
            .setColor('#5D2E8C')
        ]
      };
    }
  },
  
  infocontrols_patron3: {
    patterns: ["search within", "búsqueda contextual", "filtrado en lista"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔍 Patrón: Search Within')
            .setDescription(
              '**Función:**  \n' +
              'Encontrar elementos específicos dentro de listas/páginas existentes. Berkman destaca: *"No es exploración; es hallar lo que ya sabes que existe"*.\n\n' +
              '**Variantes:**\n' +
              '1. 🔥 **Live Jumping:** Resultados al tipear (ideal para scroll-and-select)\n' +
              '2. ⏺️ **Filtrado explícito:** Buscar tras presionar "Enter" (mejor para touch)\n' +
              '3. 💡 **Resultados resaltados:** Marcado en contexto (ej: palabras en PDF)\n\n' +
              '**Claves UX:**\n' +
              '- 🔍 **Campo visible:** Mostrar búsqueda al cargar listas largas\n' +
              '- ⚡ **Resultados inmediatos:** Máxima velocidad de respuesta\n' +
              '- 🔤 **Texto en negrita:** Resaltar coincidencias en resultados\n' +
              '- 📱 **Adaptación:** Usar "live jumping" solo si todos los datos están cargados\n\n' +
              '**Ejemplo crucial:**  \n' +
              'Agendas móviles donde tipear "Mar" salta inmediatamente a "María Rodríguez", y solo "Mar de "María Rodríguez" se muestra en negrita.\n\n' +
              '**Antipatrones:**  \n' +
              '❌ Búsquedas que solo filtran lo visible en pantalla  \n' +
              '❌ Tecla "Enter" que ejecuta acciones inesperadas durante búsqueda live  \n' +
              '❌ Falta de indicador de resultados (ej: "12/85 coincidencias")'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Gestión controlada de información ⟹ Search Within|\n➡️ @DesAIgn Sensei Sort and Filter\n⬅️@DesAIgn Sensei Location Jump\n⬅️⬅️@DesAIgn Sensei Controles interactivos'}
            )
            .setColor('#5D2E8C')
        ]
      };
    }
  },
  
  infocontrols_patron4: {
    patterns: ["sort and filter", "ordenar y filtrar", "búsqueda facetada"],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧩 Patrón: Sort & Filter')
            .setDescription(
              '**Función:**  \n' +
              'Explorar datos mediante atributos (facetas). Hoober advierte: *"No es para hallar algo específico, sino para descubrir opciones"*.\n\n' +
              '**Implementaciones:**\n' +
              '1. 🧭 **Navegación:** Filtros como pestañas (ej: "Electrónicos > Cámaras")\n' +
              '2. 📤 **Envío explícito:** Cambios aplicados al confirmar\n' +
              '3. 🧩 **Facetas múltiples:** Combinar filtros (marca + rango de precios)\n\n' +
              '**Diseño óptimo:**\n' +
              '- 🎯 **Disclosure progresivo:** Revelar opciones tras selección inicial\n' +
              '- 🍞 **Breadcrumbs:** Mostrar ruta de filtros aplicados\n' +
              '- 🔄 **Guardar estado:** Recordar selecciones en la sesión\n' +
              '- 📏 **Dualidad clara:** Separar áreas de "Ordenar" y "Filtrar"\n\n' +
              '**Ejemplo clave:**  \n' +
              'E-commerce móvil donde se filtra por "Cámaras → Panasonic" y se ordena por "Precio: alto-bajo". Los contadores (ej: "85 resultados") son esenciales.\n\n' +
              '**Errores fatales:**  \n' +
              '⚠️ Usar términos técnicos ("Filtrar" vs "Mostrar solo")  \n' +
              '⚠️ Ordenar solo elementos visibles en pantalla  \n' +
              '⚠️ Diseños desktop no adaptados (columnas en móviles)\n\n' +
              '*Entonces...: "Los usuarios necesitan las mismas capacidades que en desktop, pero con interfaces móviles inteligentes".*'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Gestión controlada de información  ⟹ Sort & Filter|\n⬅️@DesAIgn Sensei Search Within\n⬅️⬅️@DesAIgn Sensei Controles interactivos'}
            )
            .setColor('#5D2E8C')
        ]
      };
    }
  }
};