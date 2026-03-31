# コマ相Wiki BOT

コマ相Wiki の Discord BOT です。

## 機能

- `/wiki キーワード` — Wikiから記事を検索してリンクを返す
- 新着記事が投稿されると指定チャンネルに自動通知

## セットアップ

### 1. 環境変数を設定

`.env.example` をコピーして `.env` を作成し、各値を入力してください。

```bash
cp .env.example .env
```

| 変数名 | 説明 |
|--------|------|
| `DISCORD_BOT_TOKEN` | Discord Developer Portal で取得したBOTトークン |
| `DISCORD_GUILD_ID` | サーバーID |
| `DISCORD_NOTIFY_CHANNEL_ID` | 新着通知を送るチャンネルのID |
| `SUPABASE_URL` | SupabaseプロジェクトURL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase の service_role キー（Project Settings → API） |
| `WIKI_BASE_URL` | `https://komasou-wiki.vercel.app` |

### 2. Discord Developer Portal の設定

1. [Discord Developer Portal](https://discord.com/developers/applications) を開く
2. 該当アプリ → **Bot** タブ
3. **TOKEN** をコピーして `DISCORD_BOT_TOKEN` に設定
4. **Privileged Gateway Intents** は不要（オフのままでOK）
5. **OAuth2 → URL Generator** で `bot` + `applications.commands` スコープを選択してサーバーに招待

### 3. スラッシュコマンドを登録

```bash
npm install
npm run deploy-commands
```

### 4. 起動

```bash
npm run dev        # 開発時
npm run build && npm start  # 本番
```

## Railway へのデプロイ

1. GitHub にプッシュ
2. [Railway](https://railway.app) で「New Project → Deploy from GitHub repo」
3. 環境変数を Railway の Variables に設定
4. 自動デプロイされます（Procfile により `worker` として動作）

## Supabase Realtime の有効化

Supabase Dashboard → Database → Replication で `articles` テーブルの **INSERT** を有効にしてください。
