import { useMemo, useState } from "react";
import { Address, formatUnits, parseUnits } from "viem";
import { useAccount, useChainId, useReadContract, useSwitchChain } from "wagmi";
import { PoolConfig } from "../config/pools";
import { formatNumber, formatUsd } from "../utils/format";
import { stakingAbi, erc20Abi } from "../web3/abi";
import { useApprove } from "../hooks/web3/useApprove";
import { useStake } from "../hooks/web3/useStake";
import { useUnstake } from "../hooks/web3/useUnstake";
import { useClaim } from "../hooks/web3/useClaim";

type PoolCardProps = {
  pool: PoolConfig;
};

const PoolCard = ({ pool }: PoolCardProps) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [amount, setAmount] = useState("");
  const { approve, isSubmitting: approving } = useApprove(pool.chainId);
  const { stake, isSubmitting: staking } = useStake(pool.chainId);
  const { unstake, isSubmitting: unstaking } = useUnstake(pool.chainId);
  const { claim, isSubmitting: claiming } = useClaim(pool.chainId);

  const isWrongChain = isConnected && chainId !== pool.chainId;

  const balanceResult = useReadContract({
    address: pool.stakingContract,
    abi: stakingAbi,
    functionName: "balanceOf",
    args: [address as Address],
    query: { enabled: !!address && !isWrongChain }
  });

  const earnedResult = useReadContract({
    address: pool.stakingContract,
    abi: stakingAbi,
    functionName: "earned",
    args: [address as Address],
    query: { enabled: !!address && !isWrongChain }
  });

  const allowanceResult = useReadContract({
    address: pool.stakingToken.address,
    abi: erc20Abi,
    functionName: "allowance",
    args: [address as Address, pool.stakingContract],
    query: { enabled: !!address && !isWrongChain }
  });

  const staked = balanceResult.data ? Number(formatUnits(balanceResult.data, pool.stakingToken.decimals)) : 0;
  const earned = earnedResult.data ? Number(formatUnits(earnedResult.data, pool.rewardToken.decimals)) : 0;
  const allowance = allowanceResult.data ?? 0n;

  const parsedAmount = useMemo(() => {
    if (!amount) return 0n;
    try {
      return parseUnits(amount, pool.stakingToken.decimals);
    } catch {
      return 0n;
    }
  }, [amount, pool.stakingToken.decimals]);

  const needsApproval = parsedAmount > 0n && allowance < parsedAmount;

  const handleApprove = async () => {
    if (parsedAmount <= 0n) return;
    await approve(pool.stakingToken.address, pool.stakingContract, parsedAmount);
  };

  const handleStake = async () => {
    if (parsedAmount <= 0n) return;
    await stake(pool.stakingContract, parsedAmount);
  };

  const handleUnstake = async () => {
    if (parsedAmount <= 0n) return;
    await unstake(pool.stakingContract, parsedAmount);
  };

  const handleClaim = async () => {
    await claim(pool.stakingContract);
  };

  const isBusy = approving || staking || unstaking || claiming;

  return (
    <div className="card pool-card">
      <div className="pool-card__header">
        <div>
          <div className="pool-card__title">{pool.name}</div>
          <div className="pool-card__subtitle">
            {pool.stakingToken.symbol} → {pool.rewardToken.symbol}
          </div>
        </div>
        <div className="pool-card__meta">
          <div>APY {formatNumber(pool.apy, 1)}%</div>
          <div>TVL {formatUsd(pool.tvl)}</div>
        </div>
      </div>

      <div className="pool-card__stats">
        <div>
          <div className="label">我的质押</div>
          <div className="value num">{formatNumber(staked, 4)}</div>
        </div>
        <div>
          <div className="label">我的收益</div>
          <div className="value num">{formatNumber(earned, 4)}</div>
        </div>
      </div>

      <div className="pool-card__actions">
        {isWrongChain ? (
          <button
            className="btn btn--primary"
            onClick={() => switchChain({ chainId: pool.chainId })}
          >
            切换到该链
          </button>
        ) : (
          <>
            <input
              className="input"
              placeholder={`输入 ${pool.stakingToken.symbol}`}
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <div className="pool-card__buttons">
              <button
                className="btn btn--gold"
                onClick={handleApprove}
                disabled={!isConnected || isBusy || !needsApproval}
              >
                Approve
              </button>
              <button
                className="btn btn--primary"
                onClick={handleStake}
                disabled={!isConnected || isBusy || needsApproval}
              >
                Stake
              </button>
              <button
                className="btn btn--ghost"
                onClick={handleUnstake}
                disabled={!isConnected || isBusy || parsedAmount <= 0n}
              >
                Unstake
              </button>
              <button
                className="btn btn--ghost"
                onClick={handleClaim}
                disabled={!isConnected || isBusy}
              >
                Claim
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PoolCard;
