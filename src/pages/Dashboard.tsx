import { useMemo } from "react";
import { useAccount, useReadContracts } from "wagmi";
import StatCard from "../components/StatCard";
import { usePools } from "../hooks/usePools/usePools";
import { formatNumber, formatUsd } from "../utils/format";
import { stakingAbi } from "../web3/abi";

const Dashboard = () => {
  const { data: pools } = usePools();
  const { address } = useAccount();

  const totalTvl = useMemo(
    () => pools.reduce((sum, pool) => sum + pool.tvl, 0),
    [pools]
  );
  const avgApy = useMemo(
    () =>
      pools.length ? pools.reduce((sum, pool) => sum + pool.apy, 0) / pools.length : 0,
    [pools]
  );
  const totalStakers = useMemo(
    () => pools.reduce((sum, pool) => sum + Math.floor(pool.tvl / 1000), 0),
    [pools]
  );

  const earnedContracts = pools.map((pool) => ({
    address: pool.stakingContract,
    abi: stakingAbi,
    functionName: "earned" as const,
    args: [address ?? "0x0000000000000000000000000000000000000000"]
  }));

  const earnedResults = useReadContracts({
    contracts: earnedContracts,
    query: { enabled: !!address }
  });

  const totalEarned = useMemo(() => {
    if (!earnedResults.data) return 0;
    return earnedResults.data.reduce((sum, result, index) => {
      if (!result?.result) return sum;
      const value = Number(result.result) / 10 ** pools[index].rewardToken.decimals;
      return sum + value;
    }, 0);
  }, [earnedResults.data, pools]);

  return (
    <div className="page">
      <div className="page__header">
        <h1>仪表盘</h1>
        <p>全局总览与关键指标</p>
      </div>
      <div className="grid grid--stats">
        <StatCard label="Total TVL" value={formatUsd(totalTvl)} />
        <StatCard label="Total Stakers" value={formatNumber(totalStakers, 0)} />
        <StatCard label="平均 APY" value={`${formatNumber(avgApy, 2)}%`} />
        <StatCard label="用户总收益" value={formatNumber(totalEarned, 4)} />
      </div>
    </div>
  );
};

export default Dashboard;
