import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div style={centerStyle}>
        <div style={spinnerStyle} />
        <p style={{ color: "#6b7280", marginTop: "16px" }}>Loading products…</p>
      </div>
    );

  if (error)
    return (
      <div style={centerStyle}>
        <p style={{ color: "#ef4444", fontWeight: 600 }}>⚠ {error}</p>
        <p style={{ color: "#6b7280", fontSize: "0.85rem" }}>
          Make sure the backend server is running on port 5000.
        </p>
      </div>
    );

  return (
    <div>
      <div style={{ marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            color: "#111827",
            marginBottom: "6px",
          }}
        >
          All Products
        </h1>
        <p style={{ color: "#6b7280" }}>
          {products.length} products available — click one to read reviews
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={onSelectProduct}
          />
        ))}
      </div>
    </div>
  );
}

const centerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "300px",
  gap: "8px",
};

const spinnerStyle = {
  width: "36px",
  height: "36px",
  border: "4px solid #e5e7eb",
  borderTop: "4px solid #3b82f6",
  borderRadius: "50%",
  animation: "spin 0.8s linear infinite",
};