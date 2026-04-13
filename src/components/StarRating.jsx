import { useState } from "react";

export default function StarRating({ rating, onRate, size = "md", readOnly = false }) {
  const [hovered, setHovered] = useState(0);

  const sizes = { sm: "1rem", md: "1.5rem", lg: "2rem" };
  const starSize = sizes[size] || sizes.md;

  return (
    <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => !readOnly && onRate && onRate(star)}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          style={{
            fontSize: starSize,
            cursor: readOnly ? "default" : "pointer",
            color: star <= (hovered || rating) ? "#f59e0b" : "#d1d5db",
            transition: "color 0.15s ease, transform 0.15s ease",
            transform: !readOnly && star <= hovered ? "scale(1.2)" : "scale(1)",
            display: "inline-block",
            userSelect: "none",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
