const { Client, GatewayIntentBits, Collection } = require('discord.js');

// Importar los módulos de intents
const ejemplo = require('./intent-ejemplo.js');
const globalIntents = require('./intent-globals.js');
const temarioIntents = require('./intent-temario.js');
const prototipadoIntents = require('./intent-prototipado.js');
const unidad1Intents = require('./intent-U1.js');
const unidad2Intents = require('./intent-U2.js');
const unidad3Intents = require('./intent-U3.js');
const unidad4Intents = require('./intent-U4.js');
const unidad5Intents = require('./intent-U5.js');
const unidad6Intents = require('./intent-U6.js');
const unidad7Intents = require('./intent-U7.js');
const prototipado1Intents = require('./intent-P1.js');
const prototipado2Intents = require('./intent-P2.js');
const prototipado3Intents = require('./intent-P3.js');
const prototipado4Intents = require('./intent-P4.js');
const prototipado5Intents = require('./intent-P5.js');
const prototipado6Intents = require('./intent-P6.js');
const prototipado7Intents = require('./intent-P7.js');
const prototipado8Intents = require('./intent-P8.js');
const prototipado9Intents = require('./intent-P9.js');
const prototipado10Intents = require('./intent-P10.js');
const prototipado11Intents = require('./intent-P11.js');
const prototipado12Intents = require('./intent-P12.js');
const prototipado13Intents = require('./intent-P13.js');
const prototipado14Intents = require('./intent-P14.js');
const prototipado15Intents = require('./intent-P15.js');
const { handleInteraction } = require('./manejador-interaccion.js');

