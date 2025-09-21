const { EmbedBuilder } = require('discord.js');

module.exports = {
  ejemplo_intent2: {
    patterns: ['ejemplo2'],
    response: () => {
      return {
        embeds: [
          new EmbedBuilder()
          .setColor('#0099ff') // Color de la barra lateral
          .setTitle('Título del Embed') // Título grande
          .setURL('https://discord.js.org/') // Hace el título clickeable
          .setAuthor({
            name: 'Nombre del autor',
            iconURL: 'https://i.imgur.com/AfFp7pu.png',
            url: 'https://discord.js.org'
          }) // Muestra un "autor" encima del título
          .setDescription('Esto es la descripción principal del mensaje.') // Texto principal
          .setThumbnail('https://i.imgur.com/AfFp7pu.png') // Imagen pequeña a la derecha
          .addFields(
            { name: 'Campo 1', value: 'Texto del campo 1', inline: false },
            { name: 'Campo 2', value: 'Texto del campo 2', inline: true },
            { name: 'Campo 3', value: 'Texto del campo 3', inline: true }
          ) // Puedes añadir varios campos con nombre/valor
          .setImage('https://i.imgur.com/AfFp7pu.png') // Imagen grande debajo del contenido
          .setTimestamp() // Muestra la hora actual al final
          .setFooter({ text: 'Texto del footer', iconURL: 'https://i.imgur.com/AfFp7pu.png' }) // Texto debajo del embed

        ]
      };
    }
  },
  ejemplo_intent1: {
    patterns: ["ejemplo1"],
    response: () => ({
      embeds: [
        new EmbedBuilder()
        // 1. METADATA BÁSICA
        .setTitle("Título del Embed (máx 256 caracteres)") 
        .setDescription(`Descripción principal (máx 4096 caracteres). Puedes usar:
        • **Markdown** (negritas, cursivas)
        • [Enlaces](https://discord.js.org)
        • Emojis 😊
        • Saltos de línea\n¡Y mucho más!`)
        .setURL("https://discord.js.org") // Convierte el título en enlace
        .setColor("#FF69B4") // Color de la barra lateral (hex, RGB o entero)

        // 2. AUTOR (cabecera superior)
        .setAuthor({
          name: "Nombre del Autor (máx 256 chars)",
          iconURL: "https://ejemplo.com/icono.png", // URL de imagen (32x32 px recomendado)
          url: "https://github.com/discordjs" // Enlace al hacer clic en el nombre
        })

        // 3. IMÁGENES
        .setThumbnail("https://ejemplo.com/miniatura.jpg") // Esquina superior derecha (128x128 px)
        .setImage("https://ejemplo.com/imagen-grande.png") // Imagen principal (ancho máximo 600px)

        // 4. CAMPOS (hasta 25 campos)
        .addFields(
          { name: "🔹 Campo Normal", value: "Valor del campo (máx 1024 chars)", inline: false },
          { name: "🔸 Campo en Línea 1", value: "Parece en fila", inline: true },
          { name: "🔸 Campo en Línea 2", value: "Misma fila si hay espacio", inline: true },
          { name: "🔹 Campo Vacío", value: "\u200B", inline: false } // Espaciador invisible
        )

        // 5. FOOTER (parte inferior)
        .setFooter({
          text: "Texto del footer (máx 2048 chars)",
          iconURL: "https://ejemplo.com/icono-footer.png"
        })

        // 6. MARCA DE TIEMPO
        .setTimestamp() // Fecha/hora actual (o pasar Date personalizado)
        // .setTimestamp(new Date("2025-01-01"))

        // 7. PROPIEDADES AVANZADAS
        // .setTitle("") // ¡Importante! No exceder límites de caracteres
 
      ]
    })
  }
}