# 🦄 Uniswap V3 Atomic Bootstrapper & Safe Multi-Sig LP Custody Protocol

Production-grade automation suite designed to programmatically deploy, initialize, and bootstrap liquidity for the **Paradise Supply Chain (PSC)** token (`200,000,000` Total Supply) against **WETH** on **Uniswap V3 (Arbitrum One)** with direct institutional custody to **Gnosis Safe (2-of-3)**.

---

## ⚡ Core Engineering Features

- **🛡️ MEV-Immune Atomic Execution:** Combines `createAndInitializePoolIfNecessary`, exact `sqrtPriceX96` initialization, `mint`, and `refundETH()` inside one atomic Uniswap V3 `multicall`.
- **🔢 Exact Q64.96 BigInt Math:** Deterministic integer square-root encoding (`encodePriceSqrt`) eliminates floating-point precision loss for the locked **`4,000,000 PSC : 3.0 ETH`** ratio.
- **🔒 Institutional Safe (2-of-3) Contract Guard:** Enforces deployed smart contract bytecode verification (`getCode !== "0x"`) on **Arbitrum One** before broadcasting and verifies `nfpm.ownerOf(tokenId) == safeRecipient` on-chain after confirmation.
- **📊 Automated JSON Audit Reporting:** Writes verifiable transaction hashes, Arbiscan links, `tokenId`, and locked amounts to `reports/`.

---

## 📂 Repository Structure

```text
├── contracts/
│   └── mocks/MockPSC.sol                  # Standalone ERC-20 mock for local & fork testing
├── scripts/
│   ├── uniswap-config.js                  # Arbitrum One (42161) & Sepolia (421614) config
│   └── deploy-uniswap-pool.js             # Atomic Uniswap V3 pool & LP NFT bootstrapper
├── test/
│   └── testuniswap-pool.fork.test.js      # Config, slippage & Safe custody fork test
├── reports/                               # Auto-generated JSON deployment audit logs
├── hardhat.config.js                      # Arbitrum Sepolia & Arbitrum One configuration
├── .env.example                           # Environment variables template
└── package.json                           # Dependencies & Hardhat scripts
```

> **Governance Core & PSD Token Repository:** `HadETasarEngine.sol`, `IHadETasarPlugins.sol`, `PSDToken.sol`, and governance test suites are maintained in `https://github.com/iranpsc/Metaverse-Rang-Citizen-Levels`.

---

## ⚙️ Pool & Tokenomics Specification

- **Target Network:** Arbitrum One (`Chain ID: 42161`)
- **Trading Pair:** `PSC / WETH`
- **PSC Total Supply:** `200,000,000 PSC` (`20,000,000 PSC` Year-1 10% unlock)
- **Locked Initial Liquidity:** `4,000,000 PSC` (2% Year-1 public allocation) paired with `3.0 ETH`
- **Fee Tier:** `3000` (`0.3%`, `tickSpacing = 60`, Full Range `-887220` to `887220`)
- **Slippage Protection:** `100 BPS` (`1.00%`)
- **LP NFT Custodian:** Employer Gnosis Safe (`2-of-3` Multi-Sig contract)

---

## 📥 Installation & Execution

### 1. Clone & Install
```bash
git clone [https://github.com/iranpsc/Metaverse-Rang-UNISWAP.git](https://github.com/iranpsc/Metaverse-Rang-UNISWAP.git)
cd Metaverse-Rang-UNISWAP
npm install
cp .env.example .env
```

### 2. Run Tests
```bash
npx hardhat clean && npx hardhat compile && npx hardhat test
```

### 3. Deploy (Testnet Dry-Run & Mainnet)
```bash
# Arbitrum Sepolia Testnet
npx hardhat run scripts/deploy-uniswap-pool.js --network arbitrumSepolia

# Arbitrum One Mainnet
npx hardhat run scripts/deploy-uniswap-pool.js --network arbitrumOne
```

> **Launch Runbook Note:** In `PSCToken` (`ParadiseSupplyChain.sol`), calling `setTreasury()` sweeps the entire remaining deployer balance. Allocate/deposit the `4,000,000 PSC` initial pool liquidity before calling `setTreasury()` for the remaining `196,000,000 PSC`.

---

## ✍️ Author & Maintainer

**Parsa Abolhasani Rad**  
Senior Full-Stack Blockchain Developer & Smart Contract Architect  
Member of the Iran Blockchain Association  

- **GitHub:** https://github.com/ParsaAbolhasani
- **LinkedIn:** https://www.linkedin.com/in/parsa-abolhasani-rad-
