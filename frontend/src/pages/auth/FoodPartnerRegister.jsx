import React from 'react';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const restaurantName = e.target.restaurantName.value;
    const ownerName = e.target.ownerName.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const address = e.target.address.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/foodpartner/register',
        {
          restaurantName,
          fullName: ownerName,
          email,
          phone,
          restaurantAddress: address,
          password
        },
        { withCredentials: true }
      );
      console.log(response.data);
      navigate('/create-food');
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-type-badge">Food Partner Registration</div>
            <h1 className="auth-title">Join Our Network</h1>
            <p className="auth-subtitle">Register your restaurant to start serving customers</p>
          </div>

          <div className="auth-switch">
            <span>Looking to order food?</span>
            <a href="/user/register">Switch to User</a>
          </div>

          {/* 🔥 Add onSubmit */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="restaurantName">Restaurant Name</label>
              <input
                type="text"
                id="restaurantName"
                name="restaurantName"  // ✅ needed
                placeholder="Your Restaurant Name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ownerName">Owner Name</label>
              <input
                type="text"
                id="ownerName"
                name="ownerName"      // ✅ needed
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"          // ✅ needed
                placeholder="partner@restaurant.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"          // ✅ needed
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Restaurant Address</label>
              <input
                type="text"
                id="address"
                name="address"        // ✅ needed
                placeholder="123 Main St, City, State"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"       // ✅ needed
                placeholder="Create a strong password"
                required
              />
            </div>

            <div className="form-agreement">
              <input type="checkbox" id="agree" />
              <label htmlFor="agree" style={{ margin: 0 }}>
                I agree to the <a href="#">Partner Agreement</a> and{' '}
                <a href="#">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="auth-button">
              Create Partner Account
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already registered? <a href="/foodpartner/login">Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
