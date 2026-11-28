import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight } from "lucide-react";

import { getAdmin, loginAdmin } from "../utils/adminAuth";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@furniai.com");
  const [password, setPassword] = useState("FurniAI@123");
  const [error, setError] = useState("");

  if (getAdmin()) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const success = loginAdmin(email.trim(), password);

    if (success) {
      navigate("/admin", { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <Link to="/" className="admin-login-brand">
          FURNI<span>AI</span>
        </Link>

        <span className="admin-login-eyebrow">ADMINISTRATION</span>

        <h1>Welcome <em>Back</em></h1>

        <p className="admin-login-description">
          Sign in to manage your FurniAI store.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="admin-login-field">
            <label htmlFor="admin-email">Email Address</label>

            <div className="admin-login-input">
              <Mail size={18} />

              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter admin email"
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-password">Password</label>

            <div className="admin-login-input">
              <LockKeyhole size={18} />

              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="admin-login-button">
            Sign In <ArrowRight size={17} />
          </button>
        </form>

        <div className="admin-login-demo">
          <strong>Demo credentials</strong>
          <span>Email: admin@furniai.com</span>
          <span>Password: FurniAI@123</span>
        </div>

        <Link to="/" className="admin-back-store">
          Return to FurniAI Store
        </Link>
      </section>
    </main>
  );
}