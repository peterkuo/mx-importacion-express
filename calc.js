'use strict';
// Mexico 2026 Express Courier & SEPOMEX Postal Simplified Import Tax Engine (RGCE 2026 Reglas 3.7.2, 3.7.5, 3.7.35).
// Exact BigInt USD cents (1 USD = 100n) & 4-decimal FX (1.0000 = 10000n) — zero IEEE-754 floats.

(function (root) {
  const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
  const CK = isNodeCjs
    ? require('./calc-kit.js')
    : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
  const DESCRIPTOR = isNodeCjs
    ? require('./calc-descriptor.js')
    : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

  if (!CK || !DESCRIPTOR) {
    throw new Error('CalculatorKit (calc-kit.js) and CalculatorDescriptor (calc-descriptor.js) must be loaded before calc.js');
  }

  const LAW_META = Object.freeze({
    region: 'MX',
    jurisdiction: 'Mexico',
    taxYear: 2026,
    effectiveFrom: '2026-01-01',
    effectiveTo: '2026-12-31',
    reviewDue: '2026-12-31',
    authority: DESCRIPTOR.LAW_META.authority,
    officialUrl: 'https://dof.gob.mx/nota_detalle_popup.php?codigo=5777199',
    checkedAt: '2026-12-30',
    timeZone: 'America/Mexico_City',
    sources: DESCRIPTOR.LAW_META.sources,
    exclusions: DESCRIPTOR.LAW_META.exclusions,
    assumptions: DESCRIPTOR.LAW_META.assumptions
  });

  const VALID_CHANNELS = Object.freeze(['courier', 'postal']);
  const VALID_ORIGIN_REGIMES = Object.freeze(['general', 'usmca', 'tlcp_paap_tipat']);
  const VALID_BOOL_FLAGS = Object.freeze(['0', '1']);

  const DEFAULT_STATE = Object.freeze({
    goodsValueUsdCents: 12000,
    freightUsdCents: 1500,
    insuranceUsdCents: 0,
    fxRateScaled: 200000,
    channel: 'courier',
    originRegime: 'general',
    hasRrna: '0'
  });

  const SCENARIO_PRESETS = Object.freeze({
    nonFtaCourier: Object.freeze({ ...DEFAULT_STATE }),
    usmcaMid17: Object.freeze({
      goodsValueUsdCents: 7500,
      freightUsdCents: 1000,
      insuranceUsdCents: 0,
      fxRateScaled: 200000,
      channel: 'courier',
      originRegime: 'usmca',
      hasRrna: '0'
    }),
    usmcaUpper19: Object.freeze({
      goodsValueUsdCents: 18000,
      freightUsdCents: 2000,
      insuranceUsdCents: 0,
      fxRateScaled: 200000,
      channel: 'courier',
      originRegime: 'usmca',
      hasRrna: '0'
    }),
    sepomexPostal19: Object.freeze({
      goodsValueUsdCents: 8500,
      freightUsdCents: 1500,
      insuranceUsdCents: 0,
      fxRateScaled: 200000,
      channel: 'postal',
      originRegime: 'general',
      hasRrna: '0'
    })
  });

  const nativeEngine = CK.createCalculatorEngine(DESCRIPTOR);

  function getMexicoCityTodayIso(now = new Date()) {
    const dt = now instanceof Date ? now : new Date(now);
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Mexico_City',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(dt);
    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  }

  function isStrictIsoDate(iso) {
    if (typeof iso !== 'string') return false;
    return CK.parseStrictIsoDate(iso).status === 'ok';
  }

  function isLawReviewDue(now = new Date()) {
    const today = getMexicoCityTodayIso(now);
    return today >= LAW_META.reviewDue;
  }

  function formatCentsForInput(cents) {
    const n = typeof cents === 'bigint' ? cents : BigInt(Math.trunc(Number(cents) || 0));
    const neg = n < 0n;
    const abs = neg ? -n : n;
    const whole = abs / 100n;
    const frac = (abs % 100n).toString().padStart(2, '0');
    return `${neg ? '-' : ''}${whole}.${frac}`;
  }

  function formatFxForInput(scaled) {
    const n = typeof scaled === 'bigint' ? scaled : BigInt(Math.trunc(Number(scaled) || 0));
    const whole = n / 10000n;
    const frac = (n % 10000n).toString().padStart(4, '0');
    return `${whole}.${frac}`;
  }

  function groupIntStr(intStr) {
    return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function fmtUsdCents(cents) {
    if (cents === null || cents === undefined) return '—';
    const n = typeof cents === 'bigint' ? cents : BigInt(cents);
    const neg = n < 0n;
    const abs = neg ? -n : n;
    const whole = groupIntStr((abs / 100n).toString());
    const frac = (abs % 100n).toString().padStart(2, '0');
    return `${neg ? '-' : ''}US$${whole}.${frac}`;
  }

  function fmtMxnCents(cents) {
    if (cents === null || cents === undefined) return '—';
    const n = typeof cents === 'bigint' ? cents : BigInt(cents);
    const neg = n < 0n;
    const abs = neg ? -n : n;
    const whole = groupIntStr((abs / 100n).toString());
    const frac = (abs % 100n).toString().padStart(2, '0');
    return `${neg ? '-' : ''}MXN $${whole}.${frac}`;
  }

  function fmtMxnPesos(pesos) {
    if (pesos === null || pesos === undefined) return '—';
    const n = typeof pesos === 'bigint' ? pesos : BigInt(pesos);
    const neg = n < 0n;
    const abs = neg ? -n : n;
    return `${neg ? '-' : ''}MXN $${groupIntStr(abs.toString())}`;
  }

  function fmtPctBps(bps) {
    if (bps === null || bps === undefined) return '—';
    const n = typeof bps === 'bigint' ? bps : BigInt(bps);
    const whole = n / 100n;
    const frac = n % 100n;
    if (frac === 0n) return `${whole}%`;
    if (frac % 10n === 0n) return `${whole}.${frac / 10n}%`;
    return `${whole}.${frac.toString().padStart(2, '0')}%`;
  }

  function parseUsdCentsStrict(raw, minCents = 0, maxCents = 500000000) {
    if (typeof raw !== 'string') return { ok: false, reason: 'not-string', cents: null };
    const s = raw.trim();
    if (!s || !/^\d+(?:\.\d{1,2})?$/.test(s)) return { ok: false, reason: 'invalid-format', cents: null };
    const [w, f = ''] = s.split('.');
    const centsBig = BigInt(w) * 100n + BigInt(f.padEnd(2, '0'));
    if (centsBig < BigInt(minCents) || centsBig > BigInt(maxCents)) {
      return { ok: false, reason: 'out-of-range', cents: null };
    }
    return { ok: true, reason: null, cents: Number(centsBig) };
  }

  function parseFxRateStrict(raw, minScaled = 10000, maxScaled = 1000000) {
    if (typeof raw !== 'string') return { ok: false, reason: 'not-string', scaled: null };
    const s = raw.trim();
    if (!s || !/^\d+(?:\.\d{1,4})?$/.test(s)) return { ok: false, reason: 'invalid-format', scaled: null };
    const [w, f = ''] = s.split('.');
    const scaledBig = BigInt(w) * 10000n + BigInt(f.padEnd(4, '0'));
    if (scaledBig < BigInt(minScaled) || scaledBig > BigInt(maxScaled)) {
      return { ok: false, reason: 'out-of-range', scaled: null };
    }
    return { ok: true, reason: null, scaled: Number(scaledBig) };
  }

  const ALLOWED_KEYS = new Set([
    'goodsValueUsd', 'goodsValueUsdCents',
    'freightUsd', 'freightUsdCents',
    'insuranceUsd', 'insuranceUsdCents',
    'fxRateMxnPerUsd', 'fxRateScaled',
    'channel', 'originRegime', 'hasRrna'
  ]);

  function normalizeInputs(inputObj = {}) {
    if (!inputObj || typeof inputObj !== 'object' || Array.isArray(inputObj)) {
      return { ok: false, reason: 'invalid-input-object' };
    }
    if (Object.getOwnPropertySymbols(inputObj).length > 0) {
      return { ok: false, reason: 'symbol-keys-disallowed' };
    }
    const allOwnNames = Object.getOwnPropertyNames(inputObj);
    const enumNames = Object.keys(inputObj);
    if (allOwnNames.length !== enumNames.length) {
      return { ok: false, reason: 'non-enumerable-keys-disallowed' };
    }
    for (const k of allOwnNames) {
      if (!ALLOWED_KEYS.has(k)) return { ok: false, reason: `unknown-key:${k}` };
    }

    const resolveMoney = (majorKey, minorKey, defMinor, minMinor, maxMinor) => {
      const hasMaj = Object.prototype.hasOwnProperty.call(inputObj, majorKey);
      const hasMin = Object.prototype.hasOwnProperty.call(inputObj, minorKey);
      if (hasMaj && hasMin) return { ok: false, reason: `conflicting-keys:${majorKey}` };
      if (hasMaj) {
        if (typeof inputObj[majorKey] !== 'string') return { ok: false, reason: `major-must-be-string:${majorKey}` };
        const p = parseUsdCentsStrict(inputObj[majorKey], minMinor, maxMinor);
        return p.ok ? { ok: true, val: p.cents } : { ok: false, reason: `${majorKey}:${p.reason}` };
      }
      if (hasMin) {
        const v = inputObj[minorKey];
        if (typeof v !== 'number' || !Number.isSafeInteger(v) || v < minMinor || v > maxMinor) {
          return { ok: false, reason: `invalid-minor:${minorKey}` };
        }
        return { ok: true, val: v };
      }
      return { ok: true, val: defMinor };
    };

    const gRes = resolveMoney('goodsValueUsd', 'goodsValueUsdCents', DEFAULT_STATE.goodsValueUsdCents, 0, 500000000);
    if (!gRes.ok) return gRes;
    const fRes = resolveMoney('freightUsd', 'freightUsdCents', DEFAULT_STATE.freightUsdCents, 0, 50000000);
    if (!fRes.ok) return fRes;
    const iRes = resolveMoney('insuranceUsd', 'insuranceUsdCents', DEFAULT_STATE.insuranceUsdCents, 0, 50000000);
    if (!iRes.ok) return iRes;

    const hasFxMaj = Object.prototype.hasOwnProperty.call(inputObj, 'fxRateMxnPerUsd');
    const hasFxMin = Object.prototype.hasOwnProperty.call(inputObj, 'fxRateScaled');
    if (hasFxMaj && hasFxMin) return { ok: false, reason: 'conflicting-keys:fxRateMxnPerUsd' };
    let fxScaled = DEFAULT_STATE.fxRateScaled;
    if (hasFxMaj) {
      if (typeof inputObj.fxRateMxnPerUsd !== 'string') return { ok: false, reason: 'major-must-be-string:fxRateMxnPerUsd' };
      const p = parseFxRateStrict(inputObj.fxRateMxnPerUsd, 10000, 1000000);
      if (!p.ok) return { ok: false, reason: `fxRateMxnPerUsd:${p.reason}` };
      fxScaled = p.scaled;
    } else if (hasFxMin) {
      const v = inputObj.fxRateScaled;
      if (typeof v !== 'number' || !Number.isSafeInteger(v) || v < 10000 || v > 1000000) {
        return { ok: false, reason: 'invalid-minor:fxRateScaled' };
      }
      fxScaled = v;
    }

    const channel = Object.prototype.hasOwnProperty.call(inputObj, 'channel') ? inputObj.channel : DEFAULT_STATE.channel;
    if (!VALID_CHANNELS.includes(channel)) return { ok: false, reason: 'invalid-channel' };

    const originRegime = Object.prototype.hasOwnProperty.call(inputObj, 'originRegime') ? inputObj.originRegime : DEFAULT_STATE.originRegime;
    if (!VALID_ORIGIN_REGIMES.includes(originRegime)) return { ok: false, reason: 'invalid-originRegime' };

    const hasRrna = Object.prototype.hasOwnProperty.call(inputObj, 'hasRrna') ? inputObj.hasRrna : DEFAULT_STATE.hasRrna;
    if (!VALID_BOOL_FLAGS.includes(hasRrna)) return { ok: false, reason: 'invalid-hasRrna' };

    return {
      ok: true,
      state: {
        goodsValueUsdCents: gRes.val,
        freightUsdCents: fRes.val,
        insuranceUsdCents: iRes.val,
        fxRateScaled: fxScaled,
        channel,
        originRegime,
        hasRrna
      }
    };
  }

  function computeMxImportacionExpress(inputObj = {}, { evaluationDate = getMexicoCityTodayIso(new Date()) } = {}) {
    if (!isStrictIsoDate(evaluationDate)) {
      return { ok: false, actionsAllowed: false, reason: 'invalid-evaluation-date' };
    }
    const norm = normalizeInputs(inputObj);
    if (!norm.ok) {
      return { ok: false, actionsAllowed: false, reason: norm.reason };
    }
    const st = norm.state;
    const nat = nativeEngine.evaluate({
      goodsValueUsd: formatCentsForInput(st.goodsValueUsdCents),
      freightUsd: formatCentsForInput(st.freightUsdCents),
      insuranceUsd: formatCentsForInput(st.insuranceUsdCents),
      fxRateMxnPerUsd: formatFxForInput(st.fxRateScaled),
      channel: st.channel,
      originRegime: st.originRegime,
      hasRrna: st.hasRrna
    }, { evaluationDate });

    if (!nat.actionsAllowed) {
      return { ok: false, actionsAllowed: false, reason: nat.reason || 'out-of-effective-window' };
    }

    const cvUsd = BigInt(st.goodsValueUsdCents) + BigInt(st.freightUsdCents) + BigInt(st.insuranceUsdCents);
    const fx = BigInt(st.fxRateScaled);
    const cvMxnCents = (cvUsd * fx + 5000n) / 10000n;
    const recipientIdentificationAdvisory = st.channel === 'courier' ? 'COURIER_ID_COLLECTION' : 'POSTAL_STANDARD';

    const baseOut = {
      ok: true,
      actionsAllowed: true,
      reason: null,
      ruleSetId: nat.snapshot.ruleSetId,
      evaluationDate,
      state: st,
      customsValueUsdCents: Number(cvUsd),
      customsValueMxnCents: Number(cvMxnCents),
      recipientIdentificationAdvisory
    };

    // P0-02: Zero customs value is NEVER treated as statutory exemption
    if (cvUsd === 0n) {
      return {
        ...baseOut,
        simplifiedEligible: false,
        tierCode: 'INVALID_CUSTOMS_VALUE',
        dtaStatus: 'NOT_SEPARATELY_DETERMINED',
        dtaAdvisoryFixedPedimentoMxn: 0,
        globalRateBps: null,
        globalTaxUsdCents: null,
        totalLandedUsdCents: null,
        rawTaxMxnCents: null,
        payableTaxMxnPesos: null,
        totalLandedMxnCents: null
      };
    }

    // P0-03: RRNA requires review (do NOT claim formal Pedimento A1 is universally mandatory)
    if (st.hasRrna === '1') {
      return {
        ...baseOut,
        simplifiedEligible: null,
        tierCode: 'RRNA_REVIEW_REQUIRED',
        dtaStatus: 'NOT_SEPARATELY_DETERMINED',
        dtaAdvisoryFixedPedimentoMxn: 0,
        globalRateBps: null,
        globalTaxUsdCents: null,
        totalLandedUsdCents: null,
        rawTaxMxnCents: null,
        payableTaxMxnPesos: null,
        totalLandedMxnCents: null
      };
    }

    let tierCode = '';
    let globalRateBps = 0n;
    let dtaStatus = 'NOT_SEPARATELY_DETERMINED';
    let dtaAdvisoryFixedPedimentoMxn = 0;

    if (st.channel === 'courier') {
      if (cvUsd > 250000n) {
        return {
          ...baseOut,
          simplifiedEligible: false,
          tierCode: 'COURIER_SIMPLIFIED_LIMIT_EXCEEDED',
          dtaStatus: 'NOT_SEPARATELY_DETERMINED',
          dtaAdvisoryFixedPedimentoMxn: 0,
          globalRateBps: null,
          globalTaxUsdCents: null,
          totalLandedUsdCents: null,
          rawTaxMxnCents: null,
          payableTaxMxnPesos: null,
          totalLandedMxnCents: null
        };
      }
      if (st.originRegime === 'usmca') {
        if (cvUsd <= 5000n) {
          tierCode = 'COURIER_USMCA_EXEMPT_50USD';
          globalRateBps = 0n;
          dtaStatus = 'FIXED_ART49_IV_ADVISORY';
          dtaAdvisoryFixedPedimentoMxn = 462;
        } else if (cvUsd <= 11700n) {
          tierCode = 'COURIER_USMCA_17';
          globalRateBps = 1700n;
        } else {
          tierCode = 'COURIER_USMCA_19';
          globalRateBps = 1900n;
        }
      } else if (st.originRegime === 'tlcp_paap_tipat') {
        if (cvUsd <= 100n) {
          tierCode = 'COURIER_TREATY3_EXEMPT_1USD';
          globalRateBps = 0n;
          dtaStatus = 'FIXED_ART49_IV_ADVISORY';
          dtaAdvisoryFixedPedimentoMxn = 462;
        } else {
          tierCode = 'COURIER_TREATY3_GENERAL_335';
          globalRateBps = 3350n;
        }
      } else {
        tierCode = 'COURIER_GENERAL_335';
        globalRateBps = 3350n;
      }
    } else {
      // SEPOMEX / Correos de México (Regla 3.7.2)
      if (cvUsd > 100000n) {
        return {
          ...baseOut,
          simplifiedEligible: false,
          tierCode: 'POSTAL_SIMPLIFIED_LIMIT_EXCEEDED',
          dtaStatus: 'NOT_SEPARATELY_DETERMINED',
          dtaAdvisoryFixedPedimentoMxn: 0,
          globalRateBps: null,
          globalTaxUsdCents: null,
          totalLandedUsdCents: null,
          rawTaxMxnCents: null,
          payableTaxMxnPesos: null,
          totalLandedMxnCents: null
        };
      }
      if (cvUsd <= 5000n) {
        tierCode = 'POSTAL_EXEMPT_50USD';
        globalRateBps = 0n;
        dtaStatus = 'EXEMPT_CONFIRMED';
      } else {
        tierCode = 'POSTAL_GLOBAL_19';
        globalRateBps = 1900n;
        dtaStatus = 'NOT_SEPARATELY_DETERMINED';
      }
    }

    const globalTaxUsdCents = (cvUsd * globalRateBps + 5000n) / 10000n;
    const totalLandedUsdCents = cvUsd + globalTaxUsdCents;
    // P1-05: Single rounding from unrounded USD * FX * rate to MXN centavos, then CFF Art. 20 (párrafo décimo segundo) half-down at .50
    const rawTaxMxnCents = (cvUsd * fx * globalRateBps + 50000000n) / 100000000n;
    const payableTaxMxnPesos = (rawTaxMxnCents + 49n) / 100n;
    const totalLandedMxnCents = cvMxnCents + payableTaxMxnPesos * 100n;

    return {
      ...baseOut,
      simplifiedEligible: true,
      tierCode,
      dtaStatus,
      dtaAdvisoryFixedPedimentoMxn,
      globalRateBps: Number(globalRateBps),
      globalTaxUsdCents: Number(globalTaxUsdCents),
      totalLandedUsdCents: Number(totalLandedUsdCents),
      rawTaxMxnCents: Number(rawTaxMxnCents),
      payableTaxMxnPesos: Number(payableTaxMxnPesos),
      totalLandedMxnCents: Number(totalLandedMxnCents)
    };
  }

  function evaluateRuntimeWithDrafts(stateObj, draftsObj = {}, opts = {}) {
    if (draftsObj && Object.keys(draftsObj).length > 0) {
      return { ok: false, actionsAllowed: false, reason: 'invalid-draft' };
    }
    return computeMxImportacionExpress(stateObj, opts);
  }

  function statesEqual(a, b) {
    return a.goodsValueUsdCents === b.goodsValueUsdCents &&
      a.freightUsdCents === b.freightUsdCents &&
      a.insuranceUsdCents === b.insuranceUsdCents &&
      a.fxRateScaled === b.fxRateScaled &&
      a.channel === b.channel &&
      a.originRegime === b.originRegime &&
      a.hasRrna === b.hasRrna;
  }

  function encodeScenarioHash(st) {
    if (statesEqual(st, DEFAULT_STATE)) return '#preset=default';
    const parts = [
      `g=${formatCentsForInput(st.goodsValueUsdCents)}`,
      `f=${formatCentsForInput(st.freightUsdCents)}`,
      `i=${formatCentsForInput(st.insuranceUsdCents)}`,
      `fx=${formatFxForInput(st.fxRateScaled)}`,
      `ch=${encodeURIComponent(st.channel)}`,
      `or=${encodeURIComponent(st.originRegime)}`,
      `rr=${encodeURIComponent(st.hasRrna)}`
    ];
    return `#${parts.join('&')}`;
  }

  const HASH_ALLOWED_KEYS = Object.freeze({
    preset: true, g: true, f: true, i: true, fx: true, ch: true, or: true, rr: true
  });

  function parseScenarioHashStatus(rawHash) {
    if (!rawHash || rawHash === '#') return { status: 'none', state: null, reason: null };
    const body = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
    if (!body) return { status: 'none', state: null, reason: null };

    const seen = Object.create(null);
    const pairs = body.split('&');
    for (const pair of pairs) {
      if (!pair) return { status: 'invalid', state: null, reason: 'empty-param' };
      const eqIdx = pair.indexOf('=');
      if (eqIdx <= 0) return { status: 'invalid', state: null, reason: 'missing-equals' };
      let k, v;
      try {
        k = decodeURIComponent(pair.slice(0, eqIdx));
        v = decodeURIComponent(pair.slice(eqIdx + 1));
      } catch {
        return { status: 'invalid', state: null, reason: 'uri-decode-error' };
      }
      if (!Object.prototype.hasOwnProperty.call(HASH_ALLOWED_KEYS, k)) {
        return { status: 'invalid', state: null, reason: `unknown-param:${k}` };
      }
      if (Object.prototype.hasOwnProperty.call(seen, k)) {
        return { status: 'invalid', state: null, reason: `duplicate-param:${k}` };
      }
      seen[k] = v;
    }

    if (Object.prototype.hasOwnProperty.call(seen, 'preset')) {
      if (Object.keys(seen).length !== 1) return { status: 'invalid', state: null, reason: 'preset-mixed' };
      if (seen.preset === 'default') return { status: 'valid', state: { ...DEFAULT_STATE }, reason: null };
      if (Object.prototype.hasOwnProperty.call(SCENARIO_PRESETS, seen.preset)) {
        return { status: 'valid', state: { ...SCENARIO_PRESETS[seen.preset] }, reason: null };
      }
      return { status: 'invalid', state: null, reason: 'unknown-preset' };
    }

    const mapped = {};
    if (Object.prototype.hasOwnProperty.call(seen, 'g')) mapped.goodsValueUsd = seen.g;
    if (Object.prototype.hasOwnProperty.call(seen, 'f')) mapped.freightUsd = seen.f;
    if (Object.prototype.hasOwnProperty.call(seen, 'i')) mapped.insuranceUsd = seen.i;
    if (Object.prototype.hasOwnProperty.call(seen, 'fx')) mapped.fxRateMxnPerUsd = seen.fx;
    if (Object.prototype.hasOwnProperty.call(seen, 'ch')) mapped.channel = seen.ch;
    if (Object.prototype.hasOwnProperty.call(seen, 'or')) mapped.originRegime = seen.or;
    if (Object.prototype.hasOwnProperty.call(seen, 'rr')) mapped.hasRrna = seen.rr;

    const norm = normalizeInputs(mapped);
    if (!norm.ok) return { status: 'invalid', state: null, reason: norm.reason };
    return { status: 'valid', state: norm.state, reason: null };
  }

  function parseScenarioHash(rawHash) {
    const res = parseScenarioHashStatus(rawHash);
    return res.status === 'valid' ? res.state : null;
  }

  const api = {
    LAW_META,
    VALID_CHANNELS,
    VALID_ORIGIN_REGIMES,
    VALID_BOOL_FLAGS,
    DEFAULT_STATE,
    SCENARIO_PRESETS,
    getMexicoCityTodayIso,
    isStrictIsoDate,
    isLawReviewDue,
    formatCentsForInput,
    formatFxForInput,
    fmtUsdCents,
    fmtMxnCents,
    fmtMxnPesos,
    fmtPctBps,
    parseUsdCentsStrict,
    parseFxRateStrict,
    encodeScenarioHash,
    parseScenarioHashStatus,
    parseScenarioHash,
    computeMxImportacionExpress,
    evaluateRuntimeWithDrafts
  };

  if (isNodeCjs) {
    module.exports = api;
  } else {
    root.MxImportacionExpressCalc = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
