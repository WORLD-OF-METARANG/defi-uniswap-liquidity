# GEMINI.md — Canonical AI Agent & Gemini CLI Context (`WORLD-OF-METARANG/defi-uniswap-liquidity`)

> **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `5b2b79c7cc4670b5a64c820a3aba0e73e5348601` (`origin/main`)  
> **4D Taxonomy:** `REPO-035` · `blockchain-cryptography` · `OnChain-Web3-Arbitrum` · `Tier-1-Mission-Critical` · Readiness `83%`

## 1. Repository Role, Stack & Cross-Repo Topology
- **Repository:** `WORLD-OF-METARANG/defi-uniswap-liquidity` (`Metaverse-Rang-UNISWAP`, `AGPL-3.0-only (root LICENSE; mocks/MockPSC.sol declares MIT)`)
- **Primary Stack:** Node.js / Hardhat (Ethers v5 & v6 dual-compat JS) + Solidity ^0.8.20 (`mocks/MockPSC.sol`) + Python `unittest` baseline
- **Footprint:** `17` tracked files, `966` non-test code LOC, `15` exported symbols, `3` test files (`python3 -m unittest discover -s tests -v` passes (`1/1 OK`, file-existence check only); all `6` JS files pass `node --check`; Hardhat fork suite (`test/testuniswap-pool.fork.test.js`, `2` Mocha cases) cannot execute in a clean clone because `package.json`, `package-lock.json`, and `hardhat.config.js` are absent (`SEC-DEFI-03`), and root `testuniswap-pool.fork.test.js` references an obsolete config schema (`SEC-DEFI-01`).).
- **Web3 / Arbitrum One Posture:** `REQUIRES_HIGH_DEFI_HARDENING_AND_DEDUP` — Canonical scripts/deploy-uniswap-pool.js implements exact BigInt Q64.96 math and atomic multicall, but stale root duplicates (4x mispriced), unbounded SLIPPAGE_BPS/Safe-threshold sharp edges, missing package.json/hardhat.config.js, and Uniswap V2 ABI drift in blockchain-abi require P0 remediation.
- **Key Entrypoints:** `scripts/deploy-uniswap-pool.js`, `scripts/uniswap-config.js`, `mocks/MockPSC.sol`, `test/testuniswap-pool.fork.test.js`, `tests/test_audit_baseline.py`, `.env.example`, `.github/workflows/metarang-core.yml`
- **Atomic-Lock Peers:** `token-psc`, `blockchain-abi`, `shared-contracts`, `shared-sdk`, `ci-actions`
- **Mapped Bale Working Group:** `repo:defi-uniswap-liquidity (team_chat_id: 5274171944, github-bale-router/kv-seed.json)`

## 2. Active Security, `sharp-edges`, `insecure-defaults` & CI Guardrails (Do Not Regress)
- **`SEC-DEFI-01` (HIGH) — `uniswap-config.js:44,52,71; deploy-uniswap-pool.js:90-105; testuniswap-pool.fork.test.js:1-167`:** Root `uniswap-config.js` retains outdated `pscMaxSupply: '20000000'` (`10x` off) and `initialPscLiquidity: '1000000'` (`4x` mispriced vs canonical `4,000,000 PSC : 3.0 ETH` in `scripts/uniswap-config.js`), silently falls back invalid `UNISWAP_V3_FEE_TIER` to `FEE_TIERS.MEDIUM` (`sharp-edges`), and root `deploy-uniswap-pool.js` omits both the `pscAddress === wethAddress` check and `getCode(safeRecipient)` Gnosis Safe contract verification. Root `testuniswap-pool.fork.test.js` crashes immediately against the current config API.
- **`SEC-DEFI-02` (HIGH) — `scripts/uniswap-config.js:49-50; scripts/deploy-uniswap-pool.js:94-104,170-182,211-215`:** `SLIPPAGE_BPS` has zero `[1..500]` bounds validation (`SLIPPAGE_BPS=10000` yields `amount0Min=0, amount1Min=0`, eliminating MEV sandwich protection, while `SLIPPAGE_BPS=0` silently falls back to `100` via falsy `||`); `TX_DEADLINE_SECONDS` lacks an upper cap. On Arbitrum One (`42161`), `getCode(safeRecipient) !== '0x'` never verifies `IGnosisSafe.getThreshold() >= 2`, `getOwners().length === 3`, or ERC-721 receiver safety (any arbitrary contract passes, risking permanent LP NFT lock). Furthermore, off-chain `factory.getPool()` check (line 170) precedes broadcast (line 264), leaving a TOCTOU pool pre-initialization race unless wrapped in an atomic on-chain bootstrapper verifying `slot0.sqrtPriceX96`.
- **`SEC-DEFI-03` (HIGH) — `Repository Root (missing package.json, package-lock.json, hardhat.config.js); mocks/MockPSC.sol:1`:** Despite `README.md` documenting `npm install` and `npx hardhat test`, the repository commits no `package.json`, `package-lock.json`, or `hardhat.config.js`. Only the 10-line `tests/test_audit_baseline.py` file-existence check executes in CI, leaving the Uniswap V3 math, slippage, and custody fork test unverified.
- **`SEC-DEFI-04` (MEDIUM) — `scripts/deploy-uniswap-pool.js:123-128,166-167,198-205; .github/workflows/metarang-core.yml:34`:** `blockchain-abi/LqABI.json.txt` exports Uniswap V2 (`createPair`/`getPair`) instead of Uniswap V3 (`INonfungiblePositionManager`, `IUniswapV3Factory`, `IUniswapV3Pool`), forcing inline ABI fragments in `deploy-uniswap-pool.js`. `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`.

