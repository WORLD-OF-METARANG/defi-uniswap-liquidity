<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 03da81a9265d -->
<div dir="rtl" lang="ar-SA" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / defi-uniswap-liquidity" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity" />
  <meta itemprop="programmingLanguage" content="Node.js / Hardhat (Ethers v5 & v6 dual-compat JS), Solidity ^0.8.20 (`mocks/MockPSC.sol`), Python `unittest` baseline" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ar-SA" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**اللغات الرسمية (٧/٧):** [English](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ja.md)
> **Governance Role (`blockchain-cryptography` · `REPO-035`):** حزمة أتمتة تهيئة سيولة Uniswap V3 الذرية لزوج `PSC/WETH` وتسليم NFT السيولة مباشرةً إلى خزنة Gnosis Safe 2-of-3 لمنظومة **عالم ميتارانغ** (`REPO-035`) على Arbitrum One (`chainId: 42161`) وArbitrum Sepolia (`421614`). تعتمد `scripts/deploy-uniswap-pool.js` و`scripts/uniswap-config.js` شريحة الرسوم `0.30%` (`tickSpacing: 60`، النطاق `[-887220, 887220]`) ونسبة الطرح المقفلة **`4,000,000 PSC : 3.0 ETH`** بحسابات `BigInt` Q64.96 دقيقة و`multicall` ذري. كشف تدقيق `sharp-edges` و`insecure-defaults` عن **3 ثغرات HIGH**: (١) `SEC-DEFI-01` — ملفات مكررة قديمة في جذر المستودع بنسبة تسعير خاطئة 4 أضعاف (`1,000,000 PSC : 3 ETH`) وبدون فحص كود Safe؛ (٢) `SEC-DEFI-02` — عدم تقييد `SLIPPAGE_BPS` (`10000` يُلغي حماية MEV و`0` يتحول صمتاً إلى `100`) وغياب فحص `getThreshold() >= 2` وسباق TOCTOU قبل التهيئة؛ (٣) `SEC-DEFI-03` — غياب `package.json` و`hardhat.config.js`.
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / defi-uniswap-liquidity` (مُهيئ السيولة الذري لـ Uniswap V3 زوج PSC/WETH وحفظ Safe 2-of-3 على Arbitrum One)

حزمة أتمتة تهيئة سيولة Uniswap V3 الذرية لزوج `PSC/WETH` وتسليم NFT السيولة مباشرةً إلى خزنة Gnosis Safe 2-of-3 لمنظومة **عالم ميتارانغ** (`REPO-035`) على Arbitrum One (`chainId: 42161`) وArbitrum Sepolia (`421614`). تعتمد `scripts/deploy-uniswap-pool.js` و`scripts/uniswap-config.js` شريحة الرسوم `0.30%` (`tickSpacing: 60`، النطاق `[-887220, 887220]`) ونسبة الطرح المقفلة **`4,000,000 PSC : 3.0 ETH`** بحسابات `BigInt` Q64.96 دقيقة و`multicall` ذري. كشف تدقيق `sharp-edges` و`insecure-defaults` عن **3 ثغرات HIGH**: (١) `SEC-DEFI-01` — ملفات مكررة قديمة في جذر المستودع بنسبة تسعير خاطئة 4 أضعاف (`1,000,000 PSC : 3 ETH`) وبدون فحص كود Safe؛ (٢) `SEC-DEFI-02` — عدم تقييد `SLIPPAGE_BPS` (`10000` يُلغي حماية MEV و`0` يتحول صمتاً إلى `100`) وغياب فحص `getThreshold() >= 2` وسباق TOCTOU قبل التهيئة؛ (٣) `SEC-DEFI-03` — غياب `package.json` و`hardhat.config.js`.

> **إشعار الأمان والمستودع العام:** لا تقم أبداً برفع المفاتيح الخاصة أو عبارات الاسترداد أو مفاتيح RPC الإنتاجية أو أسرار `.env` إلى الفروع العامة أو المشكلات أو طلبات الدمج. أبلغ عن ثغرات العقود الذكية وDeFi بسرية وفقاً لـ `SECURITY.md`.

---

## ١. الدور المعماري والتصنيف الحوكمي رباعي الأبعاد (4D Taxonomy)

حزمة أتمتة تهيئة سيولة Uniswap V3 الذرية لزوج `PSC/WETH` وتسليم NFT السيولة مباشرةً إلى خزنة Gnosis Safe 2-of-3 لمنظومة **عالم ميتارانغ** (`REPO-035`) على Arbitrum One (`chainId: 42161`) وArbitrum Sepolia (`421614`). تعتمد `scripts/deploy-uniswap-pool.js` و`scripts/uniswap-config.js` شريحة الرسوم `0.30%` (`tickSpacing: 60`، النطاق `[-887220, 887220]`) ونسبة الطرح المقفلة **`4,000,000 PSC : 3.0 ETH`** بحسابات `BigInt` Q64.96 دقيقة و`multicall` ذري. كشف تدقيق `sharp-edges` و`insecure-defaults` عن **3 ثغرات HIGH**: (١) `SEC-DEFI-01` — ملفات مكررة قديمة في جذر المستودع بنسبة تسعير خاطئة 4 أضعاف (`1,000,000 PSC : 3 ETH`) وبدون فحص كود Safe؛ (٢) `SEC-DEFI-02` — عدم تقييد `SLIPPAGE_BPS` (`10000` يُلغي حماية MEV و`0` يتحول صمتاً إلى `100`) وغياب فحص `getThreshold() >= 2` وسباق TOCTOU قبل التهيئة؛ (٣) `SEC-DEFI-03` — غياب `package.json` و`hardhat.config.js`.

| البُعد الحوكمي | القيمة المُتحقَّق منها من الشيفرة | المرجع الرسمي |
| :--- | :--- | :--- |
| **Repository ID & Package** | `REPO-035` · `WORLD-OF-METARANG/defi-uniswap-liquidity` · `Metaverse-Rang-UNISWAP` (v`1.0.0`) | `audit-engine/catalog/index-40-repos.json` |
| **Dimension 1 — Science Branch** | `blockchain-cryptography` (Web3, Tokenomics, DeFi & Arbitrum ABI) | `audit-engine/catalog/index-40-repos.json` |
| **Dimension 2 — Execution Plane** | OnChain-Web3-Arbitrum (`arbitrum-one-defi-script`) | `repo-topology/topology/repos.json` |
| **Dimension 3 — Criticality Tier** | `Tier-1-Mission-Critical` | `executive-specs/architecture/org-40-taxonomy.json` |
| **Dimension 4 — Audit Version & Readiness** | `AUDIT-v2026.12.19-R3` · **`83%`** | `audit-engine` Forensic Vault |
| **Baseline Commit SHA (`origin/main`)** | `5b2b79c7cc4670b5a64c820a3aba0e73e5348601` | `git rev-parse origin/main` |
| **Codebase Footprint** | `17` tracked files · `966` non-test code LOC (includes divergent root duplicates) · `3` test files (`314` test LOC; `1/1` Python baseline OK, Hardhat unexecutable without `package.json`) · `15` indexed symbols | Direct AST & Git scan of `origin/main` |
| **Web3 & ABI Audit Posture** | `REQUIRES_HIGH_DEFI_HARDENING_AND_DEDUP` · `4,000,000 PSC : 3.0 ETH` (`0.30%` fee, `tickSpacing: 60`) · `0/7` V3 ABI parity in `blockchain-abi` | `audit-engine` Stage `stage8a-web3` |
| **License & Ownership** | `AGPL-3.0-only` (root `LICENSE`; `mocks/MockPSC.sol` declares `MIT`) · CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **Atomic-Lock Peers** | `token-psc`, `blockchain-abi`, `shared-contracts`, `shared-sdk`, `ci-actions` | Cross-repo dependency mesh |
| **Primary Domains & Bale Group** | `metarang.com`, `arbiscan.io (Arbitrum One 42161)` · `repo:defi-uniswap-liquidity` (`team_chat_id: 5274171944`) | `github-bale-router/kv-seed.json` |

---

## ٢. المعمارية عابرة المستودعات وطوبولوجيا Arbitrum One (`42161`)

### ٢.١ مخطط تدفق الاعتماديات ونطاق التأثير عبر المستودعات

```mermaid
flowchart LR
    ENV[".env (Arbitrum One 42161 · SAFE_MULTISIG_ADDRESS)"] --> CFG["scripts/uniswap-config.js (4M PSC : 3.0 ETH · 0.30%)"]
    CFG --> DEP["scripts/deploy-uniswap-pool.js (BigInt Q64.96 + staticCall)"]
    DEP -->|"multicall([createAndInitializePoolIfNecessary, mint, refundETH])"| NFPM["Uniswap V3 NonfungiblePositionManager (0xC364...FE88)"]
    NFPM -->|"Creates / Inits Pool (tickSpacing 60)"| POOL["PSC/WETH 0.30% Pool (Arbitrum One)"]
    NFPM -->|"Mints LP Position NFT directly"| SAFE["Gnosis Safe 2-of-3 Multi-Sig [SEC-DEFI-02: verify getThreshold]"]
    ROOT["Stale Root Duplicates [SEC-DEFI-01: 1M PSC : 3 ETH]"] -.->|"DIVERGENT RISK"| DEP
    ABI["blockchain-abi (LqABI.json.txt = Uniswap V2 Factory)"] -.->|"0/7 V3 Overlap [SEC-DEFI-04]"| DEP
