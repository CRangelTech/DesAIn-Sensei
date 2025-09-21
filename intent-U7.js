// intents/unidad7.js
module.exports = {
  greeting_evaluation: {
    patterns: [
      "evaluación interfaces", "introducción evaluación", "comenzar evaluación",
      "empezar unidad evaluación", "iniciar evaluación", "estudiar evaluación",
      "unidad 7", "tema 7", "empezar unidad 7", "iniciar unidad 7", "estudiar unidad 7",
      "unidad número 7", "unidad siete", "la unidad 7", "sobre la unidad 7", "contenido de la unidad 7",
      "material de la unidad 7", "tema número 7", "tema siete", "el tema 7", "sobre el tema 7",
      "contenido del tema 7", "quiero empezar la unidad 7", "me gustaría comenzar la unidad 7",
      "deseo iniciar la unidad 7", "voy a empezar la unidad 7", "¿puedo empezar la unidad 7?",
      "empecemos con la unidad 7", "iniciemos la unidad 7", "comenzar unidad 7", "quiero estudiar la unidad 7",
      "necesito repasar la unidad 7", "estudiar el tema 7", "repasar unidad 7", "ver la unidad 7",
      "practicar unidad 7", "¿cómo estudio la unidad 7?", "¿qué incluye la unidad 7?",
      "¿dónde encuentro la unidad 7?", "hablemos de la unidad 7", "explícame la unidad 7",
      "¿cómo abro la unidad 7?", "¿hay ejercicios en la unidad 7?", "avanzar a la unidad 7",
      "ir a la unidad siete", "clase de la unidad 7", "lecciones de la unidad 7", "temario de la unidad 7",
      "¿de qué trata la unidad 7?", "quiero aprender la unidad 7", "ver temas de la unidad 7",
      "consultar unidad 7", "revisar unidad 7", "analizar unidad 7", "explicación de la unidad 7",
      "¿qué viene en la unidad 7?", "tareas de la unidad 7", "actividades de la unidad 7",
      "evaluación de la unidad 7", "práctica de la unidad 7", "resumen de la unidad 7",
      "empezar con el tema 7", "ir al tema siete", "¿dónde está la unidad 7?", 
      "mostrar unidad 7", "abrir contenido unidad 7", "trabajar en la unidad 7",
      "¿cómo aprobar la unidad 7?", "guía de la unidad 7", "dudas de la unidad 7",
      "ejemplos de la unidad 7", "foro de la unidad 7", "dificultad de la unidad 7",
      "consejos para la unidad 7", "tiempo de estudio unidad 7", "recursos para unidad 7",
      "empezar ahora unidad 7", "continuar con unidad 7", "retomar unidad 7"
    ],
    response: () => `
📚 ¡Bienvenido a la Unidad 7: Evaluación de Interfaces!

En esta unidad aprenderás:
- Métodos de evaluación de interfaces
- Criterios de evaluación
- Implementación de evaluaciones

Para comenzar:
- Explora 'métodos evaluación' para técnicas
- Revisa 'criterios evaluación' para estándares
- Consulta 'implementar evaluación' para práctica

Usa 🖌️help para ver todos los comandos disponibles.
`
  },

  evaluation_methods: {
    patterns: [
      "métodos evaluación", "técnicas evaluación", "formas evaluar",
      "cómo evaluar", "evaluación interfaces"
    ],
    response: () => `
🔍 Métodos de Evaluación de Interfaces:

1. Evaluación Heurística:
   - Principios de Nielsen
   - Checklist de usabilidad
   - Análisis experto

2. Testing con Usuarios:
   - Pruebas de usabilidad
   - Tests A/B
   - Estudios de campo

3. Análisis Automatizado:
   - Herramientas de testing
   - Métricas automáticas
   - Monitoreo continuo

¿Te gustaría profundizar en algún método específico?
`
  },

  evaluation_criteria: {
    patterns: [
      "criterios evaluación", "estándares evaluación", "métricas evaluación",
      "indicadores evaluación", "parámetros evaluación"
    ],
    response: () => `
📊 Criterios de Evaluación:

1. Usabilidad:
   - Eficiencia
   - Efectividad
   - Satisfacción

2. Accesibilidad:
   - Conformidad WCAG
   - Compatibilidad
   - Adaptabilidad

3. Rendimiento:
   - Tiempo de respuesta
   - Carga cognitiva
   - Tasa de error

¿Deseas explorar algún criterio en particular?
`
  },

  evaluation_implementation: {
    patterns: [
      "implementar evaluación", "realizar evaluación", "ejecutar evaluación",
      "proceso evaluación", "pasos evaluación"
    ],
    response: () => `
⚡ Implementación de Evaluaciones:

1. Planificación:
   - Definir objetivos
   - Seleccionar métodos
   - Preparar recursos

2. Ejecución:
   - Recolección de datos
   - Documentación
   - Análisis

3. Reporte y Acción:
   - Interpretación resultados
   - Recomendaciones
   - Plan de mejora

¿Quieres conocer más sobre algún aspecto de la implementación?
`
  }
}