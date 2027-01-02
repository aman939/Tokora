
import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles
} from "lucide-react";

import tokoraLogo from "../assets/tokora-logo.png";
import "../styles/Auth.css";

export default function Signup({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="auth-page">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-container">

        <div className="auth-brand">
          <img src={tokoraLogo} alt="Tokora Logo" />
          <p>Conversation Made Smarter</p>
        </div>

        <div className="auth-card signup-card">

          <div className="auth-heading">
            <div className="auth-icon">
              <Sparkles size={25} />
            </div>

            <h1>Create Account</h1>
            <p>Join Tokora and start smarter conversations.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>

            <div className="auth-input-group">
              <label>Full Name</label>

              <div className="auth-input">
                <User size={19} />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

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

            <div className="auth-input-group">
              <label>Password</label>

              <div className="auth-input">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="auth-input-group">
              <label>Confirm Password</label>

              <div className="auth-input">
                <Lock size={19} />

                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <label className="terms-check">
              <input type="checkbox" required />
              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            <button type="submit" className="auth-submit">
              Create Account
              <ArrowRight size={19} />
            </button>

          </form>

          <div className="auth-switch">
            Already have an account?
            <button onClick={onLogin}>Login</button>
          </div>

        </div>

        <p className="auth-footer">
          © 2027 Tokora. All rights reserved.
        </p>

      </div>
    </div>
  );
}
