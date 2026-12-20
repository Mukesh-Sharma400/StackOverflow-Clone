import { useEffect, useState } from "react";

/** Shown until data arrives: a loading message, or an error with a retry. */
const DataState = ({ error, onRetry }) => {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (error) {
    return (
      <div className="notice notice-error" role="alert">
        <p>{error}</p>
        <button type="button" className="btn btn-light" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }
  return (
    <div className="notice" role="status">
      <p>Loading…</p>
      {slow && (
        <p>The server sleeps when idle. Waking it can take up to a minute.</p>
      )}
    </div>
  );
};

export default DataState;
