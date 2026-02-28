import { Address } from "viem";
import { stakingAbi } from "../../web3/abi";
import { useTransaction } from "./useTransaction";

export const useUnstake = (chainId?: number) => {
  const { execute, isSubmitting } = useTransaction(chainId);

  const unstake = (stakingContract: Address, amount: bigint) =>
    execute(
      {
        address: stakingContract,
        abi: stakingAbi,
        functionName: "unstake",
        args: [amount]
      },
      {
        waiting: "等待解押确认",
        pending: "解押处理中",
        success: "解押成功",
        failed: "解押失败"
      }
    );

  return { unstake, isSubmitting };
};
