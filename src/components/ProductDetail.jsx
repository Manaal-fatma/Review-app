import { useEffect, useState } from "react";
import StarRating from "./StarRating";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

export default function ProductDetail({ product, onBack }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("reviews"); // "reviews" | "write"

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${product.id}/reviews`)
      .then((res) => res.json())
      .then((data) => {
        setReviews(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [product.id]);

  const handleReviewAdded = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
    setActiveTab("reviews");
  };

  const avg =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={onBack}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          background: "none",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "8px 16px",
          cursor: "pointer",
          color: "#374151",
          fontWeight: 600,
          fontSize: "0.85rem",
          marginBottom: "24px",
          transition: "background 0.15s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#f3f4f6")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
      >
        ← Back to Products
      </button>

      {/* Product Header */}
      <div
        style={{
          display: "flex",
          gap: "28px",
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          padding: "28px",
          marginBottom: "32px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            background: "#f3f4f6",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "3.5rem",
            flexShrink: 0,
          }}
        >
          {product.emoji || "📦"}
        </div>

        <div style={{ flex: 1, minWidth: "200px" }}>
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
          <h2
            style={{
              fontSize: "1.6rem",
              fontWeight: 800,
              color: "#111827",
              marginBottom: "8px",
            }}
          >
            {product.name}
          </h2>
          <p
            style={{
              color: "#6b7280",
              lineHeight: 1.6,
              fontSize: "0.9rem",
              marginBottom: "16px",
            }}
          >
            {product.description}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "1.6rem", fontWeight: 800, color: "#111827" }}>
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {avg && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <StarRating rating={Math.round(avg)} readOnly />
                <span style={{ fontWeight: 700, fontSize: "1rem" }}>{avg}</span>
                <span style={{ color: "#9ca3af", fontSize: "0.85rem" }}>
                  ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Rating Breakdown */}
        {reviews.length > 0 && (
          <div style={{ minWidth: "180px" }}>
            {ratingCounts.map(({ star, count }) => (
              <div
                key={star}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "5px",
                }}
              >
                <span style={{ fontSize: "0.8rem", color: "#6b7280", width: "10px" }}>
                  {star}
                </span>
                <span style={{ color: "#f59e0b", fontSize: "0.8rem" }}>★</span>
                <div
                  style={{
                    flex: 1,
                    height: "6px",
                    background: "#f3f4f6",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${reviews.length ? (count / reviews.length) * 100 : 0}%`,
                      height: "100%",
                      background: "#f59e0b",
                      borderRadius: "999px",
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
                <span style={{ fontSize: "0.75rem", color: "#9ca3af", width: "14px" }}>
                  {count}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "24px",
          borderBottom: "2px solid #e5e7eb",
          paddingBottom: "0",
        }}
      >
        {[
          { key: "reviews", label: `Reviews (${reviews.length})` },
          { key: "write", label: "✍ Write a Review" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              background: "none",
              border: "none",
              padding: "10px 20px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.9rem",
              color: activeTab === tab.key ? "#3b82f6" : "#6b7280",
              borderBottom: activeTab === tab.key ? "2px solid #3b82f6" : "2px solid transparent",
              marginBottom: "-2px",
              transition: "color 0.15s ease",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {loading ? (
        <p style={{ color: "#9ca3af", textAlign: "center", padding: "40px" }}>
          Loading reviews…
        </p>
      ) : activeTab === "reviews" ? (
        <ReviewList reviews={reviews} />
      ) : (
        <ReviewForm productId={product.id} onReviewAdded={handleReviewAdded} />
      )}
    </div>
  );
}