import { AUTH_ADDRESS_KEY, AUTH_TOKEN_KEY } from "../config/app";

export const getToken = () => localStorage.getItem(AUTH_TOKEN_KEY) ?? "";

export const setToken = (token: string) => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const clearToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_ADDRESS_KEY);
};

export const setAuthAddress = (address: string) => {
  localStorage.setItem(AUTH_ADDRESS_KEY, address);
};

export const getAuthAddress = () => localStorage.getItem(AUTH_ADDRESS_KEY) ?? "";
