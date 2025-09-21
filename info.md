# Chatbot Asesor AI de UI/UX y Accesibilidad

**Objetivo:**  
Desarrollar un chatbot basado en intents que recomiende buenas prácticas de diseño UI/UX y accesibilidad, alineado con el temario oficial de la UNAM, para apoyar en la creación de prototipos de baja fidelidad.


# DesAIgn Sensei: Chatbot de Asesoría en Prototipado de Interfaces para Discord

DesAIgn Sensei es un chatbot educativo para Discord, desarrollado en JavaScript con Node.js y Discord.js. Un chatbot basado en intents que recomiende buenas prácticas de diseño UI/UX y accesibilidad, alineado con el temario oficial de la UNAM, su objetivo es asistir a estudiantes y docentes en cursos universitarios de diseño de interfaces gráficas, brindando asesoría, recursos y guía sobre prototipado, mejores prácticas de UI/UX.

## Tecnologías utilizadas
- **Node.js** (runtime)
- **Discord.js** (API para bots de Discord)
- **JavaScript** (ES6+)



## Capturas de pantalla


## Instalación
1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/CarlosCruzRangel/Titulacion-Smart-UI-Tools.git
   cd Titulacion-Smart-UI-Tools/SOLUCION1
   ```
2. **Instala las dependencias:**
   ```bash
   npm install
   ```
3. **Configura el archivo `.env`:**
   - Crea un archivo `.env` en la carpeta `SOLUCION1` con tu token de bot de Discord:
     ```env
     DISCORD_TOKEN=tu_token_aqui
     ```
4. **Inicia el bot:**
   ```bash
   node index.js
   ```

## Guía de uso
- Invita al chatbot usando este enlace: [Invitar al bot a tu servidor](https://discord.com/oauth2/authorize?client_id=1357488976050524392)
- Invita el bot a tu servidor de Discord con los permisos adecuados.
- Escribe mensajes con la mencion del bot al comienzo de cada mensaje.
- Usa el comando `@DesAIgn Sensei hola` para iniciar una conversación.
- Usa los menús desplegables y botones para navegar entre temas y unidades.
- Ejemplo de interacción:
  - `@DesAIgn Sensei Unidad 2` → Despliega menú de temas de la Unidad 2.
  - Selecciona "Usabilidad" en el menú → El bot responde con el contenido del tema correspondiente.
  - `@DesAIgn Sensei Prototipado` → El bot comparte consejos prácticos.
  - `@DesAIgn Sensei bye` → El bot despide la conversación cordialmente.

## Flujo y funcionamiento del bot.
### Árbol de flujo de intents

```
└── Intents de Chatbot
    ├── Intents globales (en "intent-globals.js")
    │   ├── help (en "intent-globals.js")
    │   ├── unknown (en "intent-globals.js")
    │   ├── bye (en "intent-globals.js")
    │   └── main_menu (en "intent-globals.js")
    ├── Menú de unidades (en "intent-unidades.js")
    │   ├── Introducción a IHC (en "intent-U1.js")
    │   ├── Principios y guías de diseño (en "intent-U2.js")
    │   ├── Interfaces para la web (en "intent-U3.js")
    │   ├── Usabilidad (en "intent-U4.js")
    │   ├── Diseño centrado en el usuario (en "intent-U5.js")
    │   ├── Tendencias en IHC (en "intent-U6.js")
    │   └── Evaluación de interfaces (en "intent-U7.js")
    └── Menú de protipado (en "intent-prototipado.js")
    │    ├── Composisión (en "intent-P1.js")
    │    ├── Visualización de informacióno (en "intent-P2.js")
    │    ├── Control y Confirmación (en "intent-P3.js")
    │    ├── Mostrar más información (en "intent-P4.js")
    │    ├── Lateral Access (en "intent-P5.js")
    │    ├── Navegar en detalle (en "intent-P6.js")
    │    ├── Etiquetas e indicadores (en "intent-P7.js")
    │    ├── Gestión controlada de información (en "intent-P8.js")
    │    ├── Ingreso de texto y caracteres (en "intent-P9.js")
    │    ├── Controles interactivos (en "intent-P10.js")
    │    ├── Entrada y selección (en "intent-P11.js")
    │    ├── Audio y vibración (en "intent-P12.js")
    │    └── Pantallas, Luces y Censores (en "intent-13.js")
```

### Funcionamiento
1. El usuario envía un mensaje mencionando al chatbot, por ejemplo: `@DesAIgn Sensei hola`.
2. El bot detecta el intent correspondiente (por unidad, tema, tips, ayuda, etc.).
3. Si el intent tiene menú o botones, los despliega para navegación interactiva.
4. El usuario selecciona una opción y el bot responde con el contenido adecuado.
5. El contexto de la conversación se mantiene por canal y se reinicia tras 15 minutos de inactividad.

### Ejemplos de comandos y respuestas
- `@DesAIgn Sensei Unidad 1` → Menú de temas de la Unidad 1.
- `@DesAIgn Sensei Prototipado` → Índice de temas de prototipado.
- `@DesAIgn Sensei Ayuda` → Muestra las opciones y comandos disponibles.
- `@DesAIgn Sensei Adiós` → Mensaje de despedida.

## Notas de desarrollo y futuras mejoras
- Integrar más recursos multimedia (imágenes, gifs, enlaces).
- Mejorar el sistema de contexto para conversaciones más naturales.
- Añadir soporte para quizzes o ejercicios interactivos.

## Licencia
Este proyecto está bajo la licencia MIT.

---

¿Dudas, sugerencias o quieres colaborar? ¡Abre un issue o contacta al autor en GitHub!
