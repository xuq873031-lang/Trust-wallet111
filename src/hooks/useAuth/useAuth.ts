import { useEffect, useState } from "react";
import { useAccount, useSignMessage } from "wagmi";
import { requestNonce, verifySignature } from "../../api/auth";
import { useAuthStore } from "../../store/authStore";
import { useTxStore } from "../../store/txStore";

export const useAuth = () => {
  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const { setAuth, logout, token, address: authAddress } = useAuthStore();
  const { setStatus } = useTxStore();
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!address || loading) return;
    setLoading(true);
    try {
      setStatus("waiting_wallet", "等待钱包签名");
      const nonceResult = await requestNonce(address);
      const signature = await signMessageAsync({
        message: `Login nonce: ${nonceResult.nonce}`
      });
      setStatus("pending", "验证签名中");
      const verifyResult = await verifySignature(address, signature);
      setAuth(verifyResult.token, address);
      setStatus("success", "登录成功");
    } catch (error) {
      setStatus("failed", "登录失败");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    if (!isConnected) {
      logout();
      return;
    }
    if (authAddress && address && authAddress.toLowerCase() !== address.toLowerCase()) {
      logout();
    }
  }, [address, authAddress, isConnected, logout, token]);

  return {
    login,
    loading,
    isAuthenticated: !!token
  };
};
