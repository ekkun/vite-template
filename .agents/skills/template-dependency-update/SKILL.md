---
name: template-dependency-update
description: Use when updating dependencies, applying security advisories (GHSA/CVE), or bumping template versions across the Vite starter kits.
---

# Template Dependency Update

全テンプレートの依存パッケージ更新、セキュリティアップデート、テンプレートバージョン同期を行う際の手順。

## 前提ルール

- パッケージ管理は全テンプレートで `pnpm` を使う。
- 依存関係を変更したら、必ず該当テンプレートの `pnpm-lock.yaml` も更新する。
- バージョン固定方針があるパッケージ（例: `REQUIREMENTS.md` 等で固定指定されたパッケージ）は意図せず自動更新しない。

## 手順

1. **現状の横並び確認**
   - 対象パッケージがどのテンプレートに、どのバージョンで入っているかを確認する。
   ```sh
   git grep '"<package>"' -- "*/package.json"
   grep -n "<package>@" */pnpm-lock.yaml
   ```
   - 間接依存（フレームワーク内蔵パッケージ等）がある場合は、対象テンプレートで `pnpm -C <template> why <package>` を実行して確認する。
2. **セキュリティ・変更点の確認**
   - セキュリティアップデート時は、修正済みバージョン（例: GHSA / CVE の patched version）を確認する。
   - `npm view <package> version` で最新の公開バージョンを確認する。
3. **資料とテストの先行更新**
   - 要件やバージョン記載がある資料（`README.md`、存在する場合は `REQUIREMENTS.md` / `CHANGELOG.md`）を先に更新する。
   - 必要に応じて `tests/` に修正済みバージョンを検証するテストを追加し、更新前に失敗することを確認する。
4. **パッケージとロックファイルの更新**
   - 直接依存がある場合：対象テンプレートの `package.json` を更新し、`pnpm -C <template> install` を実行する。
   - 間接依存のみの場合：`pnpm -C <template> update <package>` を実行し、`pnpm -C <template> why <package>` で解決バージョンを確認する。
5. **テンプレート全体のバージョン同期（原則必須）**
   - 依存・要件のアップデート時は、全テンプレートの `package.json` の `"version"` を揃えて引き上げる。
   - ルートの `README.md`、`CHANGELOG.md`、契約テスト（`tests/template-contract.test.mjs`）のバージョン記載を必ず一致させる。
6. **横断検証**
   - `template-verification` スキルを実行し、全テンプレートのテスト・lint・build・ロックファイル差分を確認する。
