// intents/global.js
const { EmbedBuilder} = require('discord.js');
module.exports = {
  main_menu: {
    patterns: [
      "hello", "hi", "good morning", "hey",
      "menú principal", "inicio", "start", "comenzar", "main menu", "menú",
      "saludos", "buenas", "qué tal", "hola bot", "menú de opciones", "menu",
      "opciones", "principal", "volver al inicio", "empezar de nuevo", 
      "hola", "reiniciar", "reiniciar conversación", "hola desaign sensei", 
      "hola sensei", "hola sensei design", "activate", "activar", "activado",
      "activada", "activar bot", "activar bot design", "activar bot design sensei", "sensei"
    ],
    response: () => ({
      embeds: [
        new EmbedBuilder()
        .setAuthor({
          name: 'DesAIgn Sensei:'
        })
        .setTitle('🎨 ¡Bienvenido al universo de DesAIgn Sensei!')
        .setThumbnail('https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png') // Imagen pequeña a la derecha
        .setDescription(
          `Soy **DesAIgn Sensei**, tu compañero de IA especializado en el mundo del diseño de interfaces gráficas.\n\n` +
          `Estoy aquí para ayudarte a:\n` +
          `• Explorar conceptos clave de **UI y UX**.\n` +
          `• Descubrir buenas prácticas de diseño.\n` +
          `• Recibir consejos para tus prototipos.\n\n` +
          `¿Por dónde quieres empezar?\n\n`
        )
        .addFields(
          { name: 'Para ir el menú del temario oficial:', value: '@DesAIgn Sensei `Temario`', inline: false},
          { name: 'Para ir al menú especial de prototipado:', value: '@DesAIgn Sensei `Prototipado`', inline: false }
        )
        .setFooter({
          text: 'DesAIgn Sensei • Tu mentor en diseño UI ✨',
          iconURL: 'https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png'
        })
        .setColor('#2EBF78') // color verdesito latigo
      ]
    })
  },

  unknown: {
    patterns: [],
    response: () => ({
      embeds: [
        new EmbedBuilder()
          .setAuthor({
            name: 'DesAIgn Sensei: 🚨',
            iconURL: 'https://res.cloudinary.com/deipr2ev2/image/upload/v1750122020/pngwing.com_60_cxnozn.png'
          })
          .setTitle('🤔 No entendí tu mensaje...')
          .setThumbnail('https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png') // Imagen pequeña a la derecha
          .setDescription(
            `He recibido tu mensaje, pero no puedo procesarlo correctamente. Es posible que haya un error de escritura o que la solicitud esté fuera de mi alcance actual.\n\n` +
            `Aquí tienes algunas ideas para empezar:`
          )
          .addFields(
            { name: 'Para el menú principal:', value: '@DesAIgn Sensei `Menú`', inline: false },
            { name: 'Para ir el menú del temario oficial:', value: '@DesAIgn Sensei `Temario`', inline: false},
            { name: 'Para ir al menú especial de prototipado:', value: '@DesAIgn Sensei `Prototipado`', inline: false }
          )
          .setFooter({
            text: 'DesAIgn Sensei • Diseña con intención ✨',
            iconURL: 'https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png'
          })
          .setColor('#8A0B1B') // rojo gaga
      ]
    })
  },

  help: {
    patterns: [
      "help", "ayuda", "comandos", "qué puedo hacer", "necesito ayuda", 
      "dudas", "soporte", "asistencia", "ayúdame", "ayudame", "ayura"
    ],
    response: () => ({
      embeds: [
        new EmbedBuilder()
          .setAuthor({
            name: 'DesAIgn Sensei: PESDITE AYUDA',
          })
          .setTitle('🧭 Centro de ayuda')
          .setThumbnail('https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png') // Imagen pequeña a la derecha
          .setDescription(
            `¡Hola! 👋 ¿No sabes por dónde empezar?\nAquí tienes una lista de comandos útiles para conversar conmigo. Recuerda que todos deben comenzar con **una mención al bot**, así:\n\n` +
            `> **@DesAIgn Sensei comando**\n\n`
          )
          .addFields(
            { name: '🔹 Menú principal', value: '@DesAIgn Sensei `menú`', inline: false },
            { name: '🔹 Temario completo', value: '@DesAIgn Sensei `temario`', inline: false },
            { name: '🔹 Consejos de prototipado UI', value: '@DesAIgn Sensei `prototipado`', inline: false },
            { name: '🔹 Ayuda de comandos', value: '@DesAIgn Sensei `help`', inline: false },
            { name: '🔹 Despedir al bot', value: '@DesAIgn Sensei `bye` 😢', inline: false }
          )
          .setFooter({
            text: 'DesAIgn Sensei • Diseña con intención ✨',
            iconURL: 'https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png'
          })
          .setColor('#00b894') // verde menta moderno
      ]
    })
  },

  bye: {
    patterns: [
      "bye", "goodbye", "adiós", "hasta luego", "nos vemos", 
      "chao", "salir", "despedida", "finalizar", "terminar conversación",
      "hasta pronto", "gracias y adiós", "eso es todo", "ya me voy"
    ],
    response: () => ({
      embeds: [
          new EmbedBuilder()
          .setAuthor({
            name: 'DesAIgn Sensei:'
          })
          .setThumbnail('https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png') // Imagen pequeña a la derecha
          .setTitle('👋 ¡Hasta pronto, diseñador!"')
          .setDescription("Ha sido un placer ayudarte con tus proyectos de UI/UX")
          .setColor('#23272A')  // Turquesa vibrante
          .addFields (
            {
              name: "📌 Recordatorio",
              value: "Vuelve cuando necesites:\n• Inspiración creativa\n• Críticas de proyectos\n• Consejos de usabilidad"
            },
            {
              name: "🚀 Tu próximo paso",
              value: "¡Implementa lo aprendido y comparte tus avances!"
            }
          )
          .setFooter({
            text: 'Hasta luego, pequeño prendiz.',
            iconURL: 'https://res.cloudinary.com/deipr2ev2/image/upload/v1750106133/retouch_1749286664446_4_hsllpb.png'
          })
      ],
      components: [{
          type: 1,
          components: [
            {
              type: 2,
              label: "Documentación oficial de CSS",
              style: 5,
              url: "https://developer.mozilla.org/es/docs/Web/CSS",
              emoji: "📚"
            },
            {
              type: 2,
              label: "Recursos gratis",
              style: 5,
              url: "https://www.figma.com/community",
              emoji: "🎨"
            }
          ]
        }
      ]
    })
  }
}
