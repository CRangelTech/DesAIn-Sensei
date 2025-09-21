const { EmbedBuilder } = require('discord.js');

module.exports = {

  U3_tema1: {
    patterns: ['gestalt', 'principios gestalt', 'percepción visual'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🧩 Principios de Gestalt')
            .setDescription('La Gestalt (en alemán "forma") es una teoría de la percepción que explica cómo organizamos los elementos visuales.')
            .addFields(
              { name: '🔍 Principios clave', value: 
                '• **Proximidad**: Elementos cercanos se perciben como grupo\n' +
                '   Ejemplo: Formularios con labels cerca de inputs\n\n' +
                '• **Similitud**: Elementos similares se ven como parte del mismo conjunto\n' +
                '   Ejemplo: Botones de misma forma en un toolbar\n\n' +
                '• **Continuidad**: Preferimos ver líneas suaves y continuas\n' +
                '   Ejemplo: Menús horizontales con elementos alineados\n\n' +
                '• **Cierre**: Completamos mentalmente formas incompletas\n' +
                '   Ejemplo: Logos con espacios negativos (FedEx, Amazon)\n\n' +
                '• **Figura/Fondo**: Distinguimos entre figura principal y fondo\n' +
                '   Ejemplo: Modales sobre overlay oscuro\n\n' +
                '• **Simetría y orden**: Preferimos patrones ordenados y simétricos\n' +
                '   Ejemplo: Tarjetas con contenido balanceado'
              },
              { name: '📊 Base psicológica', value: 
                '• Desarrollada en la escuela de psicología de la Gestalt (Max Wertheimer, 1912)\n' +
                '• Principio: "El todo es diferente a la suma de sus partes"\n' +
                '• Estudios de laboratorio con patrones visuales y seguimiento ocular'
              },
              { name: '💻 Aplicación en UI', value: 
                '• Agrupación de elementos relacionados\n' +
                '• Creación de jerarquía visual\n' +
                '• Diseño de iconos y símbolos\n' +
                '• Layouts de páginas y componentes'
              },
              { name: '📱 Caso práctico', value: 
                'Interfaz de Google Drive:\n' +
                '• Iconos similares se perciben como un grupo\n' +
                '• Proximidad entre iconos y su label\n' +
                '• Continuidad en la lista de archivos\n' +
                '• Cierre en el logo de Google'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "teoria de color"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/gestalt-principles.png')
        ]
      };
    }
  },

  U3_tema2: {
    patterns: ['teoria de color', 'color', 'psicologia color'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🎨 Teoría de color')
            .setDescription('El estudio de cómo los colores interactúan, se combinan y afectan la percepción humana.')
            .addFields(
              { name: '🔬 Modelos de color', value: 
                '• **RGB**: Aditivo (pantallas), valores 0-255\n' +
                '• **CMYK**: Sustractivo (impresión), 0-100%\n' +
                '• **HSL/HSV**: Tono, saturación, luminosidad\n' +
                '• **LAB**: Basado en percepción humana'
              },
              { name: '🎭 Armonía cromática', value: 
                '• **Monocromática**: Un color con variaciones de saturación/tono\n' +
                '• **Análoga**: Colores adyacentes en la rueda (30° entre sí)\n' +
                '• **Complementaria**: Colores opuestos (180°)\n' +
                '• **Triádica**: 3 colores equidistantes (120° entre sí)\n' +
                '• **Tétrádica**: 4 colores formando un rectángulo'
              },
              { name: '🧠 Psicología del color', value: 
                '• **Azul**: Confianza, estabilidad (Facebook, Twitter)\n' +
                '• **Rojo**: Urgencia, pasión (YouTube, CNN)\n' +
                '• **Verde**: Crecimiento, salud (Spotify, Android)\n' +
                '• **Amarillo**: Optimismo, atención (IKEA, Shell)\n' +
                '• **Naranja**: Energía, entusiasmo (Fanta, Nickelodeon)\n' +
                '• **Morado**: Lujo, sabiduría (Yahoo, Cadbury)'
              },
              { name: '♿ Accesibilidad', value: 
                '• **Contraste mínimo**: 4.5:1 para texto normal (WCAG 2.1)\n' +
                '• **Daltonismo**: 8% de hombres tienen algún tipo\n' +
                '• **Herramientas**: Color Contrast Analyzer, Coblis'
              },
              { name: '🛠️ Herramientas', value: 
                '• Adobe Color: Crea paletas armónicas\n' +
                '• Coolors: Generador de esquemas\n' +
                '• Material Design Color Tool: Accesibilidad + armonía'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "ergonomia visual"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/color-theory.png')
        ]
      };
    }
  },

  U3_tema3: {
    patterns: ['ergonomia visual', 'legibilidad', 'fatiga visual'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('👁️ Ergonomía visual')
            .setDescription('Principios para diseñar interfaces que reduzcan la fatiga y mejoren la legibilidad.')
            .addFields(
              { name: '📋 Factores de fatiga', value: 
                '• **Parpadeo**: Frecuencia de actualización <60Hz\n' +
                '• **Brillo**: Contraste excesivo entre elementos\n' +
                '• **Tamaño**: Textos pequeños forzando la vista\n' +
                '• **Color**: Contraste bajo o colores vibrantes\n' +
                '• **Tiempo**: Exposición prolongada sin descansos'
              },
              { name: '📏 Principios de legibilidad', value: 
                '• **Tamaño**: Mínimo 16px para cuerpo de texto\n' +
                '• **Interlineado**: 1.5x el tamaño de fuente\n' +
                '• **Contraste**: Relación >4.5:1 (WCAG)\n' +
                '• **Longitud línea**: 45-75 caracteres (Google Material)\n' +
                '• **Familias tipográficas**: Sans-serif para digital'
              },
              { name: '📊 Patrones de lectura', value: 
                '• **F-pattern**: Escaneo en forma de F (contenido denso)\n' +
                '• **Z-pattern**: Escaneo en Z (contenido visual)\n' +
                '• **Gutenberg diagram**: Zonas de atención en la página'
              },
              { name: '🖥️ Adaptaciones por dispositivo', value: 
                '• **Desktop**: Distancia de 50-70cm, resolución alta\n' +
                '• **Tablet**: Distancia 30-50cm, tamaño de texto adaptativo\n' +
                '• **Móvil**: Distancia 15-30cm, fuentes más grandes'
              },
              { name: '📱 Ejemplo de buenas prácticas', value: 
                '• Apple iOS: Modo oscuro reduce fatiga visual\n' +
                '• Figma: Modo de contraste alto\n' +
                '• Medium: Longitud de línea controlada'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "tecnologias interfaces"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/visual-ergonomics.png')
        ]
      };
    }
  },

  U3_tema4: {
    patterns: ['tecnologias interfaces', 'implementar interfaz', 'herramientas'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('💻 Tecnologías para implementar una interfaz')
            .setDescription('Herramientas y tecnologías para crear interfaces digitales.')
            .addFields(
              { name: '🔹 Lenguajes base', value: 
                '• **HTML**: Estructura y contenido\n' +
                '• **CSS**: Estilos y presentación\n' +
                '• **JavaScript**: Comportamiento e interactividad'
              },
              { name: '🖥️ Herramientas de desarrollo', value: 
                '• **Editores/IDEs**: VS Code, WebStorm, Sublime\n' +
                '• **Control de versiones**: Git, GitHub, GitLab\n' +
                '• **Package managers**: npm, yarn, bower'
              },
              { name: '🎨 Herramientas de diseño', value: 
                '• **UI/UX**: Figma, Adobe XD, Sketch\n' +
                '• **Prototipado**: InVision, ProtoPie, Framer\n' +
                '• **Assets**: Adobe Illustrator, Photoshop'
              },
              { name: '📱 Frameworks y librerías', value: 
                '• **UI Frameworks**: React, Vue, Angular\n' +
                '• **CSS Frameworks**: Bootstrap, Material UI, Tailwind\n' +
                '• **Testing**: Jest, Cypress, Selenium'
              },
              { name: '🌐 Entorno de desarrollo', value: 
                '• **Local**: Node.js, XAMPP, Docker\n' +
                '• **En la nube**: CodeSandbox, StackBlitz, Gitpod'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "arquitectura web"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/web-technologies.png')
        ]
      };
    }
  },

  U3_tema5: {
    patterns: ['arquitectura web', 'estructura pagina', 'html basico'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🌐 Arquitectura básica de una página web')
            .setDescription('Componentes fundamentales que estructuran un sitio web.')
            .addFields(
              { name: '📝 Estructura HTML básica', value: 
                '```html\n' +
                '<!DOCTYPE html>\n' +
                '<html lang="es">\n' +
                '  <head>\n' +
                '    <meta charset="UTF-8">\n' +
                '    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
                '    <title>Título de la página</title>\n' +
                '    <link rel="stylesheet" href="styles.css">\n' +
                '  </head>\n' +
                '  <body>\n' +
                '    <header>\n' +
                '      <nav>Menú de navegación</nav>\n' +
                '    </header>\n' +
                '    <main>\n' +
                '      <section>Contenido principal</section>\n' +
                '    </main>\n' +
                '    <footer>Pie de página</footer>\n' +
                '    <script src="script.js"></script>\n' +
                '  </body>\n' +
                '</html>'
              },
              { name: '🧩 Componentes semánticos', value: 
                '• **<header>**: Encabezado con logo, nav\n' +
                '• **<nav>**: Menú de navegación\n' +
                '• **<main>**: Contenido principal\n' +
                '• **<section>**: Grupo temático de contenido\n' +
                '• **<article>**: Contenido independiente\n' +
                '• **<aside>**: Contenido secundario relacionado\n' +
                '• **<footer>**: Pie de página con info de contacto'
              },
              { name: '🖥️ Estructura de archivos', value: 
                '• **HTML**: index.html, about.html, contact.html\n' +
                '• **CSS**: styles.css, mobile.css\n' +
                '• **JS**: script.js, utils.js\n' +
                '• **Assets**: /images, /fonts, /videos'
              },
              { name: '📊 Modelo de capas', value: 
                '• **Estructura (HTML)**:骨架\n' +
                '• **Presentacion (CSS)**: Apariencia\n' +
                '• **Comportamiento (JavaScript)**: Interactividad'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "backend frontend"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/web-architecture-diagram.png')
        ]
      };
    }
  },

  U3_tema6: {
    patterns: ['backend', 'frontend', 'full stack'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🖥️ Backend, frontend, full stack')
            .setDescription('Roles y especializaciones en el desarrollo web.')
            .addFields(
              { name: '💻 Frontend (Client-side)', value: 
                '• **Definición**: Todo lo que el usuario ve e interactúa\n' +
                '• **Tecnologías**: HTML, CSS, JavaScript, React, Vue\n' +
                '• **Responsabilidades**:\n' +
                '  - UI/UX implementación\n' +
                '  - Validación de formularios\n' +
                '  - Optimización de rendimiento\n' +
                '  - Interactividad'
              },
              { name: '🖧 Backend (Server-side)', value: 
                '• **Definición**: Lógica del servidor y base de datos\n' +
                '• **Tecnologías**: Node.js, Python, PHP, Ruby, Java\n' +
                '• **Responsabilidades**:\n' +
                '  - APIs y endpoints\n' +
                '  - Autenticación y autorización\n' +
  '  - Procesamiento de datos\n' +
                '  - Almacenamiento en BBDD'
              },
              { name: '🔄 Full Stack', value: 
                '• **Definición**: Conocimiento de ambas capas\n' +
                '• **Stack completo**: Frontend + Backend + DevOps\n' +
                '• **Tecnologías**: MERN (Mongo, Express, React, Node)\n' +
                '• **Roles**:Arquitectos de software, Tech leads'
              },
              { name: '📊 Comparativa de mercado', value: 
                '• **Frontend**: 45% de ofertas de desarrollo web\n' +
                '• **Backend**: 35% de ofertas\n' +
                '• **Full Stack**: 20% de ofertas (pero en crecimiento)\n' +
                '• **Salida**: Full Stack +20% de salario vs especializado'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "css"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/frontend-backend.png')
        ]
      };
    }
  },

  U3_tema7: {
    patterns: ['css', 'hojas estilo', 'estilos'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('🔹 CSS')
            .setDescription('Cascading Style Sheets - El lenguaje para dar estilo a la web.')
            .addFields(
              { name: '📚 Conceptos básicos', value: 
                '• **Regla CSS**: Selector + Declaración\n' +
                '• **Selector**: Elemento a estilizar (ej: p, .clase, #id)\n' +
                '• **Propiedades**: Atributos a modificar (ej: color, font-size)\n' +
                '• **Valores**: Asignaciones a propiedades (ej: red, 16px)'
              },
              { name: '📏 Box Model', value: 
                '• **Content**: Area del contenido\n' +
                '• **Padding**: Espacio interior\n' +
                '• **Border**: Línea de contorno\n' +
                '• **Margin**: Espacio exterior\n' +
                '• **Fórmula**: Total = content + padding + border + margin'
              },
              { name: '🔳 Técnicas de layout', value: 
                '• **Float**: Posicionamiento tradicional (obsoleto)\n' +
                '• **Flexbox**: Layout unidimensional (filas/columnas)\n' +
                '• **Grid**: Layout bidimensional (sistema de cuadrícula)\n' +
                '• **Position**: Estático, Relativo, Absoluto, Fijo, Sticky'
              },
              { name: '📱 Responsive design', value: 
                '• **Media queries**: @media (max-width: 768px)\n' +
                '• **Unidades relativas**: %, em, rem, vh, vw\n' +
                '• **Mobile-first**: Empezar con mobile y escalar'
              },
              { name: '🔧 Preprocesadores', value: 
                '• **Sass/SCSS**: Variables, mixins, nesting\n' +
                '• **Less**: Similar a Sass, sintaxis CSS-like\n' +
                '• **PostCSS**: Plugins para transformación CSS'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "frameworks"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/css-box-model.png')
        ]
      };
    }
  },

  U3_tema8: {
    patterns: ['frameworks', 'librerias', 'react', 'angular'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('📦 Frameworks')
            .setDescription('Estructuras que simplifican el desarrollo de interfaces y aplicaciones.')
            .addFields(
              { name: '🌐 Frameworks UI (Frontend)', value: 
                '• **React**: Biblioteca de Facebook, basado en componentes\n' +
                '• **Vue.js**: Progresivo, enfoque en la vista\n' +
                '• **Angular**: Completo, opinionado, de Google\n' +
                '• **Svelte**: Compila a JS eficiente, sin virtual DOM'
              },
              { name: '🎨 Frameworks CSS', value: 
                '• **Bootstrap**: Grid system + componentes preestilizados\n' +
                '• **Material UI**: Implementación de Material Design\n' +
                '• **Tailwind**: Utility-first, clases predefinidas\n' +
                '• **Foundation**: Alternativa a Bootstrap'
              },
              { name: '✅ Beneficios', value: 
                '• Aceleran el desarrollo\n' +
                '• Proporcionan componentes predefinidos\n' +
                '• Mejoran la mantenibilidad\n' +
                '• Facilitan la consistencia'
              },
              { name: '❌ Desventajas', value: 
                '• Curva de aprendizaje\n' +
                '• Sobrecarga de código\n' +
                '• Actualizaciones y compatibilidad\n' +
                '• Restricciones de personalización'
              },
              { name: '🔍 Cómo elegir', value: 
                '• Tamaño del proyecto\n' +
                '• Equipo y experiencia\n' +
                '• Ecosistema y soporte\n' +
                '• Rendimiento requerido'
              }
            )
            .setFooter({ text: '➡️ @DesAIgn Sensei "rendimiento web"\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/web-frameworks.png')
        ]
      };
    }
  },

  U3_tema9: {
    patterns: ['rendimiento web', 'velocidad', 'optimizacion'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
            .setTitle('⚡ Rendimiento web')
            .setDescription('Optimización de velocidad y eficiencia en sitios y aplicaciones web.')
            .addFields(
              { name: '📊 Core Web Vitals (Google)', value: 
                '• **LCP**: Largest Contentful Paint (<2.5s)\n' +
                '• **FID**: First Input Delay (<100ms)\n' +
                '• **CLS**: Cumulative Layout Shift (<0.1)'
              },
              { name: '🚀 Optimización de carga', value: 
                '• **Minificación**: Reducir tamaño de archivos\n' +
                '• **Bundle splitting**: Dividir código en chunks\n' +
                '• **CDN**: Servir desde servidores cercanos\n' +
                '• **Lazy loading**: Cargar contenido bajo demanda'
              },
              { name: '🎨 Optimización de renderizado', value: 
                '• **Critical CSS**: Estilos para la primera pintura\n' +
                '• **Will-change**: Propiedades CSS para aceleración\n' +
                '• **GPU acceleration**: Transformaciones en GPU\n' +
                '• **Avoid reflows**: Minimizar recalculos de layout'
              },
              { name: '💾 Caché y almacenamiento', value: 
                '• **HTTP cache**: Headers Cache-Control\n' +
                '• **Service Workers**: Cache API para PWA\n' +
                '• **LocalStorage/SessionStorage**: Almacenar datos cliente'
              },
              { name: '🖼️ Optimización de imágenes', value: 
                '• **Formatos modernos**: WebP, AVIF\n' +
                '• **Compresión**: Sin pérdida vs. con pérdida\n' +
                '• **Responsive images**: <picture> + srcset\n' +
                '• **Lazy loading**: Loading="lazy"'
              },
              { name: '📈 Herramientas de medición', value: 
                '• **Lighthouse**: Auditoría integral\n' +
                '• **WebPageTest**: Pruebas desde diferentes localizaciones\n' +
                '• **Chrome DevTools**: Performance tab'
              }
            )
            .setFooter({ text: '✅ Has completado la Unidad 3!\n⬅️ @DesAIgn Sensei Unidad 3 \n⬅️⬅️@DesAIgn Sensei Temario' })
            .setColor('#6A8E7F')
            .setImage('https://example.com/web-performance.png')
        ]
      };
    }
  }
};