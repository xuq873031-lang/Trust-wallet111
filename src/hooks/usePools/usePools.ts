import { useQuery } from "@tanstack/react-query";
import { fetchPools } from "../../api/pools";
import { poolsConfig, PoolConfig } from "../../config/pools";

export const usePools = () => {
  return useQuery<PoolConfig[]>({
    queryKey: ["pools"],
    queryFn: fetchPools,
    initialData: poolsConfig,
    staleTime: 30_000,
    retry: 1
  });
};
