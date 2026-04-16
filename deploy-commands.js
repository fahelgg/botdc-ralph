require("dotenv").config();

const { REST, Routes, SlashCommandBuilder } = require("discord.js");

console.log("Iniciando deploy...");
console.log("TOKEN existe?", !!process.env.DISCORD_TOKEN);
console.log("CLIENT_ID existe?", !!process.env.CLIENT_ID);
console.log("GUILD_ID existe?", !!process.env.GUILD_ID);

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Responde com Pong!"),

  new SlashCommandBuilder().setName("oi").setDescription("O bot te dá um oi"),

  new SlashCommandBuilder()
    .setName("saldo")
    .setDescription("Mostra um saldo simples")
    .addNumberOption((option) =>
      option
        .setName("valor")
        .setDescription("Valor do saldo")
        .setRequired(true),
    ),
].map((command) => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("Registrando comandos...");
    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID,
      ),
      { body: commands },
    );
    console.log("Comandos registrados com sucesso.");
  } catch (error) {
    console.error("Erro no deploy:");
    console.error(error);
  }
})();
