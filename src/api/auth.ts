import { api } from "./axios";

export type NonceResponse = {
  nonce: string;
};

export type VerifyResponse = {
  token: string;
};

export const requestNonce = async (address: string) => {
  const { data } = await api.post<NonceResponse>("/auth/nonce", { address });
  return data;
};

export const verifySignature = async (address: string, signature: string) => {
  const { data } = await api.post<VerifyResponse>("/auth/verify", {
    address,
    signature
  });
  return data;
};
