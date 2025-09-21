const prototipadoIntents = require('./intent-prototipado.js');
const unidad1Intents = require('./intent-U1.js');
const unidad2Intents = require('./intent-U2.js');
const unidad3Intents = require('./intent-U3.js');
const unidad4Intents = require('./intent-U4.js');
const unidad5Intents = require('./intent-U5.js');
const unidad6Intents = require('./intent-U6.js');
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

// Mapeo de menús a sus respectivos intents
const MENU_INTENT_MAP = {
  'introU1_menu': unidad1Intents,
  'introU2_menu': unidad2Intents,
  'introU3_menu': unidad3Intents,
  'introU4_menu': unidad4Intents,
  'introU5_menu': unidad5Intents,
  'introU6_menu': unidad6Intents,
  'intro-prototipado1_menu': prototipado1Intents,
  'intro-prototipado2_menu': prototipado2Intents,
  'intro-prototipado3_menu': prototipado3Intents,
  'intro-prototipado4_menu': prototipado4Intents,
  'intro-prototipado5_menu': prototipado5Intents,
  'intro-prototipado6_menu': prototipado6Intents,
  'intro-prototipado7_menu': prototipado7Intents,
  'intro-prototipado8_menu': prototipado8Intents,
  'intro-prototipado9_menu': prototipado9Intents,
  'intro-prototipado10_menu': prototipado10Intents,
  'intro-prototipado11_menu': prototipado11Intents,
  'intro-prototipado12_menu': prototipado12Intents,
  'intro-prototipado13_menu': prototipado13Intents,
  'intro-prototipado14_menu': prototipado14Intents,
  'intro-prototipado15_menu': prototipado15Intents
};

// Esta función manejará todas las interacciones
const handleInteraction = async (interaction) => {
    
    // Manejador para botones
    if (interaction.isButton()) {
      if (interaction.customId === 'go_indice_prototipado') {
        const indicePrototipado = prototipadoIntents.indice_prototipado;
        if (indicePrototipado && typeof indicePrototipado.response === 'function') {
          const response = indicePrototipado.response();
          await interaction.reply(response);
        } else {
          await interaction.reply({ content: 'No se encontró el índice de prototipado.', ephemeral: true });
        }
      }
      // Aquí puedes agregar más lógica para otros botones si es necesario
      return; // Importante: termina la ejecución para no procesar como menú
    }
  
    // Manejador para menús desplegables
    if (interaction.isStringSelectMenu()) {
      const selectedValue = interaction.values[0];
      const intentModule = MENU_INTENT_MAP[interaction.customId];
      
      if (!intentModule) {
        await interaction.reply({ content: 'Menú no reconocido.', ephemeral: true });
        return;
      }

      const intent = intentModule[selectedValue];
      
      if (intent && typeof intent.response === 'function') {
        const response = intent.response();
        await interaction.reply(response);
      } else {
        await interaction.reply({ 
          content: 'No se encontró el tema seleccionado. Asegúrate de que la clave exista.', 
          ephemeral: true 
        });
      }
    }
  
};
  
// Exportamos la función para que index.js pueda usarla
module.exports = {
  handleInteraction
};