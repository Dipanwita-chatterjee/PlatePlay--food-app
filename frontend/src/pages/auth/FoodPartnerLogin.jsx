import React from 'react';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/foodpartner/login',
        { email, password },
        { withCredentials: true } // send cookies
      );

      console.log(response.data);
      navigate('/create-food'); // redirect after login
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-type-badge">Food Partner Login</div>
            <h1 className="auth-title">Partner Portal</h1>
            <p className="auth-subtitle">Sign in to manage your restaurant</p>
          </div>

          <div className="auth-switch">
            <span>Looking for food?</span>
            <a href="/user/login">Switch to User</a>
          </div>

          {/* 🔥 Attach handleSubmit */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"         // ✅ needed
                placeholder="partner@restaurant.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"      // ✅ needed
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="auth-button">
              Sign In
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Not a partner yet? <a href="/foodpartner/register">Apply now</a>
            </p>
            <p style={{ marginTop: '0.75rem' }}>
              <a href="#">Forgot password?</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
