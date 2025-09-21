const { EmbedBuilder } = require('discord.js');

module.exports = {

  // PATRÓN 1: INPUT AREAS
  inselec_patron1: {
    patterns: [
      "campos de entrada",
      "diseño de text areas",
      "patrón input areas",
      "formularios",
      "input areas"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📝 Input Areas (Campos de Entrada)')
            .setDescription(
              '**Función:** Permiten entrada libre de texto y caracteres. Son la base de formularios, búsquedas y mensajería.\n\n' +
              '**Variantes clave:**  \n' +
              '• **Campos de texto:** Una sola línea (ideal para datos breves)  \n' +
              '• **Textareas:** Múltiples líneas (para contenido extenso)  \n' +
              '• **Convertibles:** Campos que cambian dinámicamente (ej: número telefónico que expande líneas según digitos)  \n\n' +
              '**Diseño efectivo:**  \n' +
              '✅ **Etiquetas persistentes:** Siempre visibles, arriba o izquierda del campo  \n' +
              '✅ **Placeholders contextuales:** Texto de ejemplo que desaparece al escribir  \n' +
              '✅ **Validación en tiempo real:** Muestra ✔️/❌ durante la escritura  \n' +
              '✅ **Ahorro de espacio:** Usa abreviaturas o íconos cuando sea necesario  \n\n' +
              '**¡Alerta!**  \n' +
              '> Evita paneles de entrada a pantalla completa: rompen el contexto y confunden al usuario. Mantén la edición dentro del flujo principal.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Input & Selection ⟹ Input Areas|\n➡️ @DesAIgn Sensei Form Selections\n⬅️@DesAIgn Sensei Input & Selection\n⬅️⬅️@DesAIgn Sensei Prototipado'}
            )
            .setColor('#0047FF')
        ]
      };
    }
  },

  // PATRÓN 2: FORM SELECTIONS
  inselec_patron2: {
    patterns: [
      "selecciones en formularios",
      "diseño de listas desplegables móviles",
      "patrón form selections",
      "radio buttons en móviles"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔘 2. Form Selections (Selecciones en Formularios)')
            .setDescription(
              '**Función:** Permiten elegir opciones predefinidas reduciendo errores y acelerando la entrada.\n\n' +
              '**Tipos principales:**  \n' +
              '• **Selección única:**  \n' +
              '  - *Listas desplegables:* Ideal para opciones múltiples (ej: selección de país)  \n' +
              '  - *Radio buttons:* Para listas cortas visibles completamente  \n' +
              '• **Selección múltiple:**  \n' +
              '  - *Checkboxes:* Selección independiente de ítems  \n' +
              '  - *Listas con checkboxes:* Para conjuntos extensos  \n\n' +
              '**Claves UX:**  \n' +
              '• **Pre-selección inteligente:** Usa datos conocidos (ubicación, historial) para preseleccionar opciones  \n' +
              '• **Agrupación lógica:** Organiza opciones relacionadas visualmente  \n' +
              '• **Jerarquía visual:** Diferencia claramente entre opciones activas/seleccionadas  \n\n' +
              '**Error común:**  \n' +
              '> Nunca uses listas desplegables para selección múltiple. Es confuso y antinatural. Usa checkboxes en su lugar.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Input & Selection ⟹ Form Selections|\n➡️ @DesAIgn Sensei Controles Mecánicos\n⬅️@DesAIgn Sensei Input Areas\n⬅️⬅️@DesAIgn Sensei Input & Selection'}
            )
            .setColor('#0047FF')
        ]
      };
    }
  },

  // PATRÓN 3: MECHANICAL STYLE CONTROLS
  inselec_patron3: {
    patterns: [
      "controles mecánicos móviles",
      "diseño de sliders móviles",
      "patrón mechanical controls",
      "spinners en interfaces",
      "controles mecánicos",
      "controles mecanicos"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎛️ 3. Mechanical Style Controls (Controles Mecánicos)')
            .setDescription(
              '**Función:** Simulan controles físicos para ajustar valores de forma intuitiva y visual.\n\n' +
              '**Dos grandes categorías:**  \n' +
              '1. **Cintas/Sliders:**  \n' +
              '   - *Continuas:* Ajuste fluido (ej: volumen)  \n' +
              '   - *Incrementales:* Saltos definidos (ej: brillo en 8 niveles)  \n' +
              '   - *Interruptores:* Dos posiciones claras (on/off)  \n\n' +
              '2. **Spinners:**  \n' +
              '   - *Ruedas clickeables:* Gesto vertical para cambiar valores  \n' +
              '   - *Botones +/-:** Incremento/decremento rápido  \n' +
              '   - *Entrada directa:** Click para teclear valores exactos  \n\n' +
              '**Principios de diseño:**  \n' +
              '• **Retroalimentación háptica:** Vibración sutil en cada ajuste  \n' +
              '• **Agrupación lógica:** Horas + minutos en reloj, no separados  \n' +
              '• **Límites claros:** Máximos/mínimos con feedback visual/táctil  \n' +
              '• **Animación fluida:** Movimiento natural que imita objetos físicos  \n\n' +
              '**Regla de oro:**  \n' +
              '> Para más de 15-20 opciones, usa selección por dígitos (ej: dos spinners para día del mes: 0-3 y 0-9). Los spinners pierden eficacia con muchas opciones.'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Input & Selection ⟹ Controles Mecánicos|\n➡️ @DesAIgn Sensei Clear Entry\n⬅️@DesAIgn Sensei Form Selections\n⬅️⬅️@DesAIgn Sensei Input & Selection'}
            )
            .setColor('#0047FF')
        ]
      };
    }
  },

  // PATRÓN 4: CLEAR ENTRY
  inselec_patron4: {
    patterns: [
      "borrado en formularios móviles",
      "diseño de clear entry",
      "patrón clear entry",
      "resetear campos móviles",
      "clear entry"
    ],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧹 4. Clear Entry (Borrado Inteligente)')
            .setDescription(
              '**Función:** Permite borrar contenido fácilmente sin riesgos de activación accidental.\n\n' +
              '**Implementaciones efectivas:**  \n' +
              '• **"Cortar todo":** Opción en menús contextuales que borra y guarda en portapapeles  \n' +
              '• **Aceleración inteligente:** Mantener "borrar" acelera progresivamente  \n' +
              '• **Botón específico:** Solo cuando es realmente necesario (ej: campos largos como URLs)  \n\n' +
              '**Cuando usarlo:**  \n' +
              '⚠️ Campos con contenido pre-llenado extenso  \n' +
              '⚠️ Entradas repetitivas (ej: búsquedas sucesivas)  \n' +
              '⚠️ Cuando corregir es más tedioso que reescribir  \n\n' +
              '**Precauciones:**  \n' +
              '> Evita botones "Borrar todo" en formularios complejos: riesgo alto de pérdida de datos.  \n' +
              '> Nunca lo coloques junto a "Enviar": errores fatales a un toque de distancia.  \n' +
              '> Usa etiquetas claras: "Borrar" ≠ "Restablecer" ≠ "Cortar".'
            )
            .setFooter(
              {text: '📍 Menú Principal ⟹ Prototipado ⟹ Input & Selection ⟹ Clear Entry|\n⬅️@DesAIgn Sensei Controles Mecánicos\n⬅️⬅️@DesAIgn Sensei Input & Selection'}
            )
            .setColor('#0047FF')
        ]
      };
    }
  }
};