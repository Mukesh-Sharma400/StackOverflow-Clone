import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { login, signup } from "../../actions/auth";
import icon from "../../assets/icon.png";

const Auth = () => {
  const user = useSelector((state) => state.currentUser);
  const dispatch = useDispatch();
  const location = useLocation();
  const [isSignup, setIsSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Also runs right after logging in: back to where the visitor came from.
  if (user) return <Navigate to={location.state?.from ?? "/"} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const details = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setBusy(true);
    try {
      await dispatch(isSignup ? signup(details) : login(details));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const handleSwitch = () => {
    setIsSignup(!isSignup);
    setError("");
  };

  return (
    <div className="auth">
      <img src={icon} alt="" width="40" height="40" />
      <h1>{isSignup ? "Create an account" : "Log in"}</h1>
      <form className="form card" onSubmit={handleSubmit}>
        {isSignup && (
          <div className="field">
            <label htmlFor="name">Display name</label>
            <input
              id="name"
              name="name"
              required
              maxLength={50}
              autoComplete="nickname"
            />
          </div>
        )}
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          {isSignup && (
            <p id="password-hint">
              At least 8 characters, with a letter and a number. Don’t reuse a
              password from another site.
            </p>
          )}
          <input
            type="password"
            id="password"
            name="password"
            required
            minLength={isSignup ? 8 : undefined}
            aria-describedby={isSignup ? "password-hint" : undefined}
            autoComplete={isSignup ? "new-password" : "current-password"}
          />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn" disabled={busy}>
          {busy ? "Please wait…" : isSignup ? "Sign up" : "Log in"}
        </button>
      </form>
      <p>
        {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
        <button type="button" className="link-btn" onClick={handleSwitch}>
          {isSignup ? "Log in" : "Sign up"}
        </button>
      </p>
    </div>
  );
};

export default Auth;
