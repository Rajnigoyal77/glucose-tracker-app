import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", { email, password });
      login(response.data.user, response.data.token);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand"><HeartPulse size={22} /><span>Sweety</span></div>
        <p className="section-kicker">YOUR WELLNESS COMPANION</p>
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Log in to manage your blood glucose readings.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field"><span>Email address</span>
            <input type="email" placeholder="you@example.com" value={email}
              onChange={e => setEmail(e.target.value)} required />
          </label>
          <label className="field"><span>Password</span>
            <input type="password" placeholder="Enter your password" value={password}
              onChange={e => setPassword(e.target.value)} required />
          </label>
          {error && <p className="form-message error-message">{error}</p>}
          <button className="primary-button auth-submit" disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="auth-switch">Don't have an account? <Link to="/register">Sign up</Link></p>
        <p className="demo-hint">Demo: demo@sweety.test / Demo@123</p>
      </section>
    </main>
  );
}
