const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  tandcinput_patron1: {
    patterns: [
      "cómo diseñar teclados móviles",
      "patrón keyboards y keypads",
      "qué debo saber sobre teclados virtuales",
      "diseño de teclados para móviles"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⌨️ Keyboards & Keypads')
            .setDescription(
              '**Problema:** Necesitas un método de entrada de texto/números simple, predecible y accesible para cualquier usuario.\n\n' +
              '**Solución clave:**  \n' +
              'Los teclados QWERTY y numéricos son universales. Deben adaptarse a:\n' +
              '- **Dispositivos físicos/virtuales** (teclas reales vs pantalla táctil)\n' +
              '- **Distribuciones regionales** (QWERTY, AZERTY, QWERTZ)\n' +
              '- **Métodos de entrada** (Directa vs Multitap)\n\n' +
              '**Recomendaciones prácticas:**\n' +
              '✅ Usa tamaños mínimos de 10mm para teclas táctiles  \n' +
              '✅ Acomoda teclas frecuentes (espacio) más grandes  \n' +
              '✅ Evita teclas funcionales adyacentes a teclas comunes  \n' +
              '✅ Considera contextos: ¿usarán guantes? ¿están al aire libre?\n\n' +
              '**Ejemplo:** En espacios reducidos, combina filas numéricas con letras (como la tecla "Q/1") y usa cambiadores de modo para alternar. ¡La consistencia con expectativas culturales es vital!'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Ingreso de texto y caracteres ⟹ Teclados y Teclados Numéricos|\n➡️ @DesAIgn Sensei Entrada con Lápiz\n⬅️@DesAIgn Sensei Ingreso de texto y caracteres\n⬅️⬅️@DesAIgn Sensei Menú Prototipado'}
            )
            .setColor('#0078FF')
        ]
      };
    }
  },

  tandcinput_patron2: {
    patterns: [
      "cómo implementar entrada con lápiz",
      "patrón pen input",
      "diseño para escritura manual en móviles",
      "ventajas del lápiz óptico"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✍️ Pen Input')
            .setDescription(
              '**Problema:** Necesitas un método de entrada natural que requiera mínimo entrenamiento y funcione en cualquier ambiente.\n\n' +
              '**¿Cuándo usarlo?**  \n' +
              '- Entornos con guantes, lluvia o movimiento  \n' +
              '- Usuarios no familiarizados con teclados  \n' +
              '- Dispositivos grandes como tablets donde alcanzar el centro es difícil\n\n' +
              '**Dos modos clave:**\n' +
              '1. **Entrada por palabras:** Traduce escritura gestual completa\n' +
              '2. **Entrada por caracteres:** Divide el área en espacios para letras individuales\n\n' +
              '**Diseño efectivo:**\n' +
              '✅ Proporciona corrección robusta (no borrar/reescribir manual)  \n' +
              '✅ Usa panel flotante cerca del campo activo  \n' +
              '✅ Incluye cursor visible para compensar paralaje  \n' +
              '✅ Permite alternar entre modos de entrada fácilmente\n\n' +
              '**Cuidado:** El "brazo de gorila" causa fatiga en kioscos. ¡Permite apoyar la mano!'
            )
            .setFooter(
              { text: '📍Estas en: Menú Principal ⟹ Menú de Prototipado ⟹ Ingreso de texto y caracteres ⟹ Teclados y Teclados Numéricos|\n➡️ @DesAIgn Sensei Entrada con Lápiz\n⬅️@DesAIgn Sensei Ingreso de texto y caracteres\n⬅️⬅️@DesAIgn Sensei Menú Prototipado'}
            )
            .setColor('#0078FF')
        ]
      };
    }
  },

  tandcinput_patron3: {
    patterns: [
      "qué son los mode switches",
      "cómo diseñar cambio de modos en teclados",
      "patrón mode switches",
      "teclas shift en móviles"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔄 Mode Switches')
            .setDescription(
              '**Problema:** Debes dar acceso a funciones adicionales sin consumir espacio extra en pantalla o hardware.\n\n' +
              '**Solución:** Teclas modificadoras que alteran temporalmente el funcionamiento del teclado. Dos tipos principales:\n\n' +
              '1. **Interruptores simples (Single-throw):**  \n' +
              '   - Activación temporal (ej: Shift para mayúsculas)\n' +
              '   - Se desactivan tras una acción\n\n' +
              '2. **Interruptores múltiples (Multithrow):**  \n' +
              '   - Ciclan entre varios modos (ej: ABC → T9 → 123)\n' +
              '   - Mantienen el estado hasta cambio manual\n\n' +
              '**Diseño impecable:**\n' +
              '✅ Cambia etiquetas de teclas VISIBLEMENTE al alternar modos  \n' +
              '✅ Usa colores distintos para etiquetas alternativas  \n' +
              '✅ Sigue convenciones del SO (ej: press-and-hold para bloquear)  \n' +
              '✅ Deshabilita modos inapropiados (ej: no predicción en contraseñas)\n\n' +
              '**Advertencia:** ¡Nunca implementes "Shift Lock" como en máquinas de escribir antiguas! No es el comportamiento esperado hoy.'
            )
            .setFooter(
              { text: "El modo neutral debe mostrar letras minúsculas" }
            )
            .setColor('#0078FF')
        ]
      };
    }
  },

  tandcinput_patron4: {
    patterns: [
      "cómo indicar el modo de entrada actual",
      "patrón input method indicator",
      "diseña indicadores de modo de teclado",
      "qué es un indicador de método de entrada"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔍 Input Method Indicator')
            .setDescription(
              '**Problema:** El usuario debe conocer siempre el modo de entrada activo y las restricciones del campo actual.\n\n' +
              '**Dos enfoques de diseño:**\n' +
              '1. **Nivel de campo:**  \n' +
              '   - Indicador adjunto al campo de entrada\n' +
              '   - Ideal para formularios complejos con diferentes requisitos\n\n' +
              '2. **Nivel de ventana:**  \n' +
              '   - Indicador fijo en los bordes de la pantalla\n' +
              '   - Útil cuando todo el sistema usa un modo consistente\n\n' +
              '**Principios clave:**\n' +
              '✅ Cambia INMEDIATAMENTE al alternar modos  \n' +
              '✅ Usa etiquetas claras (ej: "ABC" para mayúsculas)  \n' +
              '✅ Gráficos deben ser consistentes en luz ambiental y retroiluminación  \n' +
              '✅ Nunca muestres modos no disponibles\n\n' +
              '**Ejemplo contextual:** En campos numéricos, bloquea automáticamente el teclado al modo numérico y muestra el indicador "123". ¡Transparencia ante todo!'
            )
            .setFooter(
              { text: "El 72% de los adultos envían mensajes de texto diariamente" }
            )
            .setColor('#0078FF')
        ]
      };
    }
  },

  tandcinput_patron5: {
    patterns: [
      "cómo implementar autocompletado",
      "patrón autocomplete y prediction",
      "asistencia para entrada de texto",
      "diseña predicción de texto móvil"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🤖 Autocomplete & Prediction')
            .setDescription(
              '**Problema:** Debes reducir el esfuerzo del usuario y errores mediante tecnología asistiva durante la entrada de texto.\n\n' +
              '**Cuatro variaciones clave:**\n' +
              '1. **Completado:** Rellena automáticamente (ej: URLs/búsquedas)  \n' +
              '2. **Sugerencia:** Muestra opciones seleccionables  \n' +
              '3. **Reemplazo:** Corrige errores sin intervención  \n' +
              '4. **Notación de error:** Subraya palabras sospechosas  \n\n' +
              '**Diseño responsable:**\n' +
              '✅ Sugerencias requieren ACEPTACIÓN EXPLÍCITA  \n' +
              '✅ Destaca texto completado temporalmente  \n' +
              '✅ Para corrección automática: ¡permitir revertir!  \n' +
              '✅ Usa subrayado rojo para errores (si no conflictivo)\n\n' +
              '**Caso de uso:** En keypads multitap, ofrece lista circular de candidatos con tecla dedicada ("Siguiente"). ¡Reduce hasta 74% el tiempo de escritura según estudios!\n\n' +
              '**Precaución:** Nunca reemplaces automáticamente sin opción de desactivar. La frustración por correcciones no deseadas es mayor que los beneficios.'
            )
            .setFooter(
              { text: "La entrada predictiva puede aumentar productividad en 74%" }
            )
            .setColor('#0078FF')
        ]
      };
    }
  }
};