export const parseJwtExp = (token: string): number | null => {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    if (typeof decoded.exp !== "number") return null;
    return decoded.exp * 1000;
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string) => {
  const exp = parseJwtExp(token);
  if (!exp) return false;
  return Date.now() >= exp;
};
