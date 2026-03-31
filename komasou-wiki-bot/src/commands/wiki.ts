import {
  ChatInputCommandInteraction,
  EmbedBuilder,
  SlashCommandBuilder,
} from "discord.js";
import { supabase } from "../supabase";

export const data = new SlashCommandBuilder()
  .setName("wiki")
  .setDescription("コマ相Wikiから記事を検索します")
  .addStringOption((option) =>
    option
      .setName("キーワード")
      .setDescription("検索したいキーワード")
      .setRequired(true)
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  const keyword = interaction.options.getString("キーワード", true);

  await interaction.deferReply();

  const { data: articles, error } = await supabase
    .from("articles")
    .select("id, title, slug, description, created_at")
    .or(`title.ilike.%${keyword}%,description.ilike.%${keyword}%`)
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(5);

  if (error || !articles || articles.length === 0) {
    await interaction.editReply({
      content: `🔍 **「${keyword}」** に一致する記事は見つかりませんでした。`,
    });
    return;
  }

  const baseUrl = process.env.WIKI_BASE_URL!;

  const embed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle(`🔍 「${keyword}」の検索結果`)
    .setDescription(`${articles.length}件の記事が見つかりました`)
    .addFields(
      articles.map((article) => ({
        name: article.title,
        value: [
          article.description
            ? `${article.description.slice(0, 60)}...`
            : "説明なし",
          `[記事を読む](${baseUrl}/articles/${article.slug})`,
        ].join("\n"),
      }))
    )
    .setFooter({ text: "コマ相Wiki" })
    .setTimestamp();

  await interaction.editReply({ embeds: [embed] });
}
