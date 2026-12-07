import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templates = ['vite-ejs', 'vite-ejs-lite', 'vite-pug', 'vite-react'];
const expectedSkills = [
  'template-change-workflow',
  'template-dependency-update',
  'template-verification',
  'frontend-design',
  'webapp-testing',
  'skill-creator',
];

const readProjectFile = (relPath) => readFile(path.join(root, relPath), 'utf8');
const byteLength = (text) => Buffer.byteLength(text, 'utf8');

const exists = async (relPath) => {
  try {
    await access(path.join(root, relPath));
    return true;
  } catch {
    return false;
  }
};

const parseFrontmatter = (markdown) => {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert.ok(match, 'YAML frontmatter (--- ... ---) が先頭にあること');
  const block = match[1];
  const nameMatch = block.match(/^name:\s*([a-z0-9-]+)\s*$/m);
  const descMatch = block.match(/^description:\s*(.+)$/m);
  return {
    name: nameMatch?.[1] ?? '',
    description: descMatch?.[1]?.trim() ?? '',
  };
};

test('ルートAGENTS.mdが存在し、短く保たれ必須方針と各スキルへの導線がある', async () => {
  const content = await readProjectFile('AGENTS.md');
  const lines = content.split(/\r?\n/);
  const bytes = byteLength(content);

  assert.ok(lines.length <= 100, `AGENTS.md は100行以内に保つこと（現在: ${lines.length}行）`);
  assert.ok(bytes <= 4096, `AGENTS.md は4KB以内に保つこと（現在: ${bytes} bytes）`);
  for (const skill of expectedSkills) {
    assert.match(content, new RegExp(skill), `AGENTS.md にスキル ${skill} への導線があること`);
  }
  assert.match(content, /後方互換.*データ移行/);
  assert.match(content, /TDD/);
  assert.match(content, /AGENT\.MD|AGENTS\.md/);
  assert.match(content, /Docs|docs\//);
  assert.match(content, /セキュア|セキュリティ/);
  assert.match(content, /a11y|アクセシビリティ/);
  assert.match(content, /日本語/);
  assert.match(content, /Markdown|MD形式/);
  assert.match(content, /トークン/);
  assert.match(content, /Windows/);
});

test('スキル総数が上限(8個)以内で、常時メタデータ注入の肥大化を防いでいる', async () => {
  const entries = await readdir(path.join(root, '.agents/skills'), { withFileTypes: true });
  const skillDirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);

  assert.ok(
    skillDirs.length <= 8,
    `常駐スキル数は8個以内に抑えること（現在: ${skillDirs.length}個）`
  );
  for (const skill of expectedSkills) {
    assert.ok(skillDirs.includes(skill), `スキル ${skill} が存在すること`);
  }
});

test('template-change-workflow に ADHD配慮・再現可能プロンプト・構成図(stack-diagram)の方針がある', async () => {
  const content = await readProjectFile('.agents/skills/template-change-workflow/SKILL.md');

  assert.match(content, /ADHD/);
  assert.match(content, /再現|同じ要件/);
  assert.match(content, /stack-diagram/);
  assert.match(content, /Windows/);
});

for (const skill of expectedSkills) {
  test(`.agents/skills/${skill}/SKILL.md が標準形式かつトークン軽量上限内である`, async () => {
    const content = await readProjectFile(`.agents/skills/${skill}/SKILL.md`);
    const fm = parseFrontmatter(content);
    const lines = content.split(/\r?\n/);
    const bytes = byteLength(content);

    assert.equal(fm.name, skill, 'frontmatter の name がディレクトリ名と一致すること');
    assert.ok(fm.description.length >= 10, 'frontmatter の description が十分に記述されていること');
    assert.ok(
      fm.description.length <= 200,
      `description は200文字以内に抑えること（現在: ${fm.description.length}文字）`
    );
    assert.ok(lines.length <= 80, `${skill}/SKILL.md は80行以内に抑えること（現在: ${lines.length}行）`);
    assert.ok(bytes <= 4096, `${skill}/SKILL.md は4KB以内に抑えること（現在: ${bytes} bytes）`);
  });
}

test('外部ガイドライン群が frontend-design/references/external-guides.md にオンデマンド分離されている', async () => {
  const ref = await readProjectFile('.agents/skills/frontend-design/references/external-guides.md');
  const requiredRefs = [
    'GoogleChrome/modern-web-guidance',
    'ChromeDevTools/chrome-devtools-mcp',
    'anthropics/skills',
    'addyosmani/agent-skills',
    'vercel-labs/agent-skills',
    'addyosmani/web-quality-skills',
    '84emllc/claude-wcag-skill',
    'styles.refero.design',
    'mcpservers.org/ja/agent-skills',
    'antfu/skills',
  ];

  for (const keyword of requiredRefs) {
    assert.ok(ref.includes(keyword), `external-guides.md に ${keyword} の参照があること`);
  }
});

test('Agent・Skill設定はルートのみに配置し、各テンプレート内には複製しない', async () => {
  for (const template of templates) {
    assert.equal(
      await exists(`${template}/AGENTS.md`),
      false,
      `${template}/AGENTS.md を置かないこと`
    );
    assert.equal(
      await exists(`${template}/.agents`),
      false,
      `${template}/.agents を置かないこと`
    );
  }
});

test('README.md に AGENTS.md と全スキルの記載がある', async () => {
  const readme = await readProjectFile('README.md');

  assert.match(readme, /AGENTS\.md/);
  for (const skill of expectedSkills) {
    assert.match(readme, new RegExp(skill), `README.md にスキル ${skill} が記載されていること`);
  }
});
