require('dotenv').config();
const { REST, Routes } = require('discord.js');

const commands = [
  {
    name: 'info-server',
    description: 'Muestra información del servidor Minecraft',
  },
  // aquí podrás añadir más comandos en el futuro
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('⏫ Registrando comandos en el servidor...');
    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands },
    );
    console.log('✅ Comandos registrados correctamente.');
  } catch (err) {
    console.error(err);
  }
})();
