const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = process.env.TOKEN;
const SUGGESTION_CHANNEL = "1468393134026133759";

client.on("clientReady", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {

  if (message.author.bot) return;

  if (message.channel.id === SUGGESTION_CHANNEL) {
    try {
      await message.react("✅");
      await message.react("❌");
    } catch (error) {
      console.error("Reaction failed:", error);
    }
  }

});

client.login(TOKEN);