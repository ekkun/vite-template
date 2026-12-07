# vite-template

Vite で作ったスターターキット集です。作りたいサイトに合うテンプレートを1つ選んで使います。

## テンプレート一覧

| テンプレート | 用途 | 画像最適化 |
| --- | --- | --- |
| [vite-ejs](./vite-ejs) | EJS + SCSS 静的サイト | あり |
| [vite-ejs-lite](./vite-ejs-lite) | EJS + SCSS 静的サイト（軽量版） | なし |
| [vite-pug](./vite-pug) | Pug + SCSS 静的サイト | あり |
| [vite-react](./vite-react) | React / JSX + SCSS サイト | なし |

## 開始手順（例）

選んだテンプレートのディレクトリで実行します（macOS / Windows 共通）。

```sh
cd vite-ejs-lite
pnpm install
pnpm dev
```

## 構成図

```mermaid
flowchart LR
  U[開発者 / エージェント] --> R[AGENTS.md<br/>常設ルール]
  R --> S1[template-change-workflow<br/>資料ファースト変更]
  R --> S2[template-dependency-update<br/>依存・脆弱性・版更新]
  R --> S3[template-verification<br/>横断テスト・lint・build]
  S1 & S2 & S3 --> T1[vite-ejs]
  S1 & S2 & S3 --> T2[vite-ejs-lite]
  S1 & S2 & S3 --> T3[vite-pug]
  S1 & S2 & S3 --> T4[vite-react]
```

## 開発・保守向け Agent / Skill 構成

このリポジトリを保守・更新するエージェントは、ルートの [AGENTS.md](./AGENTS.md) を常設ルールとして読み込み、作業に応じて `.agents/skills/` のスキルを利用します（トークン消費を抑えるため、常設ルールは短く保ち詳細手順はスキルへ分離しています）。

- **開発サイクル**: 資料更新（資料ファースト） → テスト（TDD） → 最小実装（KISS・後方互換なし） → 最終確認
- **優先順位**: セキュリティ第一、アクセシビリティ（a11y）第二
- **出力・運用**: Markdown 形式、コミット・PR は日本語、Windows 環境の差異を考慮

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
├── tests/
│   └── agent-skills.test.mjs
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
