import {generate} from './tokens.mjs';
import {readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync, readdirSync, statSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

const base = new URL('../',import.meta.url);
const read = file => JSON.parse(readFileSync(new URL('design-tokens/'+file+'.json',base),'utf8'));
const d = read('design-tokens'), c = read('components').components;
const css = generate();
assert.equal(css,generate());
assert.match(css,/--buttons-primary-background: var\(--color-primary\);/);
assert.match(css,/--color-primary: var\(--primary-40\);/);
assert.match(css,/--color-primary: var\(--primary-80\);/);
assert.match(css,/--cards-elevation-raised: var\(--ffa-soft-shadow\);/);
assert.match(css,/--tables-cell-font-size: var\(--type-body-sm-font-size\);/);
const palette = d.primitives['color palettes'].primary;
const original = palette.primary40.value;
const replacement = original === '#123456ff' ? '#654321ff' : '#123456ff';
palette.primary40.value = replacement;
const changed = generate(d,c);
function button(text) {
  const lookup = name => {
    const value = text.split('--'+name+': ')[1].split(';')[0];
    return value.startsWith('var(') ? lookup(value.slice(6,-1)) : value;
  };
  return lookup('buttons-primary-background');
}
assert.notEqual(button(css),button(changed));
assert.equal(button(changed),replacement.slice(0,7));
assert.equal(changed.replace('--primary-40: '+button(changed), '--primary-40: '+button(css)),css);
d['color roles']['color light'].primary.value = replacement;
assert.throws(()=>generate(d,c));
c.buttons.light.primary.background.value = '{primitives.color palettes.primary.primary40}';
assert.throws(()=>generate(read('design-tokens'),c), /colour role/);
const temp = mkdtempSync(join(tmpdir(),'ffa-tokens-'));
try {
  mkdirSync(join(temp,'scripts'));
  for (const path of ['design-tokens','scripts/tokens.mjs']) {
    cpSync(new URL(path,base),join(temp,path),{recursive:true});
  }
  const run = (...args) => spawnSync(process.execPath,['scripts/tokens.mjs',...args],{cwd:temp});
  const out = join(temp,'styles','tokens.css');
  assert.equal(run().status,0);
  assert.equal(readFileSync(out,'utf8'),css);
  assert.equal(run().status,0);
  assert.equal(readFileSync(out,'utf8'),css);
  assert.equal(run('--check').status,0);
  writeFileSync(out,css+'/* manual edit */');
  assert.notEqual(run('--check').status,0);
  assert.equal(readFileSync(out,'utf8'),css+'/* manual edit */');
} finally {
  rmSync(temp,{recursive:true,force:true});
}
console.log('Passed generation, aliases, primitive propagation, repeatability and drift checks.');

const ui = readFileSync(new URL('styles/ffa.css',base),'utf8');
assert.doesNotMatch(ui,/#[0-9a-f]{3,8}\b|(?:rgba?|hsla?|oklch)\(/i);
for (const [,name] of ui.matchAll(/var\(--([\w-]+)\)/g)) {
  assert(css.includes('--'+name+': '),'Missing variable '+name);
  assert(!/^(?:key-|[a-z-]+-\d+$)/.test(name) || name.startsWith('spacing-'),'Palette in UI: '+name);
}
for (const [,name] of css.matchAll(/--(color-[\w-]+): /g)) {
  assert(!css.includes('--'+name+': #'),'Flattened colour '+name);
}

function walkFiles(dir, suffix) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walkFiles(full, suffix));
    else if (entry.endsWith(suffix)) results.push(full);
  }
  return results;
}

const publicDir = fileURLToPath(new URL('src/app/(public)', base));
const publicThemePath = join(publicDir, 'public-theme.module.css');
const publicThemeCss = readFileSync(publicThemePath, 'utf8');

// Exempt only the exact approved declarations, only in the public shell.
const brandValues = new Map([
  ['navy', 'var(--primary-40)'], ['yellow', 'var(--key-tertiary)'],
  ['sky', 'var(--secondary-40)'], ['white', 'var(--primary-100)'],
  ['midnight', '#07152f'], ['kit-bg', '#e2e2e7'], ['guide-bg', '#f7faff'],
  ['divider', '#10285c1f'], ['divider-dark', '#ffffff55'],
]);

