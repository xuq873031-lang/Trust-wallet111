export const shortenAddress = (address: string, size = 4) => {
  if (!address) return "";
  return `${address.slice(0, 2 + size)}...${address.slice(-size)}`;
};

export const formatNumber = (value: number, decimals = 2) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  }).format(value);

export const formatUsd = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
