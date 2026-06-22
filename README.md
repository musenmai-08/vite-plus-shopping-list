# 買い物リスト

買い物項目と予算をブラウザ内で管理する React + TypeScript の SPA です。

主な機能:

- 買い物項目の追加・編集・削除
- 購入済み状態の切り替え
- カテゴリ・購入先・購入状態による絞り込み
- 予算設定、残額、予算超過表示
- `localStorage` への保存と復元

## 技術構成

- React
- TypeScript
- Vite+
- Vitest
- Oxlint / Oxfmt
- `localStorage`

## 前提条件

このプロジェクトは Vite+ を使います。通常の `vite` コマンドではなく、`vp` コマンドで開発・検査・ビルドを行います。

`package.json` の `devEngines` では以下を指定しています。

- Node.js: `24.17.0`
- npm: `11.17.0`

Vite+ が環境を管理するため、基本的には `vp install` を使ってセットアップしてください。

## 初回セットアップ

```bash
git clone <repository-url>
cd shopping-list
vp install
vp dev
```

開発サーバーが起動したら、表示された URL をブラウザで開きます。通常は以下です。

```text
http://localhost:5173/
```

## `vp` コマンドが見つからない場合

まず `vp` が使えるか確認します。

```bash
vp --version
```

`command not found: vp` になる場合は、Vite+ CLI を使える状態にしてから再度 `vp install` を実行してください。

このリポジトリでは `vite-plus` を devDependencies に含めています。すでに依存関係を入れた後であれば、ローカルの `vp` は以下でも確認できます。

```bash
./node_modules/.bin/vp --version
```

セットアップやランタイムの状態がおかしい場合は、診断結果を確認します。

```bash
vp env doctor
```

## よく使うコマンド

```bash
# 依存関係をインストール
vp install

# 開発サーバー
vp dev

# フォーマット、Lint、型チェック
vp check

# 自動修正を含む検査
vp check --fix

# テスト
vp test

# 本番ビルド
vp build

# ビルド結果のプレビュー
vp preview
```

## 変更前に読むドキュメント

- 仕様書: `docs/specs/shopping-list.md`
- 実装計画: `docs/plans/implementation-plan.md`
- エージェント向け作業指示: `AGENTS.md`

仕様と実装が矛盾する場合は、先に仕様書と計画書を確認してください。

## ディレクトリ構成

```text
src/
├── domain/              # UI に依存しない計算・検証・絞り込みロジック
├── features/
│   └── shopping/        # 買い物機能の UI、Hook、型
├── lib/                 # localStorage など外部依存の処理
├── App.tsx
└── main.tsx
```

## 開発時の確認

変更後は最低限、以下を実行してください。

```bash
vp check
vp test
vp build
```

現在のテストは `src/**/*.test.ts` を対象にしています。

## データ保存

アプリのデータはブラウザの `localStorage` に保存します。

保存対象:

- 買い物項目一覧
- 予算

不正な保存データがある場合は、アプリがクラッシュしないように空の初期状態で起動します。

## トラブルシュート

### 依存関係やNode.jsの状態が怪しい

```bash
vp env doctor
```

### 依存関係を入れ直したい

```bash
vp install --force
```

### `vp check` でフォーマットだけ落ちる

```bash
vp check --fix
```

### 開発サーバーのポートが使われている

別の Vite/Vite+ サーバーが起動していないか確認し、停止してから再度実行してください。

```bash
vp dev
```
