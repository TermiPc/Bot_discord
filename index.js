require('dotenv').config();
const { Client, GatewayIntentBits, Events } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (c) => {
  console.log(`✅ Bot conectado como ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'info-server') {
    await interaction.reply(
      `📡 **Info del servidor**\n` +
      `Version: 1.21.7\n` +
      `Ip: any.aternos.me\n` +
      `Port: 2736\n` +
      `Mods: none`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
