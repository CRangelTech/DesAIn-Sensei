const { EmbedBuilder } = require('discord.js');

module.exports = {
  
  U6_tema1: {
    patterns: ['principios pour', 'accesibilidad digital', 'perceptible operable', 'wcag', 'diseño inclusivo'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📜 Principios POUR: Fundamentos de Accesibilidad Digital')
            .setDescription('Marco WCAG 2.1 para crear experiencias digitales accesibles (W3C). Cumplimiento nivel AA recomendado.')
            .addFields(
              { name: '🔍 Perceptible', value: 
                '• **Técnicas**: Contraste 4.5:1, texto alternativo descriptivo, subtítulos sincronizados\n' + 
                '• **Ejemplo avanzado**: SVG accesibles con `aria-label` para gráficos complejos\n' +
                '• **Dato**: 300M+ usuarios necesitan tecnologías asistivas (OMS)'
              },
              { name: '🖱️ Operable', value: 
                '• **Patrones**: Tiempo ajustable, teclado navegable (tabindex), zonas de toque ≥44px\n' + 
                '• **Ejemplo real**: Formularios con `onKeyDown` para navegación por teclado\n' +
                '• **Estadística**: 21% usuarios móviles usan comandos de voz diariamente'
              },
              { name: '🧠 Comprensible', value: 
                '• **Estrategias**: Legibilidad (nivel 8°), mensajes de error con soluciones, consistencia cognitiva\n' +
                '• **Caso**: Flujos bancarios con ayudas contextuales y lenguaje claro\n' +
                '• **Regla**: Máximo 9 elementos en procesos críticos (Ley de Miller)'
              },
              { name: '🔧 Robusto', value: 
                '• **Implementación**: HTML5 semántico, ARIA landmarks, compatibilidad lectores pantalla\n' +
                '• **Herramienta**: Axe DevTools para auditoría automatizada\n' +
                '• **Estándar**: Soporte para tecnologías asistivas (JAWS, NVDA, VoiceOver)'
              }
            )
            .setFooter(
              { text:'Estas en: Menú Principal ⟹ Temario ⟹ Unidad 6 ⟹ Principios POUR | \n➡️ @DesAIgn Sensei Diversidad de usuarios\n⬅️ @DesAIgn Sensei Unidad 6\n⬅️⬅️@DesAIgn Sensei Temario\n' }
            )
            .setColor('#8BB0C1')
            .setImage('https://example.com/pour-principles.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema2: {
    patterns: ['diversidad usuarios', 'cultural generacional', 'contextual', 'diseño inclusivo', 'inclusividad'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🌍 Diversidad de Usuarios: Más Allá de la Accesibilidad')
            .setDescription('Estrategias para diseñar experiencias que respeten diferencias culturales, etarias y contextuales')
            .addFields(
              { name: '🧑‍🤝‍🧑 Diversidad Cultural', value: 
                '• **Localización profunda**: Iconografía culturalmente neutra, formatos de fecha/flexibles\n' + 
                '• **Caso estudio**: McDonald\'s adapta colores (rojo=alegría en China, peligro en Medio Oriente)\n' +
                '• **Herramienta**: Hofstede Insights para dimensiones culturales'
              },
              { name: '👶👵 Diversidad Generacional', value: 
                '• **Enfoque**: Millennials (eficiencia) vs Boomers (claridad) vs Gen Z (rapidez)\n' + 
                '• **Solución**: Personalización progresiva - modo "simplificado" activable\n' +
                '• **Dato**: 68% adultos >60 prefieren voz sobre tacto (Estudio AARP)'
              },
              { name: '🌆 Diversidad Contextual', value: 
                '• **Patrones**: Modo conductor (voz-only), modo exterior (contraste alto), modo bajo ancho de banda\n' + 
                '• **Ejemplo**: Google Maps cambia UI al detectar movimiento vehicular\n' +
                '• **Innovación**: Sensores ambientales que ajustan interfaz (luz, ruido)'
              }
            )
            .setFooter({ text: 'Diseño Centrado en Humanos | \n➡️ @DesAIgn Sensei "Dark Patterns"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/user-diversity.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema3: {
    patterns: ['dark patterns', 'diseños manipuladores', 'evasión dark patterns', 'ética diseño', 'diseño oscuro'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⚠️ Dark Patterns: La Anti-Ética del Diseño')
            .setDescription('Tácticas manipuladoras que coaccionan al usuario.Los patrones engañosos (también conocidos como "patrones oscuros") son trucos que se utilizan en sitios web y aplicaciones para inducirte a hacer cosas que no querías, como comprar o registrarte. ')
            .addFields(
              { name: '🔎 Tipos Emergentes', value: 
                '• **Privacy Zuckering**: Configuración oscura de privacidad (ej: Facebook 2018)\n' + 
                '• **Roach Motel**: Salida bloqueada (ej: suscripciones gym)\n' +
                '• **Confirm Shaming**: Culpa por no aceptar ("¿Seguro que quieres ser egoísta?")\n' +
                '• **Fake Urgency**: "¡Quedan 3 unidades!" (sin base real)'
              },
              { name: '⚖️ Impacto Legal', value: 
                '• **GDPR**: Multas hasta 4% ingresos globales\n' + 
                '• **California CCPA**: $7500 por violación intencional\n' +
                '• **Caso real**: Epic Games pagó $245M por "patrones oscuros" (FTC 2023)'
              },
              { name: '🛡️ Estrategias Éticas', value: 
                '• **Transparency by Design**: Explicar algoritmos de recomendación\n' + 
                '• **Easy Exit**: Cancelación en 2 cliques máximo\n' +
                '• **Human Auditing**: Revisiones periódicas éticas\n' +
                '• **Recurso**: https://www.deceptive.design/ antes llamada "DarkPatterns.org - Hall of Shame"'
              },
              { name: '✅ Alternativas Positivas', value: 
                '• **Bright Patterns**: Defaults éticos, lenguaje claro, consentimiento granular\n' + 
                '• **Ejemplo**: Duolingo usa gamificación sin manipulación'
              }
            )
            .setFooter({ text: 'Diseño Ético | \n➡️ @DesAIgn Sensei "IA para personalización"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/dark-patterns.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema4: {
    patterns: ['ia personalización', 'experiencias personalizadas', 'machine learning ux', 'algoritmos recomendación'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🤖 Personalización con IA: Hiper-relevancia en UX')
            .setDescription('Sistemas adaptativos que evolucionan con el usuario')
            .addFields(
              { name: '🧠 Modelos Avanzados', value: 
                '• **Sistemas híbridos**: Content-based + Collaborative Filtering\n' + 
                '• **Deep Learning**: Transformers para predicción de comportamiento\n' +
                '• **Ejemplo**: Spotify Discover Weekly (NLP + audio analysis)'
              },
              { name: '🎯 Implementación UX', value: 
                '• **Dynamic UI**: Componentes que mutan según user persona\n' + 
                '• **Progressive Profiling**: Formularios que crecen con el usuario\n' +
                '• **Caso**: Amazon anticipa necesidades con patrón "Compras recurrentes"'
              },
              { name: '⚖️ Ética y Privacidad', value: 
                '• **Explainable AI**: "¿Por qué me recomiendas esto?"\n' + 
                '• **Privacy Sandbox**: Cookies de tercera parte sin tracking\n' +
                '• **Principio**: Minimización de datos (GDPR Article 5)'
              },
              { name: '📈 Tendencias 2025', value: 
                '• **Emotion AI**: Adaptación a estado anímico (voz/expresión)\n' + 
                '• **Zero-UI**: Interfaces invisibles basadas en hábitos'
              }
            )
            .setFooter({ text: 'Responsible AI | \n➡️ @DesAIgn Sensei "IA generativa"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/ai-personalization.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema5: {
    patterns: ['ia generativa', 'creacion contenido', 'diseño automatizado', 'gpt diseño', 'dall-e'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎨 IA Generativa: Revolución en Creación de Contenido')
            .setDescription('Herramientas que amplifican la creatividad humana')
            .addFields(
              { name: '🚀 Aplicaciones Prácticas', value: 
                '• **Prototipado**: Figma + Galileo AI para mockups desde texto\n' + 
                '• **Microcopy**: ChatGPT para variantes de mensajes UX\n' +
                '• **Imágenes**: Midjourney V6 con prompt engineering avanzado'
              },
              { name: '🛠️ Flujos de Trabajo', value: 
                '• **Human-in-the-Loop**: Diseñador como editor/curador\n' + 
                '• **RAG Architecture**: Conexión a bases de conocimiento\n' +
                '• **Ejemplo**: Adobe Firefly en Creative Cloud (ética entrenada)'
              },
              { name: '⚖️ Consideraciones Legales', value: 
                '• **Derechos de autor**: Caso Getty Images vs Stability AI\n' + 
                '• **Watermarking**: Invisible (Steganography) para contenido AI\n' +
                '• **Directiva UE AI Act**: Clasificación como high-risk'
              },
              { name: '💡 Mejores Prácticas', value: 
                '• **Prompt Chaining**: Descomposición compleja en pasos\n' + 
                '• **Fine-tuning**: Adaptación con datos propios (LoRA)\n' +
                '• **Validación humana**: Revisión obligatoria pre-lanzamiento'
              }
            )
            .setFooter({ text: 'Human-AI Collaboration | ➡️ @DesAIgn Sensei "Interfaces de Voz"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/ai-generative.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema6: {
    patterns: ['interfaces voz', 'vui', 'voice design', 'diseño conversacional', 'asistentes voz'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🗣️ VUI: Diseño de Experiencias de Voz')
            .setDescription('Más allá de comandos: diálogos naturales')
            .addFields(
              { name: '🎧 Principios de Diseño', value: 
                '• **Personality Design**: Tono consistente (ej: Alexa\'s persona)\n' + 
                '• **Error Recovery**: "No entendí, ¿quieres decir X o Y?"\n' +
                '• **Progressive Disclosure**: Información por capas'
              },
              { name: '📱 Patrones Emergentes', value: 
                '• **Multimodalidad**: Voz + pantalla (Google Assistant)\n' + 
                '• **Ambient Computing**: Dispositivos sin interfaz física\n' +
                '• **Ejemplo**: BMW Natural Interaction (gestos + voz)'
              },
              { name: '🧪 Testing Especializado', value: 
                '• **Wizard of Oz**: Prototipado rápido sin backend\n' + 
                '• **Paralingüística**: Detección de emociones en voz\n' +
                '• **Métrica**: Tasa de finalización de tareas (TCT)'
              },
              { name: '🚫 Errores Comunes', value: 
                '• Sobrecarga cognitiva >3 opciones\n' + 
                '• Falta de señalética auditiva (earcons)\n' +
                '• Ignorar contexto espacial (ruido ambiental)'
              }
            )
            .setFooter({ text: 'VUI Principles | ➡️ @DesAIgn Sensei "Chatbots"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/vui.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema7: {
    patterns: ['chatbots', 'conversacionales', 'asistentes virtuales', 'diseño chatbots', 'dialogflow'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🤖 Chatbots: Diseño de Conversaciones Efectivas')
            .setDescription('De flujos predefinidos a sistemas cognitivos')
            .addFields(
              { name: '🧩 Arquitecturas', value: 
                '• **State Machines**: Flujos decisionales (ej: Botpress)\n' + 
                '• **LLM-based**: GPT-4 Turbo + RAG (ej: Custom GPTs)\n' +
                '• **Híbridos**: Intención + generación (Dialogflow CX + Gemini)'
              },
              { name: '💬 Patrones Conversacionales', value: 
                '• **Quick Replies**: Reducción fricción\n' + 
                '• **Fallback Gradual**: De texto a agente humano\n' +
                '• **Context Carrying**: Memoria de sesión extendida'
              },
              { name: '📊 Métricas Clave', value: 
                '• **CSAT**: Satisfacción conversación\n' + 
                '• **Containment Rate**: % sin escalar a humano\n' +
                '• **FCR**: Resolución en primer contacto'
              },
              { name: '🚀 Tendencias 2025', value: 
                '• **Emotion-Aware**: Adaptación a frustración/confusión\n' + 
                '• **Autonomous Agents**: Auto-ejecución de tareas\n' +
                '• **Multimodal**: Texto + voz + imágenes en mismo chat'
              }
            )
            .setFooter({ text: 'Conversational AI | ➡️ @DesAIgn Sensei "Realidad Aumentada"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/chatbots.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema8: {
    patterns: ['realidad aumentada', 'diseño aumentado', 'arkit', 'arcore'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👓 Realidad Aumentada: Superposición Digital')
            .setDescription('Interfaces contextuales en mundo físico')
            .addFields(
              { name: '📐 Principios de Diseño', value: 
                '• **Persistent Alignment**: Anclaje estable de objetos\n' + 
                '• **Occlusion Handling**: Integración realista\n' +
                '• **Safe Zones**: Evitar zonas periféricas peligrosas'
              },
              { name: '🛍️ Casos de Éxito', value: 
                '• **IKEA Place**: Visualización muebles en espacio\n' + 
                '• **Snapchat Lenses**: 250M+ usuarios diarios\n' +
                '• **Google Live View**: Navegación urbana sobreimpresa'
              },
              { name: '⚙️ Tecnologías Clave', value: 
                '• **SLAM**: Mapeo 3D en tiempo real\n' + 
                '• **Markerless Tracking**: Sin códigos QR\n' +
                '• **WebAR**: Acceso sin apps (8th Wall)'
              },
              { name: '🚧 Desafíos UX', value: 
                '• **Fatiga de brazo** (phone-held AR)\n' + 
                '• **Calibración contextual** (distintos ambientes)\n' +
                '• **Privacidad espacial** (geodata sensible)'
              }
            )
            .setFooter({ text: 'AR Design Principles | ➡️ @DesAIgn Sensei "Realidad Virtual"' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/ar.png')
            .setTimestamp()
        ]
      };
    }
  },

  U6_tema9: {
    patterns: ['realidad virtual', 'vr', 'diseño inmersivo', 'meta quest', 'entornos virtuales'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🕶️ Realidad Virtual: Diseño de Mundos Inmersivos')
            .setDescription('Creación de espacios 3D centrados en humanos')
            .addFields(
              { name: '🌐 Patrones de Interacción', value: 
                '• **Grab & Pull**: Manipulación objetos\n' + 
                '• **Teleportation**: Navegación sin mareo\n' +
                '• **Foveated Rendering**: Optimización gráfica'
              },
              { name: '🏥 Aplicaciones Transformadoras', value: 
                '• **Terapias**: Fobias (ej: Psious), rehabilitación motora\n' + 
                '• **Educación**: Simulaciones médicas (Osso VR)\n' +
                '• **Teletrabajo**: Espacios colaborativos (Horizon Workrooms)'
              },
              { name: '⚡ Tendencias Emergentes', value: 
                '• **Varifocal Displays**: Enfoque visual natural\n' + 
                '• **Haptics Avanzados**: Guantes con retroalimentación\n' +
                '• **EEG Integration**: Control con ondas cerebrales'
              },
              { name: '⚠️ Consideraciones Éticas', value: 
                '• **Simulator Sickness**: Náuseas en 10-30% usuarios\n' + 
                '• **Datos Biométricos**: Privacidad de seguimiento ocular\n' +
                '• **Despersonalización**: Efectos post-inmersión prolongada'
              }
            )
            .setFooter({ text: '✅ Dominaste las Tendencias en IHC! | Unidad 6 Completa' })
            .setColor('#8BB0C1')
            .setImage('https://example.com/vr.png')
            .setTimestamp()
        ]
      };
    }
  }
};