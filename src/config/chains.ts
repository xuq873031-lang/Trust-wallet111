import { bsc, mainnet } from "wagmi/chains";
import type { Chain } from "viem";

export const supportedChains =
  [mainnet, bsc] as const satisfies readonly [Chain, ...Chain[]];

export const defaultChainId = mainnet.id;