import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getReviewsByProductId, addReview } from "../services/reviewService";
import StarRating from "../components/StarRating";

function ProductDetails() {
  const { id } = useParams();
  const productId = Number(id);

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const data = await getReviewsByProductId(productId);

        if (Array.isArray(data)) {
          setReviews(data);
        } else {
          console.error("API did not return array:", data);
          setReviews([]);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setReviews([]);
        setLoading(false);
      }
    }

    fetchReviews();
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addReview(productId, { rating, comment });

    const updatedReviews = await getReviewsByProductId(productId);
    setReviews(updatedReviews);

    setComment("");
    setRating(5);
  };

  return (
    <div>
      <h2>Product Reviews</h2>

      <h3 style={{ marginTop: "24px" }}>Customer Reviews</h3>

      {loading && <p>Loading reviews...</p>}

      {!loading && reviews.length === 0 && (
        <p style={{ color: "#777" }}>No reviews yet.</p>
      )}

      {reviews.map((review) => (
        <div key={review.reviewId} className="card">
          <StarRating rating={review.rating} />
          <p>{review.comment}</p>
        </div>
      ))}

      <h3 style={{ marginTop: "32px" }}>Add Your Review</h3>

      <form onSubmit={handleSubmit} className="card">
        <div>
          <label>Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: "12px" }}>
          <label>Comment</label>
          <textarea
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "16px" }}>
          <button type="submit">Submit Review</button>
        </div>
      </form>
    </div>
  );
}

export default ProductDetails;
