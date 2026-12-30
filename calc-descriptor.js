'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "mx-importacion-express",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D",
    "F"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "MX",
    "jurisdiction": "Mexico",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2026-12-31",
    "authority": "Servicio de Administración Tributaria (SAT) & Agencia Nacional de Aduanas de México (ANAM) — Reglas Generales de Comercio Exterior (RGCE) para 2026 (DOF 2025-12-27, codigo=5777199, Reglas 3.7.2, 3.7.4, 3.7.5, 3.7.6, 3.7.35; 1ra–4ta RMRGCE 2026), Ley Aduanera (Arts. 59, 64–66, 88, 88 Bis), LFD Art. 49 Fracc. IV (RMF 2026 Anexo 4: MXN $462.00), and CFF Art. 20 (párrafo décimo segundo)",
    "officialUrl": "https://dof.gob.mx/nota_detalle_popup.php?codigo=5777199",
    "checkedAt": "2026-12-30",
    "timeZone": "America/Mexico_City",
    "sources": [
      "SHCP / SAT — DOF (2025-12-27, codigo=5777199): Reglas Generales de Comercio Exterior (RGCE) para 2026 y Anexo 13 (Reglas 3.7.2 SEPOMEX, 3.7.4, 3.7.5 Mensajería T1 <= US$2,500, 3.7.6 alcohol/tabaco, 3.7.35 tasas globales 33.5% / 17% / 19% / $50 / $1).",
      "SAT — Normatividad RGCE 2026 & 1ra–4ta Resoluciones de Modificaciones RGCE 2026; Cuarta RMRGCE 2025 (DOF 2025-07-28, eff. 2025-08-15); Anexo 2 Ficha 125/LA.",
      "Cámara de Diputados — Ley Aduanera (Arts. 59, 64–66, 88, 88 Bis), Ley Federal de Derechos (Art. 49 Fracc. IV & RMF 2026 Anexo 4 fixed DTA MXN $462.00), and Código Fiscal de la Federación (Art. 20 Banxico FX & párrafo décimo segundo whole-peso rounding: 1–50 centavos down, 51–99 centavos up)."
    ],
    "exclusions": [
      "Excludes alcoholic beverages, beer, cigarettes, cigars, and manufactured tobacco (subject to punitive global rates of 47%–691% under RGCE Regla 3.7.6, IEPS, marbetes, and sanitary permits), firearms, and prohibited goods.",
      "Excludes goods with unresolved RRNA/NOMs/compensatory duties (routed to RRNA_REVIEW_REQUIRED), shipments exceeding simplified ceilings (> US$2,500 courier / > US$1,000 postal), split-shipment anti-evasion audits, and private carrier brokerage/administrative fees."
    ],
    "assumptions": [
      "All arithmetic uses exact BigInt USD cents (1 USD = 100n) and 4-decimal reference FX (1.0000 = 10000n; zero IEEE-754 floats). Freight and insurance are additive only if not already included in the merchandise price (Ley Aduanera Arts. 64–66).",
      "MXN payable tax is an estimator reference using single-rounding from unrounded USD * FX * globalRate to MXN centavos (HALF_UP) followed by CFF Art. 20 párrafo décimo segundo whole-peso rounding (1–50 centavos down, 51–99 centavos up). Official customs FX follows Banxico/DOF publication rules."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "mx-rgce-2026-courier-postal",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "mx2026"
    }
  ],
  "format": {
    "currency": "USD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "goodsValueUsd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "120.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "freightUsd",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "15.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "insuranceUsd",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "fxRateMxnPerUsd",
      "type": "decimal",
      "scale": 4,
      "min": "10000",
      "max": "1000000",
      "default": "20.0000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "channel",
      "type": "enum",
      "options": [
        "courier",
        "postal"
      ],
      "default": "courier",
      "privacy": "private",
      "required": true
    },
    {
      "id": "originRegime",
      "type": "enum",
      "options": [
        "general",
        "usmca",
        "tlcp_paap_tipat"
      ],
      "default": "general",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasRrna",
      "type": "enum",
      "options": [
        "0",
        "1"
      ],
      "default": "0",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "nonFtaCourier",
      "kind": "official",
      "values": {
        "goodsValueUsd": "120.00",
        "freightUsd": "15.00",
        "insuranceUsd": "0.00",
        "fxRateMxnPerUsd": "20.0000",
        "channel": "courier",
        "originRegime": "general",
        "hasRrna": "0"
      }
    },
    {
      "id": "usmcaMid17",
      "kind": "official",
      "values": {
        "goodsValueUsd": "75.00",
        "freightUsd": "10.00",
        "insuranceUsd": "0.00",
        "fxRateMxnPerUsd": "20.0000",
        "channel": "courier",
        "originRegime": "usmca",
        "hasRrna": "0"
      }
    },
    {
      "id": "usmcaUpper19",
      "kind": "official",
      "values": {
        "goodsValueUsd": "180.00",
        "freightUsd": "20.00",
        "insuranceUsd": "0.00",
        "fxRateMxnPerUsd": "20.0000",
        "channel": "courier",
        "originRegime": "usmca",
        "hasRrna": "0"
      }
    },
    {
      "id": "sepomexPostal19",
      "kind": "official",
      "values": {
        "goodsValueUsd": "85.00",
        "freightUsd": "15.00",
        "insuranceUsd": "0.00",
        "fxRateMxnPerUsd": "20.0000",
        "channel": "postal",
        "originRegime": "general",
        "hasRrna": "0"
      }
    }
  ],
  "params": {
    "mx2026": {
      "courierCeilingUsdCents": "250000",
      "postalCeilingUsdCents": "100000",
      "usmcaExemptUsdCents": "5000",
      "usmcaMidUsdCents": "11700",
      "treaty3ExemptUsdCents": "100",
      "postalExemptUsdCents": "5000",
      "generalRateBps": "3350",
      "usmcaMidRateBps": "1700",
      "usmcaUpperRateBps": "1900",
      "postalRateBps": "1900",
      "dtaFixedArt49IvMxn": "462"
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "fortyNine",
      "op": "const",
      "value": {
        "int": "49"
      }
    },
    {
      "id": "hundred",
      "op": "const",
      "value": {
        "int": "100"
      }
    },
    {
      "id": "tenThousand",
      "op": "const",
      "value": {
        "int": "10000"
      }
    },
    {
      "id": "hundredMillion",
      "op": "const",
      "value": {
        "int": "100000000"
      }
    },
    {
      "id": "goodsPlusFreight",
      "op": "math.add",
      "args": [
        "$in.goodsValueUsd",
        "$in.freightUsd"
      ]
    },
    {
      "id": "customsValueUsdCents",
      "op": "math.add",
      "args": [
        "$n.goodsPlusFreight",
        "$in.insuranceUsd"
      ]
    },
    {
      "id": "usdTimesFx",
      "op": "math.mul",
      "args": [
        "$n.customsValueUsdCents",
        "$in.fxRateMxnPerUsd"
      ]
    },
    {
      "id": "customsValueMxnCents",
      "op": "math.divRound",
      "args": [
        "$n.usdTimesFx",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "isZeroCustomsValue",
      "op": "logic.eq",
      "args": [
        "$n.customsValueUsdCents",
        "$n.zero"
      ]
    },
    {
      "id": "notZeroCv",
      "op": "logic.not",
      "args": [
        "$n.isZeroCustomsValue"
      ]
    },
    {
      "id": "isRrnaFlag",
      "op": "logic.eq",
      "args": [
        "$in.hasRrna",
        "1"
      ]
    },
    {
      "id": "isRrnaReview",
      "op": "logic.and",
      "args": [
        "$n.notZeroCv",
        "$n.isRrnaFlag"
      ]
    },
    {
      "id": "isCourier",
      "op": "logic.eq",
      "args": [
        "$in.channel",
        "courier"
      ]
    },
    {
      "id": "isPostal",
      "op": "logic.eq",
      "args": [
        "$in.channel",
        "postal"
      ]
    },
    {
      "id": "isUsmca",
      "op": "logic.eq",
      "args": [
        "$in.originRegime",
        "usmca"
      ]
    },
    {
      "id": "isTreaty3",
      "op": "logic.eq",
      "args": [
        "$in.originRegime",
        "tlcp_paap_tipat"
      ]
    },
    {
      "id": "courierGtCeiling",
      "op": "logic.gt",
      "args": [
        "$n.customsValueUsdCents",
        "$p.courierCeilingUsdCents"
      ]
    },
    {
      "id": "postalGtCeiling",
      "op": "logic.gt",
      "args": [
        "$n.customsValueUsdCents",
        "$p.postalCeilingUsdCents"
      ]
    },
    {
      "id": "courierOverLimit",
      "op": "logic.and",
      "args": [
        "$n.isCourier",
        "$n.courierGtCeiling"
      ]
    },
    {
      "id": "postalOverLimit",
      "op": "logic.and",
      "args": [
        "$n.isPostal",
        "$n.postalGtCeiling"
      ]
    },
    {
      "id": "rawOverLimit",
      "op": "logic.or",
      "args": [
        "$n.courierOverLimit",
        "$n.postalOverLimit"
      ]
    },
    {
      "id": "notRrnaReview",
      "op": "logic.not",
      "args": [
        "$n.isRrnaReview"
      ]
    },
    {
      "id": "notRrnaAndPositive",
      "op": "logic.and",
      "args": [
        "$n.notZeroCv",
        "$n.notRrnaReview"
      ]
    },
    {
      "id": "isOverLimit",
      "op": "logic.and",
      "args": [
        "$n.notRrnaAndPositive",
        "$n.rawOverLimit"
      ]
    },
    {
      "id": "notOverLimit",
      "op": "logic.not",
      "args": [
        "$n.isOverLimit"
      ]
    },
    {
      "id": "simplifiedEligible",
      "op": "logic.and",
      "args": [
        "$n.notRrnaAndPositive",
        "$n.notOverLimit"
      ]
    },
    {
      "id": "cvLte50",
      "op": "logic.lte",
      "args": [
        "$n.customsValueUsdCents",
        "$p.usmcaExemptUsdCents"
      ]
    },
    {
      "id": "cvLte117",
      "op": "logic.lte",
      "args": [
        "$n.customsValueUsdCents",
        "$p.usmcaMidUsdCents"
      ]
    },
    {
      "id": "cvLte1",
      "op": "logic.lte",
      "args": [
        "$n.customsValueUsdCents",
        "$p.treaty3ExemptUsdCents"
      ]
    },
    {
      "id": "usmcaMidOrUpperRate",
      "op": "logic.if",
      "args": [
        "$n.cvLte117",
        "$p.usmcaMidRateBps",
        "$p.usmcaUpperRateBps"
      ]
    },
    {
      "id": "usmcaRateBps",
      "op": "logic.if",
      "args": [
        "$n.cvLte50",
        "$n.zero",
        "$n.usmcaMidOrUpperRate"
      ]
    },
    {
      "id": "treaty3RateBps",
      "op": "logic.if",
      "args": [
        "$n.cvLte1",
        "$n.zero",
        "$p.generalRateBps"
      ]
    },
    {
      "id": "nonUsmcaCourierRate",
      "op": "logic.if",
      "args": [
        "$n.isTreaty3",
        "$n.treaty3RateBps",
        "$p.generalRateBps"
      ]
    },
    {
      "id": "courierRateBps",
      "op": "logic.if",
      "args": [
        "$n.isUsmca",
        "$n.usmcaRateBps",
        "$n.nonUsmcaCourierRate"
      ]
    },
    {
      "id": "postalRateBps",
      "op": "logic.if",
      "args": [
        "$n.cvLte50",
        "$n.zero",
        "$p.postalRateBps"
      ]
    },
    {
      "id": "candidateRateBps",
      "op": "logic.if",
      "args": [
        "$n.isCourier",
        "$n.courierRateBps",
        "$n.postalRateBps"
      ]
    },
    {
      "id": "globalRateBps",
      "op": "logic.if",
      "args": [
        "$n.simplifiedEligible",
        "$n.candidateRateBps",
        "$n.zero"
      ]
    },
    {
      "id": "rawTaxUsdCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.customsValueUsdCents",
        "$n.globalRateBps",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "globalTaxUsdCents",
      "op": "logic.if",
      "args": [
        "$n.simplifiedEligible",
        "$n.rawTaxUsdCents",
        "$n.zero"
      ]
    },
    {
      "id": "landedUsdEligible",
      "op": "math.add",
      "args": [
        "$n.customsValueUsdCents",
        "$n.globalTaxUsdCents"
      ]
    },
    {
      "id": "totalLandedUsdCents",
      "op": "logic.if",
      "args": [
        "$n.simplifiedEligible",
        "$n.landedUsdEligible",
        "$n.zero"
      ]
    },
    {
      "id": "rawTaxMxnEligible",
      "op": "math.mulDivRound",
      "args": [
        "$n.usdTimesFx",
        "$n.globalRateBps",
        "$n.hundredMillion"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rawTaxMxnCents",
      "op": "logic.if",
      "args": [
        "$n.simplifiedEligible",
        "$n.rawTaxMxnEligible",
        "$n.zero"
      ]
    },
    {
      "id": "rawTaxMxnPlus49",
      "op": "math.add",
      "args": [
        "$n.rawTaxMxnCents",
        "$n.fortyNine"
      ]
    },
    {
      "id": "payablePesosEligible",
      "op": "math.divRound",
      "args": [
        "$n.rawTaxMxnPlus49",
        "$n.hundred"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "payableTaxMxnPesos",
      "op": "logic.if",
      "args": [
        "$n.simplifiedEligible",
        "$n.payablePesosEligible",
        "$n.zero"
      ]
    },
    {
      "id": "payableTaxMxnCents",
      "op": "math.mul",
      "args": [
        "$n.payableTaxMxnPesos",
        "$n.hundred"
      ]
    },
    {
      "id": "landedMxnEligible",
      "op": "math.add",
      "args": [
        "$n.customsValueMxnCents",
        "$n.payableTaxMxnCents"
      ]
    },
    {
      "id": "totalLandedMxnCents",
      "op": "logic.if",
      "args": [
        "$n.simplifiedEligible",
        "$n.landedMxnEligible",
        "$n.zero"
      ]
    },
    {
      "id": "isUsmcaExempt",
      "op": "logic.and",
      "args": [
        "$n.isCourier",
        "$n.isUsmca",
        "$n.cvLte50",
        "$n.simplifiedEligible"
      ]
    },
    {
      "id": "isTreaty3Exempt",
      "op": "logic.and",
      "args": [
        "$n.isCourier",
        "$n.isTreaty3",
        "$n.cvLte1",
        "$n.simplifiedEligible"
      ]
    },
    {
      "id": "isDtaAdvisory",
      "op": "logic.or",
      "args": [
        "$n.isUsmcaExempt",
        "$n.isTreaty3Exempt"
      ]
    },
    {
      "id": "dtaAdvisoryFixedPedimentoMxn",
      "op": "logic.if",
      "args": [
        "$n.isDtaAdvisory",
        "$p.dtaFixedArt49IvMxn",
        "$n.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "customsValueUsdCents",
      "ref": "$n.customsValueUsdCents",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "customsValueMxnCents",
      "ref": "$n.customsValueMxnCents",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "isZeroCustomsValue",
      "ref": "$n.isZeroCustomsValue",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "isRrnaReview",
      "ref": "$n.isRrnaReview",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "isOverLimit",
      "ref": "$n.isOverLimit",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "simplifiedEligible",
      "ref": "$n.simplifiedEligible",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "globalRateBps",
      "ref": "$n.globalRateBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "globalTaxUsdCents",
      "ref": "$n.globalTaxUsdCents",
      "type": "money",
      "role": "primary"
    },
    {
      "id": "totalLandedUsdCents",
      "ref": "$n.totalLandedUsdCents",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "rawTaxMxnCents",
      "ref": "$n.rawTaxMxnCents",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "payableTaxMxnPesos",
      "ref": "$n.payableTaxMxnPesos",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "totalLandedMxnCents",
      "ref": "$n.totalLandedMxnCents",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "dtaAdvisoryFixedPedimentoMxn",
      "ref": "$n.dtaAdvisoryFixedPedimentoMxn",
      "type": "integer",
      "role": "secondary"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "globalTaxUsdCents",
          "payableTaxMxnPesos",
          "totalLandedUsdCents",
          "customsValueUsdCents"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "mx-01-general-10-usd-335",
      "mx-02-general-50-usd-no-deminimis",
      "mx-03-general-200-usd-with-ins",
      "mx-04-eu-germany-1-usd-general-335",
      "mx-05-tipat-japan-1-usd-exempt",
      "mx-06-tipat-japan-1-01-falls-335",
      "mx-07-usmca-canada-1-01-priority-exempt",
      "mx-08-usmca-50-00-exempt-boundary",
      "mx-09-usmca-50-01-cliff-17",
      "mx-10-usmca-117-00-upper-17",
      "mx-11-usmca-117-01-cliff-19",
      "mx-12-usmca-2500-00-ceiling-19",
      "mx-13-general-2500-00-ceiling-335",
      "mx-14-courier-2500-01-over-limit",
      "mx-15-postal-50-00-exempt-dta-confirmed",
      "mx-16-postal-50-01-cliff-19",
      "mx-17-postal-100-00-global-19",
      "mx-18-postal-1000-00-ceiling-19",
      "mx-19-postal-1000-01-over-limit",
      "mx-20-zero-cv-courier-invalid",
      "mx-21-zero-cv-postal-invalid",
      "mx-22-rrna-courier-review-required",
      "mx-23-rrna-postal-review-required",
      "mx-24-cff20-exact-50-centavos-down",
      "mx-25-cff20-51-centavos-up",
      "mx-26-single-round-non-int-fx-33-33",
      "mx-27-usmca-0-01-min-positive",
      "mx-28-general-0-01-min-positive",
      "mx-29-treaty3-0-99-exempt",
      "mx-30-default-preset-135-general",
      "mx-31-jan1-2026-window-start",
      "mx-32-dec31-2026-window-end"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