```

### ٢.٢ مخطط تسلسل التنفيذ على السلسلة والحفظ والتحقق من ABI

```mermaid
sequenceDiagram
    participant Op as Deployer (Gas Only)
    participant Script as scripts/deploy-uniswap-pool.js
    participant Fac as UniswapV3Factory (0x1F98...F984)
    participant PM as PositionManager (0xC364...FE88)
    participant Safe as Gnosis Safe 2-of-3
    Op->>Script: Run on Arbitrum One (42161)
    Script->>Script: Sort token0 < token1, compute sqrtPriceX96 (BigInt), compute amountMin (1% slippage)
    Script->>Fac: getPool(token0, token1, 3000) [pre-flight check]
    Script->>PM: multicall.staticCall([createAndInitialize, mint, refundETH], {value: 3.0 ETH})
    Script->>PM: multicall([createAndInitialize, mint, refundETH], {value: 3.0 ETH})
    PM->>Safe: Mint LP NFT (recipient = SAFE_MULTISIG_ADDRESS)
    Script->>PM: ownerOf(tokenId) == SAFE_MULTISIG_ADDRESS
```

---

## ٣. تشريح قاعدة الشيفرة ومصفوفة الرموز المُصدَّرة الكاملة

### ٣.١ هيكل مجلدات المستودع المُتحقَّق منه

```text
defi-uniswap-liquidity/
├── .github/
│   ├── CODEOWNERS                      # Canonical @hosseinqadiri ownership
│   ├── ISSUE_TEMPLATE/bug_report.yml   # Bug-only guard template
│   └── workflows/metarang-core.yml     # ci-actions@v2 caller (ai-spec-gate.needs drift -> SEC-DEFI-04)
├── scripts/
│   ├── uniswap-config.js               # Canonical Arbitrum 42161/421614 config (4M PSC : 3.0 ETH, 0.30%)
│   └── deploy-uniswap-pool.js          # Canonical atomic multicall bootstrapper (355 LOC, Ethers v5/v6)
├── mocks/
│   └── MockPSC.sol                     # Minimal ERC-20 mock for local Hardhat fork tests (50 LOC, MIT)
├── test/
│   └── testuniswap-pool.fork.test.js   # Hardhat fork suite (137 LOC, 2 cases — needs package.json/hardhat.config.js)
├── tests/
│   └── test_audit_baseline.py          # Python presence unittest (10 LOC, 1/1 PASS)
├── uniswap-config.js                   # STALE ROOT DUPLICATE (1M PSC : 3 ETH -> SEC-DEFI-01)
├── deploy-uniswap-pool.js              # STALE ROOT DUPLICATE (missing Safe guard -> SEC-DEFI-01)
├── testuniswap-pool.fork.test.js       # STALE ROOT DUPLICATE (broken config schema -> SEC-DEFI-01)
├── .env.example                        # Arbitrum One/Sepolia & pool ratio parameters
├── GEMINI.md                           # Canonical AI context synchronized with repo-topology
├── LICENSE                             # GNU AGPL-3.0-only
└── README.md                           # 7-language synchronized documentation
```

### ٣.٢ العقود والدوال والرموز المُصدَّرة الكاملة (حقيقة AST)

تُحفظ لقطة رموز AST الكاملة (`15` مدخل) في `WORLD-OF-METARANG/code-graph/snapshots/repos/defi-uniswap-liquidity.symbols.json`:

| الرمز / العقد / الملف | النوع | الملف والسطر |
| :--- | :--- | :--- |
| `FEE_TIERS` | `constant` | `scripts/uniswap-config.js:9` |
| `CANONICAL_DEPLOYMENTS` | `constant` | `scripts/uniswap-config.js:15` |
| `POOL_SPEC` | `constant` | `scripts/uniswap-config.js:42` |
| `getUniswapConfig` | `function` | `scripts/uniswap-config.js:55` |
| `encodePriceSqrt` | `function` | `scripts/deploy-uniswap-pool.js:38` |
| `sqrtBigInt` | `function` | `scripts/deploy-uniswap-pool.js:49` |
| `main` | `function` | `scripts/deploy-uniswap-pool.js:61` |
| `MockPSC` | `contract` | `mocks/MockPSC.sol:4` |
| `MockPSC.approve` | `function` | `mocks/MockPSC.sol:22` |
| `MockPSC.transfer` | `function` | `mocks/MockPSC.sol:28` |
| `MockPSC.transferFrom` | `function` | `mocks/MockPSC.sol:32` |
| `LegacyRoot::uniswap-config.js (stale 1M PSC ratio)` | `duplicate_module` | `uniswap-config.js:1` |
| `LegacyRoot::deploy-uniswap-pool.js (missing Safe guard)` | `duplicate_module` | `deploy-uniswap-pool.js:1` |
| `TestWeb3ContractAuditBaseline` | `test_class` | `tests/test_audit_baseline.py:4` |
| `MetaRang Unified Governance & CI` | `workflow` | `.github/workflows/metarang-core.yml:5` |

---

## ٤. التحقق من العقود واقتصاديات الرمز ومطابقة ABI الثلاثية

### ٤.١ مصفوفة مطابقة العقود واقتصاديات الرمز وABI عبر المستودعات

| العقد / السطح النظير | الواجهة / المواصفات | حالة التدقيق (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| Arbitrum One Canonical Contracts (`42161`) | WETH `0x82aF...Bab1`, Factory `0x1F98...F984`, PositionManager `0xC364...FE88`, SwapRouter02 `0x68b3...Fc45`, QuoterV2 `0x61fF...B21e` | VERIFIED (100% match with official Uniswap V3 Arbitrum One deployments) |
| `token-psc` (`PSCTreasury.PUBLIC_OFFERING_AMOUNT`) | `200,000,000` PSC cap · `4,000,000` PSC (2% Year-1 IPO) : `3.0` ETH | ALIGNED IN `scripts/uniswap-config.js`; VIOLATED IN ROOT `uniswap-config.js` (`SEC-DEFI-01`: `1M` PSC / `20M` cap) |
| Q64.96 `encodePriceSqrt` Math | Exact BigInt Newton-Raphson `sqrt((r1 * 2^192) / r0)` | VERIFIED (`PSC<WETH`: `68613601432514898801242805`, tick `-141039`; `WETH<PSC`: `91484801910019865068323741258981`, tick `141038`) |
| MEV Slippage & Safe 2-of-3 Custody | `SLIPPAGE_BPS=100`, `TX_DEADLINE_SECONDS=1200`, `SAFE_MULTISIG_ADDRESS` | PARTIAL (`SEC-DEFI-02`: unbounded `SLIPPAGE_BPS`, falsy `||` default bug, `getCode` without `getThreshold()>=2` / `ERC721Receiver`) |
| `blockchain-abi` (`UniswapV3Liquidity.abi.json`) | `LqABI.json.txt` -> `dist/abis/UniswapV3Liquidity.abi.json` | BROKEN (`0/7` V3 functions match: `LqABI.json.txt` is Uniswap V2 `createPair`/`getPair` -> `SEC-DEFI-04`) |

### ٤.٢ مقتطف التكامل الرسمي والتحقق واستخدام ABI

```javascript
// Verified Arbitrum One (42161) Uniswap V3 sqrtPriceX96 for 4,000,000 PSC : 3.0 ETH (18 decimals):
// Case A (PSC < WETH -> token0 = PSC, token1 = WETH):
//   price = 3 / 4,000,000 = 7.5e-7 ETH/PSC  -> sqrtPriceX96 = 68613601432514898801242805n   (tick ~ -141039)
// Case B (WETH < PSC -> token0 = WETH, token1 = PSC):
//   price = 4,000,000 / 3 = 1,333,333.33... -> sqrtPriceX96 = 91484801910019865068323741258981n (tick ~ +141038)

