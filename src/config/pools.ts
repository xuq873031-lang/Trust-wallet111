import { Address } from "viem";
import { stakingAbi } from "../web3/abi";

export type PoolConfig = {
  id: string;
  name: string;
  chainId: number;
  stakingToken: {
    symbol: string;
    address: Address;
    decimals: number;
  };
  rewardToken: {
    symbol: string;
    address: Address;
    decimals: number;
  };
  stakingContract: Address;
  stakingAbi: typeof stakingAbi;
  apy: number;
  tvl: number;
};

export const poolsConfig: PoolConfig[] = [
  {
    id: "eth-usdc",
    name: "ETH-USDC Pool",
    chainId: 1,
    stakingToken: {
      symbol: "USDC",
      address: "0x0000000000000000000000000000000000000000",
      decimals: 6
    },
    rewardToken: {
      symbol: "ETH",
      address: "0x0000000000000000000000000000000000000000",
      decimals: 18
    },
    stakingContract: "0x0000000000000000000000000000000000000000",
    stakingAbi,
    apy: 18.5,
    tvl: 1200000
  },
  {
    id: "bsc-usdt",
    name: "BSC-USDT Pool",
    chainId: 56,
    stakingToken: {
      symbol: "USDT",
      address: "0x0000000000000000000000000000000000000000",
      decimals: 18
    },
    rewardToken: {
      symbol: "BNB",
      address: "0x0000000000000000000000000000000000000000",
      decimals: 18
    },
    stakingContract: "0x0000000000000000000000000000000000000000",
    stakingAbi,
    apy: 22.2,
    tvl: 890000
  }
];
