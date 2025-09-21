const { EmbedBuilder } = require('discord.js');

module.exports = {

  // PATRÓN 1: SCROLL
  compo_patron1: {
    patterns: [
      "cómo implementar scroll",
      "patrón scroll", "patron scroll", "scroll",
      "desplazamiento",
      "manejo de contenido extenso"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔄 1. Scroll (Desplazamiento)')
            .setDescription(
              '**Función:** Permite acceder a contenido que excede el espacio visible. Esencial para manejar información extensa en pantallas pequeñas.\n\n' +
              '**Claves de diseño:**\n' +
              '• **Indicadores claros:** Barras o marcadores que muestran posición relativa en el contenido\n' +
              '• **Eje principal:** Usa desplazamiento vertical como estándar (más intuitivo)\n' +
              '• **Retroalimentación táctil:** Inercia en dispositivos touch para sensación natural\n' +
              '• **Zonas seguras:** Evita que elementos interactivos queden cerca de bordes\n\n' +
              '**Recomendaciones clave:**\n' +
              '> En listas infinitas, el indicador de posición debe reflejar el tamaño total de datos, no solo lo cargado.\n' +
              '> Para contenido bidimensional (como mapas), usa miniaturas de navegación que muestren la posición global.'
            )
            .setImage('https://res.cloudinary.com/deipr2ev2/image/upload/v1750438743/scroll_ulriac.png')
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Scroll |\n➡️ @DesAIgn Sensei Annunciator Row\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 2: ANNUNCIATOR ROW
  compo_patron2: {
    patterns: [
      "barra de estado móvil", "barra de estado", "2. annunciator row (barra de estado)", "annunciator row", "annunciator row",
      "diseño de annunciator row", "segundo patron de composición", "indicadores de sistema", "status bar en UX",
      "2 anunciator row"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📶 2. Annunciator Row (Barra de Estado)')
            .setDescription(
              '**Función:** Muestra estado crítico del dispositivo (batería, red, hora) de forma inmediatamente visible.\n\n' +
              '**Principios de implementación:**\n' +
              '• **Iconos universales:** Usa símbolos estándar reconocibles sin texto\n' +
              '• **Agrupación lógica:** Organiza por función: radios (WiFi/Bluetooth), E/S (volumen), energía\n' +
              '• **Consistencia:** Misma ubicación y orden en todas las pantallas\n' +
              '• **Jerarquía visual:** Estados críticos (batería baja) con codificación de color (rojo)\n\n' +
              '**Errores comunes:**\n' +
              '> Evita animaciones o parpadeos como único indicador - pueden pasar desapercibidos.\n' +
              '> Nunca cambies el orden o tamaño de los iconos entre pantallas. La consistencia es clave.'
            )
            .setImage('https://i.pinimg.com/736x/8d/fe/6c/8dfe6c7093b48938608fcb2aaf06faf3.jpg')
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Annunciator Row |\n➡️ @DesAIgn Sensei Notifications\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 3: NOTIFICATIONS
  compo_patron3: {
    patterns: [
      "notificaciones",
      "diseño de alertas",
      "sistema de notificaciones",
      "manejo de alerts en UX",
      "notifications",
      "notificación",
      "notificacion",
      "noficaciones",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔔 3. Notifications (Notificaciones)')
            .setDescription(
              '**Función:** Comunica eventos importantes sin interrumpir abruptamente el flujo actual del usuario.\n\n' +
              '**Implementación efectiva:**\n' +
              '• **Jerarquía clara:** Distingue prioridades (urgente vs. informativo)\n' +
              '• **Acción inmediata:** Permite interactuar o descartar en 1-2 gestos\n' +
              '• **Agrupación inteligente:** Agrupa por tipo (mensajes, emails) con contadores\n' +
              '• **Multimodal:** Combina señales visuales, táctiles y sonoras\n\n' +
              '**Buenas prácticas:**\n' +
              '> En pantallas bloqueadas, muestra información suficiente para decidir si desbloquear.\n' +
              '> Para contenido extenso (SMS), usa texto desplazable (*marquee*) que muestre el mensaje completo.\n' +
              '> Nunca muestres notificaciones en serie - agrupa múltiples alertas en una sola vista.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹  Notifications |\n➡️ @DesAIgn Sensei Titles\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 4: TITLES
  compo_patron4: {
    patterns: [
      "títulos en interfaces",
      "diseño de headers",
      "etiquetado de secciones", "titles", "títulos", "titulos"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🏷️ 4. Titles (Títulos)')
            .setDescription(
              '**Función:** Proporciona contexto y estructura mediante etiquetas claras para páginas y secciones.\n\n' +
              '**Directrices clave:**\n' +
              '• **Consistencia tipográfica:** Mismo estilo, tamaño y ubicación en todo el sistema\n' +
              '• **Jerarquía visual:** Diferenciación clara entre títulos principales, secciones y subtítulos\n' +
              '• **Contenido significativo:** Evita jerga técnica - usa lenguaje del usuario\n' +
              '• **Interacción opcional:** En algunos contextos (navegadores), puede revelar funciones adicionales\n\n' +
              '**Reglas de oro:**\n' +
              '> Máximo 3-4 niveles de jerarquía para evitar confusión.\n' +
              '> En aplicaciones, omite el nombre de la app en títulos secundarios - ¡es redundante!\n' +
              '> Usa sangrías sutiles (2-4px) para indicar relaciones padre-hijo.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Titles |\n➡️ @DesAIgn Sensei Menú Revelable\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 5: REVEALABLE MENU
  compo_patron5: {
    patterns: [
      "menús desplegables móviles",
      "diseño de menú contextual",
      "patrón revealable menu",
      "menús ocultos en UX",
      "menú revelable",
      "revealable menu",
      "menu revelable",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📂 5. Revealable Menu (Menú Revelable)')
            .setDescription(
              '**Función:** Accede a funciones secundarias sin saturar la interfaz principal. Aparece solo cuando se necesita.\n\n' +
              '**Variantes comunes:**\n' +
              '• **Teclas soft:** Hardware buttons vinculados a etiquetas en pantalla\n' +
              '• **Gestos:** Deslizar desde bordes para revelar opciones\n' +
              '• **Botones flotantes:** Iconos persistentes que expanden al tocar\n\n' +
              '**Consideraciones críticas:**\n' +
              '• **Descubribilidad:** Si no hay indicador visible, educa al usuario en el primer uso\n' +
              '• **Profundidad máxima:** Solo 1 nivel de submenú para no perder al usuario\n' +
              '• **Salida clara:** Siempre provee forma obvia de cerrar (botón "Cancelar" o tocar fuera)\n' +
              '• **Estado visible:** Oscurece opciones no disponibles, no las ocultes\n\n' +
              '**Advertencia:**\n' +
              '> Los menús modales pueden crear fricción. Evalúa si algunas opciones pueden ser accesibles directamente.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Revealable Menu |\n➡️ @DesAIgn Sensei Menú Fijo\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 6: FIXED MENU
  compo_patron6: {
    patterns: [
      "menús fijos en móviles",
      "diseño de barra de acciones",
      "patrón fixed menu",
      "controles persistentes",
      "menú fijo",
      "fixed menu",
      "menu fijo",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📌 6. Fixed Menu (Menú Fijo)')
            .setDescription(
              '**Función:** Mantiene controles esenciales siempre visibles y accesibles. Ideal para acciones frecuentes.\n\n' +
              '**Casos de uso típicos:**\n' +
              '• Reproductores multimedia (play/pause)\n' +
              '• Cámaras (botón de captura)\n' +
              '• Herramientas de creación (guardar/compartir)\n\n' +
              '**Implementación óptima:**\n' +
              '• **Ubicación estratégica:** Generalmente en zona inferior (accesible con pulgar)\n' +
              '• **Iconografía clara:** Símbolos universales + etiquetas textales si espacio permite\n' +
              '• **Jerarquía visual:** Acciones primarias más prominentes\n' +
              '• **Consistencia:** Mismo menú en todas las pantallas de una aplicación\n\n' +
              '**Precauciones:**\n' +
              '> En pantallas pequeñas, evalúa si realmente necesitas espacio permanente.\n' +
              '> Evita múltiples barras fijas apiladas - causa confusión y errores táctiles.\n' +
              '> Para contenido inmersivo (video), permite ocultar temporalmente el menú.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Menú Fijo |\n➡️ @DesAIgn Sensei Home and Idle Screens o puedes usar @DesAIgn Sensei Pantalla de inicio y de inactividad \n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 7: HOME & IDLE SCREENS
  compo_patron7: {
    patterns: [
      "pantallas de inicio móviles",
      "diseño de home screen",
      "idle screen en UX",
      "pantalla principal de dispositivo",
      "pantalla de inicio",
      "home screen",
      "pantalla de inactividad",
      "idle screen",
      "pantalla de inicio y de inactividad",
      "home screen y idle screen",
      "pantalla de inicio y pantalla de inactividad",
      "home & idle screens",
      "home and idle screens",
      "home and idle screen",
      "home screen & idle screen",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🏠 7. Home & Idle Screens (Pantallas de inicio y de inactividad)')
            .setDescription(
              '**Función:** Punto de entrada principal al dispositivo y estado por defecto cuando no hay actividad.\n\n' +
              '**Tipos comunes:**\n' +
              '• **Centrado en estado:** Muestra información clave (hora, notificaciones)\n' +
              '• **Centrado en aplicaciones:** Grid de iconos para lanzar funciones\n' +
              '• **Híbridos:** Combina widgets informativos + acceso a apps\n\n' +
              '**Buenas prácticas:**\n' +
              '• **Diferenciación clara:** Debe sentirse distinto a pantallas de aplicaciones\n' +
              '• **Personalización:** Permite reorganizar iconos/agrupar en carpetas\n' +
              '• **Acceso completo:** Camino claro al listado total de aplicaciones\n' +
              '• **Estado persistente:** eReaders deben mostrar última página leída\n\n' +
              '**Optimización:**\n' +
              '> Usa efectos de paralaje (fondo desplazándose más lento) para sensación de profundidad.\n' +
              '> Evita el "efecto pogo" (salir a inicio para cambiar apps) con listas de apps recientes accesibles desde cualquier lugar.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Home and Idle Screens  |\n➡️ @DesAIgn Sensei Lock Screen o puedes usar @DesAIgn Sensei Pantalla de Bloqueo \n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 8: LOCK SCREEN
  compo_patron8: {
    patterns: [
      "pantalla de bloqueo móvil",
      "diseño de lock screen",
      "sleep screen en UX",
      "seguridad en dispositivos",
      "pantalla de bloqueo",
      "lock screen",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔒 8. Lock Screen (Pantalla de Bloqueo)')
            .setDescription(
              '**Función:** Protege el dispositivo y ahorra energía, mostrando información esencial sin permitir interacción plena.\n\n' +
              '**Elementos clave:**\n' +
              '• **Instrucciones claras:** Cómo desbloquear visible inmediatamente\n' +
              '• **Información crítica:** Hora, fecha y estado de batería siempre visibles\n' +
              '• **Notificaciones:** Resúmenes accionables sin desbloquear\n' +
              '• **Privacidad:** Oculta contenido sensible por defecto\n\n' +
              '**Implementación avanzada:**\n' +
              '• **Tecnología-aware:** Ajusta brillo/contraste según tipo de pantalla (OLED vs LCD)\n' +
              '• **Interacción limitada:** Permite acciones como silenciar llamadas o ver mensajes urgentes\n' +
              '• **Personalización:** Fondo personalizable pero manteniendo legibilidad\n\n' +
              '**Errores fatales:**\n' +
              '> Nunca uses combinaciones de teclas que puedan interrumpir funciones en curso (ej: colgar llamadas).\n' +
              '> En dispositivos con salida TV/proyector, adapta la pantalla bloqueada para no mostrar información privada.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Lock Screen |\n➡️ @DesAIgn Sensei Interstitial Screen o puedes usar @DesAIgn Sensei Pantalla de Transición \n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 9: INTERSTITIAL SCREEN
  compo_patron9: {
    patterns: [
      "pantallas de carga móviles",
      "diseño de intersticiales",
      "patrón interstitial screen",
      "manejo de tiempos de espera",
      "interstitial screen",
      "intersticial screen",
      "pantalla de carga",
      "pantalla de transición",
      "interstitial screen",
      "pantalla de transicion",
      "pantalla intersticial",
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⏳ 9. Interstitial Screen (Pantalla Intersticial ó Pantalla de Transición)')
            .setDescription(
              '**Función:** Gestiona expectativas durante transiciones o cargas inevitables.\n\n' +
              '**Casos válidos de uso:**\n' +
              '• Inicio de aplicación\n' +
              '• Cambios de estado mayores (cambio de usuario)\n' +
              '• Procesos largos (búsquedas complejas)\n\n' +
              '**Elementos esenciales:**\n' +
              '• **Indicador de progreso:** Barra o spinner que muestra actividad\n' +
              '• **Contexto claro:** "Buscando vuelos" vs ambiguo "Cargando..."\n' +
              '• **Posibilidad de cancelación:** Botón visible para abortar proceso\n' +
              '• **Marca consistente:** Refuerza identidad sin saturar\n\n' +
              '**Anti-patrones:**\n' +
              '> Nunca uses pantallas intersticiales puramente para mostrar publicidad.\n' +
              '> Evita modalidades bloqueantes cuando sea posible - usa indicadores no modales.\n' +
              '> Si la carga es <1 segundo, omite el indicador completamente.'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Interstitial Screen |\n➡️ @DesAIgn Sensei Advertising\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  },

  // PATRÓN 10: ADVERTISING
  compo_patron10: {
    patterns: [
      "publicidad en móviles",
      "diseño de ads en UX",
      "integración de publicidad",
      "banners en interfaces móviles"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📢 10. Advertising (Publicidad)')
            .setDescription(
              '**Función:** Integra anuncios manteniendo la experiencia de usuario como prioridad.\n\n' +
              '**Principios fundamentales:**\n' +
              '• **Diferenciación clara:** Separación visual del contenido principal (fondo, bordes)\n' +
              '• **Tamaños estándar:** Sigue especificaciones MMA para banners móviles\n' +
              '• **Ubicación consistente:** Misma posición en todas las pantallas\n' +
              '• **Acción directa:** Toque en el anuncio debe abrir destino en nueva ventana\n\n' +
              '**Implementación responsable:**\n' +
              '• **Densidad controlada:** Máximo 1-2 anuncios por pantalla en móviles pequeños\n' +
              '• **Sin animaciones:** Evita distracciones en contenido principal\n' +
              '• **Tiempo adecuado:** Nunca interrumpir tareas críticas con anuncios\n\n' +
              '**Reglas de oro:**\n' +
              '> La publicidad debe financiar la experiencia, no arruinarla.\n' +
              '> Nunca uses tamaños personalizados - limita tu base de anunciantes.\n' +
              '> En pruebas de usuario, incluye anuncios reales (no placeholders perfectos).'
            )
            .setFooter(
              { text:'📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Composición ⟹ Advertising | Llegaste al final de la categoría Composición.\n⬅️ @DesAIgn Sensei Interstitial Screen\n⬅️@DesAIgn Sensei Composición' }
            )
            .setColor('#9A4EFF')
        ]
      };
    }
  }
};