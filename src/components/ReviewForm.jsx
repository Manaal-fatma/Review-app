import { useState } from "react";
import StarRating from "./StarRating";

export default function ReviewForm({ productId, onReviewAdded }) {
  const [form, setForm] = useState({
    author: "",
    title: "",
    comment: "",
    rating: 0,
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.rating) return setError("Please select a star rating.");
    if (!form.author.trim()) return setError("Please enter your name.");
    if (!form.comment.trim()) return setError("Please write a comment.");

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/products/${productId}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, date: new Date().toISOString() }),
        }
      );

      if (!res.ok) throw new Error("Failed to submit review.");

      const newReview = await res.json();
      setSuccess(true);
      setForm({ author: "", title: "", comment: "", rating: 0 });
      onReviewAdded && onReviewAdded(newReview);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "16px",
        padding: "28px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      <h3
        style={{
          fontSize: "1.1rem",
          fontWeight: 800,
          color: "#111827",
          marginBottom: "20px",
        }}
      >
        ✍ Write a Review
      </h3>

      {/* Star Rating */}
      <div style={{ marginBottom: "18px" }}>
        <label style={labelStyle}>Your Rating *</label>
        <StarRating
          rating={form.rating}
          onRate={(val) => setForm((p) => ({ ...p, rating: val }))}
          size="lg"
        />
      </div>

      {/* Name */}
      <div style={{ marginBottom: "14px" }}>
        <label style={labelStyle}>Your Name *</label>
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="e.g. Rahul Sharma"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
        />
      </div>

      {/* Review Title */}
      <div style={{ marginBottom: "14px" }}>
        <label style={labelStyle}>Review Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Great value for money!"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
        />
      </div>

      {/* Comment */}
      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>Your Review *</label>
        <textarea
          name="comment"
          value={form.comment}
          onChange={handleChange}
          placeholder="Share your experience with this product…"
          rows={4}
          style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
        />
      </div>

      {/* Error / Success */}
      {error && (
        <div
          style={{
            background: "#fef2f2",
            color: "#dc2626",
            border: "1px solid #fecaca",
            borderRadius: "8px",
            padding: "10px 14px",
            fontSize: "0.85rem",
            marginBottom: "14px",
          }}
        >
          ⚠ {error}
        </div>
      )}
      {success && (
        <div
          style={{
            background: "#f0fdf4",
            color: "#16a34a",
            border: "1px solid #bbf7d0",
            borderRadius: "8px",
            padding: "10px 14px",
            fontSize: "0.85rem",
            marginBottom: "14px",
          }}
        >
          ✅ Review submitted successfully!
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={submitting}
        style={{
          background: submitting ? "#93c5fd" : "#3b82f6",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          padding: "12px 28px",
          fontSize: "0.95rem",
          fontWeight: 700,
          cursor: submitting ? "not-allowed" : "pointer",
          transition: "background 0.2s ease",
          width: "100%",
        }}
        onMouseEnter={(e) => {
          if (!submitting) e.target.style.background = "#2563eb";
        }}
        onMouseLeave={(e) => {
          if (!submitting) e.target.style.background = "#3b82f6";
        }}
      >
        {submitting ? "Submitting…" : "Submit Review"}
      </button>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "0.8rem",
  fontWeight: 600,
  color: "#374151",
  marginBottom: "6px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  fontSize: "0.9rem",
  color: "#111827",
  background: "#f9fafb",
  outline: "none",
  transition: "border-color 0.2s ease",
  boxSizing: "border-box",
  fontFamily: "inherit",
};