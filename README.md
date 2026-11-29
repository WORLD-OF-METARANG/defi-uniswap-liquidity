# 🦄 Uniswap V3 Atomic Bootstrapper & Safe Multi-Sig LP Custody Protocol

This repository contains a production-grade automation suite designed to programmatically deploy, initialize, and bootstrap liquidity for the **Paradise Supply Chain (PSC)** token (`200,000,000` Total Supply) against **WETH** on **Uniswap V3 (Arbitrum One)**.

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
- **🔒 Institutional Safe (2-of-3) Contract Custody:** Verifies that `SAFE_MULTISIG_ADDRESS` contains deployed smart contract bytecode (`getCode !== "0x"`) on Arbitrum One before broadcasting, mints the ERC-721 LP Position NFT directly to Safe, and verifies `ownerOf(tokenId)` on-chain.
- **🧪 Arbitrum Sepolia Dry-Run & Fork Testing:** Supports full pre-flight simulation on **Arbitrum Sepolia (`421614`)** and Hardhat Mainnet Fork verification prior to live execution.
- **📊 Automated JSON Audit Logging:** Exports a timestamped, verifiable deployment audit report in `reports/` upon confirmation.

---

## 🛡️ Architecture & Security Measures

| Vulnerability Vector | Risk Level | Mitigation Strategy in Code |
| :--- | :---: | :--- |
| **Front-Running / Sandwich Attacks** | 🔴 Critical | Atomic `multicall` bundles pool creation, price initialization, and minting in one transaction so no external tx can be inserted in between. |
| **Floating-Point Math Inaccuracy** | 🔴 Critical | Replaced floating-point arithmetic with a custom `BigInt` square root encoder (`sqrtBigInt` + `encodePriceSqrt`) for exact `Q64.96` pricing. |
| **EOA Misconfiguration for LP Custody** | 🔴 Critical | Mainnet guard verifies `await ethers.provider.getCode(safeRecipient) !== "0x"` on Arbitrum One so LP NFTs can never be sent to an EOA. |
| **Tick Spacing Revert (`TLU`/`TLM`)** | 🟠 High | Enforced strict full-range tick bounds aligned with fee-tier tick spacing (`-887220` to `887220` for `tickSpacing = 60`). |
| **Dust Loss / Stuck ETH** | 🟡 Medium | Appended Uniswap V3's native `refundETH()` call to the end of the atomic `multicall` queue. |
| **Token Ordering Mismatch** | 🟡 Medium | Automatically sorts `PSC` and `WETH` addresses (`token0 < token1`) and swaps `amount0Desired` / `amount1Desired` accordingly. |

---

## 📂 Repository Structure

```text
├── contracts/
│   ├── governance/HadETasarEngine.sol         # Plugin-based Governance Core Kernel (MR-GOV-SPEC-001)
│   ├── interfaces/IHadETasarPlugins.sol       # Modular plugin interfaces
│   ├── tokens/PSDToken.sol                    # PSD ERC-20 token (2,000,000,000 hard cap)
│   └── mocks/MockHadETasarPlugins.sol         # Testnet & unit-test mocks
├── scripts/
│   ├── uniswap-config.js                      # Arbitrum One (42161) & Sepolia (421614) parameters
│   └── deploy-uniswap-pool.js                 # Atomic Uniswap V3 PSC/WETH pool & LP NFT bootstrapper
├── test/
│   ├── HadETasarEngine.CoreAndPlugins.test.js # Unit tests for Core Kernel + 4 modular plugins
│   ├── PSDToken.test.js                       # Unit tests for PSD 2B cap & Safe RBAC
│   └── testuniswap-pool.fork.test.js          # Fork integration test for Uniswap V3 & Safe custody
├── reports/                                   # Auto-generated JSON deployment audit logs
├── hardhat.config.js                          # Arbitrum Sepolia (421614) & Arbitrum One (42161) config
├── slither.config.json                        # Static security analysis configuration
├── .env.example                               # Environment variables template
└── package.json                               # Dependencies & Hardhat scripts
```

---

## ⚙️ Pool & Tokenomics Specification

- **Target Network:** Arbitrum One (`Chain ID: 42161`)
- **Trading Pair:** `PSC / WETH`
- **PSC Total Supply:** `200,000,000 PSC` (`20,000,000 PSC` Year-1 10% unlock)
- **Fee Tier:** `3000` (`0.3%` fee tier with `tickSpacing = 60`)
- **Liquidity Range:** Full Range (`tickLower = -887220`, `tickUpper = 887220`)
- **Initial Capital:** `3.0 ETH` paired with target `PSC` allocation
- **LP NFT Custodian:** Employer Gnosis Safe (`2-of-3` Multi-Sig contract)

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

# Gnosis Safe 2-of-3 Multi-Sig Contract on Arbitrum One (Receives LP NFT & Admin Roles)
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

### 1. Run Unit & Fork Tests + Slither Security Audit
```bash
npx hardhat test
slither . --config-file slither.config.json --fail-high
```

### 2. Testnet Dry-Run (Arbitrum Sepolia)
```bash
npx hardhat run scripts/deploy-uniswap-pool.js --network arbitrumSepolia
```

### 3. Production Deployment (Arbitrum One)
```bash
npx hardhat run scripts/deploy-uniswap-pool.js --network arbitrumOne
```

---

## 📊 Audit & Automated Reporting

Upon successful execution, the deployment script outputs and saves a verifiable JSON audit report in `reports/` containing:
- **Transaction Hash, Block Number & Arbiscan URL**
- **Sorted Pool Tokens (`token0` / `token1`) & Computed `sqrtPriceX96`**
- **Minted LP NFT `tokenId` & Verified `ownerOf(tokenId)` (`Safe 2-of-3`)**
- **Exact Deposited Quantities (`ETH` & `PSC`)**

---

## ✍️ Author & Maintainer

**Parsa Abolhasani Rad**  
Senior Full-Stack Blockchain Developer & Smart Contract Architect  
Member of the Iran Blockchain Association  

- **GitHub:** https://github.com/ParsaAbolhasani
- **LinkedIn:** https://www.linkedin.com/in/parsa-abolhasani-rad-

Protected under the **MIT License**.
