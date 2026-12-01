import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

test('MY MMD 2027 has parity for Thai, English and Simplified Chinese', async () => {
  const source = await readFile(new URL('../assets/i18n/pages/my-mmd-2027.js', import.meta.url), 'utf8');
  const context = { I18N_DICT: { th: { existing: 'keep' } } };
  runInNewContext(source, context);
  const { th, en, zh } = context.I18N_DICT;
  const keys = Object.keys(th).filter(key => key.startsWith('my_mmd_2027.'));
  assert.equal(th.existing, 'keep');
  assert.ok(keys.length >= 70);
  assert.deepEqual(Object.keys(en), keys);
  assert.deepEqual(Object.keys(zh), keys);
  for (const key of keys) {
    for (const dictionary of [th, en, zh]) assert.ok(dictionary[key].trim(), key);
  }
  assert.match(zh['my_mmd_2027.liff.verify_account'], /[\p{Script=Han}]/u);
});

test('consumer labels have three nonblank strings and unambiguous Thai keys', async () => {
  const {labels} = await import('../assets/i18n/pages/my-mmd-2027-ui-labels.mjs');
  assert.equal(new Set(labels.map(row => row[0])).size, labels.length);
  for (const row of labels) {
    assert.equal(row.length, 3);
    for (const value of row) assert.ok(typeof value === 'string' && value.trim());
  }
});
