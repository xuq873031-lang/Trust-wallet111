interface EthereumProvider {
  isTrust?: boolean;
}

interface Window {
  ethereum?: EthereumProvider;
}
