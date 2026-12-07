---
name: template-change-workflow
description: Use when modifying starter kit configurations, adding or restructuring templates, creating diagrams/prompts, or updating repository documentation to follow the docs-first TDD workflow.
---

# Template Change Workflow

スターターキットの仕様変更・設定修正・テンプレート追加・ドキュメント更新を行う際の手順。

## 対象テンプレート

リポジトリ管理下の各テンプレート（`package.json` を持つディレクトリ）を対象とする。

| ディレクトリ | 用途 | 主な設定ファイル |
| --- | --- | --- |
| `vite-ejs` | EJS + SCSS + 画像最適化 | `vite.config.mjs`, `postcss.config.mjs`, `convertImage.mjs` |
| `vite-ejs-lite` | EJS + SCSS（軽量版） | `vite.config.mjs`, `postcss.config.mjs` |
| `vite-pug` | Pug + SCSS + 画像最適化 | `vite.config.mjs`, `postcss.config.mjs`, `convertImage.mjs` |
| `vite-react` | React/JSX + SCSS | `vite.config.ts`, `postcss.config.mjs`, `tsconfig.json` |

## 手順

1. **現状と資料の一読**
   - `AGENTS.md` / `AGENT.MD`、`README.md`、`Docs`（`docs/`）、および対象テンプレートの `README.md`・`package.json`・`vite.config.*` を読む（存在しないものはスルーする）。
   - 横断変更の場合は、全テンプレートで同じ設定・スクリプト名に揃えられるか確認する。
2. **資料を先に更新する（資料ファースト）**
   - 実装より先に `README.md`・要件定義書・`docs/` を変更後の正しい状態へ更新し、矛盾や古い情報を解消する。
   - 出力は必ず Markdown（MD）形式で行う。
3. **テストを先に書く（TDD）**
   - 期待する振る舞いや構成規約を `tests/`（または対象テンプレートの `tests/`）へテストとして追加し、変更前に失敗することを確認する。
4. **最小実装する（KISS・後方互換なし）**
   - 開発中のプロジェクトは後方互換やデータ移行を行わず、常に理想的かつ KISS なコードへ直接書き換える。
   - **セキュア第一、a11y（アクセシビリティ）第二**を優先し、Vite 標準機能を活かした最小変更でテストを通す。
   - **Windows 環境を考慮**し、パス結合には `path.join` / `path.posix` 等を使い、OS 固有シェルコマンドへの依存を避ける。
5. **最終確認・整理**
   - 不要コード、空設定、重複、資料との矛盾を削除する。
   - `template-verification` スキルを実行し、テスト・lint・build・差分を確認して報告する。

## ドキュメント・プロンプト・構成図チェックリスト

- **ADHD でも理解しやすい構成**:
  - 冒頭に結論・目的・開始コマンド（具体例）を置く。
  - 1つの節は短く保ち、比較は表、手順は番号付きリスト、ファイル配置はディレクトリツリーで示す。
- **誰がどのエージェントに投げても同じ要件のコードになる再現可能プロンプト**:
  - 実装依頼や仕様書には「目的・入力（対象ファイル）・制約（セキュリティ/a11y/OS/依存）・完了条件・検証コマンド」を Markdown で明文化する。
- **構成図の作成**:
  - 構成理解に有効な場合は構成図を作成する。
  - `stack-diagram`（https://github.com/caru-ini/stack-diagram）が既存環境で利用可能な場合は活用を検討する（図のためだけに不要な依存関係は追加しない）。Markdown 内では Mermaid 図も併用する。
- **トークン効率**:
  - 必要な資料だけを読み、常設ルールへ長文を詰め込まずスキルや `docs/` へ分離する。
