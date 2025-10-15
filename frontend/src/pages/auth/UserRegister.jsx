import React from "react";
import axios from "axios";
import {useNavigate} from 'react-router-dom'

const UserRegister = () => {

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullname = e.target.fullname.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

  const response = await axios.post(
      "http://localhost:3000/api/auth/user/register",
      {
        fullname,
        email,
        password,
      },
      {
        // send cookies set by the server (token cookie)
        withCredentials: true,
      });
      
      navigate('/')
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1>Create your account</h1>
          <p className="sub">Register as a Food Lover to order tasty snacks.</p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="row">
            <label>
              Full name
              <input type="text" name="fullname" placeholder="Jane Doe" />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@email.com" />
            </label>
          </div>

          <div className="row">
            <label>
              Password
              <input type="password" name="password" placeholder="••••••••" />
            </label>
          </div>

          <div className="actions">
            <button className="btn primary" type="submit">
              Create account
            </button>
          </div>
        </form>

        {/* === */}
        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <a
              href="/user/login"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Sign in as user
            </a>
          </p>
          <p style={{ marginTop: 8 }}>
            Want to register a business?{" "}
            <a
              href="/foodpartner/register"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Register as food partner
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
