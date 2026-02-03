function StarRating({ rating }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            color: star <= rating ? "#38bdf8" : "#334155",
            fontSize: "18px",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;
