import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { offlineHTML } from './offline.mjs';
import { validateDirectoryNames } from './directory-names.mjs';
import { loadProfile } from './test-profile.mjs';

const require = createRequire(import.meta.url);
const CK = require('../calc-kit.js');
const DESCRIPTOR = require('../calc-descriptor.js');
const { messages, detectLanguage, matchLanguage } = require('../locales.js');
const {
  LAW_META,
  getMexicoCityTodayIso,
  isStrictIsoDate,
  isLawReviewDue,
  DEFAULT_STATE,
  fmtUsdCents,
  fmtMxnCents,
  fmtMxnPesos,
  fmtPctBps,
  formatCentsForInput,
  formatFxForInput,
  parseUsdCentsStrict,
  parseFxRateStrict,
  encodeScenarioHash,
  parseScenarioHash,
  parseScenarioHashStatus,
  evaluateRuntimeWithDrafts,
  computeMxImportacionExpress
} = require('../calc.js');

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('R219 test scope is versioned, linked and confirmed', () => {
  const plan = loadProfile(process.cwd());
  assert.ok(!plan.reasons.includes('missing'), 'Restore tools/test-profile.json');
  assert.match(read('docs/HANDOFF.md'), /\]\(\.\.\/tools\/test-profile\.json\)/);
});

test('HTML invariants, ARIA tablist, aria-labelledby on Help dialog, zero inline style attrs, static traceRuleVal = —, and offline SHA-256 CSP bundle', () => {
  const page = read('index.html');
  assert.match(page, /<html\b[^>]*\blang="es-MX"[^>]*\bdata-region="MX"/);
  assert.match(page, /<code id="traceRuleVal"[^>]*>—<\/code>/);
  assert.match(page, /role="tablist"/);
  assert.match(page, /role="tab"[^>]*aria-controls="panelResult"/);
  assert.match(page, /role="tabpanel"/);
  assert.match(page, /<dialog id="helpDialog"[^>]*aria-labelledby="helpDialogTitle"/);
  assert.doesNotMatch(page, /\sstyle="/i, 'index.html must have zero inline style="..." attributes');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(read('style.css'), /@media screen and \(max-width: 960px\)/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);

  const builtOffline = offlineHTML();
  assert.equal(read('offline.html'), builtOffline, 'offline.html must match tools/offline.mjs output');
  assert.doesNotMatch(builtOffline, /data-text="(?:updates|browserUpdates|downloadHelp)"/);
  assert.match(builtOffline, /http-equiv="Content-Security-Policy"/);
  assert.match(builtOffline, /script-src 'sha256-/);
  assert.match(builtOffline, /style-src 'sha256-/);
  assert.doesNotMatch(builtOffline, /unsafe-inline/i);
  assert.doesNotMatch(builtOffline, /script-src 'self'/i);
});

test('Bilingual es + en dictionary completeness (including update keys) and safe fallback', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'es']);
  const esKeys = Object.keys(messages.es).sort();
  const enKeys = Object.keys(messages.en).sort();
  assert.deepEqual(enKeys, esKeys);
  const page = read('index.html');
  for (const [lang, dict] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const k of ['checking', 'latest', 'updated', 'updateFailed']) {
      assert.ok(dict[k]?.trim(), `${lang}.${k}`);
    }
    for (const field of esKeys) assert.ok(dict[field]?.trim(), `${lang}.${field}`);
    for (const [, field] of page.matchAll(/data-text="([^"]+)"/g)) {
      assert.ok(dict[field], `Missing ${lang}.${field} referenced in index.html`);
    }
    for (const [, field] of page.matchAll(/data-aria-label="([^"]+)"/g)) {
      assert.ok(dict[field], `Missing ${lang}.${field} aria-label in index.html`);
    }
  }
  assert.equal(matchLanguage('es-MX'), 'es');
  assert.equal(matchLanguage('en-US'), 'en');
  assert.equal(detectLanguage(['ja-JP']), 'es');
});

