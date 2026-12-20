import { useState } from "react";

/** A delete button that asks for a second click before acting. */
const ConfirmButton = ({ onConfirm }) => {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" className="link-btn" onClick={() => setAsking(true)}>
        Delete
      </button>
    );
  }
  return (
    <>
      <button type="button" className="link-btn danger" onClick={onConfirm} autoFocus>
        Delete permanently
      </button>
      <button type="button" className="link-btn" onClick={() => setAsking(false)}>
        Keep
      </button>
    </>
  );
};

export default ConfirmButton;
