---
name: skill-creator
description: Use when creating, updating, or auditing skills in .agents/skills/ while keeping token usage minimal and avoiding duplication.
---

# Skill Creator

`.agents/skills/` にスキルを追加・整理する際の軽量設計手順。トークンの使いすぎを仕組みで防ぐことを最優先とする。

## 追加前の重複・必要性チェック

1. **グローバル環境と重複しないか**: `modern-web-guidance` や `chrome-devtools` など既にグローバル導入済みの汎用スキルをプロジェクトへ複製しない。
2. **常駐スキル数を増やしすぎない**: `.agents/skills/` は上限 8 個以内を目安とし、類似スキルは統合するか `references/` へ逃がす。
3. **Progressive Disclosure**: 起動時に毎回読まれる `description` は 200 文字以内の1行に抑え、長い解説・URL一覧・チェック表は `references/` へ分離する。

## サイズ基準（テストで自動検証）

- `AGENTS.md`: 100行以内 / 4KB以内
- 各 `SKILL.md`: 80行以内 / 4KB以内 / `description` 200文字以内
- YAML frontmatter の `name` はディレクトリ名（小文字ハイフン区切り）と一致させる

## 手順

1. `README.md` と `AGENTS.md` のスキル表を先に更新する。
2. `tests/agent-skills.test.mjs` の `expectedSkills` を更新し、失敗を確認する。
3. 最小構成の `SKILL.md`（必要なら `references/`）を作成する。
4. `node --test tests/agent-skills.test.mjs` で全テスト通過とサイズ上限内を確認する。
