const API_BASE_URL = "https://02m21om5uc.execute-api.us-east-1.amazonaws.com/prod";

export const getReviewsByProductId = async (productId) => {
  const response = await fetch(
    `${API_BASE_URL}/reviews?productId=${productId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch reviews");
  }

  return await response.json();
};

export const addReview = async (productId, review) => {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId,
      rating: review.rating,
      comment: review.comment,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to add review");
  }

  return await response.json();
};
