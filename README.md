# Importación Express México (RGCE 2026) · Mexico Express Import Tax Calculator

100% offline, exact-BigInt calculator for Mexico **2026** simplified express courier (`Empresas de Mensajería y Paquetería`, Pedimento `T1`, up to `US$2,500.00`) and **Correos de México / SEPOMEX** (`Formato D1`, up to `US$1,000.00`) import taxes under **SAT / ANAM RGCE 2026** (**Reglas 3.7.5, 3.7.35, 3.7.2**).

## 2026 Key Statutory Rates (`RGCE 2026`, DOF `2025-12-27`, `codigo=5777199`)
- **General / Non-FTA & Non-Fracc. II FTAs (China, EU, Brazil, etc.)**: **`33.5%`** global rate (`$0.01–$2,500.00`, no de minimis).
- **T-MEC / USMCA (USA & Canada)**: `≤ US$50.00` → **`0%`** IGI & IVA (fixed DTA advisory `MXN $462` per consolidated T1 pedimento); `US$50.01–$117.00` → **`17%`**; `US$117.01–$2,500.00` → **`19%`**.
- **TLCP / PAAP / TIPAT (Strict 3-Treaty Fracc. II Scope)**: `≤ US$1.00` → **`0%`** IGI & IVA (`DTA` advisory `MXN $462`); `US$1.01–$2,500.00` → **`33.5%`**.
- **SEPOMEX / Correos de México (`Regla 3.7.2`)**: `≤ US$50.00` → **`0%`** (IGI, IVA & DTA exempt); `US$50.01–$1,000.00` → **`19%`**.
- **MXN Payable Tax Rounding**: Single-rounded `USD × FX × Rate` to MXN centavos, then **CFF Art. 20 (párrafo décimo segundo)** whole-peso rounding (`1–50` centavos down, `51–99` centavos up).

## License
MIT — see [LICENSE](./LICENSE).
