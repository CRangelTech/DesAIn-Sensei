const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  U2_tema1: {
    patterns: ['patrones de escaneo', 'navegacion visual', 'f-pattern', 'z-pattern'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔍 Patrones de escaneo o navegación visual')
            .setDescription('Los patrones describen cómo los usuarios exploran visualmente una interfaz antes de interactuar.')
            .addFields(
              { name: '🖱️ Patrón F', value: 
                '• Observado en estudios de eyetracking (Nielsen Norman Group)\n' +
                '• Movimiento: Horizontal (superior) → Vertical (izquierda) → Horizontal (inferior)\n' +
                '• Ejemplo: Google resultados de búsqueda'
              },
              { name: '🔄 Patrón Z', value: 
                '• Común en páginas minimalistas\n' +
                '• Movimiento: Superior izq → Superior der → Inferior izq → Inferior der\n' +
                '• Ejemplo: Landing pages con CTA al final'
              },
              { name: '📊 Modelo Gutenberg', value: 
                '• 4 zonas: Primary (arriba izq), Strong (arriba der), Weak (abajo izq), Terminal (abajo der)\n' +
                '• Jerarquía: Primary → Terminal\n' +
                '• Ejemplo: Diseño de periódicos digitales'
              },
              { name: '📱 Patrón de capas', value: 
                '• Típico en apps móviles\n' +
                '• Escaneo vertical con "puntos de interés" cada 3-5 elementos\n' +
                '• Ejemplo: Instagram feed'
              },
              { name: '📈 Datos de impacto', value: 
                '• El 80% del tiempo de escaneo se concentra en un 20% de la pantalla (Adobe)\n' +
                '• Interfaces que siguen el patrón F incrementan conversiones en 34% (Forrester)'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "elementos visuales"\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/scanning-patterns.png')
        ]
      };
    }
  },

  U2_tema2: {
    patterns: ['elementos visuales', 'componentes ui', 'botones', 'iconos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎯 Elementos visuales esenciales')
            .setDescription('Componentes fundamentales que estructuran la interacción en una interfaz.')
            .addFields(
              { name: '🧩 Componentes básicos', value: 
                '• **Botones**: Primarios (principal), Secundarios (alternativa), Terciarios (cancelar)\n' +
                '• **Inputs**: Campos de texto, dropdowns, checkboxes, sliders\n' +
                '• **Navegación**: Menús, breadcrumbs, tabs, hamburger menu\n' +
                '• **Feedback**: Notificaciones, loaders, tooltips'
              },
              { name: '🖼️ Elementos gráficos', value: 
                '• **Imágenes**: Hero images, thumbnails, background\n' +
                '• **Iconos**: De sistema (consistentes) vs. Decorativos\n' +
                '• **Espacio en blanco**: Micro (entre elementos) vs. Macro (secciones)\n' +
                '• **Dividers**: Horizontales, verticales, con texto'
              },
              { name: '📊 Reglas de uso', value: 
                '• Limitar a 5-7 elementos por pantalla (Ley de Hick)\n' +
                '• Priorizar elementos por frecuencia de uso\n' +
                '• Usar iconos universalmente reconocibles (ISO 9241-210)'
              },
              { name: '📱 Caso práctico', value: 
                'Interfaz de Airbnb:\n' +
                '• Hero image + CTA prominente\n' +
                '• Filtros colapsables\n' +
                '• Cards con imágenes y datos clave\n' +
                '• Feedback de resultados en tiempo real'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "tipografia color"\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/ui-elements.png')
        ]
      };
    }
  },

  U2_tema3: {
    patterns: ['tipografia', 'color', 'jerarquia visual', 'contraste'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎨 Tipografía, color y jerarquía visual')
            .setDescription('Elementos que comunican estructura, importancia y relaciones en la interfaz.')
            .addFields(
              { name: '🔤 Tipografía', value: 
                '• **Jerarquía**: Títulos (32-48px), Subtítulos (24-28px), Cuerpo (16-18px)\n' +
                '• **Contraste**: Relación entre tamaños (ratio 1:1.5 mínimo)\n' +
                '• **Familias**: Sans-serif para digital (ej: Roboto, Open Sans)\n' +
                '• **Legibilidad**: 45-75 caracteres por línea (Google Material Design)'
              },
              { name: '🎨 Color', value: 
                '• **Esquemas**: Monocromático, Análogo, Complementario, Triádico\n' +
                '• **Accesibilidad**: Contraste mínimo 4.5:1 (WCAG 2.1)\n' +
                '• **Psicología**: Azul (confianza), Rojo (alerta), Verde (acción positiva)\n' +
                '• **Semántica**: Rojo para errores, Verde para éxito'
              },
              { name: '📊 Jerarquía visual', value: 
                '• **Técnicas**: Tamaño, Color, Contraste, Espaciado, Movimiento\n' +
                '• **F-pattern**: Elementos importantes en zonas de alto escaneo\n' +
                '• **Regla del 60-30-10**: Proporciones de color en diseño'
              },
              { name: '📈 Datos de impacto', value: 
                '• El 85% de los usuarios citan el color como principal razón de compra (Institute for Color Research)\n' +
                '• Interfaces con jerarquía clara reducen tiempo de tarea en 25% (Nielsen Norman)'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "ley de fitts"\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/visual-hierarchy.png')
        ]
      };
    }
  },

  U2_tema4: {
    patterns: ['ley de fitts', 'tiempo movimiento', 'botones'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📏 Ley de Fitts')
            .setDescription('Principio que predice el tiempo para alcanzar un objetivo en una interfaz.')
            .addFields(
              { name: '🔬 Explicación técnica', value: 
                '• **Fórmula**: MT = a + b log2(2D/W)\n' +
                '  - MT: Tiempo de movimiento\n' +
                '  - D: Distancia al objetivo\n' +
                '  - W: Tamaño del objetivo\n' +
                '• **Fundador**: Paul Fitts (1954), aplicado a aviación'
              },
              { name: '💡 Aplicaciones en UI', value: 
                '• Botones primarios (CTA) cerca del pulgar en móviles\n' +
                '• Elementos de menú en bordes de pantalla\n' +
                '• Targets táctiles mínimo 48dp (Material Design)'
              },
              { name: '📊 Datos de impacto', value: 
                '• Reducir tamaño de botón de 64px a 32px aumenta tiempo de click en 50%\n' +
                '• Menús en esquina superior derecha son 20% más rápidos (MIT Touch Lab)'
              },
              { name: '📱 Ejemplo práctico', value: 
                'En WhatsApp:\n' +
                '• Botón de enviar (💬) en zona de fácil alcance\n' +
                '• Adjuntar archivos (📎) en posición optimizada\n' +
                '• Stickers a un solo toque'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Ley de Hick\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/fitts-law.png')
        ]
      };
    }
  },

  U2_tema5: {
    patterns: ['ley de hick', 'tiempo decision', 'opciones'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⏱️ Ley de Hick')
            .setDescription('Relación entre número de opciones y tiempo de reacción del usuario.')
            .addFields(
              { name: '🔢 Fórmula', value: 
                '• **RT = a + b log2(n)**\n' +
                '  - RT: Tiempo de respuesta\n' +
                '  - n: Número de alternativas\n' +
                '• **Validación**: 1952, Ray Hyman'
              },
              { name: '🛠️ Estrategias de aplicación', value: 
                '• Limitar a 5-7 opciones por menú\n' +
                '• Usar progressive disclosure (mostrar opciones en capas)\n' +
                '• Priorizar opciones frecuentes'
              },
              { name: '📈 Caso de estudio', value: 
                'Netflix:\n' +
                '• Menú horizontal con 5 categorías principales\n' +
                '• Filtros colapsables para opciones secundarias\n' +
                '• Reducción del 40% en tiempo de navegación'
              },
              { name: '⚠️ Error común', value: 
                'Dropdown con 20 opciones en un formulario\n' +
                '→ Incrementa tiempo de decisión en 300%'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Modelo de Norman\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/hicks-law.png')
        ]
      };
    }
  },

  U2_tema6: {
    patterns: ['modelo norman', 'modelo de norman', 'gulfs', 'ejecucion evaluacion'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧩 Modelo de Norman (Gulfs of Execution/Evaluation)')
            .setDescription('Análisis de la brecha entre intención del usuario y resultado del sistema.')
            .addFields(
              { name: '🌉 Los dos "gulfs"', value: 
                '1. **Gulf of Execution**\n' +
                '   - Dificultad para saber cómo actuar\n' +
                '   - Ejemplo: Botón sin label claro\n\n' +
                '2. **Gulf of Evaluation**\n' +
                '   - Dificultad para interpretar el estado del sistema\n' +
                '   - Ejemplo: Sin feedback tras enviar un formulario'
              },
              { name: '🔄 Las 7 etapas de acción', value: 
                '1. Objetivo\n2. Intención\n3. Selección\n4. Ejecución\n5. Percepción\n6. Interpretación\n7. Evaluación'
              },
              { name: '✅ Soluciones', value: 
                '• Affordances claras (botones se ven presionables)\n' +
                '• Feedback imediato (loading spinners)\n' +
                '• Signifiers (indicadores de estado)'
              },
              { name: '📉 Caso negativo', value: 
                'Un ATM sin mensaje de "Operación exitosa"\n' +
                '→ El usuario no sabe si el dinero fue dispensado'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Heurísticas de Nielsen\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/norman-gulfs.png')
        ]
      };
    }
  },

  U2_tema7: {
    patterns: ['heuristicas de nielsen', 'principios usabilidad'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('✅ Heurísticas de Nielsen')
            .setDescription('Las 10 reglas de oro de la usabilidad (Jakob Nielsen, 1994).')
            .addFields(
              { name: '1. Visibilidad del estado', value: 
                'Ejemplo: Barra de progreso en carga de archivos'
              },
              { name: '2. Relación sistema-mundo real', value: 
                'Ejemplo: Icono de papelera para eliminar'
              },
              { name: '3. Control y libertad', value: 
                'Ejemplo: Botón "Undo" en Google Docs'
              },
              { name: '4. Consistencia', value: 
                'Ejemplo: Mismo estilo de botones en toda la app'
              },
              { name: '5. Prevención de errores', value: 
                'Ejemplo: Validación de formulario en tiempo real'
              },
              { name: '6. Reconocimiento sobre memoria', value: 
                'Ejemplo: Menú con iconos autoexplicativos'
              },
              { name: '7. Flexibilidad y eficiencia', value: 
                'Ejemplo: Shortcuts de teclado en IDEs'
              },
              { name: '8. Diseño minimalista', value: 
                'Ejemplo: Búsqueda de Google (sin distracciones)'
              },
              { name: '9. Ayudar a reconocer errores', value: 
                'Ejemplo: "Contraseña incorrecta" vs "Error 404"'
              },
              { name: '10. Ayuda y documentación', value: 
                'Ejemplo: Tooltips en hover en Figma'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Principios de diseño\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/nielsen-heuristics.png')
        ]
      };
    }
  },

  U2_tema8: {
    patterns: ['principios scapin', 'bastien', 'criterios ergonomicos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📋 Principios de diseño de Dominique Scapin y Christian Bastien')
            .setDescription('8 criterios ergonómicos para evaluación de interfaces (1997).')
            .addFields(
              { name: '1. Guía', value: 
                '• **Prompt**: Sugiere acciones (ej: placeholder en inputs)\n' +
                '• **Feedback**: Confirma acciones (ej: "Guardado")'
              },
              { name: '2. Carga de trabajo', value: 
                '• **Brevedad**: Minimizar pasos\n' +
                '• **Minimizar entrada**: Autocompletado'
              },
              { name: '3. Control explícito', value: 
                '• **Acciones explícitas**: Botones en lugar de gestures ocultos\n' +
                '• **Usuario controla**: Cancelar operaciones'
              },
              { name: '4. Adaptabilidad', value: 
                '• Personalización (ej: Temas en apps)\n' +
                '• Flexibilidad (ej: Modo básico/avanzado)'
              },
              { name: '5. Gestión de errores', value: 
                '• Mensajes claros y soluciones\n' +
                '• Ejemplo: "Error: Formato de email inválido"'
              },
              { name: '6. Consistencia', value: 
                '• Internamente: Mismo estilo en toda la app\n' +
                '• Externamente: Con plataformas (Material vs. iOS)'
              },
              { name: '7. Significados', value: 
                '• **Legibilidad**: Texto claro\n' +
                '• **Comprehensión**: Labels no ambiguos'
              },
              { name: '8. Compatibilidad', value: 
                '• Con usuario: Mental models\n' +
                '• Con tareas: Flujos lógicos'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Johnny Chung Lee\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/scapin-bastien.png')
        ]
      };
    }
  },

  U2_tema9: {
    patterns: ['johnny chung lee', 'interfaz gestual'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👨💻 Johnny Chung Lee')
            .setDescription('Investigador en interfaces gestuales y realidad aumentada.')
            .addFields(
              { name: '🎮 Proyecto Wii Remote', value: 
                '• Convertió el control de Wii en puntero IR\n' +
                '• Base para interfaces gestuales en VR/AR\n' +
                '• Influyó en el desarrollo de Oculus Rift'
              },
              { name: '🖱️ Tracking de bajo costo', value: 
                '• Usó LED IR y webcam para crear sistemas de tracking\n' +
                '• Demostró que hardware simple puede crear experiencias inmersivas'
              },
              { name: '📱 Impacto actual', value: 
                '• Inspiró interfaces touchless (Kinect)\n' +
                '• Aplicaciones en cirugía asistida por robot\n' +
                '• Desarrollo de HoloLens y Magic Leap'
              },
              { name: '🔮 Legado', value: 
                '• Democratizó el acceso a tecnologías de interacción avanzadas\n' +
                '• Ejemplo de cómo la investigación académica impacta productos comerciales'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Diseño adaptativo\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/johnny-chung-lee.png')
        ]
      };
    }
  },

  U2_tema10: {
    patterns: ['diseño adaptativo', 'responsive', 'breakpoints'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📱 Diseño adaptativo y responsive')
            .setDescription('Estrategias para adaptar interfaces a diferentes dispositivos.')
            .addFields(
              { name: '🔄 Responsive Design', value: 
                '• Fluido: Usa % y media queries\n' +
                '• Un solo layout que se ajusta\n' +
                '• Ejemplo: CSS Grid/Flexbox'
              },
              { name: '🔧 Adaptive Design', value: 
                '• Múltiples layouts estáticos\n' +
                '• Detecta dispositivo y carga versión específica\n' +
                '• Ejemplo: M-dot sites para móviles'
              },
              { name: '📊 Comparativa', value: 
                '| Característica       | Responsive          | Adaptive          |\n' +
                '|----------------------|---------------------|-------------------|\n' +
                '| Enfoque              | Fluido              | Fijo              |\n' +
                '| Carga inicial        | 1 versión           | Múltiples         |\n' +
                '| Mantenimiento        | Complejo            | Simple            |'
              },
              { name: '📱 Caso práctico', value: 
                '• **Responsive**: CSS media queries (min-width: 768px)\n' +
                '• **Adaptive**: Detección de user-agent + redirección'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei WCAG 2.1\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/responsive-vs-adaptive.png')
        ]
      };
    }
  },

  U2_tema11: {
    patterns: ['wcag 2.1', 'accesibilidad', 'pautas'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('♿ WCAG 2.1')
            .setDescription('Pautas de Accesibilidad para el Contenido Web (W3C).')
            .addFields(
              { name: '🧠 Principios fundamentales (POUR)', value: 
                '• **Perceivable**: Información presentable en múltiples formas\n' +
                '• **Operable**: Interfaz usable con teclado/voz\n' +
                '• **Understandable**: Contenido claro y predecible\n' +
                '• **Robust**: Compatible con tecnologías asistivas'
              },
              { name: '📋 Criterios clave', value: 
                '• **1.4.3 Contraste** (mínimo 4.5:1)\n' +
                '• **2.1.1 Teclado**: Navegación sin mouse\n' +
                '• **3.1.1 Idioma**: Declaração correcta\n' +
                '• **4.1.2 Nombre, rol, valor**: Para screen readers'
              },
              { name: '📊 Niveles de conformidad', value: 
                '• **A**: Mínimo (25 criterios)\n' +
                '• **AA**: Estándar para la mayoría (13 criterios adicionales)\n' +
                '• **AAA**: Máximo (23 criterios)'
              },
              { name: '📱 Ejemplo de implementación', value: 
                '• Texto alternativo en imágenes (alt="Gráfico de ventas")\n' +
                '• Subtítulos en videos\n' +
                '• Orden de tabulación lógico'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei WAI-ARIA\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/wcag.png')
        ]
      };
    }
  },

  U2_tema12: {
    patterns: ['wai-aria', 'accesibilidad avanzada', 'roles'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🖱️ WAI-ARIA')
            .setDescription('Especificación para mejorar accesibilidad en contenido dinámico.')
            .addFields(
              { name: '🎯 Propósito', value: 
                '• Bridging the gap entre HTML estático y apps modernas\n' +
                '• Permite definir roles, estados y propiedades'
              },
              { name: '🔑 Componentes clave', value: 
                '• **Roles**: "navigation", "dialog", "slider"\n' +
                '• **States**: "aria-expanded", "aria-selected"\n' +
                '• **Properties**: "aria-label", "aria-labelledby"'
              },
              { name: '💡 Casos de uso', value: 
                '• Menús dropdown: role="menu"\n' +
                '• Modales: role="dialog"\n' +
                '• Gráficos interactivos: role="img" + aria-label'
              },
              { name: '⚠️ Buenas prácticas', value: 
                '• No usar ARIA sin necesidad (HTML semántico es mejor)\n' +
                '• Usar roles apropiados para cada elemento\n' +
                '• Testear con screen readers (NVDA, VoiceOver)'
              }
            )
            .setFooter({ text: '✅ Has completado la Unidad 2!\n⬅️ @DesAIgn Sensei Unidad 2 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#DBA53A')
            .setImage('https://example.com/wai-aria.png')
        ]
      };
    }
  }
};
