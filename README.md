# Web Template

Vite 8またはAstro 7対応のスターターキット集です。作りたいサイトに合うものを1つ選んでください。

現在のバージョンは`1.5.2`です。変更内容は[Changelog](./CHANGELOG.md)を参照してください。

| 作りたいもの | 選ぶテンプレート |
| --- | --- |
| Reactサイト | [Vite + React + Sass](./vite-react) |
| 部品を分割する新規静的サイト | [Astro + Sass](./vite-astro) |
| シンプルなEJSサイト | [Vite + EJS + Sass Lite](./vite-ejs-lite) |
| 画像最適化を含むEJSサイト | [Vite + EJS + Sass](./vite-ejs) |
| 既存Pug案件 | [Vite + Pug + Sass](./vite-pug) |

## 開始手順

選んだテンプレートのディレクトリで実行します（macOS / Windows 共通）。

```sh
pnpm install
pnpm dev
```

開発サーバーは <http://localhost:5173> で確認できます。

```mermaid
flowchart LR
  A[新規の静的サイト] --> B{共通部品を使う?}
  B -->|はい| C[vite-astro]
  B -->|既存EJSを維持| D[vite-ejs-lite / vite-ejs]
  A -->|Reactアプリ| E[vite-react]
  A -->|既存Pugを維持| F[vite-pug]
```

## 共通コマンド

| コマンド | 用途 |
| --- | --- |
| `pnpm dev` | 開発サーバーを起動する |
| `pnpm build` | `dist`へ公開用ファイルを生成する |
| `pnpm preview` | ビルド結果を確認する |
| `pnpm test` | テンプレートの要件を確認する |

## 開発方針・Agent / Skill 構成

要件、開発順序、完了条件は[要件定義](./REQUIREMENTS.md)を参照してください。エージェントは[Agent Instructions](./AGENTS.md)を常設ルールとして読み込み、作業に応じて `.agents/skills/` のスキルを利用します（トークン消費を抑えるため、常設ルールは短く保ち詳細手順はスキルへ分離しています）。

| スキル | 用途 |
| --- | --- |
| `template-change-workflow` | テンプレートの設定変更・追加・資料作成（ADHD配慮・再現可能プロンプト・構成図）の手順 |
| `template-dependency-update` | 依存パッケージ更新・セキュリティ対応・バージョン同期の手順 |
| `template-verification` | 全テンプレート横断のテスト・lint・build・差分確認の手順 |
| `frontend-design` | UI設計・`DESIGN.md`・WCAG/品質ガイドライン参照の軽量入口（詳細は `references/` へ分離） |
| `webapp-testing` | ブラウザ表示・動作確認・Chrome DevTools MCP / 自動テスト検証の軽量入口 |
| `skill-creator` | トークン消費を抑えた新規スキル作成・重複防止チェック手順 |

```text
.
├── AGENTS.md
├── README.md
├── REQUIREMENTS.md
├── tests/
│   ├── agent-skills.test.mjs
│   └── template-contract.test.mjs
└── .agents/
    └── skills/
        ├── template-change-workflow/SKILL.md
        ├── template-dependency-update/SKILL.md
        ├── template-verification/SKILL.md
        ├── frontend-design/
        │   ├── SKILL.md
        │   └── references/external-guides.md
        ├── webapp-testing/SKILL.md
        └── skill-creator/SKILL.md
```
