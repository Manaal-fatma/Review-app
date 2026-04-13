import StarRating from "./StarRating";

export default function ProductCard({ product, onClick }) {
  const avg =
    product.reviews && product.reviews.length > 0
      ? (
          product.reviews.reduce((sum, r) => sum + r.rating, 0) /
          product.reviews.length
        ).toFixed(1)
      : null;

  return (
    <div
      onClick={() => onClick(product)}
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.07)";
      }}
    >
      <div
        style={{
          width: "100%",
          height: "180px",
          background: "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "3.5rem",
        }}
      >
        {product.emoji || "📦"}
      </div>

      <div style={{ padding: "16px" }}>
        <p
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: "4px",
          }}
        >
          {product.category}
        </p>
        <h3
          style={{
            fontSize: "1rem",
            fontWeight: 700,
            color: "#111827",
            marginBottom: "8px",
          }}
        >
          {product.name}
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          {avg ? (
            <>
              <StarRating rating={Math.round(avg)} readOnly size="sm" />
              <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                {avg} ({product.reviews.length} reviews)
              </span>
            </>
          ) : (
            <span style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
              No reviews yet
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{ fontSize: "1.2rem", fontWeight: 800, color: "#111827" }}
          >
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              background: "#ecfdf5",
              color: "#059669",
              padding: "3px 10px",
              borderRadius: "999px",
              fontWeight: 600,
            }}
          >
            In Stock
          </span>
        </div>
      </div>
    </div>
  );
}