import { create } from "zustand";
import { setUnauthorizedHandler } from "../api/axios";
import { getAuthAddress, getToken, setAuthAddress, setToken, clearToken } from "../utils/storage";

type AuthState = {
  token: string;
  address: string;
  isAuthenticated: boolean;
  setAuth: (token: string, address: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => {
  const token = getToken();
  const address = getAuthAddress();

  const logout = () => {
    clearToken();
    set({ token: "", address: "", isAuthenticated: false });
  };

  setUnauthorizedHandler(logout);

  return {
    token,
    address,
    isAuthenticated: !!token,
    setAuth: (newToken, newAddress) => {
      setToken(newToken);
      setAuthAddress(newAddress);
      set({ token: newToken, address: newAddress, isAuthenticated: true });
    },
    logout
  };
});
