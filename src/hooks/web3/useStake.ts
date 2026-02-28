import { Address } from "viem";
import { stakingAbi } from "../../web3/abi";
import { useTransaction } from "./useTransaction";

export const useStake = (chainId?: number) => {
  const { execute, isSubmitting } = useTransaction(chainId);

  const stake = (stakingContract: Address, amount: bigint) =>
    execute(
      {
        address: stakingContract,
        abi: stakingAbi,
        functionName: "stake",
        args: [amount]
      },
      {
        waiting: "等待质押确认",
        pending: "质押处理中",
        success: "质押成功",
        failed: "质押失败"
      }
    );

  return { stake, isSubmitting };
};
