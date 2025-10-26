# いまなにしてる？タイムラインアプリ

Canva AIで作成したフロントエンドを、本格的なWebアプリケーションに移行したプロジェクトです。

## 機能

- 名前入力によるログイン（パスワード不要）
- ログイン状態の永続化（クッキー使用）
- 50文字以内の短いメッセージ投稿
- リアルタイムタイムライン表示（3秒おきの自動更新）
- ログアウト機能
- 最新1000件の投稿表示制限

## 技術スタック

- フロントエンド: HTML, CSS, JavaScript (Vanilla)
- バックエンド: Vercel Functions (Node.js)
- データベース: JSONファイル（Vercel Functions内）
- デプロイ: Vercel

## ローカル開発環境のセットアップ

### 前提条件

- Node.js (v18以上)
- npm または yarn
- Vercel CLI

### インストール

1. リポジトリをクローン
```bash
git clone <repository-url>
cd ayakoimanani
```

2. 依存関係をインストール
```bash
npm install
```

3. Vercel CLIをインストール（まだの場合）
```bash
npm install -g vercel
```

### ローカル開発サーバーの起動

**方法1: シンプルなNode.jsサーバー（推奨）**

```bash
npm run dev
```

開発サーバーが起動すると、`http://localhost:3000` でアプリケーションにアクセスできます。

**方法2: Vercel CLI（本番環境に近い動作）**

```bash
npm run dev:vercel
```

または

```bash
vercel dev
```

### 開発サーバーの停止

ターミナルで `Ctrl + C` を押すか、プロセスを終了してください。

### 再起動

開発サーバーを再起動するには、一度停止してから再度 `npm run dev` を実行してください。

## デプロイ方法

### Vercelへのデプロイ

1. Vercelアカウントを作成（https://vercel.com）

2. Vercel CLIでログイン
```bash
vercel login
```

3. プロジェクトをデプロイ
```bash
vercel
```

初回デプロイ時は、いくつかの設定を求められます：
- プロジェクト名: `ayakoimanani`（推奨）
- フレームワーク: `Other`
- ルートディレクトリ: `./`（デフォルト）

4. 本番環境にデプロイ
```bash
vercel --prod
```

### 自動デプロイの設定

GitHubリポジトリと連携することで、`main`ブランチへのプッシュ時に自動デプロイが行われます。

1. Vercelダッシュボードでプロジェクトを開く
2. Settings > Git でGitHubリポジトリを連携
3. 自動デプロイが有効になります

### デプロイの確認

デプロイが完了すると、Vercelから提供されるURL（例：`https://ayakoimanani.vercel.app`）でアプリケーションにアクセスできます。

## ファイル構成

```
src/
├── fromcanva.html          # メインのHTMLファイル
└── api/
    ├── posts.js            # 投稿API（GET/POST）
    └── data.json           # データベース（JSONファイル）

vercel.json                 # Vercel設定ファイル
package.json               # 依存関係とスクリプト
README.md                  # このファイル
```

## API仕様

### GET /api/posts
投稿一覧を取得します。

**レスポンス:**
```json
[
  {
    "id": 1234567890,
    "author": "ユーザー名",
    "content": "投稿内容",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "date": "1月1日",
    "time": "12:00"
  }
]
```

### POST /api/posts
新しい投稿を作成します。

**リクエストボディ:**
```json
{
  "author": "ユーザー名",
  "content": "投稿内容"
}
```

**レスポンス:**
```json
{
  "id": 1234567890,
  "author": "ユーザー名",
  "content": "投稿内容",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "date": "1月1日",
  "time": "12:00"
}
```

## トラブルシューティング

### ローカル開発でAPIが動作しない

1. Vercel CLIが正しくインストールされているか確認
2. `vercel dev` コマンドで起動しているか確認
3. ブラウザの開発者ツールでエラーを確認

### デプロイが失敗する

1. `vercel.json` の設定を確認
2. 依存関係が正しくインストールされているか確認
3. Vercelダッシュボードでエラーログを確認

### データが保存されない

1. Vercel Functionsのログを確認
2. `src/api/data.json` ファイルの権限を確認
3. APIエンドポイントが正しく動作しているか確認

## ライセンス

MIT License
