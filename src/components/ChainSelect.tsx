import { useChainId, useSwitchChain } from "wagmi";

const ChainSelect = () => {
  const currentChainId = useChainId();
  const { chains, switchChain, isPending } = useSwitchChain();

  return (
    <select
      className="chain-select"
      value={currentChainId}
      disabled={isPending}
      onChange={(event) => switchChain({ chainId: Number(event.target.value) })}
    >
      {chains.map((chain) => (
        <option key={chain.id} value={chain.id}>
          {chain.name}
        </option>
      ))}
    </select>
  );
};

export default ChainSelect;
