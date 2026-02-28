import { useEffect } from "react";
import { useTxStore } from "../store/txStore";

const ToastHost = () => {
  const { status, message, hash, reset } = useTxStore();

  useEffect(() => {
    if (status === "success" || status === "failed") {
      const timer = window.setTimeout(() => reset(), 4000);
      return () => window.clearTimeout(timer);
    }
  }, [reset, status]);

  if (status === "idle") return null;

  return (
    <div className={`toast toast--${status}`}>
      <div className="toast__title">{message}</div>
      {hash ? (
        <div className="toast__hash num">
          {hash.slice(0, 10)}...{hash.slice(-6)}
        </div>
      ) : null}
    </div>
  );
};

export default ToastHost;
