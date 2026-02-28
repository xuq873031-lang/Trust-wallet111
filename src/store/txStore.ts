import { create } from "zustand";

export type TxStatus = "idle" | "waiting_wallet" | "pending" | "success" | "failed";

type TxState = {
  status: TxStatus;
  message: string;
  hash?: string;
  setStatus: (status: TxStatus, message?: string, hash?: string) => void;
  reset: () => void;
};

export const useTxStore = create<TxState>((set) => ({
  status: "idle",
  message: "",
  hash: undefined,
  setStatus: (status, message = "", hash) => set({ status, message, hash }),
  reset: () => set({ status: "idle", message: "", hash: undefined })
}));
