import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const viteTemplates = ['vite-react', 'vite-ejs-lite', 'vite-ejs', 'vite-pug'];
const templates = [...viteTemplates, 'vite-astro'];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const readProjectFile = (file) => readFile(path.join(root, file), 'utf8');
const readJson = async (file) => JSON.parse(await readProjectFile(file));

const isVersionAtLeast = (version, [minMajor, minMinor, minPatch]) => {
  const [major, minor, patch] = version.split('.').map(Number);
  if (major !== minMajor) return major > minMajor;
  if (minor !== minMinor) return minor > minMinor;
  return patch >= minPatch;
};

for (const template of templates) {
  test(`${template}: 対応するビルドツールと共通ツールチェーンを使う`, async () => {
    const packageJson = await readJson(`${template}/package.json`);

    assert.equal(packageJson.version, '1.5.2');
    if (viteTemplates.includes(template)) {
      const viteSpec = packageJson.devDependencies.vite;
      assert.match(viteSpec, /^\^8\.\d+\.\d+$/);
      assert.ok(
        isVersionAtLeast(viteSpec.slice(1), [8, 4, 1]),
        `${template} の vite(${viteSpec}) は ^8.4.1 以上であること`
      );
    } else {
      assert.match(packageJson.devDependencies.astro, /^\^7\./);
    }
    assert.equal(packageJson.packageManager, 'pnpm@10.32.1');
    assert.equal(packageJson.engines.node, '>=26.0.0');
    assert.match(packageJson.scripts.test, /node --test .*\.test\.mjs/);
  });

  if (viteTemplates.includes(template)) test(`${template}: Vite 8の標準Oxc minifierを使う`, async () => {
    const packageJson = await readJson(`${template}/package.json`);
    const configName = template === 'vite-react' ? 'vite.config.ts' : 'vite.config.mjs';
    const config = await readProjectFile(`${template}/${configName}`);

    assert.equal(packageJson.devDependencies.esbuild, undefined);
    assert.doesNotMatch(config, /minify:\s*['"]esbuild['"]/);
    assert.doesNotMatch(config, /cssMinify:\s*['"]esbuild['"]/);
    assert.match(config, /server:\s*{[\s\S]*?port:\s*5173/);
  });

  test(`${template}: 非推奨のcss.devSourcemapを使わずdev.sourcemap.cssを使う`, async () => {
    const configName =
      template === 'vite-astro'
        ? 'astro.config.mjs'
        : template === 'vite-react'
          ? 'vite.config.ts'
          : 'vite.config.mjs';
    const config = await readProjectFile(`${template}/${configName}`);

    assert.doesNotMatch(config, /\bdevSourcemap\b/);
    assert.match(config, /dev:\s*\{[\s\S]*?sourcemap:\s*\{[\s\S]*?css:\s*true/);
  });

  test(`${template}: ロックファイル内のViteがGHSA-p4f5-76q4-ffq7対策済み(>=8.4.1)である`, async () => {
    const lockfile = await readProjectFile(`${template}/pnpm-lock.yaml`);
    const matches = [...lockfile.matchAll(/\bvite@(\d+\.\d+\.\d+)/g)];
    assert.ok(matches.length > 0, `${template} に vite の依存関係が存在すること`);
    for (const match of matches) {
      const version = match[1];
      assert.ok(
        isVersionAtLeast(version, [8, 4, 1]),
        `${template} の vite@${version} は >=8.4.1 であること`
      );
    }
  });
}

test('Pugは最終採用版に完全固定する', async () => {
  const packageJson = await readJson('vite-pug/package.json');
  const config = await readProjectFile('vite-pug/vite.config.mjs');
  const layout = await readProjectFile('vite-pug/src/_templates/_layout.pug');

  assert.equal(packageJson.devDependencies.pug, '3.0.4');
  assert.match(layout, /http:\/\/localhost:5173/);
});

test('ルート資料がVite 8と資料ファースト開発を定義する', async () => {
  const [readme, requirements, agents] = await Promise.all([
    readProjectFile('README.md'),
    readProjectFile('REQUIREMENTS.md'),
    readProjectFile('AGENTS.md'),
  ]);

  assert.match(readme, /Vite 8/);
  assert.match(readme, /現在のバージョンは`1\.5\.2`です/);
  assert.match(requirements, /資料.*テスト.*実装.*整理/s);
  assert.match(agents, /実装より先に資料を更新/);
});
