<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 03da81a9265d -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / defi-uniswap-liquidity" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity" />
  <meta itemprop="programmingLanguage" content="Node.js / Hardhat (Ethers v5 & v6 dual-compat JS), Solidity ^0.8.20 (`mocks/MockPSC.sol`), Python `unittest` baseline" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**官方语言 (7/7)：** [English](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/docs/i18n/README.ja.md)
> **Governance Role (`blockchain-cryptography` · `REPO-035`):** **梅塔朗元宇宙世界 (MetaRang)** 在 Arbitrum One (`chainId: 42161`) 与 Arbitrum Sepolia (`421614`) 上的 Uniswap V3 `PSC/WETH` 原子流动性引导与 Gnosis Safe 2-of-3 多签 LP NFT 托管自动化套件 (`REPO-035`)。规范脚本 `scripts/deploy-uniswap-pool.js` 与 `scripts/uniswap-config.js` 采用 `0.30%` 手续费档 (`tickSpacing: 60`，全区间 `[-887220, 887220]`) 与锁定首年比例 **`4,000,000 PSC : 3.0 ETH`**，采用精确 BigInt Q64.96 运算、`staticCall` 模拟及单笔 `multicall`。Trail of Bits `sharp-edges` 与 `insecure-defaults` 审计发现 **3 项 HIGH 风险**：(1) `SEC-DEFI-01` — 根目录残留陈旧重复脚本（`1,000,000 PSC : 3 ETH` 定价偏差 4 倍且缺少 Safe 字节码校验）；(2) `SEC-DEFI-02` — `SLIPPAGE_BPS` 无边界约束（`10000` 将清零 MEV 滑点保护，`0` 静默回退 `100`）、未校验 `getThreshold() >= 2` 与 `ERC721Receiver` 且存在预初始化 TOCTOU 竞态；(3) `SEC-DEFI-03` — 缺少 `package.json` 与 `hardhat.config.js`。
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / defi-uniswap-liquidity` (Arbitrum One Uniswap V3 PSC/WETH 原子流动性引导与 Safe 2-of-3 多签托管)

**梅塔朗元宇宙世界 (MetaRang)** 在 Arbitrum One (`chainId: 42161`) 与 Arbitrum Sepolia (`421614`) 上的 Uniswap V3 `PSC/WETH` 原子流动性引导与 Gnosis Safe 2-of-3 多签 LP NFT 托管自动化套件 (`REPO-035`)。规范脚本 `scripts/deploy-uniswap-pool.js` 与 `scripts/uniswap-config.js` 采用 `0.30%` 手续费档 (`tickSpacing: 60`，全区间 `[-887220, 887220]`) 与锁定首年比例 **`4,000,000 PSC : 3.0 ETH`**，采用精确 BigInt Q64.96 运算、`staticCall` 模拟及单笔 `multicall`。Trail of Bits `sharp-edges` 与 `insecure-defaults` 审计发现 **3 项 HIGH 风险**：(1) `SEC-DEFI-01` — 根目录残留陈旧重复脚本（`1,000,000 PSC : 3 ETH` 定价偏差 4 倍且缺少 Safe 字节码校验）；(2) `SEC-DEFI-02` — `SLIPPAGE_BPS` 无边界约束（`10000` 将清零 MEV 滑点保护，`0` 静默回退 `100`）、未校验 `getThreshold() >= 2` 与 `ERC721Receiver` 且存在预初始化 TOCTOU 竞态；(3) `SEC-DEFI-03` — 缺少 `package.json` 与 `hardhat.config.js`。

> **安全与公开仓库声明：** 严禁将私钥、助记词、生产 RPC 密钥、`.env` 机密或未加密凭证提交至公开分支、Issue 或 Pull Request。请严格按照 `SECURITY.md` 机密上报智能合约或 DeFi 漏洞。

---

## 1. 架构角色与四维治理分类法 (4D Taxonomy)

**梅塔朗元宇宙世界 (MetaRang)** 在 Arbitrum One (`chainId: 42161`) 与 Arbitrum Sepolia (`421614`) 上的 Uniswap V3 `PSC/WETH` 原子流动性引导与 Gnosis Safe 2-of-3 多签 LP NFT 托管自动化套件 (`REPO-035`)。规范脚本 `scripts/deploy-uniswap-pool.js` 与 `scripts/uniswap-config.js` 采用 `0.30%` 手续费档 (`tickSpacing: 60`，全区间 `[-887220, 887220]`) 与锁定首年比例 **`4,000,000 PSC : 3.0 ETH`**，采用精确 BigInt Q64.96 运算、`staticCall` 模拟及单笔 `multicall`。Trail of Bits `sharp-edges` 与 `insecure-defaults` 审计发现 **3 项 HIGH 风险**：(1) `SEC-DEFI-01` — 根目录残留陈旧重复脚本（`1,000,000 PSC : 3 ETH` 定价偏差 4 倍且缺少 Safe 字节码校验）；(2) `SEC-DEFI-02` — `SLIPPAGE_BPS` 无边界约束（`10000` 将清零 MEV 滑点保护，`0` 静默回退 `100`）、未校验 `getThreshold() >= 2` 与 `ERC721Receiver` 且存在预初始化 TOCTOU 竞态；(3) `SEC-DEFI-03` — 缺少 `package.json` 与 `hardhat.config.js`。

| 治理维度 | 源码核验真值 | 权威参考 |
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

## 2. 跨仓库架构与 Arbitrum One (`42161`) 拓扑

### 2.1 跨仓库依赖与影响半径流程图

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

### 2.2 链上执行、多签托管与 ABI 核验时序图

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

## 3. 代码库解剖与完整导出符号矩阵

### 3.1 已核验仓库目录结构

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

### 3.2 完整导出合约、函数与符号表 (AST 事实基线)

完整的 `15` 条 AST 符号快照已归档于 `WORLD-OF-METARANG/code-graph/snapshots/repos/defi-uniswap-liquidity.symbols.json`：

| 符号 / 合约 / 产物 | 类型 | 源文件与行号 |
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

## 4. 合约、代币经济学与三方 ABI 一致性核验

### 4.1 跨仓库合约、代币经济学与 ABI 核验矩阵

| 合约 / 关联仓库 | 接口 / 规范 | 审计核验状态 (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| Arbitrum One Canonical Contracts (`42161`) | WETH `0x82aF...Bab1`, Factory `0x1F98...F984`, PositionManager `0xC364...FE88`, SwapRouter02 `0x68b3...Fc45`, QuoterV2 `0x61fF...B21e` | VERIFIED (100% match with official Uniswap V3 Arbitrum One deployments) |
| `token-psc` (`PSCTreasury.PUBLIC_OFFERING_AMOUNT`) | `200,000,000` PSC cap · `4,000,000` PSC (2% Year-1 IPO) : `3.0` ETH | ALIGNED IN `scripts/uniswap-config.js`; VIOLATED IN ROOT `uniswap-config.js` (`SEC-DEFI-01`: `1M` PSC / `20M` cap) |
| Q64.96 `encodePriceSqrt` Math | Exact BigInt Newton-Raphson `sqrt((r1 * 2^192) / r0)` | VERIFIED (`PSC<WETH`: `68613601432514898801242805`, tick `-141039`; `WETH<PSC`: `91484801910019865068323741258981`, tick `141038`) |
| MEV Slippage & Safe 2-of-3 Custody | `SLIPPAGE_BPS=100`, `TX_DEADLINE_SECONDS=1200`, `SAFE_MULTISIG_ADDRESS` | PARTIAL (`SEC-DEFI-02`: unbounded `SLIPPAGE_BPS`, falsy `||` default bug, `getCode` without `getThreshold()>=2` / `ERC721Receiver`) |
| `blockchain-abi` (`UniswapV3Liquidity.abi.json`) | `LqABI.json.txt` -> `dist/abis/UniswapV3Liquidity.abi.json` | BROKEN (`0/7` V3 functions match: `LqABI.json.txt` is Uniswap V2 `createPair`/`getPair` -> `SEC-DEFI-04`) |

### 4.2 标准集成、核验与 ABI 调用示例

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

## 5. 精确安装、同步、构建与本地验证命令

```bash
# 1. Run baseline audit test suite (1/1 OK)
python3 -m unittest discover -s tests -v

