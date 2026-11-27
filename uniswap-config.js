// ============================================================
// UNISWAP V3 CENTRALIZED CONFIGURATION (Arbitrum One & Arbitrum Sepolia)
// Ecosystem: Paradise Supply Chain (PSC) & MetaRang Multiverse
// Custody: Gnosis Safe 2-of-3 Multi-Sig
// ============================================================

require("dotenv").config();

const FEE_TIERS = {
  LOW: { fee: 500, tickSpacing: 10, tickLower: -887270, tickUpper: 887270 },
  MEDIUM: { fee: 3000, tickSpacing: 60, tickLower: -887220, tickUpper: 887220 },
  HIGH: { fee: 10000, tickSpacing: 200, tickLower: -887200, tickUpper: 887200 },
};

const CANONICAL_DEPLOYMENTS = {
  // Arbitrum One Mainnet (Chain ID: 42161)
  42161: {
    name: "arbitrumOne",
    chainId: 42161,
    isTestnet: false,
    explorerUrl: "https://arbiscan.io",
    weth: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
    uniswapV3Factory: "0x1F98431c8aD98523631AE4a59f267346ea31F984",
    nonfungiblePositionManager: "0xC36442b4a4522E871399CD717aBDD847Ab11FE88",
    swapRouter02: "0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45",
    quoterV2: "0x61fFE014bA17989E743c5F6cB21bF9697530B21e",
  },
  // Arbitrum Sepolia Testnet (Chain ID: 421614)
  421614: {
    name: "arbitrumSepolia",
    chainId: 421614,
    isTestnet: true,
    explorerUrl: "https://sepolia.arbiscan.io",
    weth: "0x980B62Da83eFf3D4576C647993b0c1D7faf17c73",
    uniswapV3Factory: "0x248AB79Bbb9bC29bB72f7Cd42F17e054Fc40188e",
    nonfungiblePositionManager: "0x6b2937Bde17889EDCf8fbD8dE31C3C2a70Bc4d65",
    swapRouter02: "0x101F443B4d1b059569D643917553c771E1b9663E",
    quoterV2: "0x2779a0CC1c3e0E44D2542EC3e79e3864Ae93Ef0B",
  },
};

const POOL_SPEC = {
  pair: "PSC/WETH",
  pscMaxSupply: "20000000", // 20,000,000 PSC hard cap
  feeTier: Number(process.env.UNISWAP_V3_FEE_TIER || FEE_TIERS.MEDIUM.fee),
  tickSpacing: FEE_TIERS.MEDIUM.tickSpacing,
  tickLower: FEE_TIERS.MEDIUM.tickLower,
  tickUpper: FEE_TIERS.MEDIUM.tickUpper,
  slippageBps: Number(process.env.SLIPPAGE_BPS || 100), // 100 BPS = 1.00%
  deadlineSeconds: Number(process.env.TX_DEADLINE_SECONDS || 1200), // 20 minutes
  initialEthLiquidity: process.env.INITIAL_ETH_LIQUIDITY || "3.0",
  initialPscLiquidity: process.env.INITIAL_PSC_LIQUIDITY || "1000000",
};

/**
 * Resolves and validates network-specific Uniswap V3 and Safe 2-of-3 custody settings.
 * Supports Arbitrum One (42161), Arbitrum Sepolia (421614), and Hardhat local forks (31337).
 */
function getUniswapConfig(chainId = 42161) {
  const numericChainId = Number(chainId);
  // Local Hardhat fork defaults to Arbitrum One canonical addresses unless overridden
  const resolvedChainId = numericChainId === 31337 ? 42161 : numericChainId;
  const deployment = CANONICAL_DEPLOYMENTS[resolvedChainId];

  if (!deployment) {
    throw new Error(
      `Unsupported chainId ${chainId}. Supported networks: Arbitrum One (42161), Arbitrum Sepolia (421614), Hardhat Fork (31337).`
    );
  }

  const selectedTier =
    Object.values(FEE_TIERS).find((t) => t.fee === POOL_SPEC.feeTier) || FEE_TIERS.MEDIUM;

  const pscToken = process.env.PSC_TOKEN_ADDRESS || "";
  const wethToken =
    process.env.WETH_ADDRESS || process.env.WETH_TOKEN_ADDRESS || deployment.weth;
  const factory = process.env.UNISWAP_V3_FACTORY || deployment.uniswapV3Factory;
  const positionManager =
    process.env.UNISWAP_V3_POSITION_MANAGER || deployment.nonfungiblePositionManager;

  // Gnosis Safe 2-of-3 Multi-Sig address receives the minted LP Position NFT
  const safeMultiSig =
    process.env.SAFE_MULTISIG_ADDRESS || process.env.LP_RECIPIENT_LEDGER_ADDRESS || "";

  return {
    ...deployment,
    chainId: numericChainId,
    pscToken,
    wethToken,
    factory,
    positionManager,
    safeMultiSig,
    // Backward-compatible aliases for existing deployment scripts
    WETH_TOKEN_ADDRESS: wethToken,
    LP_RECIPIENT_ADDRESS: safeMultiSig,
    pool: {
      ...POOL_SPEC,
      feeTier: selectedTier.fee,
      tickSpacing: selectedTier.tickSpacing,
      tickLower: selectedTier.tickLower,
      tickUpper: selectedTier.tickUpper,
    },
  };
}

module.exports = {
  FEE_TIERS,
  CANONICAL_DEPLOYMENTS,
  POOL_SPEC,
  getUniswapConfig,
};
