const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  

  U4_tema1: {
    patterns: ['analisis foda', 'swot', 'fortalezas debilidades', 'foda'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📊 Análisis FODA (SWOT)')
            .setDescription('Herramienta de planeación estratégica para evaluar proyectos o productos.')
            .addFields(
              { name: '🔍 Componentes', value: 
                '• **Fortalezas (Strengths)**: Aspectos internos positivos\n' +
                '   Ejemplo: Equipo con alta experiencia en UX\n\n' +
                '• **Oportunidades (Opportunities)**: Factores externos positivos\n' +
                '   Ejemplo: Tendencia creciente en apps de salud\n\n' +
                '• **Debilidades (Weaknesses)**: Aspectos internos negativos\n' +
                '   Ejemplo: Budget limitado para research\n\n' +
                '• **Amenazas (Threats)**: Factores externos negativos\n' +
                '   Ejemplo: Nuevo competidor con mejor tecnología'
              },
              { name: '📜 Origen', value: 
                '• Desarrollado en los 1960s en la Stanford Research Institute\n' +
                '• Popularizado por Albert Humphrey en análisis de empresas'
              },
              { name: '💡 Aplicación en UX', value: 
                '• Evalúa la posición del producto vs. competidores\n' +
                '• Identifica áreas de oportunidad en la experiencia\n' +
                '• Ayuda a priorizar recursos en investigación'
              },
              { name: '📊 Caso práctico', value: 
                'Análisis FODA para una app de delivery:\n' +
                '• **Fortalezas**: Tiempo de entrega rápido\n' +
                '• **Oportunidades**: Alianzas con restaurantes locales\n' +
                '• **Debilidades**: Alto costo de envío\n' +
                '• **Amenazas**: Regulaciones restrictivas'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "artefacto persona"\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/swot-analysis.png')
        ]
      };
    }
  },

  U4_tema2: {
    patterns: ['artefacto persona'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👥 Artefacto Persona')
            .setDescription('Perfil semi-ficticio que representa a un grupo de usuarios basado en datos de investigación.')
            .addFields(
              { name: '📋 Elementos clave', value: 
                '• **Datos demográficos**: Nombre, edad, ubicación, ocupación\n' +
                '• **Objetivos (Goals)**: Qué busca lograr\n' +
                '• **Frustraciones (Frustrations)**: Barreras que enfrenta\n' +
                '• **Citaciones (Quotes)**: Frases representativas\n' +
                '• **Comportamiento**: Hábitos de uso de tecnología'
              },
              { name: '🔬 Base de creación', value: 
                '• Investigación cualitativa: Entrevistas, observación\n' +
                '• Investigación cuantitativa: Encuestas, analytics\n' +
                '• Validación con stakeholders'
              },
              { name: '✅ Beneficios', value: 
                '• Centra el diseño en usuarios reales\n' +
                '• Facilita la comunicación en equipos\n' +
                '• Evita sesgos de "diseñar para uno mismo"'
              },
              { name: '📱 Ejemplo', value: 
                '**Persona: María, 34 años**\n' +
                '• **Ocupación**: Profesora de universidad\n' +
                '• **Objetivo**: Encontrar recursos educativos rápidamente\n' +
                '• **Frustración**: Interfaces con exceso de pasos\n' +
                '• **Comportamiento**: Usa apps 2h al día en transporte'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "mapas de empatia"\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/user-persona.png')
        ]
      };
    }
  },

  U4_tema3: {
    patterns: ['mapas empatia', 'empathy map', 'mapas de empatia', 'empatia'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧠 Mapas de Empatía')
            .setDescription('Herramienta visual para capturar lo que el usuario dice, piensa, hace y siente.')
            .addFields(
              { name: '📊 Las 4 cuadrantes', value: 
                '1. **Dice (Dice)**: Frases textuales del usuario\n' +
                '   Ejemplo: "No entiendo cómo registrarme"\n\n' +
                '2. **Thinks (Piensa)**: Preocupaciones internas\n' +
                '   Ejemplo: "Me preocupa dar mi tarjeta de crédito"\n\n' +
                '3. **Does (Hace)**: Acciones observables\n' +
                '   Ejemplo: Abandona el proceso en el paso 3\n\n' +
                '4. **Feels (Siente)**: Emociones y motivaciones\n' +
                '   Ejemplo: Frustración, desconfianza'
              },
              { name: '🖌️ Creación', value: 
                '• Basado en research: Entrevistas, tests de usabilidad\n' +
                '• Colaborativo: Involucra a stakeholders y equipo\n' +
                '• Iterativo: Actualizable con nuevos insights'
              },
              { name: '📈 Beneficios', value: 
                '• Identifica necesidades no explícitas\n' +
                '• Descubre inconsistencias en el comportamiento\n' +
                '• Genera empatía en el equipo de desarrollo'
              },
              { name: '📚 Origen', value: 
                'Popularizado por el libro "Business Model Generation" (Osterwalder, 2010) y la herramienta de XPlane/Strategyzer'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "puntos dolor"\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/empathy-map.png')
        ]
      };
    }
  },

  U4_tema4: {
    patterns: ['puntos dolor', 'pain points', 'frustraciones'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('❗ Identificación de puntos de dolor (Pain Points)')
            .setDescription('Problemas o frustraciones que experimentan los usuarios al interactuar con un producto.')
            .addFields(
              { name: '📊 Categorías', value: 
                '1. **Product**: Relacionados con el producto\n' +
                '   Ejemplo: App que se cierra inesperadamente\n\n' +
                '2. **Process**: En el proceso de uso\n' +
                '   Ejemplo: Checkout con 5 pasos\n\n' +
                '3. **Support**: En la atención al cliente\n' +
                '   Ejemplo: Respuesta lenta a consultas\n\n' +
                '4. **Financial**: Relacionados con costos\n' +
                '   Ejemplo: Precio más alto que alternativas'
              },
              { name: '🔍 Métodos de identificación', value: 
                '• Entrevistas a usuarios\n' +
                '• Análisis de feedback y reviews\n' +
                '• Observación de comportamiento (session recordings)\n' +
                '• Encuestas de satisfacción'
              },
              { name: '✅ Priorización', value: 
                '• **Frecuencia**: ¿Cuántos usuarios lo experimentan?\n' +
                '• **Impacto**: ¿Cuánto afecta la experiencia?\n' +
                '• **Esfuerzo**: ¿Qué tan costoso es resolverlo?'
              },
              { name: '📱 Ejemplo', value: 
                'Un e-commerce tiene un pain point de "Proceso de checkout complicado" que se manifiesta en:\n' +
                '• 70% de carritos abandonados\n' +
                '• Feedback: "No sé cómo pagar"\n' +
                '• Comportamiento: Usuarios salen en el paso 3'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "design sprint"\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/pain-points.png')
        ]
      };
    }
  },

  U4_tema5: {
    patterns: ['design sprint', 'sprint'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🚀 Método ágil Design Sprint')
            .setDescription('Proceso de 5 días para resolver problemas y validar ideas con prototipos.')
            .addFields(
              { name: '📅 Fases (Modelo de Google Ventures)', value: 
                '1. **Monday: Understand**\n' +
                '   - Mapeo del problema\n' +
                '   - Expertos comparten conocimiento\n\n' +
                '2. **Tuesday: Sketch**\n' +
                '   - Brainstorming de soluciones\n' +
                '   - Bocetos individuales\n\n' +
                '3. **Wednesday: Decide**\n' +
                '   - Selección de la mejor idea\n' +
                '   - Creación de storyboard\n\n' +
                '4. **Thursday: Prototype**\n' +
                '   - Desarrollo de un MVP funcional\n\n' +
                '5. **Friday: Test**\n' +
                '   - Validación con 5 usuarios reales'
              },
              { name: '✅ Beneficios', value: 
                '• Reduce meses de trabajo a una semana\n' +
                '• Minimiza riesgo de inversión en ideas fallidas\n' +
                '• Genera alignment en el equipo'
              },
              { name: '📚 Origen', value: 
                'Desarrollado por Jake Knapp en Google Ventures (2010), documentado en el libro "Sprint" (2016)'
              },
              { name: '📊 Caso de éxito', value: 
                'Slack usó Design Sprints para validar su sistema de notificaciones, reduciendo el churn en un 20%'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Lean ux\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/design-sprint.png')
        ]
      };
    }
  },

  U4_tema6: {
    patterns: ['lean ux', 'lean'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔄 Método ágil Lean UX')
            .setDescription('Enfoque que prioriza experimentación rápida y aprendizaje sobre documentación exhaustiva.')
            .addFields(
              { name: '📊 Principios clave', value: 
                '• **Build-Measure-Learn**: Crea → Mide → Aprende\n' +
                '• **MVP (Minimum Viable Product)**: Versión con funcionalidades básicas\n' +
                '• **Hipótesis en vez de requisitos**: "Creemos que X mejorará Y"\n' +
                '• **Cross-functional teams**: Equipos multidisciplinarios'
              },
              { name: '📈 Ciclo de trabajo', value: 
                '1. **Hypothesis**: Formular una suposición\n' +
                '2. **Design**: Crear un MVP\n' +
                '3. **Test**: Validar con usuarios\n' +
                '4. **Data**: Recolectar métricas\n' +
                '5. **Learn**: Iterar o pivotar'
              },
              { name: '✅ Beneficios', value: 
                '• Reduce waste de recursos\n' +
                '• Acelera el aprendizaje\n' +
                '• Adaptable a cambios de mercado'
              },
              { name: '📚 Origen', value: 
                'Popularizado por Jeff Gothelf y Josh Seiden en el libro "Lean UX" (2013)'
              },
              { name: '💡 Ejemplo', value: 
                'Una startup de fintech crea un MVP con solo 3 funciones clave de su app, lo lanza en 2 semanas, y basado en feedback añade/elimina features'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei Introducción al prototipado\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/lean-ux.png')
        ]
      };
    }
  },

  U4_tema7: {
    patterns: ['introducción al prototipado', 'mockup', 'wireframe', 'introduccion al prototipado','intro al prototipado'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📱 introducción al prototipado')
            .setDescription('Creación de versiones simuladas de un producto para probar conceptos y validar su usabilidad.')
            .addFields(
              { name: '📊 Tipos de prototipos', value: 
                '• **Low-fidelity**: En papel o digital simple\n' +
                '   - Propósito: Validar flujo de interacción\n' +
                '   - Herramientas: Papel, Figma wireframes\n\n' +
                '• **Medium-fidelity**: Con detalles visuales básicos\n' +
                '   - Propósito: Testear usabilidad\n' +
                '   - Herramientas: Figma, Adobe XD\n\n' +
                '• **High-fidelity**: Interactivo y visualmente completo\n' +
                '   - Propósito: Validar experiencia final\n' +
                '   - Herramientas: ProtoPie, Principle, Framer'
              },
              { name: '✅ Beneficios', value: 
                '• Detecta problemas temprano\n' +
                '• Comunica ideas a stakeholders\n' +
                '• Reduce costos de cambios post-desarrollo'
              },
              { name: '🔍 Métodos de test', value: 
                '• **Guerrilla testing**: En espacios públicos\n' +
                '• **Usability testing**: Con tareas específicas\n' +
                '• **A/B testing**: Comparar dos versiones'
              },
              { name: '📱 Ejemplo', value: 
                'Un e-commerce crea un prototype interactivo de checkout en Figma, lo testea con 10 usuarios, y descubre que el 60% abandona en el paso de método de pago'
              },
              { name: 'No te procupes', value: 
                'Aqui en este chatbot hay una seccion especializada para el prototipado y puedes acceder a ella desde el menú principal o haciendo clic en el boton de abajo de este mensaje' 
              }
            )
            .setFooter({ text: '✅ Has completado la Unidad 4!\n⬅️ @DesAIgn Sensei Unidad 4 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#C45B59')
            .setImage('https://example.com/prototyping.png')
        ],
        components: [
          new ActionRowBuilder().addComponents(
            new ButtonBuilder()
              .setCustomId('go_indice_prototipado')
              .setLabel('Ir la sección especial de prototipado')
              .setStyle(ButtonStyle.Primary)
          )
        ]
      };
    }
  }
};