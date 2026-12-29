/**
 * From the repository root, run node scripts/tokens.mjs after JSON changes.
 * Commit styles/tokens.css. Never edit it directly.
 * Verify with node scripts/tokens.mjs --check and node scripts/tokens.test.mjs.
 * Import styles/tokens.css before styles/ffa.css in the Next.js root layout.
 * Set data-theme="dark" on html for dark mode. Light is the default.
 * Use component or semantic colour roles in UI styles. Never use palette values.
 * Supply Plus Jakarta Sans through the app font setup. CSS does not embed fonts.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const read = name => JSON.parse(readFileSync(new URL('design-tokens/' + name + '.json', root), 'utf8'));
const keys = obj => Object.keys(obj).sort();
const slug = s => s.replace(/([a-z])([A-Z0-9])/g, '$1-$2').replace(/ /g, '-').toLowerCase();
const variable = name => 'var(--' + name + ')';
const get = (obj, path) => path.split('.').reduce((v,k) => v?.[k], obj);
const hex = v => {
  assert.match(v, /^#[\da-f]{6}([\da-f]{2})?$/i);
  return (v.length === 9 && v.endsWith('ff') ? v.slice(0,7) : v).toUpperCase();
};
function walk(obj, visit, path = []) {
  assert(obj && typeof obj === 'object', path.join('.'));
  if (Object.hasOwn(obj, 'type')) return visit(path, obj);
  for (const k of keys(obj)) walk(obj[k], visit, [...path,k]);
}
function put(map, key, value) {
  assert.match(key, /^[a-z][a-z0-9-]*$/);
  assert(!map.has(key), 'Duplicate token ' + key);
  assert(!/[;{}\r\n]/.test(value), 'Invalid value for ' + key);
  map.set(key, String(value));
}
function block(selector, map) {
  return selector + ' {\n' + [...map].map(([k,v]) => '  --'+k+': '+v+';').join('\n') + '\n}\n';
}
export function generate(d = read('design-tokens'), c = read('components').components) {
  const base = new Map(), refs = new Map();
  const themes = {light:new Map(), dark:new Map()};
  const sizes = {mobile:new Map(), tablet:new Map(), desktop:new Map()};
  const reduced = new Map();
  const alias = t => {
    const path = /^\{([^{}]+)\}$/.exec(t.value)?.[1];
    assert(path && get(d,path)?.type === t.type && refs.has(path), 'Broken alias '+t.value);
    return refs.get(path);
  };
  walk(d.primitives, ([group,family,tone],t) => {
    const key = group === 'key colors' ? 'key-'+slug(family) : slug(tone);
    put(base,key,hex(t.value));
    refs.set(['primitives',group,family,tone].filter(Boolean).join('.'),key);
  });
  for (const group of ['spacing','radius','border width','motion','breakpoints','opacity']) {
    walk(d[group], (path,t) => {
      const key = [group,...path].map(slug).join('-');
      put(base,key,t.value);
      refs.set([group,...path].join('.'),key);
    });
  }
  for (const k of keys(d.effect)) {
    const s = d.effect[k].value, key = slug(k);
    assert.equal(s.shadowType,'dropShadow');
    const lengths = [s.offsetX,s.offsetY,s.radius,s.spread].map(v => {
      assert(Number.isFinite(v)); return v+'px';
    });
    put(base,key,lengths.join(' ')+' '+hex(s.color));
    refs.set('effect.'+k,key);
  }
  for (const [mode,map] of Object.entries(themes)) {
    const prefix = 'color roles.color '+mode;
    const roles = get(d,prefix);
    for (const k of keys(roles)) {
      assert.match(roles[k].value,/^\{primitives\.color palettes\./);
      put(map,'color-'+k,variable(alias(roles[k])));
      refs.set(prefix+'.'+k,'color-'+k);
    }
  }
  // The Figma export stores composite styles and a second per-property view.
  // Reject inconsistent edits instead of silently choosing one.
  for (const [mode,map] of Object.entries(sizes)) {
    walk(d.font[mode],(path,t) => {
      const name = 'type-'+path.join('-'), v = t.value;
      const mirror = get(d.typography[mode],path.join('.'));
      const fields = {};
      for (const k of keys(v)) {
        assert.equal(mirror[k]?.value,v[k], 'Typography mismatch '+mode+'.'+name+'.'+k);
        let value = v[k];
        if (k === 'fontFamily') value = JSON.stringify(value)+', sans-serif';
        else if (k === 'fontSize') value = value/16+'rem';
        else if (k === 'lineHeight') value = value/v.fontSize;
        else if (['letterSpacing','paragraphIndent','paragraphSpacing'].includes(k)) value = value/v.fontSize+'em';
        fields[slug(k)] = name+'-'+slug(k);
        put(map,fields[slug(k)],value);
      }
      refs.set(['font',mode,...path].join('.'),fields);
    });
  }
  for (const group of keys(c)) {
    const spec = c[group];
    for (const k of keys(spec)) {
      if (k === 'typography') {
        for (const [mode,map] of Object.entries(sizes)) {
          walk(spec[k][mode],(path,t) => {
            assert(t.value.startsWith('{font.'+mode+'.'));
            for (const [field,target] of Object.entries(alias(t))) {
              put(map,[group,...path,field].map(slug).join('-'),variable(target));
            }
          });
        }
      } else {
        const themed = Object.hasOwn(themes,k);
        walk(spec[k], (path,t) => {
          if (themed) assert(t.value.startsWith('{color roles.color '+k+'.'), 'Use a colour role: '+t.value);
          else assert(t.type !== 'color', 'Colours belong in a theme');
          const name = [group,...(themed ? [] : [k]),...path].map(slug).join('-');
          put(themed ? themes[k] : base, name, variable(alias(t)));
        });
      }
    }
    put(reduced,group+'-motion-duration',variable(group+'-motion-reduced-duration'));
  }
  for (const maps of [themes,sizes]) {
    const [first,...others] = Object.values(maps);
    for (const m of others) assert.deepEqual([...m.keys()].sort(),[...first.keys()].sort());
  }
  const responsive = mode => {
    const min = d.breakpoints[mode].value;
    assert.match(min,/^\d+(\.\d+)?rem$/);
    return '@media (min-width: '+min+') {\n'+block(':root',sizes[mode])+'}\n';
  };
  const css = ['/* Generated by scripts/tokens.mjs. Edit the JSON and regenerate. */',
    block(':root',base),block(':root',themes.light),block(':root[data-theme="dark"]',themes.dark),
    block(':root',sizes.mobile),responsive('tablet'),responsive('desktop'),
    '@media (prefers-reduced-motion: reduce) {\n'+block(':root',reduced)+'}\n'].join('\n');
  const declared = new Set([...css.matchAll(/--([\w-]+):/g)].map(m=>m[1]));
  for (const [,name] of css.matchAll(/var\(--([\w-]+)\)/g)) assert(declared.has(name),name);
  return css;
}

if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  assert(!args.length || (args.length === 1 && args[0] === '--check'), 'Use node scripts/tokens.mjs [--check]');
  const css = generate(), out = new URL('styles/tokens.css',root);
  if (args.length) {
    if (readFileSync(out,'utf8').replace(/\r\n/g,'\n') !== css) {
      throw Error('Stale or edited styles/tokens.css. Run node scripts/tokens.mjs');
    }
    console.log('Token CSS is current.');
  } else {
    mkdirSync(new URL('styles/',root),{recursive:true});
    writeFileSync(out,css);
    console.log('Generated styles/tokens.css');
  }
}

