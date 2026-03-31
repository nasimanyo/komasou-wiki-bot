import { REST, Routes } from "discord.js";
import * as dotenv from "dotenv";
import * as wiki from "./commands/wiki";

dotenv.config();

const commands = [wiki.data.toJSON()];

const rest = new REST().setToken(process.env.DISCORD_BOT_TOKEN!);

(async () => {
  console.log("スラッシュコマンドを登録中...");

  await rest.put(
    Routes.applicationGuildCommands(
      process.env.DISCORD_CLIENT_ID!,
      process.env.DISCORD_GUILD_ID!
    ),
    { body: commands }
  );

  console.log("✅ スラッシュコマンドの登録が完了しました！");
})();
