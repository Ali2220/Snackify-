import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const response = await axios.post(
      "http://localhost:3000/api/auth/foodpartner/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      })
      console.log(response.data);
      navigate('/create-food')
      
      }

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <header className="auth-header">
          <h1>Partner sign in</h1>
          <p className="sub">Access your partner dashboard.</p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" name="email" placeholder="partner@food.com" />
          </label>
          <label>
            Password
            <input type="password" name="password" placeholder="••••••••" />
          </label>
          <div className="actions">
            <button className="btn primary" type="submit">
              Sign in
            </button>
          </div>
        </form>
        {/* === */}
        <div className="auth-footer">
          <p>
            New here?{' '}
            <a href="/foodpartner/register" style={{ color: '#007bff', textDecoration: 'none' }}>
              Register as food partner
            </a>
          </p>
          <p style={{ marginTop: 8 }}>
            Want the user view?{' '}
            <a href="/user/login" style={{ color: '#007bff', textDecoration: 'none' }}>
              User sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
