import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import tokoraLogo from "../assets/tokora-logo.png";
import "../styles/Auth.css";

export default function Login({ onSignup }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-page">

      {/* Background Glow */}
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-container">

        {/* Tokora Logo */}
        <div className="auth-brand">
          <img src={tokoraLogo} alt="Tokora Logo" />
        </div>

        {/* Login Card */}
        <div className="auth-card">

          {/* Welcome Heading */}
          <div className="auth-heading">
            <h1>Welcome Back!</h1>
            <p>
              Login to continue your smarter conversations.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>

            {/* Email */}
            <div className="auth-input-group">
              <label>Email Address</label>

              <div className="auth-input">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="auth-input-group">
              <label>Password</label>

              <div className="auth-input">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="auth-options">

              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="forgot-btn"
              >
                Forgot Password?
              </button>

            </div>

            {/* Login Button */}
            <button
              type="button"
              className="auth-submit"
              onClick={() =>
                (window.location.href = "/?page=dashboard")
              }
            >
              Login
              <ArrowRight size={19} />
            </button>

          </form>

          {/* Divider */}
          <div className="auth-divider">
            <span>OR</span>
          </div>

          {/* Google Login */}
          <button
            type="button"
            className="google-btn"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
            />

            Continue with Google
          </button>

          {/* Signup */}
          <div className="auth-switch">
            Don't have an account?

            <button onClick={onSignup}>
              Sign Up
            </button>
          </div>

        </div>

        {/* Footer */}
        <p className="auth-footer">
          © 2027 Tokora. All rights reserved.
        </p>

      </div>
    </div>
  );
}