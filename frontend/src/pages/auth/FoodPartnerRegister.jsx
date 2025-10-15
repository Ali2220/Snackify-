import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.business.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/foodpartner/register",
      { name, email, password },
      { withCredentials: true }
    );
    console.log(response.data);
    navigate("/create-food");
    
  };
  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <header className="auth-header">
          <h1>Partner with Snackify</h1>
          <p className="sub">
            Create a food partner account to list your menu.
          </p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="row">
            <label>
              Business name
              <input type="text" name="business" placeholder="Joe's Eats" />
            </label>
            <label>
              Contact email
              <input type="email" name="email" placeholder="contact@food.com" />
            </label>
          </div>

          <label>
            Password
            <input type="password" name="password" placeholder="••••••••" minLength={8} maxLength={16}/>
          </label>

          <div className="actions">
            <button className="btn primary" type="submit">
              Create partner account
            </button>
          </div>
        </form>
        {/* === */}
        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <a
              href="/foodpartner/login"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Sign in as partner
            </a>
          </p>
          <p style={{ marginTop: 8 }}>
            Looking to sign up as a customer?{" "}
            <a
              href="/user/register"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Register as user
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
