---
name: template-verification
description: Use after making changes to verify all starter kit templates with tests, linters, builds, and git diff checks before reporting completion.
---

# Template Verification

変更後にリポジトリ全体および各スターターキットの健全性を確認するための検証手順。

## テンプレート別コマンド一覧

| テンプレート | lint | build | 備考 |
| --- | --- | --- | --- |
| `vite-ejs` | `pnpm -C vite-ejs lint` | `pnpm -C vite-ejs build` | 画像最適化・HTML整形・CSS後処理を含む |
| `vite-ejs-lite` | なし | `pnpm -C vite-ejs-lite build` | HTML整形・メディアクエリ整理を含む |
| `vite-pug` | `pnpm -C vite-pug lint` | `pnpm -C vite-pug build` | 画像最適化・HTML整形・CSS後処理を含む |
| `vite-react` | `pnpm -C vite-react lint` | `pnpm -C vite-react build` | ESLint (TS/TSX/JS/JSX) |

※ テンプレートが追加されている場合（例: `vite-astro` 等）は、管理下の全 `package.json` を確認して対象に含める。

## 検証手順

1. **ルートテストの実行**
   ```sh
   node --test tests/*.test.mjs
   ```
   各テンプレートに `test` スクリプトがある場合は `pnpm -C <template> test` も実行する。
2. **lint の実行（対象テンプレート）**
   ```sh
   pnpm -C vite-react lint && pnpm -C vite-ejs lint && pnpm -C vite-pug lint
   ```
3. **build の実行（変更に関係するテンプレート／横断変更時は全テンプレート）**
   ```sh
   pnpm -C vite-ejs build && pnpm -C vite-ejs-lite build && pnpm -C vite-pug build && pnpm -C vite-react build
   ```
   各テンプレートの `dist/` がエラーなく生成されることを確認する。
4. **Git 差分と不要物の確認**
   ```sh
   git status
   git diff --stat
   ```
   - `dist/`、`.DS_Store`、一時ファイルなどの生成物が追跡対象に含まれていないか確認する。
   - `package.json` を変更した場合、対応する `pnpm-lock.yaml` も更新されているか確認する。
   - スクリプトやパス指定に Windows 環境で失敗する OS 固有記述（`rm -rf` の直書きやバックスラッシュ前提など）が混入していないか確認する。
5. **完了報告・Git 運用**
   - `AGENTS.md` の完了報告テンプレートに従い、Markdown 形式で実行コマンドと結果を省略せず記載する。
   - コミットメッセージと PR のタイトル・本文は日本語で記述する。
