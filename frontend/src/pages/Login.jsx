import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-circle lbc1"></div>
      <div className="login-bg-circle lbc2"></div>
      <div className="login-bg-circle lbc3"></div>

      <div className="login-card">
        <div className="login-logo">
          <i className="fas fa-graduation-cap"></i>
        </div>
        <h1>Welcome Back!</h1>
        <p className="login-subtitle">Sign in to your Saylani student portal</p>

        {error && (
          <div className="error-banner">
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrap">
              <i className="fas fa-envelope input-icon-left"></i>
              <input
                className="form-control padded-left"
                type="email" placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrap">
              <i className="fas fa-lock input-icon-left"></i>
              <input
                className="form-control padded-left padded-right"
                type={showPwd ? "text" : "password"}
                placeholder="Your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <button type="button" className="eye-btn" onClick={() => setShowPwd(!showPwd)}>
                <i className={`fas fa-eye${showPwd ? "-slash" : ""}`}></i>
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary login-submit" disabled={loading}>
            {loading
              ? <><div className="btn-spinner"></div> Signing in...</>
              : <><i className="fas fa-sign-in-alt"></i> Sign In</>}
          </button>
        </form>

        <p className="auth-switch">
          New student? <Link to="/register">Create account</Link>
        </p>

        <div className="demo-hint">
          <i className="fas fa-info-circle"></i>
          <span>Register first, then login with your credentials</span>
        </div>
      </div>
    </div>
  );
}