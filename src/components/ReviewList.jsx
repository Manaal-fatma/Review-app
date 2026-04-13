import StarRating from "./StarRating"  ;

export default function ReviewList({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px",
          background: "#f9fafb",
          borderRadius: "12px",
          border: "2px dashed #e5e7eb",
        }}
      >
        <p style={{ fontSize: "2rem", marginBottom: "8px" }}>💬</p>
        <p style={{ fontWeight: 600, color: "#374151" }}>No reviews yet</p>
        <p style={{ color: "#9ca3af", fontSize: "0.85rem" }}>
          Be the first to review this product!
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {reviews.map((review, index) => (
        <div
          key={review.id || index}
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "10px",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  background: stringToColor(review.author),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  flexShrink: 0,
                }}
              >
                {review.author ? review.author[0].toUpperCase() : "?"}
              </div>
              <div>
                <p
                  style={{
                    fontWeight: 700,
                    color: "#111827",
                    fontSize: "0.9rem",
                  }}
                >
                  {review.author || "Anonymous"}
                </p>
                <p style={{ fontSize: "0.75rem", color: "#9ca3af" }}>
                  {review.date
                    ? new Date(review.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : ""}
                </p>
              </div>
            </div>
            <StarRating rating={review.rating} readOnly size="sm" />
          </div>

          {review.title && (
            <p
              style={{
                fontWeight: 700,
                color: "#1f2937",
                marginBottom: "6px",
                fontSize: "0.95rem",
              }}
            >
              {review.title}
            </p>
          )}

          <p style={{ color: "#4b5563", lineHeight: 1.6, fontSize: "0.9rem" }}>
            {review.comment}
          </p>
        </div>
      ))}
    </div>
  );
}

// Generates a consistent color from a string
function stringToColor(str = "") {
  const colors = [
    "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6",
    "#f59e0b", "#ef4444", "#10b981", "#6366f1",
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}