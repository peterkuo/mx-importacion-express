'use strict';
// Bilingual Spanish (es-MX) + English (en) dictionary for mx-importacion-express (2026 RGCE SAT/ANAM).

const messages = {
  es: {
    appTitle: 'Importación Express México (RGCE 2026)',
    regionBadge: 'MX · 2026 SAT/ANAM',
    langToggleLabel: 'EN',
    ariaLangToggle: 'Switch language to English',
    ariaUndo: 'Deshacer',
    ariaRedo: 'Rehacer',
    ariaShare: 'Compartir enlace de la aplicación',
    ariaHelp: 'Ayuda, fuentes oficiales y configuración',
    ariaMobileTabs: 'Secciones de la calculadora',
    ariaPresets: 'Escenarios rápidos',
    tabResult: 'Resultado',
    tabInput: 'Datos',
    tabDetail: 'Detalle',
    heroLabel: 'Impuesto Global Estimado (RGCE 2026)',
    barGoodsLabel: 'Mercancía',
    barCvLabel: 'Valor Aduana',
    barTaxLabel: 'Impuesto',
    barLandedLabel: 'Costo Total',
    kpiTaxUsdLabel: 'Impuesto Global (USD)',
    kpiTaxMxnLabel: 'Impuesto a Pagar (MXN · CFF 20)',
    kpiLandedUsdLabel: 'Costo Total Estimado (USD)',
    kpiLandedMxnLabel: 'Costo Total Ref. (MXN)',
    copySummary: 'Copiar resumen',
    exportCsv: 'Exportar CSV',
    printBtn: 'Imprimir A4',
    shareBtn: 'Compartir',
    shareIncludeLabel: 'Incluir escenario',
    compareTitle: 'Desglose RGCE 2026 (Reglas 3.7.35 y 3.7.2)',
    traceLabel: 'Regla activa',
    rowCvUsdLabel: 'Valor en Aduana (Art. 64–66 LA)',
    rowCvMxnLabel: 'Valor en Aduana Ref. (Tipo de cambio manual)',
    rowRateLabel: 'Tasa Global Aplicable',
    rowDtaLabel: 'Derecho de Trámite Aduanero (DTA)',
    rowIdLabel: 'Identificación del destinatario',
    rowRoundingLabel: 'Redondeo MXN (CFF Art. 20, párr. 12°)',
    inputsTitle: 'Valor en Aduana, Canal y Origen (2026)',
    reset: 'Restablecer',
    presetNonFta: 'Sin TLC · 33.5%',
    presetUsmca17: 'T-MEC · 17%',
    presetUsmca19: 'T-MEC · 19%',
    presetPostal19: 'SEPOMEX · 19%',
    goodsLabel: 'Valor de la mercancía (USD)',
    goodsHint: 'Precio pagado por los productos (USD). Debe generar Valor en Aduana > US$0.00.',
    freightLabel: 'Flete internacional (USD)',
    freightHint: 'Sumar solo si NO está incluido en el precio de la mercancía (Arts. 65–66 LA).',
    insuranceLabel: 'Seguro e incrementables (USD)',
    fxLabel: 'Tipo de cambio ref. (MXN / USD)',
    fxHint: 'Referencia manual (1.0000–100.0000). El oficial aduanero sigue Banxico / DOF (CFF Art. 20).',
    channelLabel: 'Canal de envío',
    channelCourierOpt: 'Mensajería y Paquetería (DHL, FedEx, UPS, Estafeta, J&T — Pedimento T1)',
    channelPostalOpt: 'Correos de México / SEPOMEX (Vía postal — Formato D1)',
    originLabel: 'Régimen de origen / envío (Solo Mensajería)',
    originGeneralOpt: 'General / Sin TLC y otros TLC fuera de Fracc. II (China, UE, Brasil — 33.5%)',
    originUsmcaOpt: 'T-MEC / USMCA (EE. UU. y Canadá — ≤$50: 0%, ≤$117: 17%, >$117: 19%)',
    originTreaty3Opt: 'TLCP / PAAP / TIPAT (Japón, Chile, Perú, Colombia, Panamá — ≤$1: 0%, >$1: 33.5%)',
    originHint: 'Regla 3.7.35 II/III exige envío proveniente del país parte, guía aérea/conocimiento de embarque válido y sin RRNA. Canadá aplica T-MEC con prioridad sobre TIPAT.',
    rrnaSectionTitle: 'Restricciones (RRNA / NOMs) y Alcance',
    rrnaLabel: '¿Mercancía sujeta a RRNA / NOMs / permisos o cuotas compensatorias?',
    rrnaNoOpt: 'No — Mercancía general sin RRNA (alcohol y tabaco excluidos)',
    rrnaYesOpt: 'Sí — Requiere revisión de cumplimiento RRNA / NOMs',
    statusCourier335: 'Mensajería · Tasa Global 33.5%',
    statusUsmcaExempt: 'T-MEC ≤ US$50 · 0% IGI/IVA',
    statusUsmca17: 'T-MEC · Tasa Global 17%',
    statusUsmca19: 'T-MEC · Tasa Global 19%',
    statusTreaty3Exempt: 'TLCP/PAAP/TIPAT ≤ US$1 · 0% IGI/IVA',
    statusTreaty3General: 'TLCP/PAAP/TIPAT > US$1 · 33.5%',
    statusPostalExempt: 'SEPOMEX ≤ US$50 · Exento Total',
    statusPostal19: 'SEPOMEX D1 · Tasa Global 19%',
    statusLimitExceeded: 'Excede Tope Simplificado',
    statusRrnaReview: 'Revisión RRNA / NOMs Requerida',
    statusInvalid: 'Dato inválido / Sin cálculo',
    dtaExemptConfirmed: 'Exento confirmado (Regla 3.7.2 Fracc. I)',
    dtaFixedArt49Advisory: 'Cuota fija Art. 49 IV LFD: MXN $462/pedimento (aviso consolidado T1)',
    dtaNotSeparatelyDetermined: 'No determinado por separado (consultar guía / pedimento)',
    idCourierAdvisory: 'RFC, CURP o Tax ID/SSN/pasaporte extranjero (Regla 3.7.5 I(d)/V, Ficha 125/LA)',
    idPostalAdvisory: 'Estándar postal SEPOMEX (Regla 3.7.2)',
    roundingPolicyVal: 'Un solo redondeo USD×TC×Tasa → centavos → 1–50¢ baja, 51–99¢ sube',
    policyCourier335: 'RGCE 2026 Regla 3.7.35 Fracc. I: tasa global del 33.5% desde US$0.01 hasta US$2,500.00 (la exención de US$50 se eliminó para países sin TLC y TLC no listados en Fracc. II/III como la UE).',
    policyUsmcaExempt: 'RGCE 2026 Regla 3.7.35 Fracc. III inc. a): exento de IGI e IVA hasta US$50.00 provenientes de EE. UU. o Canadá con guía aérea o conocimiento de embarque válido con valor documentado ≤ US$50 y sin RRNA. El pedimento T1 paga cuota fija DTA Art. 49 IV LFD (MXN $462 en 2026). Estimación de referencia; no duplique seguro ya incluido en el precio.',
    policyUsmca17: 'RGCE 2026 Regla 3.7.35 Fracc. III inc. b): tasa global del 17% sobre el valor total en aduana (US$50.01 a US$117.00, no solo el excedente sobre US$50), proveniente de EE. UU. o Canadá con guía aérea/conocimiento de embarque válido (valor documentado ≤ US$117) y sin RRNA.',
    policyUsmca19: 'RGCE 2026 Regla 3.7.35 Fracc. III inc. c): tasa global del 19% de US$117.01 a US$2,500.00 provenientes de EE. UU. o Canadá con guía aérea y sin RRNA.',
    policyTreaty3Exempt: 'RGCE 2026 Regla 3.7.35 Fracc. II (TLCP Art. 5.6(f), PAAP Art. 5.7(f), TIPAT Art. 5.7(1)(f)): exento de IGI e IVA hasta US$1.00 proveniente de país socio con guía aérea/conocimiento válido (valor documentado ≤ US$1) y sin RRNA; sujeto a DTA fijo Art. 49 IV LFD (MXN $462 por pedimento).',
    policyTreaty3General: 'RGCE 2026 Regla 3.7.35 Fracc. I y II: al superar US$1.00, los envíos de TLCP/PAAP/TIPAT pierden la franquicia de US$1 y tributan la tasa global general del 33.5%.',
    policyPostalExempt: 'RGCE 2026 Regla 3.7.2 Fracc. I: envíos postales SEPOMEX de hasta US$50.00 sin RRNA ni otras contribuciones aplicables están exentos de IGI, IVA y DTA sin Formulario Postal.',
    policyPostal19: 'RGCE 2026 Regla 3.7.2 Fracc. II: envíos postales SEPOMEX de US$50.01 a US$1,000.00 pagan tasa global del 19% mediante Formato D1 (código 9901.00.06 00); no deducible fiscalmente.',
    policyCourierOverLimit: 'Valor en Aduana > US$2,500.00: excede el tope del procedimiento simplificado de mensajería (RGCE 2026 Regla 3.7.5). Requiere despacho aduanero ordinario o procedimiento alterno aplicable; no se calcula tasa global.',
    policyPostalOverLimit: 'Valor en Aduana > US$1,000.00: excede el tope del procedimiento simplificado postal SEPOMEX (RGCE 2026 Regla 3.7.2). Requiere despacho aduanero ordinario; no se calcula tasa global.',
    policyRrnaReview: 'Mercancía sujeta a RRNA / NOMs: fuera del cálculo general estándar. Algunas RRNA pueden despacharse cumpliendo el requisito bajo Regla 3.7.5 Fracc. II o 3.7.2 Fracc. II(b); consulte a su paquetería o agente aduanal.',
    policyZeroValue: 'Valor en Aduana de US$0.00 no es elegible para exención simplificada (Regla 3.7.5). Ingrese un valor de mercancía, flete o seguro mayor a US$0.00.',
    errInvalidInput: 'Revise los valores ingresados (USD ≥ 0.00 con máx. 2 decimales; TC 1.0000–100.0000).',
    errOutOfWindow: 'La fecha de evaluación está fuera de la vigencia legal 2026-01-01 a 2026-12-31.',
    errCorruptStorage: 'Los datos guardados localmente están dañados o incompatibles. Restablezca el almacenamiento.',
    errInvalidHash: 'El enlace de escenario es inválido o está incompleto. Edite cualquier campo o restablezca.',
    lawReviewText: 'Aviso: la ventana legal RGCE 2026 requiere revisión de vigencia. Verifique las reglas vigentes en dof.gob.mx y sat.gob.mx.',
    storageRecoveryMsg: 'No se pudieron leer los datos guardados o son incompatibles. Se usan los valores predeterminados.',
    storageConflictMsg: 'Otra pestaña modificó o borró los datos guardados. El guardado automático se pausó para evitar sobrescritura.',
    storageRecoverBtn: 'Restablecer almacenamiento',
    storageDismissBtn: 'Entendido',
    errorRecovery: 'Ocurrió un error inesperado. Restablezca los campos o recargue la página.',
    helpTitle: 'Ayuda, Fuentes Oficiales y Almacenamiento Local',
    closeBtn: 'Cerrar',
    saveLocalLabel: 'Guardar datos en este navegador',
    clearSavedBtn: 'Borrar datos guardados',
    sourcesTitle: 'Fuentes Oficiales Primarias de México (2026)',
    sourcesBody: 'DOF 27/12/2025 (código 5777199) RGCE para 2026 (Reglas 3.7.2, 3.7.4, 3.7.5, 3.7.6 y 3.7.35; 1ra–4ta RMRGCE 2026; Anexo 2 Ficha 125/LA), Cuarta RMRGCE 2025 (DOF 28/07/2025, vig. 15/08/2025), Ley Aduanera (Arts. 59, 64–66, 88 y 88 Bis), Ley Federal de Derechos (Art. 49 Fracc. IV y Anexo 4 RMF 2026: DTA fijo MXN $462.00) y CFF (Art. 20, párrafo décimo segundo). Excluye bebidas alcohólicas y tabacos (Regla 3.7.6: 47%–691% + IEPS), armas y comisiones privadas de paquetería.',
    updates: 'Actualizaciones y Copia Sin Conexión',
    updateBtn: 'Buscar actualización',
    browserUpdates: 'Esta aplicación guarda actualizaciones automáticamente para uso sin conexión.',
    offlineLink: 'Descargar HTML sin conexión',
    downloadHelp: 'Archivo único sin conexión con CSP SHA-256 (sin internet).',
    fixedVersion: 'Copia fija sin conexión. Descargue una nueva versión en línea para actualizar.',
    pastVersionsSummary: 'Versiones anteriores',
    checking: 'Buscando actualización…',
    latest: 'Ya tienes la versión más reciente.',
    updated: 'Actualización lista. Recarga para aplicar.',
    updateFailed: 'No se pudo actualizar en este momento.',
    copied: 'Resumen copiado al portapapeles.',
    csvDownloaded: 'CSV exportado correctamente.',
    shareCopied: 'Enlace copiado al portapapeles.',
    shareFailed: 'No se pudo copiar o compartir.',
    toastReset: 'Valores restablecidos.',
    toastSavedClear: 'Datos guardados eliminados.',
    toastSaveFailed: 'No se pudo guardar en el navegador.',
    toastQuotaFail: 'Sin espacio disponible en el navegador.',
    toastClearFailed: 'No se pudo borrar el almacenamiento local.',
    undoBtn: 'Deshacer',
    author: "TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.",
    shareApp: "Compartir esta app"
  },
  en: {
    appTitle: 'Mexico Express Import Tax (RGCE 2026)',
    regionBadge: 'MX · 2026 SAT/ANAM',
    langToggleLabel: 'ES',
    ariaLangToggle: 'Cambiar idioma a Español',
    ariaUndo: 'Undo',
    ariaRedo: 'Redo',
    ariaShare: 'Share app link',
    ariaHelp: 'Help, official sources and settings',
    ariaMobileTabs: 'Calculator sections',
    ariaPresets: 'Quick scenario presets',
    tabResult: 'Result',
    tabInput: 'Inputs',
    tabDetail: 'Details',
    heroLabel: 'Estimated Global Import Tax (RGCE 2026)',
    barGoodsLabel: 'Goods',
    barCvLabel: 'Customs Val',
    barTaxLabel: 'Global Tax',
    barLandedLabel: 'Landed Cost',
    kpiTaxUsdLabel: 'Global Tax (USD)',
    kpiTaxMxnLabel: 'Payable Tax (MXN · CFF 20)',
    kpiLandedUsdLabel: 'Estimated Landed Cost (USD)',
    kpiLandedMxnLabel: 'Reference Landed Cost (MXN)',
    copySummary: 'Copy summary',
    exportCsv: 'Export CSV',
    printBtn: 'Print A4',
    shareBtn: 'Share',
    shareIncludeLabel: 'Include scenario',
    compareTitle: 'RGCE 2026 Breakdown (Rules 3.7.35 & 3.7.2)',
    traceLabel: 'Active rule',
    rowCvUsdLabel: 'Customs Value (LA Arts. 64–66)',
    rowCvMxnLabel: 'Reference Customs Value (Manual FX)',
    rowRateLabel: 'Applicable Global Rate',
    rowDtaLabel: 'Customs Processing Fee (DTA)',
    rowIdLabel: 'Recipient Tax / ID Advisory',
    rowRoundingLabel: 'MXN Rounding (CFF Art. 20, 12th para.)',
    inputsTitle: 'Customs Value, Channel & Origin (2026)',
    reset: 'Reset',
    presetNonFta: 'Non-FTA · 33.5%',
    presetUsmca17: 'USMCA · 17%',
    presetUsmca19: 'USMCA · 19%',
    presetPostal19: 'SEPOMEX · 19%',
    goodsLabel: 'Goods Value (USD)',
    goodsHint: 'Merchandise price paid (USD). Total Customs Value must be > US$0.00.',
    freightLabel: 'International Freight (USD)',
    freightHint: 'Add ONLY if not already included in the goods price (LA Arts. 65–66).',
    insuranceLabel: 'Insurance & Incrementables (USD)',
    fxLabel: 'Reference FX Rate (MXN / USD)',
    fxHint: 'Manual reference estimate (1.0000–100.0000). Official customs FX follows Banxico / DOF (CFF Art. 20).',
    channelLabel: 'Shipping Channel',
    channelCourierOpt: 'Express Courier (DHL, FedEx, UPS, Estafeta, J&T — Pedimento T1)',
    channelPostalOpt: 'Correos de México / SEPOMEX (Postal — Formato D1)',
    originLabel: 'Origin / Treaty Regime (Courier Only)',
    originGeneralOpt: 'General / Non-FTA & Non-Fracc. II FTAs (China, EU, Brazil — 33.5%)',
    originUsmcaOpt: 'USMCA / T-MEC (USA & Canada — ≤$50: 0%, ≤$117: 17%, >$117: 19%)',
    originTreaty3Opt: 'TLCP / PAAP / CPTPP (Japan, Chile, Peru, Colombia, Panama — ≤$1: 0%, >$1: 33.5%)',
    originHint: 'Rule 3.7.35 II/III requires dispatch from a covered partner, valid air waybill/bill of lading, and no RRNA. Canada uses USMCA priority over CPTPP.',
    rrnaSectionTitle: 'Restrictions (RRNA / NOMs) & Scope',
    rrnaLabel: 'Subject to RRNA / mandatory NOMs / permits or compensatory duties?',
    rrnaNoOpt: 'No — General goods without RRNA (alcohol & tobacco excluded)',
    rrnaYesOpt: 'Yes — Requires RRNA / NOM compliance review',
    statusCourier335: 'Express Courier · 33.5% Global Rate',
    statusUsmcaExempt: 'USMCA ≤ US$50 · 0% IGI/IVA',
    statusUsmca17: 'USMCA · 17% Global Rate',
    statusUsmca19: 'USMCA · 19% Global Rate',
    statusTreaty3Exempt: 'TLCP/PAAP/CPTPP ≤ US$1 · 0% IGI/IVA',
    statusTreaty3General: 'TLCP/PAAP/CPTPP > US$1 · 33.5%',
    statusPostalExempt: 'SEPOMEX ≤ US$50 · Fully Exempt',
    statusPostal19: 'SEPOMEX D1 · 19% Global Rate',
    statusLimitExceeded: 'Simplified Ceiling Exceeded',
    statusRrnaReview: 'RRNA / NOM Review Required',
    statusInvalid: 'Invalid Input / No Estimate',
    dtaExemptConfirmed: 'Exempt confirmed (Rule 3.7.2 Fracc. I)',
    dtaFixedArt49Advisory: 'LFD Art. 49 IV fixed fee: MXN $462/pedimento (consolidated T1 advisory)',
    dtaNotSeparatelyDetermined: 'Not separately determined (check carrier / pedimento)',
    idCourierAdvisory: 'RFC, CURP, or foreign Tax ID/SSN/passport (Rule 3.7.5 I(d)/V, Ficha 125/LA)',
    idPostalAdvisory: 'Standard SEPOMEX postal clearance (Rule 3.7.2)',
    roundingPolicyVal: 'Single-rounded USD×FX×Rate → centavos → 1–50¢ down, 51–99¢ up',
    policyCourier335: 'RGCE 2026 Rule 3.7.35 Fracc. I: 33.5% global rate from US$0.01 up to US$2,500.00 (the US$50 de minimis was abolished for non-FTA origins and FTAs outside Fracc. II/III such as the EU).',
    policyUsmcaExempt: 'RGCE 2026 Rule 3.7.35 Fracc. III(a): exempt from IGI & IVA up to US$50.00 dispatched from USA or Canada with a valid air waybill or bill of lading with documented value ≤ US$50 and no RRNA. T1 pedimento remains subject to fixed DTA (LFD Art. 49 IV: MXN $462 in 2026). Reference estimate; do not double-count insurance already included in price.',
    policyUsmca17: 'RGCE 2026 Rule 3.7.35 Fracc. III(b): 17% global rate on full customs value (US$50.01 to US$117.00, not just the excess over US$50), dispatched from USA or Canada with valid AWB/waybill (documented value ≤ US$117) and no RRNA.',
    policyUsmca19: 'RGCE 2026 Rule 3.7.35 Fracc. III(c): 19% global rate from US$117.01 to US$2,500.00 dispatched from USA or Canada with valid AWB and no RRNA.',
    policyTreaty3Exempt: 'RGCE 2026 Rule 3.7.35 Fracc. II (TLCP Art. 5.6(f), PAAP Art. 5.7(f), CPTPP Art. 5.7(1)(f)): exempt from IGI & IVA up to US$1.00 dispatched from a covered partner with valid AWB/waybill (documented value ≤ US$1) and no RRNA; subject to fixed DTA (MXN $462 per pedimento).',
    policyTreaty3General: 'RGCE 2026 Rule 3.7.35 Fracc. I & II: above US$1.00, TLCP/PAAP/CPTPP courier parcels lose the US$1 exemption and fall back to the 33.5% general global rate.',
    policyPostalExempt: 'RGCE 2026 Rule 3.7.2 Fracc. I: SEPOMEX postal parcels up to US$50.00 with no RRNA and no other applicable taxes are confirmed exempt from IGI, IVA, and DTA with no Formulario Postal.',
    policyPostal19: 'RGCE 2026 Rule 3.7.2 Fracc. II: SEPOMEX postal parcels from US$50.01 to US$1,000.00 pay a 19% global rate via Formato D1 (code 9901.00.06 00); non-deductible for tax.',
    policyCourierOverLimit: 'Customs Value > US$2,500.00: exceeds the simplified courier ceiling (RGCE 2026 Rule 3.7.5). Requires ordinary customs clearance or applicable alternative procedure; global rate not computed.',
    policyPostalOverLimit: 'Customs Value > US$1,000.00: exceeds the simplified SEPOMEX postal ceiling (RGCE 2026 Rule 3.7.2). Requires ordinary customs clearance; global rate not computed.',
    policyRrnaReview: 'Goods subject to RRNA / NOMs: outside the general-goods simplified calculator scope. Some RRNA goods may still clear upon compliance under Rule 3.7.5 II or 3.7.2 II(b); verify with your carrier or customs broker.',
    policyZeroValue: 'US$0.00 Customs Value is not eligible for simplified exemption (Rule 3.7.5). Enter a goods, freight, or insurance amount greater than US$0.00.',
    errInvalidInput: 'Check your inputs (USD ≥ 0.00 with max 2 decimals; FX 1.0000–100.0000).',
    errOutOfWindow: 'Evaluation date is outside the 2026-01-01 to 2026-12-31 statutory window.',
    errCorruptStorage: 'Saved browser data is corrupted or incompatible. Reset storage to continue.',
    errInvalidHash: 'Scenario link is invalid or incomplete. Edit any field or reset.',
    lawReviewText: 'Note: The 2026 Mexico RGCE law window is due for review. Verify current rules on dof.gob.mx and sat.gob.mx.',
    storageRecoveryMsg: 'Saved data could not be read or came from an incompatible version. Default values are active.',
    storageConflictMsg: 'Another tab modified or cleared saved data. Auto-save paused to prevent overwriting.',
    storageRecoverBtn: 'Reset storage',
    storageDismissBtn: 'Dismiss',
    errorRecovery: 'Unexpected error. Reset inputs or reload the page.',
    helpTitle: 'Help, Official Sources & Local Storage',
    closeBtn: 'Close',
    saveLocalLabel: 'Save inputs in this browser',
    clearSavedBtn: 'Clear saved data',
    sourcesTitle: 'Official 2026 Mexico Primary Sources',
    sourcesBody: 'DOF 2025-12-27 (notice 5777199) RGCE 2026 (Rules 3.7.2, 3.7.4, 3.7.5, 3.7.6 & 3.7.35; 1st–4th RMRGCE 2026; Annex 2 Ficha 125/LA), 4th RMRGCE 2025 (DOF 2025-07-28, eff. 2025-08-15), Customs Law (Arts. 59, 64–66, 88 & 88 Bis), Federal Fees Law (Art. 49 IV & RMF 2026 Annex 4: fixed DTA MXN $462.00), and Federal Fiscal Code (CFF Art. 20, 12th paragraph). Excludes alcohol & tobacco (Rule 3.7.6: 47%–691% + IEPS), firearms, and private carrier brokerage fees.',
    updates: 'Updates & Offline Copy',
    updateBtn: 'Check for update',
    browserUpdates: 'This web app caches updates automatically for offline use.',
    offlineLink: 'Download offline HTML',
    downloadHelp: 'Single-file offline copy with SHA-256 CSP (no internet needed).',
    fixedVersion: 'Fixed offline copy. Download a fresh copy online to update.',
    pastVersionsSummary: 'Past versions',
    checking: 'Checking for update…',
    latest: 'You are on the latest version.',
    updated: 'Update ready. Reload to apply.',
    updateFailed: 'Update check failed.',
    copied: 'Summary copied to clipboard.',
    csvDownloaded: 'CSV exported.',
    shareCopied: 'Link copied to clipboard.',
    shareFailed: 'Could not copy or share.',
    toastReset: 'Inputs reset.',
    toastSavedClear: 'Saved data cleared.',
    toastSaveFailed: 'Could not save to browser storage.',
    toastQuotaFail: 'Browser storage quota exceeded.',
    toastClearFailed: 'Could not clear browser storage.',
    undoBtn: 'Undo',
    author: "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    shareApp: "Share this app"
  }
};

function matchLanguage(tag) {
  if (typeof tag !== 'string') return null;
  const lower = tag.trim().toLowerCase();
  if (lower === 'es' || lower.startsWith('es-')) return 'es';
  if (lower === 'en' || lower.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list) {
  if (Array.isArray(list)) {
    for (const item of list) {
      const m = matchLanguage(item);
      if (m) return m;
    }
  }
  return 'es';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
