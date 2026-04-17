import { useState } from "react";

export default function StarRating() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(0);

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= (hovered || selected) ? "star active" : "star"}
          onClick={() => setSelected(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
        >
          ★
        </span>
      ))}
      <input type="hidden" name="rating" value={selected} />
    </div>
  );
}
