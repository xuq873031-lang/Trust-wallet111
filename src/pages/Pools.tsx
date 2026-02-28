import PoolCard from "../components/PoolCard";
import { usePools } from "../hooks/usePools/usePools";

const Pools = () => {
  const { data: pools } = usePools();

  return (
    <div className="page">
      <div className="page__header">
        <h1>矿池</h1>
        <p>多链质押与收益管理</p>
      </div>
      <div className="grid grid--pools">
        {pools.map((pool) => (
          <PoolCard key={pool.id} pool={pool} />
        ))}
      </div>
    </div>
  );
};

export default Pools;