// Estructura de unidades con sus intents
const intentsData = {
  units: [
    {
      unit_number: 0,
      unit_name: "Intents_Globales_y_Temario",
      intents: [
        ...Object.entries(globalIntents).map(([tag, data]) => ({
          tag,
          patterns: data.patterns,
          response: data.response()
        })),
        ...Object.entries(temarioIntents).map(([tag, data]) => ({
          tag,
          patterns: data.patterns,
          response: data.response()
        })),
        ...Object.entries(prototipadoIntents).map(([tag, data]) => ({
          tag,
          patterns: data.patterns,
          response: data.response()
        })),
        ...Object.entries(ejemplo).map(([tag, data]) => ({
          tag,
          patterns: data.patterns,
          response: data.response()
        }))
      ]
    },
    {
      unit_number: 1,
      unit_name: "Introducción a IHC",
      intents: Object.entries(unidad1Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 2,
      unit_name: "Principios y guías de diseño",
      intents: Object.entries(unidad2Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 3,
      unit_name: "Interfaces para la web",
      intents: Object.entries(unidad3Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 4,
      unit_name: "Usabilidad",
      intents: Object.entries(unidad4Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 5,
      unit_name: "Diseño centrado en el usuario",
      intents: Object.entries(unidad5Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 6,
      unit_name: "Tendencias en IHC",
      intents: Object.entries(unidad6Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 7,
      unit_name: "Evaluación de interfaces",
      intents: Object.entries(unidad7Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 8,
      unit_name: "Composición",
      intents: Object.entries(prototipado1Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 9,
      unit_name: "Visualización de información",
      intents: Object.entries(prototipado2Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 10,
      unit_name: "Control y Confirmación",
      intents: Object.entries(prototipado3Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 11,
      unit_name: "Mostrar más información",
      intents: Object.entries(prototipado4Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 12,
      unit_name: "Lateral Access",
      intents: Object.entries(prototipado5Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 13,
      unit_name: "Navegar en detalle",
      intents: Object.entries(prototipado6Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 14,
      unit_name: "Etiquetas e indicadores",
      intents: Object.entries(prototipado7Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 15,
      unit_name: "Gestión controlada de información",
      intents: Object.entries(prototipado8Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 16,
      unit_name: "Ingreso de texto y caracteres",
      intents: Object.entries(prototipado9Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 17,
      unit_name: "Controles interactivos",
      intents: Object.entries(prototipado10Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 18,
      unit_name: "Entrada y selección",
      intents: Object.entries(prototipado11Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 19,
      unit_name: "Audio y vibración",
      intents: Object.entries(prototipado12Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 20,
      unit_name: "Pantallas, Luces y Censores",
      intents: Object.entries(prototipado13Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 21,
      unit_name: "Sketching",
      intents: Object.entries(prototipado14Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    },
    {
      unit_number: 22,
      unit_name: "Grayscale",
      intents: Object.entries(prototipado15Intents).map(([tag, data]) => ({
        tag,
        patterns: data.patterns,
        response: data.response()
      }))
    }
  ]
};

require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.on('ready', () => {
  console.log(`✅ ${client.user.tag} is online!`); //If DesAIgn Sensei WORKS on discord !!
});

// --- CONTEXTO POR CANAL ---
const channelContexts = new Map(); // channelId -> { contextUnit, lastActive }
const CONTEXT_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutos

function getUnitByNameOrPattern(text) {
  text = text.toLowerCase();
  for (const unit of intentsData.units) {
    if (unit.unit_name.toLowerCase() === text) return unit;
    if (text.includes(unit.unit_name.toLowerCase())) return unit;
    if (unit.intents.some(intent => intent.patterns.some(p => text.includes(p.toLowerCase())))) return unit;
  }
  return null;
}

function getChannelContext(channelId) {
  const ctx = channelContexts.get(channelId);
  if (!ctx) return null;
  if (Date.now() - ctx.lastActive > CONTEXT_TIMEOUT_MS) {
    channelContexts.delete(channelId);
    return null;
  }
  return ctx;
}

function setChannelContext(channelId, contextUnit) {
  channelContexts.set(channelId, { contextUnit, lastActive: Date.now() });
}

function updateChannelActivity(channelId) {
  const ctx = channelContexts.get(channelId);
  if (ctx) ctx.lastActive = Date.now();
}

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const mention = `<@${client.user.id}>`;
  const mentionNick = `<@!${client.user.id}>`; // si el bot tiene apodo en el servidor
  
  // Obtener los roles del bot en el servidor
  const botMember = message.guild ? await message.guild.members.fetch(client.user.id) : null;
  const botRoles = botMember ? botMember.roles.cache : null;
  
  // Verificar si el mensaje menciona al bot directamente
  let isBotMentioned = message.content.startsWith(mention) || message.content.startsWith(mentionNick);
  
  // Verificar si el mensaje menciona algún rol del bot
  let isRoleMentioned = false;
  if (botRoles && message.mentions.roles.size > 0) {
    isRoleMentioned = message.mentions.roles.some(role => botRoles.has(role.id));
  }

  if (!isBotMentioned && !isRoleMentioned) {
    return;
  }

  const channelId = message.channel.id;
  let userMessage = message.content;
  
  // Limpiar menciones del bot y sus roles del mensaje
  userMessage = userMessage
    .replace(mention, '')
    .replace(mentionNick, '')
    .trim();
    
  // Limpiar menciones de roles del bot
  if (botRoles && message.mentions.roles.size > 0) {
    message.mentions.roles.forEach(role => {
      if (botRoles.has(role.id)) {
        userMessage = userMessage.replace(`<@&${role.id}>`, '').trim();
      }
    });
  }
  
  userMessage = userMessage.toLowerCase();

  // --- GESTIÓN DE CONTEXTO POR CANAL ---
  let context = getChannelContext(channelId);
  let contextUnit = context ? context.contextUnit : null;

  // --- VERIFICAR SI EL MENSAJE ESTÁ VACÍO (SOLO MENCIÓN) ---
  if (!userMessage || userMessage.trim() === '') {
    // Si solo se menciona al bot sin ningún intent, responder con main_menu
    const mainMenuResponse = globalIntents.main_menu.response();
    message.reply(mainMenuResponse);
    return;
  }

  // Detectar si el usuario menciona una unidad nueva
  const detectedUnit = getUnitByNameOrPattern(userMessage);
  if (detectedUnit && (!contextUnit || contextUnit.unit_number !== detectedUnit.unit_number)) {
    contextUnit = detectedUnit;
    setChannelContext(channelId, contextUnit);
  } else if (contextUnit) {
    updateChannelActivity(channelId);
  }

  // --- PRIORIZAR BÚSQUEDA DE INTENTS ---
  let matchedIntent = null;
  if (contextUnit) {
    matchedIntent = contextUnit.intents.find(intent => intent.patterns.some(p => userMessage === p.toLowerCase()));
  }
  if (!matchedIntent) {
    for (const unit of intentsData.units) {
      matchedIntent = unit.intents.find(intent => intent.patterns.some(p => userMessage === p.toLowerCase()));
      if (matchedIntent) break;
    }
  }
  if (!matchedIntent && contextUnit) {
    matchedIntent = contextUnit.intents.find(intent => intent.patterns.some(p => userMessage.includes(p.toLowerCase())));
  }
  if (!matchedIntent) {
    for (const unit of intentsData.units) {
      matchedIntent = unit.intents.find(intent => intent.patterns.some(p => userMessage.includes(p.toLowerCase())));
      if (matchedIntent) break;
    }
  }
  const response = matchedIntent ? matchedIntent.response : globalIntents.unknown.response();
  message.reply(response);
});

// Error handling for Discord client
client.on('error', error => {
  console.error('Discord client error:', error);
});


// Error handling for Discord client
client.on('error', error => {
  console.error('Discord client error:', error);
});

// El listener de interacciones de manejador-interaccion.js
client.on('interactionCreate', async (interaction) => {
  handleInteraction(interaction);
});

// Login with error handling
client.login(process.env.DISCORD_TOKEN)
.catch(error => {
  console.error('Failed to login:', error);
  process.exit(1);
});