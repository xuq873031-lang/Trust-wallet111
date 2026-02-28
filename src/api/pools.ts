import { api } from "./axios";
import { PoolConfig } from "../config/pools";

export type PoolsResponse = PoolConfig[];

export const fetchPools = async () => {
  const { data } = await api.get<PoolsResponse>("/pools");
  return data;
};
