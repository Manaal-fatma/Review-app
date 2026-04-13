import { useState } from "react";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null); // null = not logged in
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ── If not logged in, show Login page ──────────────────────────────────────
  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  // ── Main App ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f0" }}>

      {/* ── Navbar ──────────────────────────────────────────────────── */}
      <nav
        style={{
          background: "#fff",
          borderBottom: "1px solid #e5e7eb",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 24px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div
            onClick={() => setSelectedProduct(null)}
            style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                background: "#3b82f6",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.1rem",
              }}
            >
              ⭐
            </div>
            <span style={{ fontWeight: 800, fontSize: "1.15rem", color: "#111827", letterSpacing: "-0.02em" }}>
              ReviewHub
            </span>
          </div>

          {/* Right side: breadcrumb + user + logout */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <span
              onClick={() => setSelectedProduct(null)}
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: selectedProduct ? "#6b7280" : "#3b82f6",
                cursor: "pointer",
              }}
            >
              All Products
            </span>

            {selectedProduct && (
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#3b82f6" }}>
                › {selectedProduct.name}
              </span>
            )}

            {/* User badge */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#3b82f6",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                }}
              >
                {currentUser.username[0].toUpperCase()}
              </div>
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}>
                {currentUser.username}
              </span>
            </div>

            {/* Logout */}
            <button
              onClick={() => {
                setCurrentUser(null);
                setSelectedProduct(null);
              }}
              style={{
                background: "none",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "6px 14px",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "#6b7280",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#fef2f2";
                e.currentTarget.style.color = "#ef4444";
                e.currentTarget.style.borderColor = "#fecaca";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "none";
                e.currentTarget.style.color = "#6b7280";
                e.currentTarget.style.borderColor = "#e5e7eb";
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero Banner (only on home) ───────────────────────────────── */}
      {!selectedProduct && (
        <div
          style={{
            background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #06b6d4 100%)",
            color: "#fff",
            padding: "56px 24px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              opacity: 0.75,
              marginBottom: "12px",
            }}
          >
            Welcome back, {currentUser.username} 👋
          </p>
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: "14px",
              lineHeight: 1.15,
            }}
          >
            Real Reviews. Real People.
          </h1>
          <p style={{ fontSize: "1rem", opacity: 0.85, maxWidth: "460px", margin: "0 auto", lineHeight: 1.6 }}>
            Browse products, read honest reviews, and share your own experience
            to help others make the best buying decisions.
          </p>
        </div>
      )}

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px 80px" }}>
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        ) : (
          <ProductList onSelectProduct={setSelectedProduct} />
        )}
      </main>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid #e5e7eb",
          background: "#fff",
          padding: "24px",
          textAlign: "center",
          color: "#9ca3af",
          fontSize: "0.8rem",
        }}
      >
        <p>ReviewHub © {new Date().getFullYear()} &nbsp;·&nbsp; Built with React + Node.js &nbsp;·&nbsp; Lab Project</p>
      </footer>
    </div>
  );
}
