---
name: webapp-testing
description: Use when testing running Vite dev/preview servers, verifying rendered UI, a11y, or console errors in a browser, or writing automated tests.
---

# Webapp Testing

Vite スターターキットの動作・表示・アクセシビリティを最小コストで検証する手順。

## 検証の使い分け（トークン節約）

1. **静的・契約チェック（最速）**: `node --test tests/*.test.mjs` で構成・設定の整合を先に確認する。
2. **実ブラウザ検証（必要時のみ）**: UI変更や開発サーバー確認時は、開発サーバー起動後にグローバルの Chrome DevTools MCP / ブラウザエージェントで検証する。
   - 確認観点: コンソールエラーなし、レイアウト崩れなし、主要リンク・キーボード操作・フォーカス表示が機能すること。

## 手順

1. 対象テンプレートでサーバーを起動する（例: `pnpm -C <template> dev` または `pnpm -C <template> build && pnpm -C <template> preview`）。
2. 自動テストまたはブラウザで対象URLを検証し、エラー・警告・a11y問題がないか確認する。
3. 検証後は起動したサーバープロセスを終了し、不要なスクリーンショットや一時ファイルをリポジトリへ残さない。
4. 完了時は `template-verification` に沿って結果を報告する。
