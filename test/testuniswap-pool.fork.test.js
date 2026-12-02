const { expect } = require("chai");
const { ethers } = require("hardhat");
const { getUniswapConfig } = require("../scripts/uniswap-config");

function bigIntSqrt(value) {
  if (value < 0n) throw new Error("Negative sqrt");
  if (value === 0n) return 0n;
  let x = value;
  let y = (x + 1n) >> 1n;
  while (y < x) {
    x = y;
    y = (x + value / x) >> 1n;
  }
  return x;
}

function encodePriceSqrt(reserve1, reserve0) {
  return bigIntSqrt((BigInt(reserve1) * (1n << 192n)) / BigInt(reserve0));
}

describe("Uniswap V3 Atomic Bootstrapper & Safe 2-of-3 Custody (Fork Test)", function () {
  it("Should validate Arbitrum One config, 200M PSC cap, and locked 4,000,000 PSC : 3.0 ETH ratio", function () {
    const cfg = getUniswapConfig(42161);
    expect(cfg.name).to.equal("arbitrumOne");
    expect(cfg.wethToken).to.equal("0x82aF49447D8a07e3bd95BD0d56f35241523fBab1");
    expect(cfg.positionManager).to.equal("0xC36442b4a4522E871399CD717aBDD847Ab11FE88");
    expect(cfg.pool.pscMaxSupply).to.equal("200000000");
    expect(cfg.pool.initialEthLiquidity).to.equal("3.0");
    expect(cfg.pool.initialPscLiquidity).to.equal("4000000");
    expect(cfg.pool.feeTier).to.equal(3000);
  });

  it("Should atomically initialize PSC/WETH pool, pass 1% slippage guard, and transfer LP NFT to Safe 2-of-3", async function () {
    const network = await ethers.provider.getNetwork();
    const chainId = Number(network.chainId);
    const config = getUniswapConfig(chainId);

    const pmCode = await ethers.provider.getCode(config.positionManager);
    if (!pmCode || pmCode === "0x") {
      console.log("    [Info] NonfungiblePositionManager not found locally. Run with Arbitrum One fork for live pool test.");
      this.skip();
    }

    const [deployer, safeMockSigner] = await ethers.getSigners();
    const safeRecipient =
      config.safeMultiSig && ethers.isAddress(config.safeMultiSig)
        ? ethers.getAddress(config.safeMultiSig)
        : safeMockSigner.address;

    let pscAddress = config.pscToken;
    if (!pscAddress || (await ethers.provider.getCode(pscAddress)) === "0x") {
      const MockPSC = await ethers.getContractFactory("MockPSC");
      const mockPsc = await MockPSC.deploy(ethers.parseUnits("200000000", 18));
      await mockPsc.waitForDeployment();
      pscAddress = await mockPsc.getAddress();
    }

    const wethAddress = ethers.getAddress(config.wethToken);
    const isPscToken0 = pscAddress.toLowerCase() < wethAddress.toLowerCase();
    const token0 = isPscToken0 ? pscAddress : wethAddress;
    const token1 = isPscToken0 ? wethAddress : pscAddress;

    const ethDesired = ethers.parseEther(config.pool.initialEthLiquidity);
    const pscDesired = ethers.parseUnits(config.pool.initialPscLiquidity, 18);
    const amount0Desired = isPscToken0 ? pscDesired : ethDesired;
    const amount1Desired = isPscToken0 ? ethDesired : pscDesired;
    const sqrtPriceX96 = encodePriceSqrt(amount1Desired, amount0Desired);

    const slippageBps = BigInt(config.pool.slippageBps);
    const amount0Min = (amount0Desired * (10000n - slippageBps)) / 10000n;
    const amount1Min = (amount1Desired * (10000n - slippageBps)) / 10000n;

    const psc = await ethers.getContractAt(
      ["function approve(address spender, uint256 amount) returns (bool)"],
      pscAddress,
      deployer
    );
    await (await psc.approve(config.positionManager, pscDesired)).wait();

    const nfpmAbi = [
      "function createAndInitializePoolIfNecessary(address token0, address token1, uint24 fee, uint160 sqrtPriceX96) payable returns (address pool)",
      "function mint((address token0, address token1, uint24 fee, int24 tickLower, int24 tickUpper, uint256 amount0Desired, uint256 amount1Desired, uint256 amount0Min, uint256 amount1Min, address recipient, uint256 deadline)) payable returns (uint256 tokenId, uint128 liquidity, uint256 amount0, uint256 amount1)",
      "function refundETH() payable",
      "function multicall(bytes[] data) payable returns (bytes[] results)",
      "function ownerOf(uint256 tokenId) view returns (address)",
      "event IncreaseLiquidity(uint256 indexed tokenId, uint128 liquidity, uint256 amount0, uint256 amount1)"
    ];
    const nfpm = new ethers.Contract(config.positionManager, nfpmAbi, deployer);
    const iface = nfpm.interface;

    const latestBlock = await ethers.provider.getBlock("latest");
    const deadline = Number(latestBlock.timestamp) + 1200;

    const payload = [
      iface.encodeFunctionData("createAndInitializePoolIfNecessary", [
        token0,
        token1,
        config.pool.feeTier,
        sqrtPriceX96,
      ]),
      iface.encodeFunctionData("mint", [
        {
          token0,
          token1,
          fee: config.pool.feeTier,
          tickLower: config.pool.tickLower,
          tickUpper: config.pool.tickUpper,
          amount0Desired,
          amount1Desired,
          amount0Min,
          amount1Min,
          recipient: safeRecipient,
          deadline,
        },
      ]),
      iface.encodeFunctionData("refundETH", []),
    ];

    const tx = await nfpm.multicall(payload, { value: ethDesired });
    const receipt = await tx.wait();

    let tokenId = null;
    for (const log of receipt.logs) {
      if (log.address.toLowerCase() === config.positionManager.toLowerCase()) {
        try {
          const parsed = iface.parseLog(log);
          if (parsed && parsed.name === "IncreaseLiquidity") {
            tokenId = parsed.args.tokenId;
          }
        } catch (_) {}
      }
    }

    expect(tokenId).to.not.equal(null);
    expect(await nfpm.ownerOf(tokenId)).to.equal(safeRecipient);
  });
});
