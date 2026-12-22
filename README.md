<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 03da81a9265d -->
<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / defi-uniswap-liquidity" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity" />
  <meta itemprop="programmingLanguage" content="Node.js / Hardhat (Ethers v5 & v6 dual-compat JS), Solidity ^0.8.20 (`mocks/MockPSC.sol`), Python `unittest` baseline" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="en-US" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Official Languages (7/7):** [English](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ja.md)

> **Architectural Role (`blockchain-cryptography` · `REPO-035`):** Production-grade automation suite designed to programmatically deploy, initialize, and bootstrap liquidity for the Paradise Supply Chain (PSC) token (200,000,000 Total Supply) against WETH on Uniswap V3 (Arbitrum One)...
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / defi-uniswap-liquidity` (Arbitrum One Uniswap V3 PSC/WETH Atomic Bootstrapper & Safe 2-of-3 Custody)

Atomic Uniswap V3 liquidity bootstrapping and Gnosis Safe 2-of-3 LP NFT custody automation suite for **World of MetaRang** (`REPO-035`) on Arbitrum One (`chainId: 42161`) and Arbitrum Sepolia (`421614`). Canonical `scripts/deploy-uniswap-pool.js` & `scripts/uniswap-config.js` target the `PSC/WETH` pair at the `0.30%` fee tier (`tickSpacing: 60`, full range `[-887220, 887220]`) with the locked Year-1 IPO ratio of **`4,000,000 PSC : 3.0 ETH`** (`sqrtPriceX96 = 68613601432514898801242805` when `PSC < WETH`, `91484801910019865068323741258981` when `WETH < PSC`), exact BigInt Q64.96 math, `staticCall` dry-run, and single-tx `multicall([createAndInitializePoolIfNecessary, mint, refundETH])`. Trail of Bits `sharp-edges` & `insecure-defaults` audit uncovered **3 HIGH defects**: (1) `SEC-DEFI-01` — stale divergent root duplicate scripts (`uniswap-config.js` with `1,000,000 PSC : 3 ETH` — 4x mispriced — and `deploy-uniswap-pool.js` missing Safe bytecode guard); (2) `SEC-DEFI-02` — unbounded `SLIPPAGE_BPS` (`10000` zeroes `amount0Min`/`amount1Min`, `0` silently becomes `100`), shallow Safe `getCode` check omitting `getThreshold() >= 2`/`getOwners()`/`ERC721Receiver`, and off-chain pre-init TOCTOU race; (3) `SEC-DEFI-03` — missing `package.json`, `package-lock.json`, and `hardhat.config.js`.

> **Security & Public Repository Notice:** Never commit private keys, mnemonic seed phrases, production RPC keys, `.env` secrets, or unencrypted credentials to public branches, issues, or Pull Requests. Report smart-contract or DeFi vulnerabilities confidentially per `SECURITY.md`.

---

## 1. Architectural Role & 4D Governance Taxonomy

Atomic Uniswap V3 liquidity bootstrapping and Gnosis Safe 2-of-3 LP NFT custody automation suite for **World of MetaRang** (`REPO-035`) on Arbitrum One (`chainId: 42161`) and Arbitrum Sepolia (`421614`). Canonical `scripts/deploy-uniswap-pool.js` & `scripts/uniswap-config.js` target the `PSC/WETH` pair at the `0.30%` fee tier (`tickSpacing: 60`, full range `[-887220, 887220]`) with the locked Year-1 IPO ratio of **`4,000,000 PSC : 3.0 ETH`** (`sqrtPriceX96 = 68613601432514898801242805` when `PSC < WETH`, `91484801910019865068323741258981` when `WETH < PSC`), exact BigInt Q64.96 math, `staticCall` dry-run, and single-tx `multicall([createAndInitializePoolIfNecessary, mint, refundETH])`. Trail of Bits `sharp-edges` & `insecure-defaults` audit uncovered **3 HIGH defects**: (1) `SEC-DEFI-01` — stale divergent root duplicate scripts (`uniswap-config.js` with `1,000,000 PSC : 3 ETH` — 4x mispriced — and `deploy-uniswap-pool.js` missing Safe bytecode guard); (2) `SEC-DEFI-02` — unbounded `SLIPPAGE_BPS` (`10000` zeroes `amount0Min`/`amount1Min`, `0` silently becomes `100`), shallow Safe `getCode` check omitting `getThreshold() >= 2`/`getOwners()`/`ERC721Receiver`, and off-chain pre-init TOCTOU race; (3) `SEC-DEFI-03` — missing `package.json`, `package-lock.json`, and `hardhat.config.js`.

| Governance Dimension | Verified Ground-Truth Value | Canonical Reference |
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

## 2. Cross-Repository Architecture & Arbitrum One (`42161`) Topology

### 2.1 Cross-Repository Dependency & Blast-Radius Flowchart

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

### 2.2 On-Chain Execution, Custody & ABI Verification Sequence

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

## 3. Codebase Anatomy & Complete Exported Symbols Matrix

### 3.1 Verified Repository Directory Layout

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

### 3.2 Complete Exported Contracts, Functions & Symbols (AST Ground-Truth)

Full `15`-entry AST symbol snapshot archived in `WORLD-OF-METARANG/code-graph/snapshots/repos/defi-uniswap-liquidity.symbols.json`:

| Symbol / Contract / Artifact | Kind | Source File & Line |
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

## 4. Contracts, Tokenomics & 3-Way ABI Parity Verification

### 4.1 Cross-Repository Contract, Tokenomics & ABI Parity Matrix

| Contract / Peer Surface | Interface / Specification | Audit Verification Status (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| Arbitrum One Canonical Contracts (`42161`) | WETH `0x82aF...Bab1`, Factory `0x1F98...F984`, PositionManager `0xC364...FE88`, SwapRouter02 `0x68b3...Fc45`, QuoterV2 `0x61fF...B21e` | VERIFIED (100% match with official Uniswap V3 Arbitrum One deployments) |
| `token-psc` (`PSCTreasury.PUBLIC_OFFERING_AMOUNT`) | `200,000,000` PSC cap · `4,000,000` PSC (2% Year-1 IPO) : `3.0` ETH | ALIGNED IN `scripts/uniswap-config.js`; VIOLATED IN ROOT `uniswap-config.js` (`SEC-DEFI-01`: `1M` PSC / `20M` cap) |
| Q64.96 `encodePriceSqrt` Math | Exact BigInt Newton-Raphson `sqrt((r1 * 2^192) / r0)` | VERIFIED (`PSC<WETH`: `68613601432514898801242805`, tick `-141039`; `WETH<PSC`: `91484801910019865068323741258981`, tick `141038`) |
| MEV Slippage & Safe 2-of-3 Custody | `SLIPPAGE_BPS=100`, `TX_DEADLINE_SECONDS=1200`, `SAFE_MULTISIG_ADDRESS` | PARTIAL (`SEC-DEFI-02`: unbounded `SLIPPAGE_BPS`, falsy `||` default bug, `getCode` without `getThreshold()>=2` / `ERC721Receiver`) |
| `blockchain-abi` (`UniswapV3Liquidity.abi.json`) | `LqABI.json.txt` -> `dist/abis/UniswapV3Liquidity.abi.json` | BROKEN (`0/7` V3 functions match: `LqABI.json.txt` is Uniswap V2 `createPair`/`getPair` -> `SEC-DEFI-04`) |

### 4.2 Canonical Integration, Verification & ABI Usage Snippet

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

## 5. Exact Install, Sync, Build & Local Verification Commands

```bash
# 1. Run baseline audit test suite (1/1 OK)
python3 -m unittest discover -s tests -v

