
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";

import { loginUser } from "../../utils/auth";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      loginUser(form.email.trim(), form.password);
      navigate("/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed."
      );
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-content">
          <Link to="/" className="auth-logo">Furni<span>AI.</span></Link>
          <div>
            <span className="eyebrow">WHERE LUXURY MEETS INTELLIGENT LIVING</span>
            <h1>Welcome back to <em>beautiful living.</em></h1>
            <p>Your favourite furniture and thoughtfully curated spaces are just a moment away.</p>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrapper">
          <Link to="/" className="auth-mobile-logo">Furni<span>AI.</span></Link>

          <span className="eyebrow">WELCOME BACK</span>
          <h2>Log in to FurniAI</h2>
          <p className="auth-description">Enter your account details to continue your shopping experience.</p>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="login-email">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={18} />
                <input id="login-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrap">
                <LockKeyhole size={18} />
                <input id="login-password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Enter your password" autoComplete="current-password" required />
                <button type="button" className="auth-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <p className="auth-error" role="alert">{error}</p>}

            <button type="submit" className="auth-submit">Log In</button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>

          <p className="auth-demo-note">Use an account registered in this browser for this frontend demo.</p>
        </div>
      </section>
    </main>
  );
}
