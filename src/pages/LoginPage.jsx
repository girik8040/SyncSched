import { useState, useRef } from "react";
import { CalendarCheck2, LockKeyhole } from "lucide-react";
import { useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import PrimaryButton from "../components/PrimaryButton";
import "./pages.css";

// Demo users (username-based). Passwords are exactly as requested.
const DEMO_USERS = [
  { username: "Giri", password: "giri123", role: "user" },
  { username: "varun", password: "varun 123", role: "user" },
  { username: "admin", password: "admin123", role: "admin" },
];

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();
  const cardRef = useRef(null);

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function findUser(input) {
    if (!input) return null;
    const raw = input.trim();
    return (
      DEMO_USERS.find(
        (u) => u.username.toLowerCase() === raw.toLowerCase() ||
          `${u.username.toLowerCase()}@example.com` === raw.toLowerCase()
      ) || null
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const usernameInput = form.username?.trim();
    if (!usernameInput || !form.password) {
      setError("Please enter your username and password.");
      setShake(true);
      setTimeout(() => setShake(false), 550);
      return;
    }

    const user = findUser(usernameInput);
    if (!user || user.password !== form.password) {
      setError("Invalid credentials. Try Giri/giri123, varun/varun 123, or admin/admin123.");
      setShake(true);
      setTimeout(() => setShake(false), 550);
      return;
    }

    // success -> animate then navigate
    setLoading(true);
    setSuccess(true);

    // small timeout to show animations (600ms), then persist user and navigate
    setTimeout(() => {
      localStorage.setItem("demoUser", JSON.stringify({ username: user.username, role: user.role }));
      navigate("/dashboard");
    }, 700);
  }

  return (
    <main className="login-page">
      <section className="login-hero">
        <div className="login-brand">
          <CalendarCheck2 size={34} />
          <strong>Bookly</strong>
        </div>
        <div>
          <span className="badge">Service booking made simple</span>
          <h1>Manage every appointment from one place.</h1>
          <p>
            Organize services, staff schedules, customer bookings, and business
            reports through a single dashboard.
          </p>
        </div>
      </section>

      <section className="login-panel">
        <form
          ref={cardRef}
          className={`login-card ${shake ? "shake" : ""} ${success ? "success" : ""}`}
          onSubmit={handleSubmit}
        >
          <div className="login-lock">
            <LockKeyhole size={24} />
          </div>
          <div>
            <h2>Welcome back</h2>
            <p className="muted">Sign in to access your workspace.</p>
          </div>

          {error && <div className="form-error">{error}</div>}

          <FormField
            label="Username or email"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            placeholder="Giri or giri@example.com"
            required
          />

          <FormField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <PrimaryButton type="submit" fullWidth>
            {loading ? "Signing in..." : "Sign in"}
          </PrimaryButton>

          <p className="demo-note">
            Demo users: Giri/giri123 | varun/varun 123 | admin/admin123
          </p>

          {/* confetti particles shown when success */}
          {success && (
            <div className="confetti" aria-hidden>
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i} className={`c piece p${i % 6}`} />
              ))}
            </div>
          )}
        </form>
      </section>
    </main>
  );
}