# 2. Verify JS syntax across canonical scripts & fork tests
node --check scripts/uniswap-config.js && node --check scripts/deploy-uniswap-pool.js && node --check test/testuniswap-pool.fork.test.js

# 3. Inspect SHA-256 divergence between stale root duplicates & canonical scripts/ (SEC-DEFI-01)
sha256sum uniswap-config.js scripts/uniswap-config.js deploy-uniswap-pool.js scripts/deploy-uniswap-pool.js
```

---

## 6. Environment, Network (`42161`) & Security Configuration Matrix

| Config Key / Parameter | Scope / Network Plane | Operational Role & Security Boundary |
| :--- | :--- | :--- |
| `DEPLOYER_PRIVATE_KEY` | `.env.example:1` (Gas Only) | Used solely for deployment gas + initial `3.0 ETH` + `4M PSC`; NEVER receives LP NFT on Arbitrum One. |
| `SAFE_MULTISIG_ADDRESS` | `.env.example:7` (Arbitrum One) | MUST be verified Gnosis Safe 2-of-3 contract (`SEC-DEFI-02`: add `getThreshold() >= 2` & `getOwners()` checks). |
| `PSC_TOKEN_ADDRESS` / `WETH_ADDRESS` | `.env.example:10-11` | Arbitrum One WETH `0x82aF49447D8a07e3bd95BD0d56f35241523fBab1`; PSC address validated non-zero & distinct. |
| `UNISWAP_V3_FEE_TIER` | `.env.example:15` (`3000`) | Allowed tiers: `500` (spacing `10`), `3000` (spacing `60`, `[-887220, 887220]`), `10000` (spacing `200`). |
| `SLIPPAGE_BPS` / `TX_DEADLINE_SECONDS` | `.env.example:16` (`100` / `1200`) | HIGH sharp-edge (`SEC-DEFI-02`): enforce strict `[1..300]` bps and `[60..1800]` sec with `??` instead of `||`. |
| `INITIAL_ETH_LIQUIDITY` / `INITIAL_PSC_LIQUIDITY` | `.env.example:17-18` (`3.0` / `4000000`) | Locked Year-1 IPO liquidity (`2%` of 200M PSC supply); root `uniswap-config.js` dangerously defaults to `1000000`. |

---

## 7. Zero-Override 4-Gate `ci-actions@v2` Governance & Active Audit Findings

### 7.1 Four Mandatory Zero-Override CI/CD Hard Gates

| Hard Gate | Reusable Workflow (`ci-actions@v2`) | Deterministic Enforcement Scope |
| :--- | :--- | :--- |
| Gate 1: `governance` | `reusable-pr-governance.yml@v2` | Validates Conventional Commit PR title, `Signed-off-by` DCO footer, `Citizen-ID` (`HM-\d{4,10}`), `Task-UID`, and `Closes WORLD-OF-METARANG/<repo>#<num>` linkage. |
| Gate 2: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` & `reusable-domain-pr-gates.yml@v2` | Executes stack detection, Foundry/Solidity/Node/JSON verification, ABI schema checks, and strict LF line-ending validation. |
| Gate 3: `security-gate` | `reusable-security-gate.yml@v2` | Runs Gitleaks secret scanning, Semgrep SAST, Trivy dependency/CVE scanning, 40-char Action SHA pinning enforcement, and AI Red-Team audit under Zero-Override policy. |
| Gate 4: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | Audits line-by-line PR diff compliance against the linked `task-hub` mandatory specification and bilingual `docs/tasks/<TASK-UID>/README.md` handoff deliverable. |

### 7.2 Active Smart-Contract, `sharp-edges`, `insecure-defaults` & CI Watchlist (`AUDIT-v2026.12.19-R3`)

| Finding ID | Severity | File:Line Anchor & Commit Attribution | Verified Forensic Evidence & Impact |
| :--- | :---: | :--- | :--- |
| `SEC-DEFI-01` | **HIGH** | `uniswap-config.js:44,52,71; deploy-uniswap-pool.js:90-105; testuniswap-pool.fork.test.js:1-167` (`5a0c856d | 2026-11-27 | Parsa.Rad; 6dc33fbb | 2026-11-27 | Parsa.Rad; 06083827 | 2026-11-18 | Parsa.Rad`) | **Divergent stale root duplicate scripts with 4x mispriced pool (`1,000,000 PSC : 3 ETH`) & omitted Safe bytecode guard** — Root `uniswap-config.js` retains outdated `pscMaxSupply: '20000000'` (`10x` off) and `initialPscLiquidity: '1000000'` (`4x` mispriced vs canonical `4,000,000 PSC : 3.0 ETH` in `scripts/uniswap-config.js`), silently falls back invalid `UNISWAP_V3_FEE_TIER` to `FEE_TIERS.MEDIUM` (`sharp-edges`), and root `deploy-uniswap-pool.js` omits both the `pscAddress === wethAddress` check and `getCode(safeRecipient)` Gnosis Safe contract verification. Root `testuniswap-pool.fork.test.js` crashes immediately against the current config API. |
| `SEC-DEFI-02` | **HIGH** | `scripts/uniswap-config.js:49-50; scripts/deploy-uniswap-pool.js:94-104,170-182,211-215` (`3e9ea5d3 | 2026-12-02 | Parsa.Rad; 1b87efd6 | 2026-12-02 | Parsa.Rad`) | **Unbounded `SLIPPAGE_BPS`/`TX_DEADLINE_SECONDS` sharp-edges, shallow Safe bytecode check & pre-init front-run TOCTOU window** — `SLIPPAGE_BPS` has zero `[1..500]` bounds validation (`SLIPPAGE_BPS=10000` yields `amount0Min=0, amount1Min=0`, eliminating MEV sandwich protection, while `SLIPPAGE_BPS=0` silently falls back to `100` via falsy `||`); `TX_DEADLINE_SECONDS` lacks an upper cap. On Arbitrum One (`42161`), `getCode(safeRecipient) !== '0x'` never verifies `IGnosisSafe.getThreshold() >= 2`, `getOwners().length === 3`, or ERC-721 receiver safety (any arbitrary contract passes, risking permanent LP NFT lock). Furthermore, off-chain `factory.getPool()` check (line 170) precedes broadcast (line 264), leaving a TOCTOU pool pre-initialization race unless wrapped in an atomic on-chain bootstrapper verifying `slot0.sqrtPriceX96`. |
| `SEC-DEFI-03` | **HIGH** | `Repository Root (missing package.json, package-lock.json, hardhat.config.js); mocks/MockPSC.sol:1` (`5b2b79c7 | 2026-12-19 | Hossein Ghadiri (#7); 76103c75 | 2026-12-02 | Parsa.Rad`) | **Missing `package.json`, lockfile & `hardhat.config.js` — Hardhat fork suite unexecutable in CI** — Despite `README.md` documenting `npm install` and `npx hardhat test`, the repository commits no `package.json`, `package-lock.json`, or `hardhat.config.js`. Only the 10-line `tests/test_audit_baseline.py` file-existence check executes in CI, leaving the Uniswap V3 math, slippage, and custody fork test unverified. |
| `SEC-DEFI-04` | **MEDIUM** | `scripts/deploy-uniswap-pool.js:123-128,166-167,198-205; .github/workflows/metarang-core.yml:34` (`1b87efd6 | 2026-12-02 | Parsa.Rad; 78672ac9 | 2026-12-17 | hosseinqadiri`) | **Inline hardcoded Uniswap V3 ABIs due to V2 drift in `blockchain-abi` & CI `ai-spec-gate` queue drift** — `blockchain-abi/LqABI.json.txt` exports Uniswap V2 (`createPair`/`getPair`) instead of Uniswap V3 (`INonfungiblePositionManager`, `IUniswapV3Factory`, `IUniswapV3Pool`), forcing inline ABI fragments in `deploy-uniswap-pool.js`. `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issue-First Workflow, XP Attribution & 5 Governance Vaults

Every smart-contract, DeFi script, ABI, or documentation change across the 40-repository **World of MetaRang** ecosystem follows a strict single-point-of-entry lifecycle governed by `WORLD-OF-METARANG/task-hub`. Direct pushes to `main` are strictly forbidden. Contributors resolve an approved `Task-UID` under `task-hub`, attach the target repository sub-issue via GitHub's native Sub-Issues API before pushing any branch, sign every commit with DCO (`git commit -s`), document deliverables in bilingual `docs/tasks/<TASK-UID>/README.md`, and open a Pull Request using the 4-section bilingual XP Ledger template. Upon squash-merge, `task-hub` computes verified engineering XP, updates the contributor's verifiable international open-source resume, and broadcasts a signed 11-field receipt to the repository's Bale working group.

**Synchronized 5-Vault Governance Archive (`AUDIT-v2026.12.19-R3` · `37/40` Coverage):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/defi-uniswap-liquidity/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/defi-uniswap-liquidity.symbols.json` (`15` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/defi-uniswap-liquidity.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/defi-uniswap-liquidity-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/defi-uniswap-liquidity.md` (`Schema.org/SoftwareSourceCode`)

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance, Cross-Repo Topology & Master Sheet Graph

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Canonical Role & Layer:** `defi-uniswap-liquidity` · `blockchain` / `blockchain-cryptography` (`ci_profile: solidity-js`) — Arbitrum Uniswap V3 PSC/ETH liquidity management & bounded slippage contracts | قراردادها و مدیریت نقدینگی یونی‌سواپ V3 جفت PSC/ETH روی آربیتروم
- **GOV-STAGE-11 Delivery Route:** Direct governance-gated `PR -> main` (`dokploy_stage_enabled: false`)
- **Governance Control Plane:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Living Constitution `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Upstream Providers:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Downstream Consumers (`LOCKSTEP` Peers):** None (independent leaf/control-plane node)
- **Cataloged Core Algorithms (`GOV-ALGO-10`):** [`ALG-TOK-04`](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/deploy-uniswap-pool.js#L44-L53) (encodePriceSqrt) · [Central Registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Live 10-Tab Master Google Sheet (Public Commenter Deep-Links):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