# 2. Verify JS syntax across canonical scripts & fork tests
node --check scripts/uniswap-config.js && node --check scripts/deploy-uniswap-pool.js && node --check test/testuniswap-pool.fork.test.js

# 3. Inspect SHA-256 divergence between stale root duplicates & canonical scripts/ (SEC-DEFI-01)
sha256sum uniswap-config.js scripts/uniswap-config.js deploy-uniswap-pool.js scripts/deploy-uniswap-pool.js
```

---

## 6. 环境、网络 (`42161`) 与安全配置矩阵

| 配置键 / 参数 | 作用域 / 网络层 | 运维角色与安全边界 |
| :--- | :--- | :--- |
| `DEPLOYER_PRIVATE_KEY` | `.env.example:1` (Gas Only) | Used solely for deployment gas + initial `3.0 ETH` + `4M PSC`; NEVER receives LP NFT on Arbitrum One. |
| `SAFE_MULTISIG_ADDRESS` | `.env.example:7` (Arbitrum One) | MUST be verified Gnosis Safe 2-of-3 contract (`SEC-DEFI-02`: add `getThreshold() >= 2` & `getOwners()` checks). |
| `PSC_TOKEN_ADDRESS` / `WETH_ADDRESS` | `.env.example:10-11` | Arbitrum One WETH `0x82aF49447D8a07e3bd95BD0d56f35241523fBab1`; PSC address validated non-zero & distinct. |
| `UNISWAP_V3_FEE_TIER` | `.env.example:15` (`3000`) | Allowed tiers: `500` (spacing `10`), `3000` (spacing `60`, `[-887220, 887220]`), `10000` (spacing `200`). |
| `SLIPPAGE_BPS` / `TX_DEADLINE_SECONDS` | `.env.example:16` (`100` / `1200`) | HIGH sharp-edge (`SEC-DEFI-02`): enforce strict `[1..300]` bps and `[60..1800]` sec with `??` instead of `||`. |
| `INITIAL_ETH_LIQUIDITY` / `INITIAL_PSC_LIQUIDITY` | `.env.example:17-18` (`3.0` / `4000000`) | Locked Year-1 IPO liquidity (`2%` of 200M PSC supply); root `uniswap-config.js` dangerously defaults to `1000000`. |

---

## 7. 零绕过四道 `ci-actions@v2` 治理硬门禁与活跃审计发现

### 7.1 四道强制零绕过 CI/CD 硬门禁

| 硬门禁 | 可复用工作流 (`ci-actions@v2`) | 确定性强制检查范围 |
| :--- | :--- | :--- |
| 门禁 1：`governance` | `reusable-pr-governance.yml@v2` | 校验 Conventional Commit 标题、`Signed-off-by` DCO 签名、`Citizen-ID`、`Task-UID` 与 `Closes WORLD-OF-METARANG/<repo>#<num>` 关联。 |
| 门禁 2：`auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` 与 `reusable-domain-pr-gates.yml@v2` | 执行技术栈检测、Foundry/Solidity/Node/JSON 验证、ABI 规范校验与严格 LF 换行检查。 |
| 门禁 3：`security-gate` | `reusable-security-gate.yml@v2` | 在零绕过策略下运行 Gitleaks 密钥扫描、Semgrep SAST、Trivy 依赖漏洞扫描、40 位 Action SHA 锁定及 AI 红队审查。 |
| 门禁 4：`ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | 逐行核验 PR 变更是否符合 `task-hub` 强制规范及双语交付文档 `docs/tasks/<TASK-UID>/README.md`。 |

### 7.2 活跃智能合约、`sharp-edges`、`insecure-defaults` 与 CI 审计清单 (`AUDIT-v2026.12.19-R3`)

| 发现编号 | 严重等级 | 文件:行号锚点与提交归因 | 取证证据与安全影响 |
| :--- | :---: | :--- | :--- |
| `SEC-DEFI-01` | **HIGH** | `uniswap-config.js:44,52,71; deploy-uniswap-pool.js:90-105; testuniswap-pool.fork.test.js:1-167` (`5a0c856d | 2026-11-27 | Parsa.Rad; 6dc33fbb | 2026-11-27 | Parsa.Rad; 06083827 | 2026-11-18 | Parsa.Rad`) | **Divergent stale root duplicate scripts with 4x mispriced pool (`1,000,000 PSC : 3 ETH`) & omitted Safe bytecode guard** — Root `uniswap-config.js` retains outdated `pscMaxSupply: '20000000'` (`10x` off) and `initialPscLiquidity: '1000000'` (`4x` mispriced vs canonical `4,000,000 PSC : 3.0 ETH` in `scripts/uniswap-config.js`), silently falls back invalid `UNISWAP_V3_FEE_TIER` to `FEE_TIERS.MEDIUM` (`sharp-edges`), and root `deploy-uniswap-pool.js` omits both the `pscAddress === wethAddress` check and `getCode(safeRecipient)` Gnosis Safe contract verification. Root `testuniswap-pool.fork.test.js` crashes immediately against the current config API. |
| `SEC-DEFI-02` | **HIGH** | `scripts/uniswap-config.js:49-50; scripts/deploy-uniswap-pool.js:94-104,170-182,211-215` (`3e9ea5d3 | 2026-12-02 | Parsa.Rad; 1b87efd6 | 2026-12-02 | Parsa.Rad`) | **Unbounded `SLIPPAGE_BPS`/`TX_DEADLINE_SECONDS` sharp-edges, shallow Safe bytecode check & pre-init front-run TOCTOU window** — `SLIPPAGE_BPS` has zero `[1..500]` bounds validation (`SLIPPAGE_BPS=10000` yields `amount0Min=0, amount1Min=0`, eliminating MEV sandwich protection, while `SLIPPAGE_BPS=0` silently falls back to `100` via falsy `||`); `TX_DEADLINE_SECONDS` lacks an upper cap. On Arbitrum One (`42161`), `getCode(safeRecipient) !== '0x'` never verifies `IGnosisSafe.getThreshold() >= 2`, `getOwners().length === 3`, or ERC-721 receiver safety (any arbitrary contract passes, risking permanent LP NFT lock). Furthermore, off-chain `factory.getPool()` check (line 170) precedes broadcast (line 264), leaving a TOCTOU pool pre-initialization race unless wrapped in an atomic on-chain bootstrapper verifying `slot0.sqrtPriceX96`. |
| `SEC-DEFI-03` | **HIGH** | `Repository Root (missing package.json, package-lock.json, hardhat.config.js); mocks/MockPSC.sol:1` (`5b2b79c7 | 2026-12-19 | Hossein Ghadiri (#7); 76103c75 | 2026-12-02 | Parsa.Rad`) | **Missing `package.json`, lockfile & `hardhat.config.js` — Hardhat fork suite unexecutable in CI** — Despite `README.md` documenting `npm install` and `npx hardhat test`, the repository commits no `package.json`, `package-lock.json`, or `hardhat.config.js`. Only the 10-line `tests/test_audit_baseline.py` file-existence check executes in CI, leaving the Uniswap V3 math, slippage, and custody fork test unverified. |
| `SEC-DEFI-04` | **MEDIUM** | `scripts/deploy-uniswap-pool.js:123-128,166-167,198-205; .github/workflows/metarang-core.yml:34` (`1b87efd6 | 2026-12-02 | Parsa.Rad; 78672ac9 | 2026-12-17 | hosseinqadiri`) | **Inline hardcoded Uniswap V3 ABIs due to V2 drift in `blockchain-abi` & CI `ai-spec-gate` queue drift** — `blockchain-abi/LqABI.json.txt` exports Uniswap V2 (`createPair`/`getPair`) instead of Uniswap V3 (`INonfungiblePositionManager`, `IUniswapV3Factory`, `IUniswapV3Pool`), forcing inline ABI fragments in `deploy-uniswap-pool.js`. `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issue-First 工作流、XP 归属与五大治理金库

**梅塔朗元宇宙世界 (MetaRang)** 全部 40 个仓库中的所有智能合约、DeFi 脚本、ABI 及文档变更均严格遵循 `WORLD-OF-METARANG/task-hub` 单一入口治理流程，严禁直接推送 `main`。贡献者须先获取已批准的 `Task-UID`，在推送分支前通过 GitHub 原生 Sub-Issues API 绑定子 Issue，对每次提交附加 DCO 签名 (`git commit -s`)，编写双语交付文档 `docs/tasks/<TASK-UID>/README.md`，并按四段式双语模板提交 PR。

**同步五大治理金库归档 (`AUDIT-v2026.12.19-R3` · `37/40` 覆盖率)：**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/defi-uniswap-liquidity/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/defi-uniswap-liquidity.symbols.json` (`15` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/defi-uniswap-liquidity.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/defi-uniswap-liquidity-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/defi-uniswap-liquidity.md` (`Schema.org/SoftwareSourceCode`)

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **规范角色与架构层:** `defi-uniswap-liquidity` · `blockchain` / `blockchain-cryptography` (`ci_profile: solidity-js`) — Arbitrum Uniswap V3 PSC/ETH liquidity management & bounded slippage contracts | قراردادها و مدیریت نقدینگی یونی‌سواپ V3 جفت PSC/ETH روی آربیتروم
- **GOV-STAGE-11 交付路径:** 标准受控 `PR -> main` 流程 (`dokploy_stage_enabled: false`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **下游消费方（`LOCKSTEP` 协同节点）:** 无（独立节点或控制平面）
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-TOK-04`](https://github.com/WORLD-OF-METARANG/defi-uniswap-liquidity/blob/main/deploy-uniswap-pool.js#L44-L53) (encodePriceSqrt) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
