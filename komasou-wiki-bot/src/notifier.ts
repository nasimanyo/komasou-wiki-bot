import { Client, EmbedBuilder, TextChannel } from "discord.js";
import { supabase } from "./supabase";

export function startNotifier(client: Client) {
  const channelId = process.env.DISCORD_NOTIFY_CHANNEL_ID!;
  const baseUrl = process.env.WIKI_BASE_URL!;

  console.log("📡 新着記事通知を開始します...");

  supabase
    .channel("articles-insert")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "articles",
        filter: "published=eq.true",
      },
      async (payload) => {
        const article = payload.new as {
          id: string;
          title: string;
          slug: string;
          description?: string;
          author_id?: string;
        };

        console.log(`📄 新着記事検出: ${article.title}`);

        const channel = client.channels.cache.get(channelId) as
          | TextChannel
          | undefined;

        if (!channel) {
          console.error(`チャンネルが見つかりません: ${channelId}`);
          return;
        }

        const embed = new EmbedBuilder()
          .setColor(0x57f287)
          .setTitle(`📝 新着記事：${article.title}`)
          .setDescription(article.description ?? "新しい記事が投稿されました！")
          .setURL(`${baseUrl}/articles/${article.slug}`)
          .setFooter({ text: "コマ相Wiki" })
          .setTimestamp();

        await channel.send({
          content: "📢 新しい記事が投稿されました！",
          embeds: [embed],
        });
      }
    )
    .subscribe((status) => {
      console.log(`Realtime status: ${status}`);
    });
}
