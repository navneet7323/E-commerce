import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

export const AuthModal = () => {
  const { isAuthOpen, setIsAuthOpen, login } = useContext(AppContext);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");

  if (!isAuthOpen) return null;

  // Helper to completely reset form state
  const resetForm = () => {
    setEmail("");
    setName("");
    setPassword("");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    setIsAuthOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Check for empty fields
    if (!email.trim() || !password.trim() || (isRegistering && !name.trim())) {
      setError("Please fill in all fields.");
      return;
    }

    // 2. Email formatting validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // 3. Password length validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      setError("");
      // Using await in case your context login handles async API calls
      await login(email, isRegistering ? name : email.split("@")[0]);
      handleClose(); // Close modal and clear fields on success
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    }
  };

  const handleQuickLogin = async () => {
    try {
      await login("guest@example.com", "Navneet");
      handleClose();
    } catch (err) {
      setError("Guest login failed.");
    }
  };

  return (
    <div className="auth-modal-overlay" onClick={handleClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        {/* Banner Graphic on Modal Top */}
        <div className="auth-modal-banner">
          <h3>ShopPulse</h3>
          <p>Flat Rs. 200 OFF + Free Shipping on your first order!</p>
        </div>

        {/* Close Button */}
        <button
          className="auth-close-btn"
          onClick={handleClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        {/* Auth Body */}
        <div className="auth-modal-body">
          <h4>
            {isRegistering ? "Sign Up to ShopPulse" : "Login to ShopPulse"}
          </h4>
          {error && <div className="auth-error-msg">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            {isRegistering && (
              <div className="form-group">
                <label htmlFor="name-input">Full Name</label>
                <input
                  id="name-input"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div className="form-group">
              <label htmlFor="email-input">Email Address</label>
              <input
                id="email-input"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password-input">Password</label>
              <input
                id="password-input"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="auth-submit-btn">
              {isRegistering ? "REGISTER" : "LOGIN"}
            </button>
          </form>

          {/* Quick Login for Testing */}
          <div className="quick-login-divider">
            <span>OR</span>
          </div>
          <button
            type="button"
            className="quick-login-btn"
            onClick={handleQuickLogin}
          >
            ⚡ QUICK GUEST LOGIN
          </button>

          {/* Toggle Register/Login */}
          <p className="auth-toggle-link">
            {isRegistering ? "Already have an account?" : "New to ShopPulse?"}
            <button
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering);
                resetForm();
              }}
            >
              {isRegistering ? " Login here" : " Create an account"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
