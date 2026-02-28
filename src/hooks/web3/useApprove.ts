import { Address } from "viem";
import { erc20Abi } from "../../web3/abi";
import { useTransaction } from "./useTransaction";

export const useApprove = (chainId?: number) => {
  const { execute, isSubmitting } = useTransaction(chainId);

  const approve = (token: Address, spender: Address, amount: bigint) =>
    execute(
      {
        address: token,
        abi: erc20Abi,
        functionName: "approve",
        args: [spender, amount]
      },
      {
        waiting: "等待授权确认",
        pending: "授权处理中",
        success: "授权成功",
        failed: "授权失败"
      }
    );

  return { approve, isSubmitting };
};
