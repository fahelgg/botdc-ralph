require("dotenv").config();

console.log("Iniciando bot...");
console.log("TOKEN existe?", !!process.env.DISCORD_TOKEN);
console.log("CLIENT_ID existe?", !!process.env.CLIENT_ID);
console.log("GUILD_ID existe?", !!process.env.GUILD_ID);

const { Client, GatewayIntentBits, Events } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Bot online como ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("Pong!");
  }

  if (interaction.commandName === "oi") {
    await interaction.reply(`Oi, ${interaction.user.username}!`);
  }

  if (interaction.commandName === "saldo") {
    const valor = interaction.options.getNumber("valor");
    await interaction.reply(`Saldo informado: R$ ${valor.toFixed(2)}`);
  }
});

client.login(process.env.DISCORD_TOKEN).catch((error) => {
  console.error("Erro ao logar no bot:");
  console.error(error);
});
