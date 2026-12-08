import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import API from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await API.post("/auth/register", { name, email, password });
      setSuccess("Account created successfully. Redirecting to login...");
      window.setTimeout(() => navigate("/"), 900);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand"><HeartPulse size={22} /><span>Sweety</span></div>
        <p className="section-kicker">START YOUR HEALTH JOURNAL</p>
        <h1>Create your account</h1>
        <p className="auth-subtitle">Keep your glucose readings organized in one place.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="field"><span>Full name</span>
            <input type="text" placeholder="Your name" value={name}
              onChange={e => setName(e.target.value)} required />
          </label>
          <label className="field"><span>Email address</span>
            <input type="email" placeholder="you@example.com" value={email}
              onChange={e => setEmail(e.target.value)} required />
          </label>
          <label className="field"><span>Password</span>
            <input type="password" minLength={6} placeholder="At least 6 characters" value={password}
              onChange={e => setPassword(e.target.value)} required />
          </label>
          {error && <p className="form-message error-message">{error}</p>}
          {success && <p className="form-message success-message">{success}</p>}
          <button className="primary-button auth-submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="auth-switch">Already registered? <Link to="/">Log in</Link></p>
      </section>
    </main>
  );
}
