export default function StarRating({ rating = 0, totalStars = 5 }) {
  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {Array.from({ length: totalStars }, (_, i) => {
        const starValue = i + 1;

        return (
          <span
            key={i}
            style={{
              fontSize: "18px",
              color: starValue <= rating ? "#f5b301" : "#ccc",
            }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
