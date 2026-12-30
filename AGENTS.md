# `mx-importacion-express` — Mexico 2026 Express Courier & SEPOMEX Import Tax Calculator

- **Jurisdiction / Model**: `MX` · `M10` (`calculator-kit v1.1.0`, `timeZone: America/Mexico_City`, bilingual `es-MX` + `en`).
- **Statutory Basis (`2026-01-01` – `2026-12-31`)**: SAT / ANAM **RGCE para 2026** (DOF `2025-12-27`, `codigo=5777199`, Reglas `3.7.2`, `3.7.4`, `3.7.5`, `3.7.6`, `3.7.35`), **Ley Aduanera** (Arts. `59, 64–66, 88, 88 Bis`), **LFD** (Art. `49 Fracc. IV` & RMF 2026 Anexo 4: `MXN $462.00`), and **CFF** (Art. `20`, párrafo décimo segundo).
- **Mandatory Specs**: Read `docs/LAW-SPEC.md` (`R0-VERIFIED`) and `docs/HANDOFF.md` before any rule change.
- **Verification**: Run `node tools/verify.mjs`, `node C:\projects\webApp\webapp-kit\tools\check-law-spec.mjs mx-importacion-express --require-r0-verified`, `node C:\projects\webApp\webapp-kit\tools\calculator-kit\verify-calc-app.mjs mx-importacion-express --smoke --require-law-spec`, and `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs . --strict`.
