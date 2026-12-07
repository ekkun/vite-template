---
name: frontend-design
description: Use when designing or reviewing UI, HTML/SCSS components, DESIGN.md tokens, or accessibility (WCAG) for starter kit templates.
---

# Frontend Design

スターターキットの UI・HTML/SCSS 設計およびレビューを行う際の軽量手順。トークン消費を抑えるため、外部リファレンス集は必要なときだけ [external-guides.md](./references/external-guides.md) を読む。

## 設計原則

1. **セキュア第一、a11y（WCAG）第二**: セマンティック HTML・キーボード操作・フォーカス可視・コントラスト・`prefers-reduced-motion` を優先する。
2. **標準 Web API 優先**: 過剰な依存を追加せず、HTML・SCSS・標準 DOM/CSS 機能で実装する。グローバルに `modern-web-guidance` スキルがある場合はそれを優先参照する。
3. **デザインの一貫性**: トークン（色・余白・タイポグラフィ）を `DESIGN.md` 等で言語化する場合も、既存の SCSS 変数・構成を尊重する。

## 手順

1. 対象テンプレートの `src/`（HTML/EJS/Pug/JSX・SCSS）と既存の `DESIGN.md`（あれば）を確認する。
2. レスポンシブ・a11y・パフォーマンス（LCP/CLS/INP）に配慮して最小変更で実装する。
3. 外部ガイドラインやデザイン参照が必要な場合のみ [external-guides.md](./references/external-guides.md) を開く。
4. 実装後は `webapp-testing` および `template-verification` で表示・ビルドを確認する。
