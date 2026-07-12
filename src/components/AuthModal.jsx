import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const AuthModal = () => {
  const { isAuthOpen, setIsAuthOpen, login } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  if (!isAuthOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isRegistering && !name)) {
      setError('Please fill in all fields.');
      return;
    }
    
    // Simple validation pattern
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    login(email, isRegistering ? name : email.split('@')[0]);
  };

  const handleQuickLogin = () => {
    login('guest@example.com', 'Navneet');
  };

  return (
    <div className="auth-modal-overlay" onClick={() => setIsAuthOpen(false)}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        {/* Banner Graphic on Modal Top */}
        <div className="auth-modal-banner">
          <h3>ShopPulse</h3>
          <p>Flat Rs. 200 OFF + Free Shipping on your first order!</p>
        </div>

        {/* Close Button */}
        <button className="auth-close-btn" onClick={() => setIsAuthOpen(false)}>
          &times;
        </button>

        {/* Auth Body */}
        <div className="auth-modal-body">
          <h4>{isRegistering ? 'Sign Up to ShopPulse' : 'Login to ShopPulse'}</h4>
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
              {isRegistering ? 'REGISTER' : 'LOGIN'}
            </button>
          </form>

          {/* Quick Login for Testing */}
          <div className="quick-login-divider">
            <span>OR</span>
          </div>
          <button className="quick-login-btn" onClick={handleQuickLogin}>
            ⚡ QUICK GUEST LOGIN
          </button>

          {/* Toggle Register/Login */}
          <p className="auth-toggle-link">
            {isRegistering ? 'Already have an account?' : 'New to ShopPulse?'}
            <button onClick={() => { setIsRegistering(!isRegistering); setError(''); }}>
              {isRegistering ? ' Login here' : ' Create an account'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
