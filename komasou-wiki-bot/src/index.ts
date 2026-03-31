import { Client, Events, GatewayIntentBits, Interaction } from "discord.js";
import * as dotenv from "dotenv";
import * as wikiCommand from "./commands/wiki";
import { startNotifier } from "./notifier";

dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

// スラッシュコマンドの処理
client.on(Events.InteractionCreate, async (interaction: Interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "wiki") {
    await wikiCommand.execute(interaction);
  }
});

// 起動時
client.once(Events.ClientReady, (c) => {
  console.log(`✅ ${c.user.tag} としてログインしました`);
  startNotifier(client);
});

client.login(process.env.DISCORD_BOT_TOKEN);