test('All 32 independent-hand-calculation Oracles match BOTH computeMxImportacionExpress AND native descriptor engine', () => {
  const oracleDoc = JSON.parse(read('tools/oracles/index.json'));
  const nativeEngine = CK.createCalculatorEngine(DESCRIPTOR);
  assert.ok(oracleDoc.cases.length >= 32, 'Must have 32+ independent Oracles');
  for (const c of oracleDoc.cases) {
    assert.equal(c.origin, 'independent-hand-calculation', c.id);
    assert.ok(['statutory-scenario', 'boundary'].includes(c.kind), c.id);
    const res = computeMxImportacionExpress(c.input, { evaluationDate: c.evaluationDate });
    assert.equal(res.ok, true, `${c.id} computeMxImportacionExpress failed: ${res.reason}`);
    assert.equal(res.ruleSetId, c.ruleVersion, `${c.id}.ruleSetId`);

    const nat = nativeEngine.evaluate(c.input, { evaluationDate: c.evaluationDate });
    assert.equal(nat.actionsAllowed, true, `${c.id} native engine failed: ${nat.reason}`);

    for (const [k, exp] of Object.entries(c.expected)) {
      const natVal = nat.snapshot.outputs[k];
      if (typeof exp === 'boolean') {
        assert.equal(natVal, exp, `${c.id}.native.${k}`);
      } else {
        assert.equal(String(natVal), String(exp), `${c.id}.native.${k}`);
      }
      if (c.expected.simplifiedEligible === true) {
        if (k in res) {
          if (typeof exp === 'boolean') assert.equal(res[k], exp, `${c.id}.${k}`);
          else assert.equal(String(res[k]), String(exp), `${c.id}.${k}`);
        }
      }
    }

    // Verify P0-02 / P0-03 exact null semantics in calc.js when not eligible
    if (c.expected.simplifiedEligible === false) {
      assert.equal(res.globalRateBps, null, `${c.id}.globalRateBps should be null`);
      assert.equal(res.globalTaxUsdCents, null, `${c.id}.globalTaxUsdCents should be null`);
      assert.equal(res.payableTaxMxnPesos, null, `${c.id}.payableTaxMxnPesos should be null`);
      if (c.expected.isRrnaReview) {
        assert.equal(res.simplifiedEligible, null, `${c.id} RRNA simplifiedEligible must be null`);
        assert.equal(res.tierCode, 'RRNA_REVIEW_REQUIRED');
      } else if (c.expected.isZeroCustomsValue) {
        assert.equal(res.simplifiedEligible, false);
        assert.equal(res.tierCode, 'INVALID_CUSTOMS_VALUE');
      } else if (c.expected.isOverLimit) {
        assert.equal(res.simplifiedEligible, false);
        assert.ok(['COURIER_SIMPLIFIED_LIMIT_EXCEEDED', 'POSTAL_SIMPLIFIED_LIMIT_EXCEEDED'].includes(res.tierCode));
      }
    }
  }
});

test('3-state dtaStatus, recipientIdentificationAdvisory, and strict 3-treaty Fracc. II scope', () => {
  const postal50 = computeMxImportacionExpress({ goodsValueUsd: '50.00', freightUsd: '0.00', channel: 'postal' }, { evaluationDate: '2026-06-15' });
  assert.equal(postal50.dtaStatus, 'EXEMPT_CONFIRMED');
  assert.equal(postal50.recipientIdentificationAdvisory, 'POSTAL_STANDARD');

  const postal100 = computeMxImportacionExpress({ goodsValueUsd: '100.00', freightUsd: '0.00', channel: 'postal' }, { evaluationDate: '2026-06-15' });
  assert.equal(postal100.dtaStatus, 'NOT_SEPARATELY_DETERMINED');

  const usmca50 = computeMxImportacionExpress({ goodsValueUsd: '50.00', freightUsd: '0.00', channel: 'courier', originRegime: 'usmca' }, { evaluationDate: '2026-06-15' });
  assert.equal(usmca50.dtaStatus, 'FIXED_ART49_IV_ADVISORY');
  assert.equal(usmca50.dtaAdvisoryFixedPedimentoMxn, 462);
  assert.equal(usmca50.recipientIdentificationAdvisory, 'COURIER_ID_COLLECTION');

  const treaty3 = computeMxImportacionExpress({ goodsValueUsd: '1.00', freightUsd: '0.00', channel: 'courier', originRegime: 'tlcp_paap_tipat' }, { evaluationDate: '2026-06-15' });
  assert.equal(treaty3.tierCode, 'COURIER_TREATY3_EXEMPT_1USD');
  assert.equal(treaty3.dtaStatus, 'FIXED_ART49_IV_ADVISORY');

  const euGeneral = computeMxImportacionExpress({ goodsValueUsd: '1.00', freightUsd: '0.00', channel: 'courier', originRegime: 'general' }, { evaluationDate: '2026-06-15' });
  assert.equal(euGeneral.tierCode, 'COURIER_GENERAL_335');
  assert.equal(euGeneral.globalRateBps, 3350);
  assert.equal(euGeneral.payableTaxMxnPesos, 7);
});

