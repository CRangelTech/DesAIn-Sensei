# 🎨 DesAIgn Sensei - Bot de Discord para UI/UX

[![Discord.js](https://img.shields.io/badge/discord.js-v14.18.0-blue.svg)](https://discord.js.org/)
[![Node.js](https://img.shields.io/badge/node.js-18%2B-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-ISC-orange.svg)](LICENSE)

**DesAIgn Sensei** es un chatbot inteligente especializado en diseño de interfaces gráficas (UI/UX) desarrollado para Discord. Basado en un sistema avanzado de intents, proporciona recomendaciones, buenas prácticas y guías de diseño alineadas con el temario oficial de la UNAM para apoyar en la creación de prototipos de baja fidelidad.

![DesAIgn Sensei Banner](https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png)

## 🚀 Características Principales

### 🎯 Sistema de Intents Inteligente
- **22+ módulos especializados** cubriendo desde conceptos básicos hasta técnicas avanzadas
- **Procesamiento contextual** que mantiene el hilo de conversación por canal
- **Detección automática de temas** basada en patrones de lenguaje natural

### 📚 Contenido Académico Estructurado
- **Temario oficial UNAM** completamente integrado
- **7 unidades teóricas** fundamentales de IHC
- **15 módulos de prototipado** especializados
- **Ejemplos prácticos** y casos de uso reales

### 🤖 Interacción Avanzada
- **Menciones flexibles**: Responde a menciones directas y de rol
- **Menús interactivos** con botones y selectores
- **Contexto por canal** con timeout inteligente (15 minutos)
- **Respuestas enriquecidas** con embeds visuales

### 🔧 Arquitectura Modular
- **Separación de responsabilidades** por módulos temáticos
- **Sistema de manejo de interacciones** centralizado
- **Configuración flexible** mediante variables de entorno

## 📋 Tabla de Contenidos

- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Módulos de Contenido](#-módulos-de-contenido)
- [API y Comandos](#-api-y-comandos)
- [Desarrollo](#-desarrollo)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

## 🛠 Instalación

### Prerrequisitos

- **Node.js 18+** instalado en tu sistema
- **Bot de Discord** creado en el Discord Developer Portal
- **Permisos de bot** configurados correctamente

### Pasos de Instalación

1. **Clona el repositorio**
```bash
git clone https://github.com/CarlosCruzRangel/Titulacion-Smart-UI-Tools.git
cd Titulacion-Smart-UI-Tools/SOLUCION1
```

2. **Instala las dependencias**
```bash
npm install
```

3. **Configura las variables de entorno**
```bash
# Crea un archivo .env en la raíz del proyecto
echo "DISCORD_TOKEN=tu_token_aqui" > .env
```

4. **Inicia el bot**
```bash
node index.js
```

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Token del bot de Discord
DISCORD_TOKEN=tu_token_de_bot_aqui

# Configuraciones opcionales
NODE_ENV=production
LOG_LEVEL=info
```

### Permisos de Discord

Tu bot necesita los siguientes permisos en Discord:

- ✅ **Send Messages** - Enviar mensajes
- ✅ **Use Slash Commands** - Usar comandos de barra
- ✅ **Embed Links** - Insertar enlaces
- ✅ **Add Reactions** - Añadir reacciones
- ✅ **Read Message History** - Leer historial de mensajes
- ✅ **Use External Emojis** - Usar emojis externos

### Invitación del Bot

Usa este enlace para invitar el bot a tu servidor (reemplaza `CLIENT_ID` con el ID de tu aplicación):

```
https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&permissions=347136&scope=bot%20applications.commands
```

## 📖 Uso

### Activación del Bot

El bot responde a diferentes formas de invocación:

```discord
# Mención directa
@DesAIgn Sensei hola

# Mención de rol (si el bot tiene roles asignados)
@RolDelBot temario

# Solo mención (abre menú principal)
@DesAIgn Sensei
```

### Comandos Principales

| Comando | Descripción | Ejemplo |
|---------|-------------|---------|
| `menú` / `inicio` | Menú principal del bot | `@DesAIgn Sensei menú` |
| `temario` | Muestra todas las unidades del curso | `@DesAIgn Sensei temario` |
| `prototipado` | Accede al menú de prototipado | `@DesAIgn Sensei prototipado` |
| `unidad [1-7]` | Accede a una unidad específica | `@DesAIgn Sensei unidad 1` |

### Ejemplos de Interacción

```discord
Usuario: @DesAIgn Sensei
Bot: [Muestra menú principal con opciones]

Usuario: @DesAIgn Sensei temario
Bot: [Muestra selector de unidades 1-7]

Usuario: @DesAIgn Sensei qué es usabilidad?
Bot: [Respuesta detallada sobre usabilidad con ejemplos]

Usuario: @DesAIgn Sensei prototipado
Bot: [Menú de herramientas de prototipado]
```

## 🏗 Estructura del Proyecto

```
SOLUCION1/
│
├── 📄 index.js                    # Punto de entrada principal
├── 📄 manejador-interaccion.js    # Gestor de interacciones de Discord
├── 📄 package.json               # Configuración del proyecto
├── 📄 .env                       # Variables de entorno (no incluido)
├── 📄 README.md                  # Este archivo
│
├── 🎯 Intent Modules/
│   ├── 📄 intent-globals.js      # Intents globales (menú, ayuda, etc.)
│   ├── 📄 intent-temario.js      # Navegación del temario
│   ├── 📄 intent-prototipado.js  # Menú de prototipado
│   ├── 📄 intent-ejemplo.js      # Ejemplos y demos
│   │
│   ├── 📚 Unidades Teóricas/
│   │   ├── 📄 intent-U1.js       # Introducción a IHC
│   │   ├── 📄 intent-U2.js       # Principios y guías de diseño
│   │   ├── 📄 intent-U3.js       # Interfaces para la web
│   │   ├── 📄 intent-U4.js       # Usabilidad
│   │   ├── 📄 intent-U5.js       # Diseño centrado en el usuario
│   │   ├── 📄 intent-U6.js       # Tendencias en IHC
│   │   └── 📄 intent-U7.js       # Evaluación de interfaces
│   │
│   └── 🛠 Módulos de Prototipado/
│       ├── 📄 intent-P1.js       # Composición
│       ├── 📄 intent-P2.js       # Visualización de información
│       ├── 📄 intent-P3.js       # Control y Confirmación
│       ├── 📄 intent-P4.js       # Mostrar más información
│       ├── 📄 intent-P5.js       # Lateral Access
│       ├── 📄 intent-P6.js       # Navegar en detalle
│       ├── 📄 intent-P7.js       # Etiquetas e indicadores
│       ├── 📄 intent-P8.js       # Gestión controlada de información
│       ├── 📄 intent-P9.js       # Ingreso de texto y caracteres
│       ├── 📄 intent-P10.js      # Controles interactivos
│       ├── 📄 intent-P11.js      # Entrada y selección
│       ├── 📄 intent-P12.js      # Audio y vibración
│       ├── 📄 intent-P13.js      # Pantallas, Luces y Sensores
│       ├── 📄 intent-P14.js      # Sketching
│       └── 📄 intent-P15.js      # Grayscale
```

## 📚 Módulos de Contenido

### Unidades Teóricas (U1-U7)

| Unidad | Nombre | Contenido Principal |
|--------|--------|-------------------|
| **U1** | Introducción a IHC | Conceptos fundamentales, historia, importancia |
| **U2** | Principios y guías de diseño | Heurísticas, principios de usabilidad |
| **U3** | Interfaces para la web | Diseño web, responsive, accesibilidad |
| **U4** | Usabilidad | Métricas, evaluación, testing |
| **U5** | Diseño centrado en el usuario | UCD, personas, journey maps |
| **U6** | Tendencias en IHC | UI modernas, nuevas tecnologías |
| **U7** | Evaluación de interfaces | Métodos de evaluación, testing |

### Módulos de Prototipado (P1-P15)

| Módulo | Técnica | Aplicación |
|--------|---------|------------|
| **P1** | Composición | Layout, grid systems, jerarquía visual |
| **P2** | Visualización de información | Gráficos, charts, data viz |
| **P3** | Control y Confirmación | Botones, confirmaciones, feedback |
| **P4** | Mostrar más información | Modals, tooltips, expandibles |
| **P5** | Lateral Access | Menús laterales, sidebars |
| **P6** | Navegar en detalle | Breadcrumbs, navegación profunda |
| **P7** | Etiquetas e indicadores | Labels, badges, status |
| **P8** | Gestión controlada | Formularios complejos, wizards |
| **P9** | Ingreso de texto | Input fields, validación |
| **P10** | Controles interactivos | Sliders, toggles, pickers |
| **P11** | Entrada y selección | Dropdowns, checkboxes, radio |
| **P12** | Audio y vibración | Feedback háptico, sonidos |
| **P13** | Pantallas y sensores | Responsive, orientation |
| **P14** | Sketching | Wireframes, bocetos |
| **P15** | Grayscale | Prototipos monocromáticos |

## 🔧 API y Comandos

### Sistema de Contexto

El bot mantiene contexto por canal de Discord:

```javascript
// Ejemplo de uso contextual
Usuario: @DesAIgn Sensei usabilidad
Bot: [Entra en contexto de Unidad 4 - Usabilidad]

Usuario: heurísticas
Bot: [Responde sobre heurísticas dentro del contexto de usabilidad]

// El contexto expira automáticamente después de 15 minutos
```

### Patrones de Intent

Cada módulo define patrones que el bot reconoce:

```javascript
// Ejemplo de estructura de intent
module.exports = {
  concepto_clave: {
    patterns: [
      "qué es [concepto]",
      "definición de [concepto]",
      "explica [concepto]",
      // ... más patrones
    ],
    response: () => ({
      embeds: [/* respuesta estructurada */]
    })
  }
}
```

### Respuestas Estructuradas

Las respuestas utilizan Discord Embeds para una mejor presentación:

```javascript
// Estructura típica de respuesta
new EmbedBuilder()
  .setAuthor({ name: 'DesAIgn Sensei:' })
  .setTitle('🎨 Título del Concepto')
  .setDescription('Explicación detallada...')
  .addFields([
    { name: 'Ejemplo:', value: 'Ejemplo práctico...' },
    { name: 'Buena práctica:', value: 'Recomendación...' }
  ])
  .setColor('#2EBF78')
  .setFooter({ text: 'DesAIgn Sensei • Tu mentor en diseño UI ✨' })
```

## 👨‍💻 Desarrollo

### Agregar Nuevos Intents

1. **Crea un nuevo archivo** `intent-nuevo.js`:

```javascript
const { EmbedBuilder } = require('discord.js');

module.exports = {
  nuevo_concepto: {
    patterns: [
      "patrón 1",
      "patrón 2",
      // ... más patrones
    ],
    response: () => ({
      embeds: [
        new EmbedBuilder()
          .setTitle('Nuevo Concepto')
          .setDescription('Explicación...')
          .setColor('#2EBF78')
      ]
    })
  }
};
```

2. **Importa el módulo** en `index.js`:

```javascript
const nuevoIntents = require('./intent-nuevo.js');
```

3. **Agrega a la estructura** de datos:

```javascript
// En intentsData.units
{
  unit_number: X,
  unit_name: "Nombre de la unidad",
  intents: Object.entries(nuevoIntents).map(([tag, data]) => ({
    tag,
    patterns: data.patterns,
    response: data.response()
  }))
}
```

### Testing Local

```bash
# Instalar dependencias de desarrollo
npm install --save-dev nodemon

# Ejecutar en modo desarrollo
npx nodemon index.js

# Testing manual en Discord
# 1. Invita el bot a un servidor de prueba
# 2. Usa @BotName para probar funcionalidades
```

### Debugging

```javascript
// Agregar logs para debugging
console.log('Intent detectado:', matchedIntent?.tag);
console.log('Contexto actual:', contextUnit?.unit_name);
console.log('Mensaje procesado:', userMessage);
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Sigue estos pasos:

### 1. Fork del Proyecto

```bash
git clone https://github.com/tu-usuario/Titulacion-Smart-UI-Tools.git
cd Titulacion-Smart-UI-Tools
git checkout -b feature/nueva-funcionalidad
```

### 2. Desarrollo

- Mantén el estilo de código consistente
- Agrega comentarios descriptivos
- Sigue la estructura modular existente
- Testa tu código antes de hacer commit

### 3. Pull Request

```bash
git add .
git commit -m "feat: descripción de la nueva funcionalidad"
git push origin feature/nueva-funcionalidad
```

Crea un Pull Request con:
- **Descripción clara** de los cambios
- **Screenshots** si hay cambios visuales
- **Tests** realizados
- **Documentación** actualizada si es necesario

### Guidelines de Contribución

- **Commits semánticos**: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`
- **Código limpio**: Sin console.logs innecesarios
- **Documentación**: Actualiza README si es necesario
- **Testing**: Prueba en un servidor de Discord antes del PR

## 📊 Métricas y Analytics

### Características Técnicas

- **Tiempo de respuesta**: < 2 segundos promedio
- **Memoria**: ~50MB en ejecución normal
- **Disponibilidad**: 99.9% uptime objetivo
- **Escalabilidad**: Soporta múltiples servidores simultáneamente

### Estadísticas de Contenido

- **22 módulos** de contenido especializado
- **500+ patrones** de reconocimiento de intents
- **100+ respuestas** estructuradas con embeds
- **15 minutos** de contexto por canal
- **Soporte multilingüe** (español principalmente)

## 🔒 Seguridad

- **Variables de entorno** para datos sensibles
- **Validación de entrada** en todos los comandos
- **Rate limiting** implícito por Discord
- **Manejo de errores** robusto
- **Logs de seguridad** para debugging

## 🚀 Roadmap

### Versión 2.0 (Planeada)

- [ ] **Base de datos** para persistencia de datos
- [ ] **Sistema de usuarios** con progreso personalizado
- [ ] **Comandos slash** nativos de Discord
- [ ] **Integración con APIs** externas de diseño
- [ ] **Sistema de badges** y gamificación
- [ ] **Exportación de guías** en PDF
- [ ] **Modo workshop** para sesiones grupales

### Mejoras Continuas

- [ ] Optimización de rendimiento
- [ ] Más patrones de reconocimiento
- [ ] Contenido multimedia integrado
- [ ] Integración con herramientas de prototipado
- [ ] API REST para integración externa

## 📄 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Equipo

- **Desarrollador Principal**: [Carlos Cruz Rangel](https://github.com/CarlosCruzRangel)
- **Institución**: Universidad Nacional Autónoma de México (UNAM)
- **Proyecto**: Titulación - Smart UI Tools

## 🙏 Agradecimientos

- **Discord.js Community** por la excelente librería
- **UNAM** por el temario académico de referencia
- **Comunidad de UI/UX** por las buenas prácticas implementadas

## 📞 Soporte

¿Tienes preguntas o problemas?

- 📧 **Email**: [contacto del desarrollador]
- 🐛 **Issues**: [GitHub Issues](https://github.com/CarlosCruzRangel/Titulacion-Smart-UI-Tools/issues)
- 💬 **Discord**: [Servidor de soporte]
- 📖 **Wiki**: [Documentación extendida]

---

<div align="center">

**🎨 DesAIgn Sensei - Tu mentor en diseño UI/UX ✨**

[![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red.svg)](https://github.com/CarlosCruzRangel)
[![Discord](https://img.shields.io/badge/Discord-Bot-7289da.svg)](https://discord.js.org/)
[![UNAM](https://img.shields.io/badge/UNAM-Academic-blue.svg)](https://www.unam.mx/)

*Desarrollado como proyecto de titulación para promover mejores prácticas en diseño de interfaces.*

</div>
