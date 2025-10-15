import React from "react";
import axios from "axios";
import {useNavigate} from 'react-router-dom'

const UserLogin = () => {
  const nagvigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/user/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );
    console.log(response.data);
    nagvigate('/')
    
    
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1>Welcome back</h1>
          <p className="sub">Sign in to continue to Snackify.</p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" name="email" placeholder="you@email.com" />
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
            New here?{" "}
            <a
              href="/user/register"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Register as user
            </a>
          </p>
          <p style={{ marginTop: 8 }}>
            Are you a partner?{" "}
            <a
              href="/foodpartner/login"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Partner sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
