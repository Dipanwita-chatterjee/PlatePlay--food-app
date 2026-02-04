import React from 'react';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {
  const navigate=useNavigate();
  const handlesubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/user/register',
        {
          fullName,
          email,
          phone,
          password
        },
        //to send cookie from backend to frontend
        {withCredentials:true}
      );
      console.log(response.data);
      navigate('/');
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-type-badge">User Registration</div>
            <h1 className="auth-title">Get Started</h1>
            <p className="auth-subtitle">
              Create your account to explore delicious food
            </p>
          </div>

          <div className="auth-switch">
            <span>Want to register a restaurant?</span>
            <a href="/foodpartner/register">Switch to Food Partner</a>
          </div>

          {/* 🔥 FIX 1 */}
          <form className="auth-form" onSubmit={handlesubmit}>

            <div className="form-group">
              <label htmlFor="fullname">Full Name</label>
              {/* 🔥 FIX 2 */}
              <input
                type="text"
                id="fullname"
                name="fullName"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Create a strong password"
                required
              />
            </div>

            <div className="form-agreement">
              <input type="checkbox" id="agree" />
              <label htmlFor="agree" style={{ margin: 0 }}>
                I agree to the <a href="#">Terms of Service</a> and{' '}
                <a href="#">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="auth-button">
              Create Account
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account? <a href="/user/login">Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
