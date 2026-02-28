import { usePublicClient } from "wagmi";

export const useGasEstimate = (chainId?: number) => {
  const publicClient = usePublicClient({ chainId });

  const estimateGas = async (params: any) => {
  if (!publicClient) return;

  return publicClient.estimateContractGas(params);
};
  return { estimateGas };
};
