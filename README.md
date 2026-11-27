# 🦄 Uniswap V3 Atomic Bootstrapper & Safe Multi-Sig LP Custody Protocol

This repository contains a production-grade automation suite designed to programmatically deploy, initialize, and bootstrap liquidity for the **Paradise Supply Chain (PSC)** token against **WETH** on **Uniswap V3 (Arbitrum One)**.

**Paradise Supply Chain (PSC) & MetaRang Multiverse Ecosystem** — An enterprise-grade, MEV-resistant atomic liquidity bootstrapping and institutional **Gnosis Safe (2-of-3)** custody protocol engineered for the `PSC/WETH` Uniswap V3 pool on **Arbitrum One**.

---

## 📖 Table of Contents

- [Overview](#overview)
- [Core Engineering Features](#core-engineering-features)
- [Architecture & Security Measures](#architecture--security-measures)
- [Repository Structure](#repository-structure)
- [Pool Specification](#pool-specification)
- [Installation & Environment Setup](#installation--environment-setup)
- [Execution & Testing Guide](#execution--testing-guide)
- [Audit & Automated Reporting](#audit--automated-reporting)
- [Author & Maintainer](#author--maintainer)

---

## 🧐 Overview

The **Uniswap V3 Atomic Bootstrapper** is a high-security automated liquidity deployment framework built for the **Paradise Supply Chain (PSC)** and **MetaRang Multiverse** ecosystem on **Arbitrum One (`Chain ID: 42161`)** (alongside the modular `HadETasarEngine` governance kernel and `PSD` 2B-capped tokenomics).

Deploying initial liquidity to Uniswap V3 typically exposes protocols to severe MEV exploits (sandwich attacks) during the gap between pool creation, price initialization, and position minting. This repository eliminates these vectors by executing pool initialization, price encoding, liquidity minting, ETH dust refunding, and direct **LP NFT** transfer to the employer's **Gnosis Safe 2-of-3 Multi-Sig** within a single atomic `multicall` transaction.

---

## ⚡ Core Engineering Features

- **🛡️ MEV-Immune Atomic Execution:** Combines pool creation (`createAndInitializePoolIfNecessary`), exact `sqrtPriceX96` price initialization, liquidity minting (`mint`), and `refundETH()` into a single atomic payload using Uniswap V3's `multicall`.
- **🔢 Exact Q64.96 BigInt Mathematics:** Eliminates JavaScript floating-point precision errors during `sqrtPriceX96` calculation using a deterministic Newton-method `BigInt` square root encoder.
- **🔒 Institutional Safe (2-of-3) LP Custody:** Automatically mints and assigns the ERC-721 Uniswap V3 Position NFT directly to the verified **Gnosis Safe 2-of-3** treasury address on Arbitrum One, followed by an on-chain `ownerOf(tokenId)` verification check.
- **🧪 Arbitrum Sepolia Dry-Run & Fork Testing:** Supports full pre-flight simulation on **Arbitrum Sepolia (`421614`)** and Hardhat Mainnet Fork verification prior to live execution.
- **📊 Automated JSON Audit Logging:** Exports a timestamped, verifiable deployment manifest in `deployments/` / `reports/` upon confirmation.

---

## 🛡️ Architecture & Security Measures

| Vulnerability Vector | Risk Level | Mitigation Strategy in Code |
| :--- | :---: | :--- |
| **Front-Running / Sandwich Attacks** | 🔴 Critical | Atomic `multicall` bundles pool creation, price initialization, and minting in one transaction so no external tx can be inserted in between. |
| **Floating-Point Math Inaccuracy** | 🔴 Critical | Replaced floating-point arithmetic with a custom `BigInt` square root encoder (`bigIntSqrt` + `encodeSqrtPriceX96`) for exact `Q64.96` pricing. |
| **Tick Spacing Revert (`TLU`/`TLM`)** | 🟠 High | Enforced strict full-range tick bounds aligned with fee-tier tick spacing (`-887220` to `887220` for `tickSpacing = 60`). |
| **Unauthorized LP NFT Custody** | 🟠 High | Hard-validated `SAFE_MULTISIG_ADDRESS` before broadcast and verified `nfpm.ownerOf(tokenId) == safeAddress` immediately after confirmation. |
| **Dust Loss / Stuck ETH** | 🟡 Medium | Appended Uniswap V3's native `refundETH()` call to the end of the atomic `multicall` queue. |
| **Token Ordering Mismatch** | 🟡 Medium | Automatically sorts `PSC` and `WETH` addresses (`token0 < token1`) and swaps `amount0Desired` / `amount1Desired` accordingly. |

---

## 📂 Repository Structure

```text
├── contracts/
│   ├── governance/HadETasarEngine.sol       # Plugin-based Governance Core Kernel (MR-GOV-SPEC-001)
│   ├── interfaces/IHadETasarPlugins.sol     # Modular plugin interfaces
│   ├── tokens/PSDToken.sol                  # PSD ERC-20 token (2,000,000,000 hard cap)
│   └── mocks/MockHadETasarPlugins.sol       # Testnet & unit-test mocks
├── scripts/
│   ├── deploy-core.js                       # Arbitrum Sepolia / One Core + PSD deployment script
│   └── deploy-liquidity-v3.js               # Atomic Uniswap V3 PSC/WETH pool & LP NFT bootstrapper
├── test/
│   ├── HadETasarEngine.CoreAndPlugins.test.js # Unit tests for Core Kernel + 4 modular plugins
│   └── PSDToken.test.js                     # Unit tests for PSD 2B cap & Safe RBAC
├── deployments/                             # Auto-generated JSON deployment & audit manifests
├── hardhat.config.js                        # Arbitrum Sepolia (421614) & Arbitrum One (42161) config
├── slither.config.json                      # Static security analysis configuration
├── .env.example                             # Environment variables template
└── package.json                             # Dependencies & Hardhat scripts
```

---

## ⚙️ Pool Specification

- **Target Network:** Arbitrum One (`Chain ID: 42161`)
- **Trading Pair:** `PSC / WETH`
- **Fee Tier:** `3000` (`0.3%` fee tier with `tickSpacing = 60`)
- **Liquidity Range:** Full Range (`tickLower = -887220`, `tickUpper = 887220`)
- **Initial Capital:** `3.0 ETH` paired with target `PSC` allocation
- **LP NFT Custodian:** Employer Gnosis Safe (`2-of-3` Multi-Sig)

---

## 📥 Installation & Environment Setup

### 1. Clone the Repository
```bash
git clone [https://github.com/iranpsc/Metaverse-Rang-UNISWAP.git](https://github.com/iranpsc/Metaverse-Rang-UNISWAP.git)
cd Metaverse-Rang-UNISWAP
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and populate the required Arbitrum One parameters:
```bash
cp .env.example .env
```

```dotenv
DEPLOYER_PRIVATE_KEY=your_deployer_gas_wallet_private_key
ARBITRUM_SEPOLIA_RPC_URL=[https://sepolia-rollup.arbitrum.io/rpc](https://sepolia-rollup.arbitrum.io/rpc)
ARBITRUM_ONE_RPC_URL=[https://arb1.arbitrum.io/rpc](https://arb1.arbitrum.io/rpc)
ARBISCAN_API_KEY=your_arbiscan_api_key

# Gnosis Safe 2-of-3 Multi-Sig on Arbitrum One (Receives LP NFT & Admin Roles)
SAFE_MULTISIG_ADDRESS=0xYourSafe2of3AddressOnArbitrumOne

# Token & Uniswap V3 Addresses (Arbitrum One Canonical)
PSC_TOKEN_ADDRESS=0xYourDeployedPSCTokenAddress
WETH_ADDRESS=0x82aF49447D8a07e3bd95BD0d56f35241523fBab1
UNISWAP_V3_POSITION_MANAGER=0xC36442b4a4522E871399CD717aBDD847Ab11FE88

# Pool Parameters
UNISWAP_V3_FEE_TIER=3000
INITIAL_ETH_LIQUIDITY=3.0
INITIAL_PSC_LIQUIDITY=1000000
```

---

## 🚀 Execution & Testing Guide

### 1. Run Unit Tests & Slither Security Audit
```bash
npx hardhat test
slither . --config-file slither.config.json --fail-high
```

### 2. Testnet Dry-Run (Arbitrum Sepolia)
```bash
npx hardhat run scripts/deploy-core.js --network arbitrumSepolia
npx hardhat run scripts/deploy-liquidity-v3.js --network arbitrumSepolia
```

### 3. Production Deployment (Arbitrum One)
*(Requires verified `SAFE_MULTISIG_ADDRESS`, live `PSC_TOKEN_ADDRESS`, and `3.0 ETH` liquidity)*
```bash
npx hardhat run scripts/deploy-liquidity-v3.js --network arbitrumOne
```

---

## 📊 Audit & Automated Reporting

Upon successful execution, the deployment suite outputs and logs verifiable on-chain metrics including:
- **Transaction Hash & Block Number** on Arbitrum One (`Arbiscan`)
- **Sorted Pool Tokens (`token0` / `token1`) & Computed `sqrtPriceX96`**
- **Minted LP NFT `tokenId` & Verified `ownerOf(tokenId)` (`Safe 2-of-3`)**
- **Exact Deposited Quantities (`ETH` & `PSC`)**

---

## ✍️ Author & Maintainer

**Parsa Abolhasani Rad**  
Senior Full-Stack Blockchain Developer & Smart Contract Architect  
Member of the Iran Blockchain Association  

- **GitHub:** [github.com/ParsaAbolhasani](https://github.com/ParsaAbolhasani)  
- **LinkedIn:** [linkedin.com/in/parsa-abolhasani-rad-](https://www.linkedin.com/in/parsa-abolhasani-rad-)  

Protected under the **MIT License**.
