import { useState } from "react";
import { useAccount, usePublicClient, useWriteContract } from "wagmi";
import { useTxStore } from "../../store/txStore";

type ExecuteOptions = {
  waiting?: string;
  pending?: string;
  success?: string;
  failed?: string;
};

export const useTransaction = (chainId?: number) => {
  const { address } = useAccount();
  const publicClient = usePublicClient({ chainId });
  const { writeContractAsync } = useWriteContract();
  const { setStatus } = useTxStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const execute = async (
    config: Parameters<typeof writeContractAsync>[0],
    options: ExecuteOptions = {}
  ) => {
    // ✅ 关键修复：加 publicClient 判断
    if (!address || !publicClient || isSubmitting) return;

    setIsSubmitting(true);

    try {
      setStatus("waiting_wallet", options.waiting ?? "等待钱包确认");

      const gas = await publicClient.estimateContractGas({
        ...config,
        account: address
      });

      const hash = await writeContractAsync({
        ...config,
        gas
      });

      setStatus("pending", options.pending ?? "交易处理中", hash);

      await publicClient.waitForTransactionReceipt({ hash });

      setStatus("success", options.success ?? "交易成功", hash);

      return hash;
    } catch (error) {
      setStatus("failed", options.failed ?? "交易失败");
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    execute,
    isSubmitting
  };
};