test('Dual-layer input validation: rejects negatives, major-unit numbers, invalid dates, out-of-window, conflicting/unknown/Symbol keys', () => {
  assert.equal(computeMxImportacionExpress({ goodsValueUsd: 120 }, { evaluationDate: '2026-06-15' }).ok, false);
  assert.equal(computeMxImportacionExpress({ fxRateMxnPerUsd: 20 }, { evaluationDate: '2026-06-15' }).ok, false);
  assert.equal(isStrictIsoDate('2026-02-30'), false);
  assert.equal(computeMxImportacionExpress({}, { evaluationDate: '2026-02-30' }).ok, false);
  assert.equal(computeMxImportacionExpress({}, { evaluationDate: '2027-01-01' }).ok, false);
  assert.equal(parseUsdCentsStrict('-0.01').ok, false);
  assert.equal(parseFxRateStrict('0.9999').ok, false);
  assert.equal(parseFxRateStrict('100.0001').ok, false);
  assert.equal(computeMxImportacionExpress({ goodsValueUsd: '10.00', goodsValueUsdCents: 1000 }, { evaluationDate: '2026-06-15' }).ok, false);
  assert.equal(computeMxImportacionExpress({ unknownField: 1 }, { evaluationDate: '2026-06-15' }).ok, false);
  assert.equal(computeMxImportacionExpress({ [Symbol('x')]: 1 }, { evaluationDate: '2026-06-15' }).ok, false);
  const nonEnum = {};
  Object.defineProperty(nonEnum, 'goodsValueUsdCents', { value: 1000, enumerable: false });
  assert.equal(computeMxImportacionExpress(nonEnum, { evaluationDate: '2026-06-15' }).ok, false);
});

