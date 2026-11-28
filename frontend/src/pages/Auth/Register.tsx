
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";

import { registerUser } from "../../utils/auth";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      navigate("/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed."
      );
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-content">
          <Link to="/" className="auth-logo">Furni<span>AI.</span></Link>
          <div>
            <span className="eyebrow">THOUGHTFULLY DESIGNED LIVING</span>
            <h1>Make room for <em>beautiful living.</em></h1>
            <p>Discover furniture that brings comfort, character and elegance into your home.</p>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrapper">
          <Link to="/" className="auth-mobile-logo">Furni<span>AI.</span></Link>

          <span className="eyebrow">JOIN THE FURNIAI COMMUNITY</span>
          <h2>Create your account</h2>
          <p className="auth-description">Create an account to save your favourite pieces and enjoy a personalised shopping experience.</p>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="name">Full Name</label>
              <div className="auth-input-wrap">
                <UserRound size={18} />
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" autoComplete="name" required />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={18} />
                <input id="register-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <div className="auth-input-wrap">
                <LockKeyhole size={18} />
                <input id="register-password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="At least 8 characters" autoComplete="new-password" minLength={8} required />
                <button type="button" className="auth-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="confirm-password">Confirm Password</label>
              <div className="auth-input-wrap">
                <LockKeyhole size={18} />
                <input id="confirm-password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter your password" autoComplete="new-password" required />
              </div>
            </div>

            {error && <p className="auth-error" role="alert">{error}</p>}

            <button type="submit" className="auth-submit">Create Account</button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>

          <p className="auth-demo-note">Frontend demonstration account only. Do not use a real password.</p>
        </div>
      </section>
    </main>
  );
}
