const TRUST_REDIRECT_KEY = "tw_redirected_once";

const isMobile = () => {
  if (typeof navigator === "undefined") return false;
  return /android|iphone|ipad|ipod/i.test(navigator.userAgent);
};

const hasEthereum = () => typeof window !== "undefined" && !!window.ethereum;

const isTrustInjected = () =>
  typeof window !== "undefined" && !!window.ethereum?.isTrust;

export const ensureTrustWalletInjected = () => {
  if (typeof window === "undefined") return;
  if (!isMobile()) return;
  if (isTrustInjected()) return;
  if (hasEthereum()) return;
  if (sessionStorage.getItem(TRUST_REDIRECT_KEY)) return;

  sessionStorage.setItem(TRUST_REDIRECT_KEY, "1");
  const currentUrl = encodeURIComponent(window.location.href);
  window.location.href = `https://link.trustwallet.com/open_url?url=${currentUrl}`;
};