## 3. Mandatory Verification & Issue-First Governance Workflow
- **No Direct Main Commits:** Every change requires an approved `WORLD-OF-METARANG/task-hub` `Task-UID`, DCO sign-off (`git commit -s`), valid `Citizen-ID` (`HM-\d{4,10}`), and `Closes WORLD-OF-METARANG/defi-uniswap-liquidity#<issue>` in the 4-section bilingual PR template.
- **Mandatory Local Verification Commands:**
  ```bash
python3 -m unittest discover -s tests -v
node --check scripts/uniswap-config.js && node --check scripts/deploy-uniswap-pool.js && node --check test/testuniswap-pool.fork.test.js
sha256sum uniswap-config.js scripts/uniswap-config.js deploy-uniswap-pool.js scripts/deploy-uniswap-pool.js
  ```
- **Zero-Override Invariants:** Enforce strict `LF` line endings, 40-char Commit SHA pinning for third-party GitHub Actions, sequential AI queueing (`ai-spec-gate.needs: [governance, security-gate]`), zero hardcoded private keys/RPC secrets, and zero inline scanner bypass directives.
- **7-Language Parity & Task Handoff:** Keep root `README.md` synchronized with `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa`/`ar`, `dir="ltr"` for others) and record every deliverable in bilingual `docs/tasks/<TASK-UID>/README.md`.

## 4. Autonomous Gemini CLI & Edge MCP Tooling
- Inspect `code-graph/snapshots/repos/defi-uniswap-liquidity.symbols.json` and query `get_repo_evidence_pack("defi-uniswap-liquidity")` on `audit-engine/mcp/polyrepo-stdio-server.mjs` or `dev_get_repo_topology_impact` on `ai-mcp-server` (`/mcp/dev`) before changing any Solidity interface, tokenomics constant, Uniswap V3 pool parameter, or Arbitrum ABI.

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance Graph & Agent Preflight (`v2.3.0`)
- **Preflight CLI:** `python3 ../task-hub/scripts/metarang_preflight.py --repos defi-uniswap-liquidity --format markdown --live-leases`
- **Edge MCP Tool:** `metarang_get_live_governance_context({ "repos": ["defi-uniswap-liquidity"] })`
- **Living Constitution:** [`governance-constitution.json`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json) (`v2.3.0` · `AE-MOD-01`, `AE-HC-02`, `GOV-STAGE-11`, `GOV-RCA-12`)
- **GOV-STAGE-11 Branch Rule:** Non-Dokploy repository (`dokploy_stage_enabled: false`): open DCO-signed PRs directly against `main` with `ci-actions@v2` gates.
- **Upstream Providers:** `ci-actions` · **Downstream `LOCKSTEP` Consumers:** None
- **Cataloged `ALG-*` Guards (`CG-ALGO-01`):** `ALG-TOK-04` ([registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json))
- **Local Verification Commands:** `pytest -v tests/`
- **Master Google Sheet (10 Live Commenter Tabs):** [Discussions_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [Repo_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [Issues_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [Dashboard_Summary](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [Repo_Readmes_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [Org_Audit_Snapshots](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [Contributors_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [Forensic_Bugs_Tracker](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [Historical_Tasks_Catalog](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [Core_Algorithms_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
