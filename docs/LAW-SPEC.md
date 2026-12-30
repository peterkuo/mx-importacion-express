# LAW-SPEC — `mx-importacion-express` (`Mexico` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `mx-importacion-express`
- **Primary Model / Region**: `M10` (L2) · `MX` (`timeZone`: `America/Mexico_City`, `currency`: `USD` statutory thresholds with `MXN` payable-peso reference conversion)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2026-12-31`)
  - *Statutory Reference (`2026`)*: Evaluates Mexico's **2026** simplified customs import tax (`tasa global`) for cross-border express courier shipments (`Empresas de Mensajería y Paquetería`, Pedimento `T1`, up to `US$2,500.00`) under **SAT Reglas Generales de Comercio Exterior (RGCE) para 2026** (**Reglas 3.7.5 & 3.7.35**, published DOF `2025-12-27`, notice `codigo=5777199`, effective `2026-01-01`, as unchanged by `1ra`–`4ta RMRGCE 2026`), and for international postal parcels via **Correos de México / SEPOMEX** (**RGCE 2026 Regla 3.7.2**, Formato `D1` Formulario Postal, up to `US$1,000.00`), together with customs valuation (`Valor en Aduana`, **Ley Aduanera Arts. 64–66**), **CFF Art. 20, párrafo décimo segundo** whole-peso rounding, and **LFD Art. 49 Fracción IV** (`2026` fixed DTA reference of `MXN $462.00` per pedimento under **RMF 2026 Anexo 4**).
- **R0 Status**: `R0-VERIFIED` · Checked At: `2026-12-30`
- **Rule pin**:
  - `mx-rgce-2026-courier-postal` (`v2026.01.01`, in-force `2026-01-01`–`2026-12-31`, `RGCE 2026 DOF 2025-12-27 codigo=5777199 Reglas 3.7.2, 3.7.4, 3.7.5, 3.7.6, 3.7.35`, `1ra–4ta RMRGCE 2026`, `Cuarta RMRGCE 2025 DOF 2025-07-28 eff. 2025-08-15`, `Ley Aduanera Arts. 59, 64, 65, 66, 88, 88 Bis`, `LFD Art. 49 Fracc. IV & RMF 2026 Anexo 4`, `CFF Art. 20, párrafo décimo segundo`):
    - **2025–2026 Mexico E-Commerce Courier Tax Reform (Verified in Force for 2026)**:
      - Effective `2025-01-01` (RGCE 2025), Mexico **abolished** the former `US$50` de minimis exemption for express courier shipments from non-treaty origins, initially taxing them at `19%`. Effective `2025-08-15` (**Cuarta RMRGCE 2025**, DOF `2025-07-28`), **Regla 3.7.35 Fracción I** raised the general global simplified rate to **`33.5%`**, and added **Fracción III inciso c)** setting **`19%`** for **T-MEC (USMCA)** shipments exceeding `US$117.00`. **RGCE para 2026** (DOF `2025-12-27`, `codigo=5777199`) maintains these exact rates throughout `2026` (verified unchanged across `1ra`–`4ta RMRGCE 2026`).
      - **Strict 3-Category Origin Regime (`Regla 3.7.35`, Courier Only)**:
        1. **`general` (Non-FTA & All FTAs Outside Fracc. II/III, e.g., China, HK, EU/Germany, UK, Brazil — `Regla 3.7.35 Fracción I`)**: **`33.5%`** global rate from `US$0.01` up to `US$2,500.00` (no de minimis exemption; EU/TLCUEM and other FTAs NOT listed in Fracción II/III do NOT get the `US$1` exemption).
        2. **`usmca` (T-MEC: United States & Canada — `Regla 3.7.35 Fracción III`, prioritized over TIPAT so Canada receives T-MEC `$50/$117` tiers)**:
           - `US$0.01 – US$50.00` (**Fracc. III inc. a**): **`0%`** IGI & IVA (consolidated `T1` pedimento fixed DTA advisory under LFD Art. 49 Fracc. IV = `MXN $462.00` per pedimento).
           - `US$50.01 – US$117.00` (**Fracc. III inc. b**): **`17%`** global rate on full customs value.
           - `US$117.01 – US$2,500.00` (**Fracc. III inc. c**): **`19%`** global rate on full customs value.
        3. **`tlcp_paap_tipat` (Strictly the 3 Treaties Named in `Regla 3.7.35 Fracción II`: TLCP Art. 5.6(f), PAAP Art. 5.7(f), TIPAT/CPTPP Art. 5.7(1)(f) — e.g., Japan, Australia, Chile, Colombia, Peru, Panama, Vietnam, Singapore, New Zealand, Malaysia, Brunei, UK under CPTPP)**:
           - `US$0.01 – US$1.00` (**Fracc. II**): **`0%`** IGI & IVA (fixed DTA advisory under LFD Art. 49 Fracc. IV = `MXN $462.00` per pedimento).
           - `US$1.01 – US$2,500.00` (**falls back to Fracción I**): **`33.5%`** global rate.
      - **Documentary Prerequisites (`Regla 3.7.35 Fracc. II & III`)**: Treaty exemptions and T-MEC `17%`/`19%` tiers require that the shipment be dispatched from (`provenientes de`) a covered treaty partner, covered by a valid air waybill (`guía aérea`) or bill of lading (`conocimiento de embarque`), have documented customs value within the statutory threshold, and NOT be subject to non-tariff regulations/restrictions (`RRNA`).
    - **Postal Service — Correos de México / SEPOMEX (`RGCE 2026 Regla 3.7.2`, Formato `D1` Formulario Postal)**:
      - `US$0.01 – US$50.00` (**Fracc. I**): **`0%`** IGI, IVA, and DTA (`dtaStatus = 'EXEMPT_CONFIRMED'`, no Formulario Postal or customs broker required when not subject to RRNA or non-IGI/IVA/DTA taxes).
      - `US$50.01 – US$1,000.00` (**Fracc. II**): **`19%`** global rate (generic code `9901.00.06 00`, non-deductible; `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`).
      - `> US$1,000.00`: Returns `POSTAL_SIMPLIFIED_LIMIT_EXCEEDED` (`simplifiedEligible = false`; exceeds simplified postal limit — requires alternative customs clearance outside simplified Regla 3.7.2 scope).
    - **Zero Customs Value & Routing Guards (`Regla 3.7.5`, `3.7.2`)**:
      - `customsValueUsdCents === 0n` is **rejected** (never treated as statutory exemption): returns `INVALID_CUSTOMS_VALUE` (`simplifiedEligible = false`, null tax outputs).
      - `hasRrna === '1'` returns `RRNA_REVIEW_REQUIRED` (`simplifiedEligible = null`, null tax outputs — out of standard general-goods calculator scope; does NOT claim formal `Pedimento A1` is universally mandatory since `Regla 3.7.5 Fracc. II` and `Regla 3.7.2 Fracc. II(b)` allow simplified clearance when applicable RRNA are satisfied).
      - Express courier `> US$2,500.00` returns `COURIER_SIMPLIFIED_LIMIT_EXCEEDED` (`simplifiedEligible = false`, null tax outputs — exceeds simplified Regla 3.7.5 ceiling; requires ordinary customs dispatch or applicable alternative procedure without claiming `Pedimento A1` / `Padrón de Importadores` is universally required in every case).
    - **Customs Valuation & FX (`Ley Aduanera Arts. 64–66`, `CFF Art. 20`)**:
      - `Valor en Aduana` = `Goods Value + International Freight + Insurance / Incrementables`, where `freightUsd` and `insuranceUsd` are additive **only if not already included** in the merchandise price (`Ley Aduanera Arts. 65–66`).
      - Official customs FX follows **Banxico / DOF** publication rules under **CFF Art. 20** (business-day prior FIX rate). Manual `fxRateMxnPerUsd` (`1.0000–100.0000` product bound) is explicitly labeled as a **reference estimate**.
    - **Recipient Identification Advisory (`Regla 3.7.5 I(d)/V`, `3.7.4 II`, `Anexo 2 Ficha 125/LA`)**: Surfaces a nuanced `recipientIdentificationAdvisory` explaining courier recipient tax/ID collection rules (RFC, CURP, or foreign Tax ID / SSN / passport where applicable) instead of a blanket `requiresRfcOrCurp` boolean.
    - **3-State `dtaStatus` (`LFD Art. 49 Fracc. IV`, `RMF 2026 Anexo 4`)**:
      - `'EXEMPT_CONFIRMED'`: SEPOMEX `Regla 3.7.2 Fracc. I` (`≤ US$50.00`).
      - `'FIXED_ART49_IV_ADVISORY'`: Express courier `Regla 3.7.35 Fracc. II` (`≤ US$1.00`) and `Fracc. III inc. a` (`≤ US$50.00`) — `MXN $462.00` fixed DTA per consolidated `T1` pedimento (`2026` RMF Anexo 4).
      - `'NOT_SEPARATELY_DETERMINED'`: Taxable express courier tiers (`17%` / `19%` / `33.5%`) and SEPOMEX `Formato D1` (`> US$50.00` at `19%`).
    - **Single-Rounding MXN Tax & `CFF Art. 20, párrafo décimo segundo`**: MXN tax is computed directly from unrounded `customsValueUsdCents * fxRateScaled * globalRateBps` with a **single** half-up rounding to MXN centavos (avoiding double-rounding drift), then rounded to whole MXN pesos per **CFF Art. 20, párrafo décimo segundo** (`1–50` centavos down; `51–99` centavos up). This estimator rounding policy is explicitly disclosed in UI and documentation.
  - **Scope Exclusions**: Alcoholic beverages, beer, cigarettes, cigars, and manufactured tobacco (separate punitive global rates `47%–691%` under **RGCE Regla 3.7.6**, IEPS, marbetes, sanitary permits), firearms/ammunition, goods with unresolved RRNA/NOMs/compensatory duties, shipments exceeding simplified ceilings (`> US$2,500` courier / `> US$1,000` postal), split-shipment anti-evasion audits, and private carrier brokerage/administrative fees.
  - **Input Validation**: Reject negative or non-numeric USD amounts (`goodsValueUsd`, `freightUsd`, `insuranceUsd`), invalid `fxRateMxnPerUsd` outside `1.0000..100.0000`, invalid `channel` (`courier` | `postal`), invalid `originRegime` (`general` | `usmca` | `tlcp_paap_tipat`), and invalid `hasRrna` (`0` | `1`).
- **Review**: Independently audited by Codex Phase R0 (`session 01a2c812-6b1c-78b2-8c62-4cc54480e944`); all 3 P0, 5 P1, and 3 P2 findings applied and verified on `2026-12-30`.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | Secretaría de Hacienda y Crédito Público (SHCP) / SAT — **Diario Oficial de la Federación (DOF, `2025-12-27`, `codigo=5777199`)**: *Reglas Generales de Comercio Exterior (RGCE) para 2026 y Anexo 13* (`Reglas 3.7.2, 3.7.4, 3.7.5, 3.7.6, 3.7.35`) | `2026-01-01` – `2026-12-31` | `in-force` | https://dof.gob.mx/nota_detalle_popup.php?codigo=5777199 |
| S2 | Servicio de Administración Tributaria (**SAT**) — *Normatividad de Comercio Exterior / RGCE 2026 PDF & 1ra–4ta Resoluciones de Modificaciones a las RGCE 2026* (verifying Reglas `3.7.2`, `3.7.5`, `3.7.35` unchanged in 2026; Anexo 2 Ficha `125/LA`) | `2026-01-01` – `2026-12-31` | `in-force` | https://www.sat.gob.mx/normatividad/39815/reglas-generales-de-comercio-exterior |
| S3 | SHCP / SAT — **DOF (`2025-07-28`, eff. `2025-08-15`)**: *Cuarta Resolución de Modificaciones a las RGCE para 2025* (enacted `19% → 33.5%` in Regla `3.7.35 Fracc. I` and added `Fracc. III inc. c` `19%` for T-MEC `> US$117`, carried forward into RGCE 2026) | `2025-08-15` – `2026-12-31` | `in-force` | https://www.dof.gob.mx/ |
| S4 | Agencia Nacional de Aduanas de México (**ANAM**) — *Comercio Exterior / Mensajería y Paquetería & Tratados Comerciales* (T-MEC, TLCP Art. 5.6(f), PAAP Art. 5.7(f), TIPAT Art. 5.7(1)(f)) | `2026-01-01` – `2026-12-31` | `in-force` | https://anam.gob.mx/ |
| S5 | Cámara de Diputados del H. Congreso de la Unión — **Ley Aduanera** (`LAdua.pdf`), **Arts. 59, 64, 65, 66** (customs valuation, incrementables not already in price), **Arts. 88 & 88 Bis** (simplified courier/postal dispatch) | `2026-01-01` – `2026-12-31` | `in-force` | https://www.diputados.gob.mx/LeyesBiblio/pdf/LAdua.pdf |
| S6 | Cámara de Diputados & SAT — **Ley Federal de Derechos (LFD)** (`LFD.pdf`), **Art. 49 Fracción IV** & **RMF 2026 Anexo 4** (2026 fixed DTA quota = `MXN $462.00` per pedimento) | `2026-01-01` – `2026-12-31` | `in-force` | https://www.diputados.gob.mx/LeyesBiblio/pdf/LFD.pdf |
| S7 | Cámara de Diputados del H. Congreso de la Unión — **Código Fiscal de la Federación (CFF)** (`CFF.pdf`), **Art. 20** (Banxico official FX rule & **párrafo décimo segundo** whole-peso rounding: `1–50` centavos down, `51–99` centavos up) | `2026-01-01` – `2026-12-31` | `in-force` | https://www.diputados.gob.mx/LeyesBiblio/pdf/CFF.pdf |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Core Statutory Parameters (`2026`)

| Parameter | `2026` Statutory Value | Exact `BigInt` Constant | Statutory Basis |
|---|---|---|---|
| **Effective Calendar Year** | `2026-01-01` to `2026-12-31` | — | S1 (`DOF 2025-12-27`, `codigo=5777199`) |
| **Courier Simplified Ceiling (`Tope Mensajería T1`)** | **`US$2,500.00`** (`> 2,500.00` → `COURIER_SIMPLIFIED_LIMIT_EXCEEDED`) | `250000n` (USD cents) | S1, S2 (`RGCE 3.7.5`) |
| **General Global Rate (`Regla 3.7.35 Fracc. I`)** | **`33.5%`** (`$0.01–$2,500.00`, non-FTA & FTAs outside Fracc. II/III) | `3350n` bps (`3350n / 10000n`) | S1, S3 (`RGCE 3.7.35 Fracc. I`) |
| **T-MEC / USMCA Exempt Tier (`≤ US$50.00`)** | **`0%`** IGI & IVA (`FIXED_ART49_IV_ADVISORY` `MXN $462` per pedimento) | `5000n` cents / `0n` bps | S1, S4 (`RGCE 3.7.35 Fracc. III inc. a`) |
| **T-MEC / USMCA Mid Tier (`US$50.01 – US$117.00`)** | **`17%`** global rate on full customs value | `11700n` cents / `1700n` bps | S1, S4 (`RGCE 3.7.35 Fracc. III inc. b`) |
| **T-MEC / USMCA Upper Tier (`US$117.01 – US$2,500.00`)** | **`19%`** global rate on full customs value (AWB + no RRNA) | `250000n` cents / `1900n` bps | S1, S3 (`RGCE 3.7.35 Fracc. III inc. c`) |
| **TLCP / PAAP / TIPAT Exempt Tier (`≤ US$1.00`)** | **`0%`** IGI & IVA (`> US$1.00` falls to Fracc. I **`33.5%`**) | `100n` cents / `0n` → `3350n` bps | S1, S4 (`RGCE 3.7.35 Fracc. II & I`) |
| **Postal (SEPOMEX) Exempt Tier (`≤ US$50.00`)** | **`0%`** IGI, IVA & DTA (`EXEMPT_CONFIRMED`) | `5000n` cents / `0n` bps | S1, S2 (`RGCE 3.7.2 Fracc. I`) |
| **Postal (SEPOMEX) Global Rate (`US$50.01 – US$1,000.00`)** | **`19%`** global rate (`Formato D1`, `NOT_SEPARATELY_DETERMINED` DTA) | `100000n` cents / `1900n` bps | S1, S2 (`RGCE 3.7.2 Fracc. II`) |
| **Postal Simplified Ceiling (`Tope SEPOMEX`)** | **`US$1,000.00`** (`> 1,000.00` → `POSTAL_SIMPLIFIED_LIMIT_EXCEEDED`) | `100000n` (USD cents) | S1, S2 (`RGCE 3.7.2 Fracc. II`) |
| **2026 Fixed DTA Reference (`LFD Art. 49 Fracc. IV`)** | **`MXN $462.00`** per consolidated pedimento (advisory) | `462n` MXN pesos | S6 (`LFD Art. 49 IV`, `RMF 2026 Anexo 4`) |
| **MXN Payable Tax Rounding (`CFF Art. 20`)** | **Half-down at `.50`**: `1–50` centavos down; `51–99` centavos up | `rem > 50n ? pesos + 1n : pesos` | S7 (`CFF Art. 20, párrafo décimo segundo`) |

### 3.2 Complete 2026 Rate & DTA Matrix (`RGCE 2026 Reglas 3.7.35 & 3.7.2`)

| Channel | Origin Regime | Customs Value (`USD`) | Global Rate | Statutory Tier Code | `dtaStatus` |
|---|---|---|---|---|---|
| Any | Any | `$0.00` | **N/A (Invalid)** | `INVALID_CUSTOMS_VALUE` | `NOT_SEPARATELY_DETERMINED` |
| Any | Any | `> $0.00` & `hasRrna = 1` | **N/A (Review)** | `RRNA_REVIEW_REQUIRED` | `NOT_SEPARATELY_DETERMINED` |
| **Courier (`T1`)** | **`general`** (Non-FTA & non-Fracc.-II FTAs e.g. EU) | `$0.01 – $2,500.00` | **`33.5%`** | `COURIER_GENERAL_335` | `NOT_SEPARATELY_DETERMINED` |
| **Courier (`T1`)** | **`usmca`** (T-MEC: USA, Canada) | `$0.01 – $50.00` | **`0%`** | `COURIER_USMCA_EXEMPT_50USD` | `FIXED_ART49_IV_ADVISORY` (`MXN $462`/ped.) |
| **Courier (`T1`)** | **`usmca`** (T-MEC: USA, Canada) | `$50.01 – $117.00` | **`17%`** | `COURIER_USMCA_17` | `NOT_SEPARATELY_DETERMINED` |
| **Courier (`T1`)** | **`usmca`** (T-MEC: USA, Canada) | `$117.01 – $2,500.00` | **`19%`** | `COURIER_USMCA_19` | `NOT_SEPARATELY_DETERMINED` |
| **Courier (`T1`)** | **`tlcp_paap_tipat`** (TLCP / PAAP / TIPAT only) | `$0.01 – $1.00` | **`0%`** | `COURIER_TREATY3_EXEMPT_1USD` | `FIXED_ART49_IV_ADVISORY` (`MXN $462`/ped.) |
| **Courier (`T1`)** | **`tlcp_paap_tipat`** (TLCP / PAAP / TIPAT only) | `$1.01 – $2,500.00` | **`33.5%`** | `COURIER_TREATY3_GENERAL_335` | `NOT_SEPARATELY_DETERMINED` |
| **Courier (`T1`)** | Any | `> $2,500.00` | **N/A (Limit)** | `COURIER_SIMPLIFIED_LIMIT_EXCEEDED` | `NOT_SEPARATELY_DETERMINED` |
| **Postal (`SEPOMEX`)** | Any | `$0.01 – $50.00` | **`0%`** | `POSTAL_EXEMPT_50USD` | `EXEMPT_CONFIRMED` |
| **Postal (`SEPOMEX`)** | Any | `$50.01 – $1,000.00` | **`19%`** | `POSTAL_GLOBAL_19` | `NOT_SEPARATELY_DETERMINED` |
| **Postal (`SEPOMEX`)** | Any | `> $1,000.00` | **N/A (Limit)** | `POSTAL_SIMPLIFIED_LIMIT_EXCEEDED` | `NOT_SEPARATELY_DETERMINED` |

### 3.3 Exact Formula, Calculation Order & `BigInt` Arithmetic

All USD monetary inputs (`goodsValueUsd`, `freightUsd`, `insuranceUsd`) are parsed as exact `BigInt` USD cents (`1 USD = 100n`). The user-supplied reference exchange rate `fxRateMxnPerUsd` is parsed as exact `BigInt` scaled by `10000n` (`1.0000 = 10000n`, range `1.0000..100.0000`). Tax rates are exact integer basis points (`33.5% = 3350n`, `19% = 1900n`, `17% = 1700n`, `0% = 0n`).

1. **Step 1 — Customs Value (`Valor en Aduana`, Ley Aduanera Arts. 64–66)**:
   - `customsValueUsdCents = goodsValueUsdCents + freightUsdCents + insuranceUsdCents`
   - `customsValueMxnCents = (customsValueUsdCents * fxRateScaled + 5000n) / 10000n` *(display reference, half-up to MXN centavos)*
2. **Step 2 — Zero-Value, RRNA & Ceiling Routing**:
   - If `customsValueUsdCents === 0n`:
     - `simplifiedEligible = false`, `tier = 'INVALID_CUSTOMS_VALUE'`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`, `dtaAdvisoryFixedPedimentoMxn = 0n`, `globalRateBps = null`, `globalTaxUsdCents = null`, `totalLandedUsdCents = null`, `rawTaxMxnCents = null`, `payableTaxMxnPesos = null`, `totalLandedMxnCents = null`.
   - Else if `hasRrna === '1'`:
     - `simplifiedEligible = null`, `tier = 'RRNA_REVIEW_REQUIRED'`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`, `dtaAdvisoryFixedPedimentoMxn = 0n`, all tax/rate outputs `null`.
   - Else if `channel === 'courier'`:
     - If `customsValueUsdCents > 250000n` → `simplifiedEligible = false`, `tier = 'COURIER_SIMPLIFIED_LIMIT_EXCEEDED'`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`, all tax/rate outputs `null`.
     - Else if `originRegime === 'general'` → `simplifiedEligible = true`, `tier = 'COURIER_GENERAL_335'`, `globalRateBps = 3350n`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`.
     - Else if `originRegime === 'tlcp_paap_tipat'`:
       - `<= 100n` → `simplifiedEligible = true`, `tier = 'COURIER_TREATY3_EXEMPT_1USD'`, `globalRateBps = 0n`, `dtaStatus = 'FIXED_ART49_IV_ADVISORY'`, `dtaAdvisoryFixedPedimentoMxn = 462n`.
       - `> 100n` → `simplifiedEligible = true`, `tier = 'COURIER_TREATY3_GENERAL_335'`, `globalRateBps = 3350n`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`.
     - Else (`originRegime === 'usmca'`):
       - `<= 5000n` → `simplifiedEligible = true`, `tier = 'COURIER_USMCA_EXEMPT_50USD'`, `globalRateBps = 0n`, `dtaStatus = 'FIXED_ART49_IV_ADVISORY'`, `dtaAdvisoryFixedPedimentoMxn = 462n`.
       - `<= 11700n` → `simplifiedEligible = true`, `tier = 'COURIER_USMCA_17'`, `globalRateBps = 1700n`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`.
       - `> 11700n` → `simplifiedEligible = true`, `tier = 'COURIER_USMCA_19'`, `globalRateBps = 1900n`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`.
   - Else (`channel === 'postal'`):
     - If `customsValueUsdCents > 100000n` → `simplifiedEligible = false`, `tier = 'POSTAL_SIMPLIFIED_LIMIT_EXCEEDED'`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`, all tax/rate outputs `null`.
     - Else if `customsValueUsdCents <= 5000n` → `simplifiedEligible = true`, `tier = 'POSTAL_EXEMPT_50USD'`, `globalRateBps = 0n`, `dtaStatus = 'EXEMPT_CONFIRMED'`.
     - Else → `simplifiedEligible = true`, `tier = 'POSTAL_GLOBAL_19'`, `globalRateBps = 1900n`, `dtaStatus = 'NOT_SEPARATELY_DETERMINED'`.
3. **Step 3 — Simplified Global Tax Computation (when `simplifiedEligible === true`)**:
   - **USD Tax (half-up to USD cents)**:
     - `globalTaxUsdCents = (customsValueUsdCents * globalRateBps + 5000n) / 10000n`
     - `totalLandedUsdCents = customsValueUsdCents + globalTaxUsdCents`
   - **Single-Rounding MXN Reference & Statutory Payable Pesos (`CFF Art. 20, párrafo décimo segundo`)**:
     - `rawTaxMxnCents = (customsValueUsdCents * fxRateScaled * globalRateBps + 50000000n) / 100000000n` *(single half-up rounding directly from unrounded USD × FX × rate)*
     - `pesos = rawTaxMxnCents / 100n`, `rem = rawTaxMxnCents % 100n`
     - `payableTaxMxnPesos = rem > 50n ? pesos + 1n : pesos` *(exact CFF Art. 20, párrafo décimo segundo: `1–50` centavos down; `51–99` centavos up)*
     - `totalLandedMxnCents = customsValueMxnCents + payableTaxMxnPesos * 100n`
   - **Recipient Identification Advisory**:
     - `recipientIdentificationAdvisory`: `'COURIER_ID_COLLECTION'` (when `channel === 'courier'`, citing `Regla 3.7.5 I(d)/V`, `3.7.4 II`, `Anexo 2 Ficha 125/LA` — RFC, CURP, or foreign Tax ID/SSN/passport as applicable) or `'POSTAL_STANDARD'` (when `channel === 'postal'`).

---

## 4. Independent Ground-Truth Spot Checks（18 筆獨立推導算例）

> Independently derived from Section 2–3 primary statutory text (`fx = 20.0000 MXN/USD` unless noted):

1. **Case 1 (General / Non-FTA Express — US$10.00 Temu/Shein Order, 33.5%)**: `channel = courier`, `originRegime = general`, `goods = $8.00`, `freight = $2.00`, `insurance = $0.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $10.00` (`MXN $200.00`), `rate = 33.5%` → `globalTaxUsd = $3.35`, `totalLandedUsd = $13.35`, `rawTaxMxn = $67.00` → **`payableTaxMxn = MXN $67`**, `tier = COURIER_GENERAL_335`, `dtaStatus = NOT_SEPARATELY_DETERMINED`.
2. **Case 2 (General / Non-FTA Express — US$50.00 Former De Minimis Abolished, 33.5%)**: `channel = courier`, `originRegime = general`, `goods = $45.00`, `freight = $5.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $50.00` (`MXN $1,000.00`), `rate = 33.5%` → `globalTaxUsd = $16.75`, `totalLandedUsd = $66.75`, `rawTaxMxn = $335.00` → **`payableTaxMxn = MXN $335`**, `tier = COURIER_GENERAL_335`.
3. **Case 3 (General / Non-FTA Express — US$200.00 with Insurance, 33.5%)**: `channel = courier`, `originRegime = general`, `goods = $180.00`, `freight = $15.00`, `insurance = $5.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $200.00` (`MXN $4,000.00`), `rate = 33.5%` → `globalTaxUsd = $67.00`, `totalLandedUsd = $267.00`, `rawTaxMxn = $1,340.00` → **`payableTaxMxn = MXN $1,340`**, `tier = COURIER_GENERAL_335`.
4. **Case 4 (Non-Fracc.-II FTA Counterexample — EU / Germany US$1.00 Taxed at 33.5%)**: `channel = courier`, `originRegime = general` (EU/TLCUEM is NOT covered by Fracc. II), `goods = $1.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $1.00` (`MXN $20.00`), `rate = 33.5%` → `globalTaxUsd = $0.34`, `totalLandedUsd = $1.34`, `rawTaxMxn = $6.70` → **`payableTaxMxn = MXN $7`**, `tier = COURIER_GENERAL_335`.
5. **Case 5 (TLCP/PAAP/TIPAT — Japan TIPAT Exact US$1.00 Exempt under Fracc. II)**: `channel = courier`, `originRegime = tlcp_paap_tipat`, `goods = $1.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $1.00`, `rate = 0%` → `globalTaxUsd = $0.00`, `totalLandedUsd = $1.00`, **`payableTaxMxn = MXN $0`**, `tier = COURIER_TREATY3_EXEMPT_1USD`, `dtaStatus = FIXED_ART49_IV_ADVISORY`, `dtaAdvisoryFixedPedimentoMxn = 462`.
6. **Case 6 (TLCP/PAAP/TIPAT — Japan TIPAT US$1.01 Exceeds Fracc. II → 33.5% Fracc. I)**: `channel = courier`, `originRegime = tlcp_paap_tipat`, `goods = $1.01`, `hasRrna = 0`, `fx = 20.0000` → `CV = $1.01` (`MXN $20.20`), `rate = 33.5%` → `globalTaxUsd = $0.34`, `totalLandedUsd = $1.35`, `rawTaxMxn = $6.77` → **`payableTaxMxn = MXN $7`**, `tier = COURIER_TREATY3_GENERAL_335`, `dtaStatus = NOT_SEPARATELY_DETERMINED`.
7. **Case 7 (T-MEC Priority Over TIPAT — Canada US$1.01 Exempt under T-MEC Fracc. III(a))**: `channel = courier`, `originRegime = usmca`, `goods = $1.01`, `hasRrna = 0`, `fx = 20.0000` → `CV = $1.01` (`<= $50.00`), `rate = 0%` → `globalTaxUsd = $0.00`, `totalLandedUsd = $1.01`, **`payableTaxMxn = MXN $0`**, `tier = COURIER_USMCA_EXEMPT_50USD`, `dtaStatus = FIXED_ART49_IV_ADVISORY`, `dtaAdvisoryFixedPedimentoMxn = 462`.
8. **Case 8 (T-MEC / USMCA Exempt Boundary — Exact US$50.00)**: `channel = courier`, `originRegime = usmca`, `goods = $42.00`, `freight = $8.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $50.00`, `rate = 0%` → `globalTaxUsd = $0.00`, `totalLandedUsd = $50.00`, **`payableTaxMxn = MXN $0`**, `tier = COURIER_USMCA_EXEMPT_50USD`, `dtaStatus = FIXED_ART49_IV_ADVISORY`.
9. **Case 9 (T-MEC / USMCA US$0.01 Cliff — US$50.01 Taxed at 17% on Full Value)**: `channel = courier`, `originRegime = usmca`, `goods = $42.01`, `freight = $8.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $50.01` (`MXN $1,000.20`), `rate = 17%` → `globalTaxUsd = $8.50`, `totalLandedUsd = $58.51`, `rawTaxMxn = $170.03` (`.03 <= .50` down) → **`payableTaxMxn = MXN $170`**, `tier = COURIER_USMCA_17`, `dtaStatus = NOT_SEPARATELY_DETERMINED`.
10. **Case 10 (T-MEC / USMCA Upper 17% Boundary — Exact US$117.00)**: `channel = courier`, `originRegime = usmca`, `goods = $105.00`, `freight = $12.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $117.00` (`MXN $2,340.00`), `rate = 17%` → `globalTaxUsd = $19.89`, `totalLandedUsd = $136.89`, `rawTaxMxn = $397.80` → **`payableTaxMxn = MXN $398`**, `tier = COURIER_USMCA_17`.
11. **Case 11 (T-MEC / USMCA 19% Cliff — US$117.01 Taxed at 19% on Full Value)**: `channel = courier`, `originRegime = usmca`, `goods = $105.01`, `freight = $12.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $117.01` (`MXN $2,340.20`), `rate = 19%` → `globalTaxUsd = $22.23`, `totalLandedUsd = $139.24`, `rawTaxMxn = $444.64` → **`payableTaxMxn = MXN $445`**, `tier = COURIER_USMCA_19`.
12. **Case 12 (Courier Simplified Ceiling — Exact US$2,500.00 Eligible, T-MEC 19%)**: `channel = courier`, `originRegime = usmca`, `goods = $2,350.00`, `freight = $120.00`, `insurance = $30.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $2,500.00` (`MXN $50,000.00`), `rate = 19%` → `globalTaxUsd = $475.00`, `totalLandedUsd = $2,975.00`, **`payableTaxMxn = MXN $9,500`**, `tier = COURIER_USMCA_19`.
13. **Case 13 (Courier Over-Ceiling — US$2,500.01 Exceeds Simplified Limit)**: `channel = courier`, `originRegime = usmca`, `goods = $2,500.01`, `hasRrna = 0` → `CV = $2,500.01` → **`simplifiedEligible = false`**, `tier = COURIER_SIMPLIFIED_LIMIT_EXCEEDED`, `globalRate = null`, `globalTaxUsd = null`, `payableTaxMxn = null`.
14. **Case 14 (SEPOMEX Postal Exempt Boundary — Exact US$50.00, DTA Exempt Confirmed)**: `channel = postal`, `goods = $45.00`, `freight = $5.00`, `hasRrna = 0`, `fx = 20.0000` → `CV = $50.00`, `rate = 0%` → `globalTaxUsd = $0.00`, **`payableTaxMxn = MXN $0`**, `tier = POSTAL_EXEMPT_50USD`, `dtaStatus = EXEMPT_CONFIRMED`.
15. **Case 15 (SEPOMEX Postal Cliff US$50.01 & Ceiling US$1,000.00 at 19%)**: `channel = postal`, `hasRrna = 0`, `fx = 20.0000` → At `CV = $50.01` (`$45.01 + $5.00`): `rate = 19%`, `globalTaxUsd = $9.50`, `totalLandedUsd = $59.51`, `rawTaxMxn = $190.04` → **`payableTaxMxn = MXN $190`**, `tier = POSTAL_GLOBAL_19`, `dtaStatus = NOT_SEPARATELY_DETERMINED`; at `CV = $1,000.00`: `globalTaxUsd = $190.00`, **`payableTaxMxn = MXN $3,800`**.
16. **Case 16 (SEPOMEX Over-Ceiling — US$1,000.01 Exceeds Postal Simplified Limit)**: `channel = postal`, `goods = $1,000.01`, `hasRrna = 0` → `CV = $1,000.01` → **`simplifiedEligible = false`**, `tier = POSTAL_SIMPLIFIED_LIMIT_EXCEEDED`, `globalRate = null`, `globalTaxUsd = null`, `payableTaxMxn = null`.
17. **Case 17 (Zero Customs Value Rejected & RRNA Review Routing)**: At `channel = courier`, `goods = $0.00`, `freight = $0.00`, `insurance = $0.00` → **`simplifiedEligible = false`**, `tier = INVALID_CUSTOMS_VALUE`; at `channel = courier`, `originRegime = usmca`, `goods = $100.00`, `hasRrna = 1` → **`simplifiedEligible = null`**, `tier = RRNA_REVIEW_REQUIRED`.
18. **Case 18 (CFF Art. 20 Exact `.50` Half-Down & Single-Rounding Non-Integer FX)**: At `channel = courier`, `originRegime = general`, `goods = $5.00`, `fx = 20.0000` → `taxUsd = $1.68`, `rawTaxMxn = $33.50` (`.50` rounds **DOWN** per CFF Art. 20, párrafo décimo segundo) → **`payableTaxMxn = MXN $33`**; at `goods = $33.33`, `fx = 19.8765` → `CV_MXN = $662.48`, `taxUsd = $11.17`, single-rounded `rawTaxMxn = $221.93` → **`payableTaxMxn = MXN $222`**.

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | Initial R0 statutory research for 2026 Mexico express courier (`RGCE 2026 Reglas 3.7.5 & 3.7.35`) and SEPOMEX postal (`Regla 3.7.2`), `CFF Art. 20` rounding, and `LFD Art. 49 IV` `$462 MXN` DTA | `verified-enacted-in-force` | S1–S7 | Drafted `docs/LAW-SPEC.md` (`R0 Status: DRAFT`) |
| `2026-12-30` | Codex R0 audit (`session 01a2c812-6b1c-78b2-8c62-4cc54480e944`, 3 P0 / 5 P1 / 3 P2): narrow `Fracc. II` to strict 3-treaty `tlcp_paap_tipat` vs `general` vs `usmca`; reject `$0` customs value (`INVALID_CUSTOMS_VALUE`); route `RRNA_REVIEW_REQUIRED` & `*_SIMPLIFIED_LIMIT_EXCEEDED`; 3-state `dtaStatus`; single-rounding MXN tax; `codigo=5777199`; `CFF Art. 20, párrafo décimo segundo`; 18 spot checks | `verified-enacted-in-force` | S1 (`codigo=5777199`), S2 (`1ra–4ta RMRGCE 2026`), S5–S7 | Applied all 11 R0 fixes, set `R0 Status: R0-VERIFIED`, cleared Section 5 |
