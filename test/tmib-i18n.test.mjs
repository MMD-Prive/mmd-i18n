import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const catalog = read('assets/i18n/pages/tmib.js');
const runtime = read('assets/i18n/pages/tmib.runtime.js');
const window = { I18N_DICT: {th: {'existing.key': 'เดิม'}} };
vm.runInNewContext(catalog, {window});
const dict = window.I18N_DICT;

test('TMIB provides unambiguous source copy and nonempty EN and ZH for each key', () => {
  assert.equal(dict.th['existing.key'], 'เดิม');
  const keys = Object.keys(dict.th).filter(k => k.startsWith('tmib.'));
  const seen = new Set();
  for (const key of keys) {
    const source = dict.th[key].trim().replace(/\s+/g, ' ');
    assert.ok(source && !seen.has(source), key);
    seen.add(source);
    for (const code of ['en', 'zh']) {
      assert.ok(dict[code][key]?.trim(), key);
      assert.doesNotMatch(dict[code][key], /[ก-ฺเ-๎]/, key);
    }
  }
});

test('episode cards, accessible links, access details and memories stay aligned', () => {
  for (const lang of ['th', 'en', 'zh']) {
    const t = key => dict[lang]['tmib.' + key];
    for (let i = 1; i <= 8; i++) {
      const key = 'ep0' + i;
      for (const kind of ['read', 'heading']) {
        const label = t(key + '.' + kind);
        assert.ok(label.includes(key.toUpperCase()) && label.includes(t(key + '.title')), label);
      }
      assert.ok(t(key + '.summary'));
    }
    for (const id of ['1', '2', '3', 'Secret', '4', '5']) {
      assert.ok(t('hiei.tab' + id).includes(t('hiei.act' + id)));
    }
    for (const [key, value] of [['member', '690'], ['elite', '4,990'], ['red', '11,499']]) {
      assert.ok(t('plans.' + key + 'Price').includes(value));
    }
    for (const level of ['Red Card', 'Black Card', 'VIP']) assert.ok(t('hiei.tiers').includes(level));
    for (const name of ['HIMA', 'HITO', 'HIEI', 'HIRO']) {
      assert.ok(t('tile.' + name + 'Now').includes(name));
      assert.ok(t('tile.' + name + 'Then').includes(name));
      assert.ok(t('player.join' + name).includes(name));
    }
  }
});

test('the TMIB adapter never starts on readers, character pages or similar URLs', () => {
  for (const pathname of ['/tmib/act-001', '/tmib/hiei', '/tmib/act-hiei-03', '/tmib/stories/preview', '/trustme2']) {
    vm.runInNewContext(runtime, {window: {location: {pathname}}, document: {}});
  }
});

test('the checked-in Webflow loader and TMIB bundle have matching SHA-384 digests', () => {
  const dest = 'dist/webflow-i18n/';
  const metadata = JSON.parse(read(dest + 'integrity.json'));
  const integrity = text => 'sha384-' + createHash('sha384').update(text).digest('base64');
  const loader = read(dest + 'global-loader.js');
  const bundle = read(dest + 'tmib.js');
  assert.equal(integrity(loader), metadata.loaderIntegrity);
  assert.equal(integrity(bundle), metadata.bundles.tmib.integrity);
  assert.ok(loader.includes('"tmib":"' + integrity(bundle) + '"'));
  assert.ok(bundle.includes(catalog) && bundle.includes(runtime));
  assert.doesNotThrow(() => new vm.Script(bundle));
});
