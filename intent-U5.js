const { EmbedBuilder } = require('discord.js');

module.exports = {
  

  U5_tema1: {
    patterns: ['que es dcu', 'diseño centrado usuario', 'dcu'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔍 ¿Qué es el Diseño Centrado en el Usuario (DCU)?')
            .setDescription('Enfoque de diseño que prioriza las necesidades, capacidades y limitaciones del usuario en cada etapa del proceso.')
            .addFields(
              { name: '📜 Definición', value: 
                'El DCU es un enfoque de diseño que se centra en las necesidades, deseos y limitaciones de los usuarios finales, asegurando que el producto final sea útil, usable y satisfactorio.'
              },
              { name: '✅ Principios clave', value: 
                '• **Enfoque en el usuario**: Entender sus necesidades y contexto\n' +
                '• **Participación activa**: Involucrar a los usuarios en el proceso\n' +
                '• **Iteración continua**: Probar y refinar constantemente\n' +
                '• **Accesibilidad**: Diseñar para todos los usuarios\n' +
                '• **Usabilidad**: Facilitar el uso del producto'
              },
              { name: '📊 Beneficios', value: 
                '• Mayor satisfacción del usuario\n' +
                '• Reducción de costos de desarrollo\n' +
                '• Mejora en la adopción y retención\n' +
                '• Incremento en la eficiencia operativa'
              },
              { name: '📱 Ejemplo', value: 
                'Apple es conocida por su enfoque en el usuario, integrando diseño estético con usabilidad intuitiva en sus productos.'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Fundamentos del DCU"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/dcu-definition.png')
        ]
      };
    }
  },

  U5_tema2: {
    patterns: ['fundamentos dcu', 'principios dcu', 'bases dcu'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧱 Fundamentos del Diseño Centrado en el Usuario (DCU)')
            .setDescription('Principios fundamentales que guían el enfoque de diseño centrado en el usuario.')
            .addFields(
              { name: '1. Enfoque en el usuario', value: 
                '• Entender profundamente al usuario\n' +
                '• Involucrarlo en el proceso de diseño\n' +
                '• Considerar sus necesidades y expectativas'
              },
              { name: '2. Iteración', value: 
                '• Proceso cíclico de diseño, prueba y mejora\n' +
                '• Flexibilidad para adaptarse a feedback\n' +
                '• Mejora continua basada en resultados de evaluación'
              },
              { name: '3. Colaboración interdisciplinaria', value: 
                '• Equipos multidisciplinarios (diseño, desarrollo, marketing)\n' +
                '• Comunicación abierta y frecuente\n' +
                '• Trabajo colaborativo para soluciones soluciones'
              },
              { name: '4. Accesibilidad', value: 
                '• Diseño inclusivo para todos los usuarios\n' +
                '• Cumplimiento de estándares de accesibilidad\n' +
                '• Consideración de diversidad de capacidades'
              },
              { name: '5. Usabilidad', value: 
                '• Facilidad de uso\n' +
                '• Eficiencia en la realización de tareas\n' +
                '• Satisfacción del usuario'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "El ciclo iterativo del DCU"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/dcu-principles.png')
        ]
      };
    }
  },

  U5_tema3: {
    patterns: ['ciclo dcu', 'iteracion dcu', 'proceso dcu'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔄 El ciclo iterativo del DCU')
            .setDescription('Proceso cíclico que guía el diseño y mejora continua del producto.')
            .addFields(
              { name: '📋 Fases principales', value: 
                '1. **Investigación**: Entender al usuario\n' +
                '2. **Diseño**: Crear soluciones\n' +
                '3. **Prototipado**: Construir versiones iniciales\n' +
                '4. **Evaluación**: Probar con usuarios\n' +
                '5. **Iteración**: Refinar y mejorar'
              },
              { name: '📈 Beneficios', value: 
                '• Mejora continua basada en feedback\n' +
                '• Adaptación a cambios de necesidades\n' +
                '• Reducción de errores y retrabajo'
              },
              { name: '📱 Ejemplo', value: 
                'Un equipo de desarrollo de software sigue el ciclo iterativo para lanzar versiones beta, recolectar feedback, y relanzar versiones mejoradas.'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Protocolos de Evaluación"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/dcu-cycle.png')
        ]
      };
    }
  },

  U5_tema4: {
    patterns: ['protocolos evaluacion', 'evaluacion interfaces', 'guia evaluacion'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📋 Diseño de Protocolos de Evaluación de Interfaces')
            .setDescription('Protocolos de evaluación son guías estructuradas para evaluar interfaces de usuario de manera sistemática.')
            .addFields(
              { name: '1. Objetivos de la evaluación', value: 
                '• Clarificar qué se va a evaluar\n' +
                '• Definir métricas de éxito\n' +
                '• Establecer prioridades'
              },
              { name: '2. Selección de métodos', value: 
                '• Cualitativos: Entrevistas, observación\n' +
                '• Cuantitativos: Encuestas, tests de usabilidad\n' +
                '• Mixto: Combinación de ambos'
              },
              { name: '3. Preparación de materiales', value: 
                '• Scripts de entrevista\n' +
                '• Tareas específicas\n' +
                '• Formatos de recolección de datos'
              },
              { name: '4. Selección de participantes', value: 
                '• Perfiles de usuarios representativos\n' +
                '• Número adecuado de participantes\n' +
                '• Diversidad de perfiles'
              },
              { name: '5. Ejecución y análisis', value: 
                '• Recolección de datos\n' +
                '• Análisis cualitativo y cuantitativo\n' +
                '• Reporte de resultados'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Técnicas de Evaluación Cualitativa"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/evaluation-protocols.png')
        ]
      };
    }
  },

  U5_tema5: {
    patterns: ['tecnicas evaluacion cualitativa', 'evaluacion cualitativa', 'metodos cualitativos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🗣️ Técnicas de Evaluación Cualitativa')
            .setDescription('Métodos para obtener insights profundos y significativos sobre la experiencia del usuario.')
            .addFields(
              { name: '1. Entrevistas', value: 
                '• **Estructuradas**: Preguntas predefinidas\n' +
                '• **Semiestructuradas**: Flexibles, adaptadas al usuario\n' +
                '• **No estructuradas**: Abiertas, exploratorias'
              },
              { name: '2. Observación', value: 
                '• **Participante**: El evaluador interactúa\n' +
                '• **No participante**: Solo observa\n' +
                '• **Shadowing**: Seguir al usuario'
              },
              { name: '3. Focus groups', value: 
                '• Reuniones grupales para discutir temas\n' +
                '• Facilitación activa\n' +
                '• Dinámicas grupales'
              },
              { name: '4. Diaries/Journals', value: 
                '• Registro diario de actividades\n' +
                '• Captura de experiencias y emociones\n' +
                '• Feedback en tiempo real'
              },
              { name: '5. Tests de usabilidad', value: 
                '• Observación de usuarios completando tareas\n' +
                '• Captura de dificultades y errores\n' +
                '• Feedback cualitativo'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Técnicas de Evaluación Cuantitativa"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/qualitative-evaluation.png')
        ]
      };
    }
  },

  U5_tema6: {
    patterns: ['tecnicas evaluacion cuantitativa', 'evaluacion cuantitativa', 'metodos cuantitativos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📊 Técnicas de Evaluación Cuantitativa')
            .setDescription('Métodos para medir y cuantificar la experiencia del usuario de manera objetiva.')
            .addFields(
              { name: '1. Encuestas', value: 
                '• **Estructuradas**: Preguntas cerradas (sí/no, escalas)\n' +
                '• **Semiestructuradas**: Mezcla de preguntas abiertas y cerradas\n' +
                '• **Herramientas**: Google Forms, SurveyMonkey, Typeform'
              },
              { name: '2. Tests de usabilidad', value: 
                '• **Métricas clave**: Tasa de éxito, tiempo de tarea, errores\n' +
                '• **Ejemplo**: Tiempo promedio para completar un proceso de pago\n' +
                '• **Herramientas**: UsabilityHub, UserTesting, Hotjar'
              },
              { name: '3. Análisis de métricas de uso', value: 
                '• **KPIs comunes**: Tasa de rebote, tiempo en página, conversiones\n' +
                '• **Herramientas**: Google Analytics, Mixpanel, Amplitude\n' +
                '• **Ejemplo**: Analizar el flujo de usuarios en un e-commerce'
              },
              { name: '4. A/B Testing', value: 
                '• **Proceso**: Comparar dos versiones de una interfaz\n' +
                '• **Métricas**: Tasa de clics, conversiones, retención\n' +
                '• **Herramientas**: Optimizely, VWO, Google Optimize'
              },
              { name: '5. Eye Tracking', value: 
                '• **Análisis**: Patrones de movimiento ocular\n' +
                '• **Herramientas**: Tobii, EyeLink, Gazepoint\n' +
                '• **Aplicación**: Mejorar la visibilidad de elementos clave'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Preparación de Sesiones de Evaluación"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/quantitative-evaluation.png')
        ]
      };
    }
  },

  U5_tema7: {
    patterns: ['preparacion sesiones', 'organizacion evaluacion', 'planificacion evaluacion'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📅 Preparación de Sesiones de Evaluación')
            .setDescription('Pasos para organizar sesiones de evaluación efectivas y eficientes.')
            .addFields(
              { name: '1. Definición de objetivos', value: 
                '• Clarificar qué se va a evaluar\n' +
                '• Establecer métricas de éxito\n' +
                '• Determinar el alcance de la evaluación'
              },
              { name: '2. Selección de participantes', value: 
                '• Identificar perfiles de usuarios representativos\n' +
                '• Determinar el número adecuado de participantes\n' +
                '• Reclutar participantes (incentivos, convocatorias)'
              },
              { name: '3. Diseño de tareas', value: 
                '• Crear tareas realistas y relevantes\n' +
                '• Evitar sesgos en las instrucciones\n' +
                '• Asegurar que las tareas cubran los objetivos'
              },
              { name: '4. Preparación de materiales', value: 
                '• Scripts de entrevista\n' +
                '• Guiones para facilitadores\n' +
                '• Consentimientos informados'
              },
              { name: '5. Logística', value: 
                '• Reserva de espacio físico o plataforma virtual\n' +
                '• Configuración de equipos y software\n' +
                '• Coordinación de horarios'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Realización de la Evaluación"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/evaluation-preparation.png')
        ]
      };
    }
  },

  U5_tema8: {
    patterns: ['realizacion evaluacion', 'ejecucion evaluacion', 'sesion evaluacion'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎯 Realización de la Evaluación de la Interfaz')
            .setDescription('Cómo llevar a cabo evaluaciones de interfaz de manera efectiva y obtener datos útiles.')
            .addFields(
              { name: '1. Introducción', value: 
                '• Explicar el propósito de la evaluación\n' +
                '• Establecer expectativas\n' +
                '• Obtener consentimiento informado'
              },
              { name: '2. Ejecución de tareas', value: 
                '• Guiar a los participantes a través de las tareas\n' +
                '• Observar y tomar notas\n' +
                '• Evitar intervenciones innecesarias'
              },
              { name: '3. Recolección de datos', value: 
                '• Capturar observaciones verbales y no verbales\n' +
                '• Registrar tiempos y errores\n' +
                '• Grabar sesiones si es posible'
              },
              { name: '4. Cierre', value: 
                '• Resumir hallazgos clave\n' +
                '• Agradecer a los participantes\n' +
                '• Proporcionar incentivos si corresponde'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Análisis de Resultados"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/evaluation-execution.png')
        ]
      };
    }
  },

  U5_tema9: {
    patterns: ['analisis resultados', 'priorizacion mejoras', 'interpretacion datos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📊 Análisis de Resultados y Priorización de Mejoras')
            .setDescription('Proceso de interpretación de datos y selección de acciones para mejorar la interfaz.')
            .addFields(
              { name: '1. Análisis de datos', value: 
                '• Organizar y categorizar datos\n' +
                '• Identificar patrones y tendencias\n' +
                '• Extraer insights significativos'
              },
              { name: '2. Interpretación de resultados', value: 
                '• Relacionar hallazgos con objetivos\n' +
                '• Evaluar impacto en la experiencia del usuario\n' +
                '• Generar recomendaciones'
              },
              { name: '3. Priorización de mejoras', value: 
                '• Evaluar costo-beneficio\n' +
                '• Considerar viabilidad técnica\n' +
                '• Establecer prioridades de implementación'
              },
              { name: '4. Reporte de resultados', value: 
                '• Documentar hallazgos y recomendaciones\n' +
                '• Comunicar resultados a stakeholders\n' +
                '• Proponer próximos pasos'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Implementación de Mejoras"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/analysis-results.png')
        ]
      };
    }
  },

  U5_tema10: {
    patterns: ['implementacion mejoras', 'validacion iterativa', 'ajustes interfaz'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🚀 Implementación de Mejoras y Validación Iterativa')
            .setDescription('Proceso de aplicación de mejoras y verificación de su efectividad a través de ciclos iterativos.')
            .addFields(
              { name: '1. Implementación', value: 
                '• Aplicar cambios en el diseño\n' +
                '• Asegurar consistencia con el sistema de diseño\n' +
                '• Coordinar con equipos de desarrollo'
              },
              { name: '2. Retest', value: 
                '• Realizar pruebas de usabilidad post-implementación\n' +
                '• Comparar resultados con datos anteriores\n' +
                '• Validar efectividad de las mejoras'
              },
              { name: '3. Iteración', value: 
                '• Refinar cambios basados en feedback\n' +
                '• Repetir el ciclo de evaluación\n' +
                '• Asegurar calidad continua'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Revisión con IA"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/implementation-validation.png')
        ]
      };
    }
  },

  U5_tema11: {
    patterns: ['revision ia', 'inteligencia artificial', 'diseño asistido'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🤖 Revisión con IA')
            .setDescription('Uso de inteligencia artificial para mejorar el diseño y la evaluación de interfaces.')
            .addFields(
              { name: '1. Análisis predictivo', value: 
                '• Predecir comportamiento del usuario\n' +
                '• Identificar patrones de uso\n' +
                '• Sugerir mejoras basadas en datos'
              },
              { name: '2. Personalización', value: 
                '• Adaptar contenido y diseño a preferencias individuales\n' +
                '• Crear experiencias únicas para cada usuario\n' +
                '• Aumentar engagement'
              },
              { name: '3. Automatización', value: 
                '• Automatizar tareas repetitivas\n' +
                '• Generar informes de evaluación\n' +
                '• Optimizar flujos de trabajo'
              },
              { name: '4. Asistentes virtuales', value: 
                '• Proporcionar soporte en tiempo real\n' +
                '• Guiar al usuario en tareas complejas\n' +
                '• Mejorar accesibilidad'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "Revisión con Expertos"\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/ai-review.png')
        ]
      };
    }
  },

  U5_tema12: {
    patterns: ['revision expertos', 'feedback expertos', 'asesoria expertos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👨‍🔬 Revisión con Expertos')
            .setDescription('Incorporación de feedback de expertos para refinar el diseño y la evaluación de interfaces.')
            .addFields(
              { name: '1. Selección de expertos', value: 
                '• Identificar perfiles con experiencia relevante\n' +
                '• Considerar diversidad de perspectivas\n' +
                '• Establecer criterios de selección'
              },
              { name: '2. Recolección de feedback', value: 
                '• Solicitar opiniones estructuradas\n' +
                '• Realizar entrevistas en profundidad\n' +
                '• Facilitar sesiones de revisión'
              },
              { name: '3. Integración de feedback', value: 
                '• Analizar y priorizar sugerencias\n' +
                '• Incorporar cambios relevantes\n' +
                '• Validar con el equipo'
              },
              { name: '4. Iteración', value: 
                '• Aplicar feedback en el diseño\n' +
                '• Realizar ajustes necesarios\n' +
                '• Retestear con usuarios'
              }
            )
            .setFooter({ text: '✅ Has completado la Unidad 5!\n⬅️ @DesAIgn Sensei Unidad 5 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#E2D9C7')
            .setImage('https://example.com/expert-review.png')
        ]
      };
    }
  }
};
