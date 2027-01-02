
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles
} from "lucide-react";

import tokoraLogo from "../assets/tokora-logo.png";
import "../styles/Auth.css";

export default function Login({ onSignup }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-page">
      <div className="auth-glow glow-one"></div>
      <div className="auth-glow glow-two"></div>

      <div className="auth-container">

        <div className="auth-brand">
          <img src={tokoraLogo} alt="Tokora Logo" />
          <p>Conversation Made Smarter</p>
        </div>

        <div className="auth-card">

          <div className="auth-heading">
            <div className="auth-icon">
              <Sparkles size={25} />
            </div>

            <h1>Welcome Back!</h1>
            <p>Login to continue your smarter conversations.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>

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
                  placeholder="Enter your password"
                  required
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

            <div className="auth-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <button type="button" className="forgot-btn">
                Forgot Password?
              </button>
            </div>

            {/* <button type="submit" className="auth-submit">
              Login
              <ArrowRight size={19} />
            </button> */}

            {/* temparary login */}
            <button
  type="button"
  className="auth-submit"
  onClick={() => window.location.href = "/?page=dashboard"}
>
  Login
  <ArrowRight size={19} />
</button>

<button
  type="button"
  className="google-btn"
  onClick={() => window.location.href = "/?page=dashboard"}
>
  Explore Dashboard (Demo)
</button>

          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <button type="button" className="google-btn">
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
            />
            Continue with Google
          </button>

          <div className="auth-switch">
            Don't have an account?
            <button onClick={onSignup}>Sign Up</button>
          </div>

        </div>

        <p className="auth-footer">
          © 2027 Tokora. All rights reserved.
        </p>

      </div>
    </div>
  );
}
