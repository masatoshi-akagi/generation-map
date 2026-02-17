# 世代体験マップ - デプロイ手順

## 事前準備（初回のみ・各5分）

### 1. GitHubアカウント作成
1. https://github.com にアクセス
2. 「Sign up」→ メールアドレス、パスワード、ユーザー名を入力
3. メール認証を完了

### 2. Vercelアカウント作成
1. https://vercel.com にアクセス
2. 「Sign Up」→「Continue with GitHub」を選択
3. GitHubとの連携を許可

## デプロイ手順（10分）

### 3. GitHubにリポジトリを作る
1. https://github.com/new にアクセス
2. Repository name: `generation-map` と入力
3. 「Public」を選択
4. 「Create repository」をクリック

### 4. ファイルをアップロード
1. 作成されたリポジトリのページで「uploading an existing file」リンクをクリック
2. ダウンロードした `generation-map` フォルダの中身を**すべて**ドラッグ＆ドロップ
   - `package.json`
   - `app/layout.js`
   - `app/page.js`
   - `app/GenerationMap.jsx`
3. 「Commit changes」をクリック

> ⚠ `node_modules` フォルダはアップロード不要（Vercelが自動でインストールします）

### 5. Vercelでデプロイ
1. https://vercel.com/new にアクセス
2. 「Import Git Repository」で `generation-map` を選択
3. Framework: 「Next.js」が自動検出される
4. 「Deploy」をクリック
5. 1〜2分待つと完了。URLが発行される

### 6. 完了！
- 発行されたURL（例: `generation-map-xxxx.vercel.app`）をブラウザで開く
- このURLを誰かに送れば、スマホでもPCでもすぐ使える
- 更新したいときはGitHubのファイルを更新するだけで、Vercelが自動で再デプロイ

## カスタムドメイン（任意）
- Vercelのダッシュボードの「Settings」→「Domains」で独自ドメインを設定可能
- 例: `map.ingeny.co.jp` のようなURLにもできる

## 費用
- GitHub: 無料
- Vercel: 無料（Hobbyプラン。月間100GBの転送量まで無料）
- 個人利用・小規模利用なら完全無料で運用可能
