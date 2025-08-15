# Next.js + Tailwind CSS + TypeScript テンプレート

このテンプレートは Next.js (App Router) + Tailwind CSS + TypeScript に  
ESLint / Prettier / Husky / lint-staged を設定済みのスタータープロジェクトです。

---

## 使用手順

1. 作業先ディレクトリに移動（例: `~/projects/work`）
   cd ~/projects/work

2. テンプレートをコピー
   cp -r ~/projects/_templates/next-tailwind-ts ./my-project

3. コピー先に移動して依存パッケージをインストール
   cd my-project
   pnpm install

4. 開発サーバーを起動
   pnpm dev

5. ブラウザで以下を開く  
   http://localhost:3000

---

---

## フォルダ構成

next-tailwind-ts/
├─ package.json # 依存・スクリプト・lint-staged
├─ pnpm-lock.yaml # 依存バージョン固定（pnpm）
├─ tsconfig.json # TS設定（@/* = src/）
├─ next.config.js # Next.js 設定
├─ postcss.config.js # Tailwind/PostCSS 設定
├─ tailwind.config.js # Tailwind カスタム
├─ .eslintrc.json # ESLint ルール
├─ .prettierrc.json # Prettier ルール（Tailwind並べ替え）
├─ .editorconfig # エディタ共通スタイル
├─ .vscode/settings.json # 保存時整形・ESLint自動修正
├─ .husky/pre-commit # コミット前に lint-staged 実行
├─ public/ # 静的ファイル
└─ src/app/ # App Router 構成
├─ layout.tsx # 全体レイアウト
├─ page.tsx # トップページ
└─ globals.css # @tailwind base/components/utilities

---

## 補足

- pnpm が無い場合は以下を実行して有効化  
  corepack enable  
  corepack prepare pnpm@latest --activate  

- コピー直後は node_modules が存在しません。必ず pnpm install を実行してください。

- このテンプレートは Tailwind CSS と ESLint 設定済みです。

- コミット前に husky による lint-staged が自動で実行されます。

---

## ⚙ 設定の要点

- ESLint: next/core-web-vitals + import順序（eslint-plugin-import）+ 未使用import削除（eslint-plugin-unused-imports）  
- Prettier: prettier-plugin-tailwindcss でクラス自動整列  
- Husky + lint-staged: コミット前に ESLint/Prettier を変更ファイルへ適用  
- VSCode: 保存時に整形＆ESLint自動修正が走る設定済み  
- TS エイリアス: `@/*` → `src/` を参照

---

## 🛠 よく使うコマンド

pnpm dev       # 開発サーバー  
pnpm build     # 本番ビルド  
pnpm lint      # Lint 実行  
pnpm format    # Prettier で整形

---