// Required P0 Bounds & Safe Threshold Guard (MR-DEFI-01-DEDUP-SAFE-SLIPPAGE):
const rawSlippage = process.env.SLIPPAGE_BPS ?? "100";
const slippageBps = Number(rawSlippage);
if (!Number.isInteger(slippageBps) || slippageBps < 1 || slippageBps > 300) {
  throw new Error(`Invalid SLIPPAGE_BPS=${rawSlippage}; must be integer in [1..300] (0.01%..3.00%)`);
}
```

---

## ٥. أوامر التثبيت والمزامنة والبناء والتحقق المحلي الدقيقة

```bash
# 1. Run baseline audit test suite (1/1 OK)
python3 -m unittest discover -s tests -v

# 2. Verify JS syntax across canonical scripts & fork tests
node --check scripts/uniswap-config.js && node --check scripts/deploy-uniswap-pool.js && node --check test/testuniswap-pool.fork.test.js

# 3. Inspect SHA-256 divergence between stale root duplicates & canonical scripts/ (SEC-DEFI-01)
sha256sum uniswap-config.js scripts/uniswap-config.js deploy-uniswap-pool.js scripts/deploy-uniswap-pool.js
```

---

## ٦. مصفوفة إعدادات البيئة والشبكة (`42161`) وحدود الأمان

| مفتاح الإعداد / المعامل | النطاق / طبقة الشبكة | الدور التشغيلي والحد الأمني |
| :--- | :--- | :--- |
| `DEPLOYER_PRIVATE_KEY` | `.env.example:1` (Gas Only) | Used solely for deployment gas + initial `3.0 ETH` + `4M PSC`; NEVER receives LP NFT on Arbitrum One. |
| `SAFE_MULTISIG_ADDRESS` | `.env.example:7` (Arbitrum One) | MUST be verified Gnosis Safe 2-of-3 contract (`SEC-DEFI-02`: add `getThreshold() >= 2` & `getOwners()` checks). |
| `PSC_TOKEN_ADDRESS` / `WETH_ADDRESS` | `.env.example:10-11` | Arbitrum One WETH `0x82aF49447D8a07e3bd95BD0d56f35241523fBab1`; PSC address validated non-zero & distinct. |
| `UNISWAP_V3_FEE_TIER` | `.env.example:15` (`3000`) | Allowed tiers: `500` (spacing `10`), `3000` (spacing `60`, `[-887220, 887220]`), `10000` (spacing `200`). |
| `SLIPPAGE_BPS` / `TX_DEADLINE_SECONDS` | `.env.example:16` (`100` / `1200`) | HIGH sharp-edge (`SEC-DEFI-02`): enforce strict `[1..300]` bps and `[60..1800]` sec with `??` instead of `||`. |
| `INITIAL_ETH_LIQUIDITY` / `INITIAL_PSC_LIQUIDITY` | `.env.example:17-18` (`3.0` / `4000000`) | Locked Year-1 IPO liquidity (`2%` of 200M PSC supply); root `uniswap-config.js` dangerously defaults to `1000000`. |

---

## ٧. حوكمة البوابات الأربع الصارمة `ci-actions@v2` وملاحظات التدقيق النشطة

### ٧.١ البوابات الإلزامية الأربع بدون تجاوز (Zero-Override CI/CD)

| البوابة الإلزامية | سير العمل القابل لإعادة الاستخدام (`ci-actions@v2`) | نطاق التطبيق الحتمي |
| :--- | :--- | :--- |
| البوابة ١: `governance` | `reusable-pr-governance.yml@v2` | التحقق من عنوان Conventional Commit، وتوقيع DCO (`Signed-off-by`)، و`Citizen-ID`، و`Task-UID`، وربط `Closes WORLD-OF-METARANG/<repo>#<num>`. |
| البوابة ٢: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` و `reusable-domain-pr-gates.yml@v2` | كشف التقنيات تلقائياً، وتشغيل اختبارات Foundry/Solidity/Node/JSON، والتحقق من مخطط ABI وإنهاء الأسطر LF. |
| البوابة ٣: `security-gate` | `reusable-security-gate.yml@v2` | فحص الأسرار عبر Gitleaks، وتحليل Semgrep SAST، وفحص الثغرات عبر Trivy، وتثبيت SHA من 40 محرفاً، ومراجعة الفريق الأحمر بالذكاء الاصطناعي. |
| البوابة ٤: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | تدقيق سطر بسطر لتغييرات PR مقابل مواصفات `task-hub` وملف التسليم ثنائي اللغة `docs/tasks/<TASK-UID>/README.md`. |

### ٧.٢ قائمة ملاحظات العقود الذكية و`sharp-edges` و`insecure-defaults` وCI النشطة (`AUDIT-v2026.12.19-R3`)

| معرّف الملاحظة | الخطورة | مرجع الملف:السطر وإسناد الكوميت | الدليل الجنائي والأثر الأمني |
| :--- | :---: | :--- | :--- |
| `SEC-DEFI-01` | **HIGH** | `uniswap-config.js:44,52,71; deploy-uniswap-pool.js:90-105; testuniswap-pool.fork.test.js:1-167` (`5a0c856d | 2026-11-27 | Parsa.Rad; 6dc33fbb | 2026-11-27 | Parsa.Rad; 06083827 | 2026-11-18 | Parsa.Rad`) | **Divergent stale root duplicate scripts with 4x mispriced pool (`1,000,000 PSC : 3 ETH`) & omitted Safe bytecode guard** — Root `uniswap-config.js` retains outdated `pscMaxSupply: '20000000'` (`10x` off) and `initialPscLiquidity: '1000000'` (`4x` mispriced vs canonical `4,000,000 PSC : 3.0 ETH` in `scripts/uniswap-config.js`), silently falls back invalid `UNISWAP_V3_FEE_TIER` to `FEE_TIERS.MEDIUM` (`sharp-edges`), and root `deploy-uniswap-pool.js` omits both the `pscAddress === wethAddress` check and `getCode(safeRecipient)` Gnosis Safe contract verification. Root `testuniswap-pool.fork.test.js` crashes immediately against the current config API. |
| `SEC-DEFI-02` | **HIGH** | `scripts/uniswap-config.js:49-50; scripts/deploy-uniswap-pool.js:94-104,170-182,211-215` (`3e9ea5d3 | 2026-12-02 | Parsa.Rad; 1b87efd6 | 2026-12-02 | Parsa.Rad`) | **Unbounded `SLIPPAGE_BPS`/`TX_DEADLINE_SECONDS` sharp-edges, shallow Safe bytecode check & pre-init front-run TOCTOU window** — `SLIPPAGE_BPS` has zero `[1..500]` bounds validation (`SLIPPAGE_BPS=10000` yields `amount0Min=0, amount1Min=0`, eliminating MEV sandwich protection, while `SLIPPAGE_BPS=0` silently falls back to `100` via falsy `||`); `TX_DEADLINE_SECONDS` lacks an upper cap. On Arbitrum One (`42161`), `getCode(safeRecipient) !== '0x'` never verifies `IGnosisSafe.getThreshold() >= 2`, `getOwners().length === 3`, or ERC-721 receiver safety (any arbitrary contract passes, risking permanent LP NFT lock). Furthermore, off-chain `factory.getPool()` check (line 170) precedes broadcast (line 264), leaving a TOCTOU pool pre-initialization race unless wrapped in an atomic on-chain bootstrapper verifying `slot0.sqrtPriceX96`. |
| `SEC-DEFI-03` | **HIGH** | `Repository Root (missing package.json, package-lock.json, hardhat.config.js); mocks/MockPSC.sol:1` (`5b2b79c7 | 2026-12-19 | Hossein Ghadiri (#7); 76103c75 | 2026-12-02 | Parsa.Rad`) | **Missing `package.json`, lockfile & `hardhat.config.js` — Hardhat fork suite unexecutable in CI** — Despite `README.md` documenting `npm install` and `npx hardhat test`, the repository commits no `package.json`, `package-lock.json`, or `hardhat.config.js`. Only the 10-line `tests/test_audit_baseline.py` file-existence check executes in CI, leaving the Uniswap V3 math, slippage, and custody fork test unverified. |
| `SEC-DEFI-04` | **MEDIUM** | `scripts/deploy-uniswap-pool.js:123-128,166-167,198-205; .github/workflows/metarang-core.yml:34` (`1b87efd6 | 2026-12-02 | Parsa.Rad; 78672ac9 | 2026-12-17 | hosseinqadiri`) | **Inline hardcoded Uniswap V3 ABIs due to V2 drift in `blockchain-abi` & CI `ai-spec-gate` queue drift** — `blockchain-abi/LqABI.json.txt` exports Uniswap V2 (`createPair`/`getPair`) instead of Uniswap V3 (`INonfungiblePositionManager`, `IUniswapV3Factory`, `IUniswapV3Pool`), forcing inline ABI fragments in `deploy-uniswap-pool.js`. `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## ٨. سير عمل `task-hub` (Issue-First) وإسناد نقاط XP والخزائن الحوكمية الخمس

يخضع كل تعديل على العقود الذكية أو نصوص DeFi أو ملفات ABI أو الوثائق عبر منظومة **عالم ميتارانغ** المكوّنة من 40 مستودعاً لدورة حياة نقطة دخول موحّدة يحكمها `WORLD-OF-METARANG/task-hub`. يُحظر الدفع المباشر إلى `main`. يقوم المساهمون بتحديد `Task-UID` معتمد في `task-hub`، وربط المهمة الفرعية عبر واجهة Sub-Issues API قبل الدفع، وتوقيع كل كوميت بـ DCO (`git commit -s`)، وتوثيق المخرجات في `docs/tasks/<TASK-UID>/README.md`، وتقديم طلب دمج وفق القالب ثنائي اللغة المكون من 4 أقسام.

**أرشيف الخزائن الحوكمية الخمس المتزامن (`AUDIT-v2026.12.19-R3` · تغطية `37/40`):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/defi-uniswap-liquidity/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/defi-uniswap-liquidity.symbols.json` (`15` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/defi-uniswap-liquidity.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/defi-uniswap-liquidity-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/defi-uniswap-liquidity.md` (`Schema.org/SoftwareSourceCode`)

---

<!-- METARANG-GOV-GRAPH:START -->
## مخطط الحوكمة الحي وطوبولوجيا المستودعات وجدول البيانات المركزي

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **الدور المعماري والطبقة:** `defi-uniswap-liquidity` · `blockchain` / `blockchain-cryptography` (`ci_profile: solidity-js`) — Arbitrum Uniswap V3 PSC/ETH liquidity management & bounded slippage contracts | قراردادها و مدیریت نقدینگی یونی‌سواپ V3 جفت PSC/ETH روی آربیتروم
- **مسار التسليم GOV-STAGE-11:** مسار قياسي محكوم بالبوابات `PR -> main` (`dokploy_stage_enabled: false`)
- **مستودعات مستوى التحكم الحوكمي:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [الدستور الحي `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **المزودون الأعلى (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **المستهلكون الأدنى (أقران `LOCKSTEP`):** لا يوجد (عقدة مستقلة أو مستوى تحكم)
- **الخوارزميات الأساسية المسجلة (`GOV-ALGO-10`):** [`ALG-TOK-04`](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/deploy-uniswap-pool.js#L44-L53) (encodePriceSqrt) · [السجل المركزي](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **جدول Google المركزي ذو 10 علامات تبويب (روابط مباشرة للتعليق):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
