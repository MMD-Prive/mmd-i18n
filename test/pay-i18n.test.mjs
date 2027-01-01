import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const catalog = read('assets/i18n/pages/pay.js');
const runtime = read('assets/i18n/pages/pay.runtime.js');
const routes = JSON.parse(read('scripts/webflow-i18n-routes.json'));
const window = { I18N_DICT: { th: { existing: 'เดิม' } } };
vm.runInNewContext(catalog, {window});
const { th, en, zh } = window.I18N_DICT;

test('pay bundle is limited to the two Curated pages', () => {
  assert.deepEqual(routes.routes.filter(r => r.name === 'pay'), [
    { name: 'pay', exact: ['/pay/membership', '/pay/checkout'] }
  ]);
  assert.deepEqual(routes.bundles.pay, ['pages/pay.js', 'pages/pay.runtime.js']);
  for (const pathname of ['/', '/pay', '/pay/checkout/extra', '/sigil/pay/checkout']) {
    vm.runInNewContext(runtime, {window: {location: {pathname}}, document: {}});
  }
});

test('each payment key has complete translations, with numbers preserved', () => {
  assert.equal(th.existing, 'เดิม');
  const numbers = s => s.replace(/one-year|一年/g, '1').replace(/four|四/g, '4').match(/\d+(?:,\d{3})*/g) || [];
  for (const group of ['membership', 'checkout']) {
    const keys = Object.keys(th).filter(k => k.startsWith('pay.' + group + '.'));
    assert.ok(keys.length > 40);
    for (const key of keys) {
      for (const table of [en, zh]) {
        assert.ok(table[key]?.trim(), key);
        assert.doesNotMatch(table[key], /[ก-๙]/, key);
        assert.deepEqual(numbers(table[key]), numbers(th[key]), key);
      }
    }
  }
});

test('payment proof stays pending and duplicate Red Card payments are discouraged', () => {
  assert.match(en['pay.checkout.statusInfo'], /does not automatically confirm/);
  assert.match(zh['pay.checkout.statusInfo'], /不会自动确认/);
  for (const state of ['paid', 'reviewing', 'previous']) {
    assert.match(en['pay.membership.state.' + state], /Do not pay again/);
    assert.match(zh['pay.membership.state.' + state], /勿重复付款/);
  }
});
