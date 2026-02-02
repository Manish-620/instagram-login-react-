import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (error) setError(''); // Clear error when user types
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulating an API Call
    setTimeout(() => {
      // Logic: Username 'user123' and Password 'pass123'
      if (formData.identifier === 'Manish' && formData.password === '12345') {
        setSuccess(true);
        setError('');
      } else {
        setError('Invalid username or password. Please try again.');
        setSuccess(false);
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="main-viewport">
      <div className="glass-card-wrapper">

        {/* Login Box */}
        <div className="glass-panel main-login">
          <div className="branding">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/600px-Instagram_icon.png"
              alt="Insta Icon"
              className="floating-logo"
            />
            <h1 className="insta-font">Instagram</h1>
          </div>

          {success ? (
            <div className="success-screen">
              <h2>Welcome Back!</h2>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="auth-form">
              <div className="input-box">
                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleInputChange}
                  required
                />
                <label className={formData.identifier ? 'shrink' : ''}>
                  Phone number, username, or email
                </label>
              </div>

              <div className="input-box">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <label className={formData.password ? 'shrink' : ''}>
                  Password
                </label>
                {formData.password && (
                  <button type="button" className="password-toggle" onClick={togglePasswordVisibility}>
                    {showPassword ? (
                      // Eye Slash (Hide)
                      <svg aria-label="Hide password" color="#262626" fill="#262626" height="16" role="img" viewBox="0 0 24 24" width="16">
                        <path d="M19.58 12a14.7 14.7 0 0 0-5.18-3.09L16.29 4a1 1 0 1 0-1.85-.76L5 20.89a1 1 0 1 0 1.85.76l2-4.88A14.65 14.65 0 0 0 12 18a14.58 14.58 0 0 0 9.1-3.3 1 1 0 0 0 0-1.42a1 1 0 0 0 0-2.75zm-8.1 5a5.57 5.57 0 0 1-2-5.46l4.63 4.63a5.53 5.53 0 0 1-2.63.83zm5.71-3.23a12.63 12.63 0 0 1-2.58 2.06l-1.63-1.63a3.56 3.56 0 0 0-.25-2.09l4.46-4.46a12.7 12.7 0 0 1 2.58 2.06z"></path>
                        <path d="M11.91 10.93L7.74 6.76a14.58 14.58 0 0 0-5.31 4.54 1 1 0 0 0 0 1.42 1 1 0 0 0 0 2.75 14.61 14.61 0 0 0 4 3l-1.57 3.84a1 1 0 1 0 1.85.76l1.83-4.49a5.55 5.55 0 0 1 3.37-7.65zM7.4 12a12.62 12.62 0 0 1 4-6.63l2.12 2.12-2.12 2.12a3.57 3.57 0 0 0-2.39 2.39z"></path>
                      </svg>
                    ) : (
                      // Eye (Show)
                      <svg aria-label="Show password" color="#262626" fill="#262626" height="16" role="img" viewBox="0 0 24 24" width="16">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                )}
              </div>

              <button
                type="submit"
                className={`login-action-btn ${loading ? 'btn-loading' : ''}`}
                disabled={loading}
              >
                {loading ? 'Verifying...' : 'Log In'}
              </button>

              {error && <div className="error-msg">{error}</div>}

              <div className="ui-divider">
                <div className="h-line"></div>
                <span>OR</span>
                <div className="h-line"></div>
              </div>

              <button type="button" className="fb-auth-btn">
                <span className="fb-icon">f</span> Log in with Facebook
              </button>

              <a href="#" className="pwd-recovery">Forgot password?</a>
            </form>
          )}
        </div>

        {/* Signup Box */}
        <div className="glass-panel secondary-box">
          <p>Don't have an account? <a href="#" className="accent-link">Sign up</a></p>
        </div>

        <div className="app-download-section">
          <p>Get the app.</p>
          <div className="store-badges">
            <a href="#" className="badge-link">
              <img
                src={`${process.env.PUBLIC_URL}/google-play-badge.svg`}
                alt="Get it on Google Play"
                className="store-badge"
              />
            </a>
            <a href="#" className="badge-link">
              <img
                src={`${process.env.PUBLIC_URL}/microsoft-badge.svg`}
                alt="Get it from Microsoft"
                className="store-badge"
              />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;