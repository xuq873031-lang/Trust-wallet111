import { useWeb3Modal } from "@web3modal/wagmi/react";
import { useAccount, useChainId, useDisconnect, useSwitchChain } from "wagmi";
import { shortenAddress } from "../utils/format";
import ChainSelect from "./ChainSelect";

const WalletButton = () => {
  const { open } = useWeb3Modal();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { chains } = useSwitchChain();
  const chainName = chains.find((chain) => chain.id === chainId)?.name ?? chainId;

  if (!isConnected) {
    return (
      <button className="btn btn--primary" onClick={() => open()}>
        连接钱包
      </button>
    );
  }

  return (
    <div className="wallet">
      <div className="wallet__info">
        <span className="wallet__address num">{shortenAddress(address ?? "")}</span>
        <span className="wallet__chain">{chainName}</span>
      </div>
      <ChainSelect />
      <button className="btn btn--ghost" onClick={() => disconnect()}>
        断开
      </button>
    </div>
  );
};

export default WalletButton;
