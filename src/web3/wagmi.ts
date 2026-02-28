import { createWeb3Modal } from "@web3modal/wagmi/react";
import { QueryClient } from "@tanstack/react-query";
import { createConfig, http } from "wagmi";
import { injected, walletConnect } from "wagmi/connectors";
import { supportedChains } from "../config/chains";
import { APP_DESCRIPTION, APP_NAME, WALLETCONNECT_PROJECT_ID } from "../config/app";

const projectId = WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID";

export const wagmiConfig = createConfig({
  chains: supportedChains as readonly [any, ...any[]],
  connectors: [
    injected(),
    walletConnect({
      projectId,
      metadata: {
        name: APP_NAME,
        description: APP_DESCRIPTION,
        url: typeof window !== "undefined" ? window.location.origin : "",
        icons: ["https://walletconnect.com/walletconnect-logo.png"]
      }
    })
  ],
  transports: supportedChains.reduce((acc, chain) => {
    acc[chain.id] = http();
    return acc;
  }, {} as Record<number, ReturnType<typeof http>>),
  ssr: false
});

export const queryClient = new QueryClient();

let modalInitialized = false;

export const initializeWeb3Modal = () => {
  if (modalInitialized) return;
  modalInitialized = true;

  createWeb3Modal({
    wagmiConfig,
    projectId,
    enableAnalytics: false,
    enableOnramp: false,
    themeMode: "dark"
  });
};