function checkModule(text, file) {
  if (file === publicThemePath) {
    text = text.replace(/\.ffaPublicShell\s*\{[^{}]*\}/, (shell) =>
      shell.replace(/--ffa-mkt-([\w-]+)\s*:\s*([^;]+);/g, (declaration, key, value) => {
        if (!brandValues.has(key)) return declaration;
        assert.equal(value.trim(), brandValues.get(key), 'Unexpected marketing colour: ' + key);
        return '';
      }),
    );
  }
  checkStyleText(text, file);
}

function checkStyleText(content, label) {
  assert.doesNotMatch(content, /#[0-9a-f]{3,8}\b|(?:rgba?|hsla?|oklch)\(/i, 'Raw colour in ' + label);
  for (const [, name] of content.matchAll(/var\(--([\w-]+)\)/g)) {
    if (name.startsWith('radix-')) continue;
    if (content.includes('--' + name + ':')) continue;
    if (name.startsWith('ffa-mkt-')) {
      assert(publicThemeCss.includes('--' + name + ': '), 'Missing marketing variable --' + name + ' in ' + label);
      continue;
    }
    assert(css.includes('--' + name + ': '), 'Missing variable --' + name + ' in ' + label);
    assert(
      !/^(?:key-|[a-z-]+-\d+$)/.test(name) || name.startsWith('spacing-') || name.startsWith('border-width-'),
      'Direct primitive colour in ' + label + ': --' + name,
    );
  }
}

function checkTsxInlineStyles(content, label) {
  for (const [, block] of content.matchAll(/style=\{\{([\s\S]*?)\}\}/g)) {
    checkStyleText(block, label);
    assert.doesNotMatch(
      block,
      /\b(fontSize|fontWeight|lineHeight|letterSpacing|borderRadius|boxShadow)\s*:\s*(?:\d+|['"][^'"v][^'"]*['"])/,
      'Hardcoded design token value in ' + label + ': ' + block.trim(),
    );
  }
}

const componentsDir = fileURLToPath(new URL('src/components', base));
const styleRoots = [componentsDir, publicDir];
const moduleCssFiles = styleRoots.flatMap((dir) => walkFiles(dir, '.module.css'));
for (const file of moduleCssFiles) {
  checkModule(readFileSync(file, 'utf8'), file);
}

const tsxFiles = styleRoots.flatMap((dir) => walkFiles(dir, '.tsx')).filter(
  (f) => !f.endsWith('.stories.tsx') && !f.endsWith('.test.tsx'),
);
for (const file of tsxFiles) {
  checkTsxInlineStyles(readFileSync(file, 'utf8'), file);
}

assert.throws(() => checkModule('.hero { color: #07152f; }', 'public-page'), /Raw colour/);
assert.throws(() => checkModule('.hero { color: var(--primary-40); }', 'public-page'), /Direct primitive/);
assert.throws(() => checkModule(publicThemeCss + '.hero { color: #abcdef; }', publicThemePath), /Raw colour/);
assert.throws(() => checkModule('.hero { color: var(--ffa-mkt-missing); }', 'public-page'), /Missing marketing/);

// Regression fixtures proving the TSX inline-style checker detects violations and permits dynamic runtime layout values.
assert.throws(
  () => checkTsxInlineStyles('<div style={{ fontWeight: 700 }}>Price</div>', 'fixture-programme-card'),
  /Hardcoded design token value/,
);
assert.throws(
  () => checkTsxInlineStyles('<div style={{ color: "#10285C" }}>Brand</div>', 'fixture-raw-hex'),
  /Raw colour/,
);
checkTsxInlineStyles('<div style={{ width: `${percent}%` }} />', 'fixture-progressbar');
checkTsxInlineStyles('<span style={{ width, height }} />', 'fixture-skeleton');

console.log(
  'Style references verified (' +
    moduleCssFiles.length +
    ' CSS modules, ' +
    tsxFiles.length +
    ' component and public TSX files checked).',
);

