import { Address } from "viem";
import { stakingAbi } from "../../web3/abi";
import { useTransaction } from "./useTransaction";

export const useClaim = (chainId?: number) => {
  const { execute, isSubmitting } = useTransaction(chainId);

  const claim = (stakingContract: Address) =>
    execute(
      {
        address: stakingContract,
        abi: stakingAbi,
        functionName: "claim"
      },
      {
        waiting: "等待领取确认",
        pending: "领取处理中",
        success: "领取成功",
        failed: "领取失败"
      }
    );

  return { claim, isSubmitting };
};
