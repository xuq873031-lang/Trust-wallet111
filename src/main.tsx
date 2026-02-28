import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import App from "./App";
import { wagmiConfig, queryClient, initializeWeb3Modal } from "./web3/wagmi";
import { ensureTrustWalletInjected } from "./web3/trustWallet";
import "./styles/global.css";

ensureTrustWalletInjected();
initializeWeb3Modal();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>
);