test('Scenario hash round-trip, formatters, America/Mexico_City date & directory names', () => {
  assert.equal(encodeScenarioHash(DEFAULT_STATE), '#preset=default');
  assert.deepEqual(parseScenarioHash('#preset=default'), DEFAULT_STATE);

  const custom = { ...DEFAULT_STATE, goodsValueUsdCents: 7500, originRegime: 'usmca' };
  const h = encodeScenarioHash(custom);
  assert.deepEqual(parseScenarioHash(h), custom);

  assert.equal(parseScenarioHashStatus('#bad=1').status, 'invalid');
  assert.equal(parseScenarioHashStatus('#&').status, 'invalid');
  assert.equal(parseScenarioHashStatus('#g=%').status, 'invalid');
  assert.equal(parseScenarioHashStatus('#g=10.00&g=20.00').status, 'invalid');
  assert.equal(parseScenarioHashStatus('#toString=1').status, 'invalid');

  assert.equal(fmtUsdCents(4523), 'US$45.23');
  assert.equal(fmtMxnCents(90450), 'MXN $904.50');
  assert.equal(fmtMxnPesos(904), 'MXN $904');
  assert.equal(fmtPctBps(3350), '33.5%');
  assert.equal(formatCentsForInput(12000), '120.00');
  assert.equal(formatFxForInput(200000), '20.0000');
  assert.equal(typeof getMexicoCityTodayIso(new Date('2026-06-15T12:00:00Z')), 'string');
  assert.equal(isLawReviewDue(new Date('2026-12-30T12:00:00Z')), false);
  assert.equal(isLawReviewDue(new Date('2026-12-31T12:00:00Z')), true);
  assert.equal(evaluateRuntimeWithDrafts(DEFAULT_STATE, { goodsValueUsd: 'abc' }, { evaluationDate: '2026-06-15' }).ok, false);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('Strict V2 persistence, pendingClear retry, corrupt recovery, cross-tab conflict, hashchange restore & sw/site update', async () => {
  function bootApp({ initialStorage = {}, initialHash = '', nowIso = '2026-06-15T12:00:00Z', failSetKey = null, failRemoveKey = null } = {}) {
    const store = new Map(Object.entries(initialStorage));
    const currentNow = new Date(nowIso);
    let throwSetKey = failSetKey;
    let throwRemoveKey = failRemoveKey;

    const nodes = new Map();
    const makeEl = id => {
      if (nodes.has(id)) return nodes.get(id);
      const listeners = new Map();
      const attrs = new Map();
      const n = {
        id, value: '', textContent: '', hidden: false, disabled: false, dataset: {}, style: {},
        classList: {
          _set: new Set(),
          add(c) { this._set.add(c); },
          remove(c) { this._set.delete(c); },
          toggle(c, f) { if (f === undefined ? !this._set.has(c) : f) this._set.add(c); else this._set.delete(c); }
        },
        getAttribute: k => attrs.get(k) ?? null,
        setAttribute: (k, v) => attrs.set(k, String(v)),
        addEventListener: (ev, fn) => {
          if (!listeners.has(ev)) listeners.set(ev, []);
          listeners.get(ev).push(fn);
        },
        dispatch: (ev, payload = {}) => {
          for (const fn of (listeners.get(ev) || [])) fn({ target: n, preventDefault() {}, ...payload });
        }
      };
      nodes.set(id, n);
      return n;
    };

    const allIds = [
      'version', 'langToggleBtn', 'undoStepBtn', 'redoStepBtn', 'share', 'help',
      'lawReview', 'storageBanner', 'storageBannerText', 'recoverStorageBtn', 'errorBanner', 'errorReset',
      'heroTotalOut', 'heroSubOut', 'statusPill',
      'barGoodsFill', 'barCvFill', 'barTaxFill', 'barLandedFill',
      'barGoodsVal', 'barCvVal', 'barTaxVal', 'barLandedVal',
      'taxUsdOut', 'taxUsdSub', 'taxMxnOut', 'taxMxnSub', 'landedUsdOut', 'landedUsdSub', 'landedMxnOut', 'landedMxnSub',
      'rowCvUsdOut', 'rowCvMxnOut', 'rowRateOut', 'rowDtaOut', 'rowIdOut', 'rowRoundingOut', 'traceRuleVal',
      'validationMsg', 'inputValidationMsg', 'policyNotice',
      'copySummaryBtn', 'exportCsvBtn', 'printBtn', 'shareBtn', 'shareIncludeScenarioBtn',
      'resetBtn', 'presetNonFtaBtn', 'presetUsmca17Btn', 'presetUsmca19Btn', 'presetPostal19Btn',
      'goodsValueUsdIn', 'freightUsdIn', 'insuranceUsdIn', 'fxRateIn', 'channelIn', 'originRegimeIn', 'hasRrnaIn',
      'helpDialog', 'closeHelpBtn', 'saveLocalBtn', 'clearSavedBtn', 'toast', 'toastText', 'undoBtn'
    ];
    for (const id of allIds) makeEl(id);

    const winListeners = new Map();
    const loc = { origin: 'https://peterkuo.github.io', pathname: '/mx-importacion-express/', search: '', hash: initialHash, protocol: 'https:' };
    const RealDate = Date;
    class FakeDate extends RealDate {
      constructor(...a) { super(...(a.length ? a : [currentNow.getTime()])); }
      static now() { return currentNow.getTime(); }
    }

    const ctx = {
      console, Date: FakeDate, Intl, BigInt, Math, Number, String, Boolean, Array, Object, Set, Map, JSON, RegExp, Error, TypeError, RangeError,
      setTimeout: fn => { void fn; return 1; }, clearTimeout() {}, setInterval: () => 1, clearInterval() {},
      encodeURIComponent, decodeURIComponent,
      RELEASE: 'v001',
      messages, detectLanguage, matchLanguage,
      CalculatorKit: CK,
      CalculatorDescriptor: DESCRIPTOR,
      MxImportacionExpressCalc: require('../calc.js'),
      navigator: { languages: ['es-MX'] },
      location: loc,
      history: { state: null, replaceState(_s, _t, u) { loc.hash = u.includes('#') ? u.slice(u.indexOf('#')) : ''; } },
      localStorage: {
        getItem: k => store.has(k) ? store.get(k) : null,
        setItem: (k, v) => { if (throwSetKey === k) throw new Error('quota'); store.set(k, String(v)); },
        removeItem: k => { if (throwRemoveKey === k) throw new Error('remove-fail'); store.delete(k); }
      },
      document: {
        documentElement: { lang: 'es-MX' },
        visibilityState: 'visible',
        getElementById: id => nodes.get(id) || null,
        querySelector: () => null,
        querySelectorAll: () => [],
        addEventListener() {}
      },
      window: null
    };
    ctx.window = {
      addEventListener: (ev, fn) => {
        if (!winListeners.has(ev)) winListeners.set(ev, []);
        winListeners.get(ev).push(fn);
      },
      print() {}
    };
    ctx.globalThis = ctx;
    runInNewContext(read('app.js'), ctx);
    return {
      ctx, store, nodes, loc,
      setFailRemove: k => { throwRemoveKey = k; },
      setFailSet: k => { throwSetKey = k; },
      dispatchWin: (ev, payload) => { for (const fn of (winListeners.get(ev) || [])) fn(payload); }
    };
  }

  // 1. Corrupt V2 storage triggers recovery banner and retracts outputs
  const corrupt = bootApp({
    initialStorage: {
      'mx-importacion-express.storageOptIn': '1',
      'mx-importacion-express.storageOptInGen': 'g1',
      'mx-importacion-express.state.v2': '{}'
    }
  });
  assert.equal(corrupt.nodes.get('heroTotalOut').textContent, '—');
  assert.equal(corrupt.nodes.get('storageBanner').hidden, false);
  corrupt.nodes.get('recoverStorageBtn').dispatch('click');
  assert.equal(corrupt.nodes.get('heroTotalOut').textContent, 'US$45.23');

  // 2. Opt-in 2-phase commit, pendingClear retry, and dirty reload guard
  const env = bootApp();
  assert.equal(env.ctx.window.webAppCanReload(), true);
  env.nodes.get('presetUsmca17Btn').dispatch('click');
  assert.equal(env.ctx.window.webAppCanReload(), false);
  env.nodes.get('saveLocalBtn').dispatch('click');
  assert.equal(env.store.get('mx-importacion-express.storageOptIn'), '1');
  assert.equal(env.ctx.window.webAppCanReload(), true);

  // Fail remove during opt-out → pendingClear = true → webAppCanReload() === false → retry succeeds!
  env.setFailRemove('mx-importacion-express.storageOptIn');
  env.nodes.get('saveLocalBtn').dispatch('click');
  assert.equal(env.ctx.window.webAppCanReload(), false);
  env.setFailRemove(null);
  env.nodes.get('saveLocalBtn').dispatch('click');
  assert.equal(env.store.has('mx-importacion-express.storageOptIn'), false);
  assert.equal(env.store.has('mx-importacion-express.state.v2'), false);

  // 3. Invalid hashchange retracts; clearing hash back to "" restores valid state
  env.loc.hash = '#bad=1';
  env.dispatchWin('hashchange', {});
  assert.equal(env.nodes.get('heroTotalOut').textContent, '—');
  env.loc.hash = '';
  env.dispatchWin('hashchange', {});
  assert.equal(env.nodes.get('heroTotalOut').textContent, 'US$45.23');

  // 4. sw.js checkAndUpdate preserves nextCache on failure
  let deletedCaches = [];
  const swListeners = new Map();
  const swCtx = {
    RELEASE: 'v001',
    importScripts() {},
    fetch: async () => ({ ok: true, text: async () => "const RELEASE = 'v002';" }),
    caches: {
      open: async () => ({
        addAll: async () => { throw new Error('offline'); },
        match: async () => null
      }),
      delete: async k => { deletedCaches.push(k); return true; },
      keys: async () => []
    },
    self: null
  };
  swCtx.self = {
    location: { origin: 'https://peterkuo.github.io' },
    addEventListener: (ev, fn) => swListeners.set(ev, fn),
    skipWaiting() {},
    clients: { claim: async () => {} }
  };
  runInNewContext(read('sw.js'), swCtx);
  const posted = [];
  await new Promise(resolve => {
    swListeners.get('message')({
      data: 'check-and-update',
      ports: [{ postMessage: v => { posted.push(v); resolve(); } }],
      waitUntil: p => p
    });
  });
  assert.equal(posted[0], null);
  assert.equal(deletedCaches.length, 0, 'sw.js must NEVER delete nextCache on prime failure');
});
