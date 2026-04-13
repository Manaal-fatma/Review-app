import { useState } from "react";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async () => {
    if (!form.username || !form.password)
      return setError("Please enter both username and password.");

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        onLogin(data.user); // pass user info up to App.jsx
      } else {
        setError(data.error || "Invalid credentials.");
      }
    } catch {
      setError("Cannot connect to server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Allow Enter key to submit
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #06b6d4 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "44px 40px",
          width: "100%",
          maxWidth: "420px",
          boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              background: "#3b82f6",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.6rem",
              margin: "0 auto 16px",
            }}
          >
            ⭐
          </div>
          <h1
            style={{
              fontSize: "1.6rem",
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.02em",
              marginBottom: "6px",
            }}
          >
            ReviewHub
          </h1>
          <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>
            Sign in to continue
          </p>
        </div>

        {/* Username */}
        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter your username"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            autoComplete="username"
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: "24px" }}>
          <label style={labelStyle}>Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter your password"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            autoComplete="current-password"
          />
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              background: "#fef2f2",
              color: "#dc2626",
              border: "1px solid #fecaca",
              borderRadius: "8px",
              padding: "10px 14px",
              fontSize: "0.85rem",
              marginBottom: "16px",
            }}
          >
            ⚠ {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            background: loading ? "#93c5fd" : "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            fontSize: "1rem",
            fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background 0.2s ease",
            marginBottom: "20px",
          }}
          onMouseEnter={(e) => {
            if (!loading) e.target.style.background = "#2563eb";
          }}
          onMouseLeave={(e) => {
            if (!loading) e.target.style.background = "#3b82f6";
          }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>

        {/* Hint */}
        <div
          style={{
            background: "#f0f9ff",
            border: "1px solid #bae6fd",
            borderRadius: "10px",
            padding: "12px 16px",
            fontSize: "0.8rem",
            color: "#0369a1",
            lineHeight: 1.7,
          }}
        >
          <strong>Demo credentials:</strong><br />
          👤 <code>admin</code> / 🔑 <code>admin123</code><br />
          👤 <code>user</code> / 🔑 <code>user123</code>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "0.8rem",
  fontWeight: 700,
  color: "#374151",
  marginBottom: "6px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  fontSize: "0.95rem",
  color: "#111827",
  background: "#f9fafb",
  outline: "none",
  transition: "border-color 0.2s ease",
  boxSizing: "border-box",
  fontFamily: "inherit",
};
