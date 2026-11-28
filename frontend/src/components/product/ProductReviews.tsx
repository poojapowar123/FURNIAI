
import { useState } from "react";
import { Star } from "lucide-react";
import { getCurrentUser } from "../../utils/auth";
import "./ProductReviews.css";

interface Review {
  id: number;
  productId: number;
  name: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

interface ProductReviewsProps {
  productId: number;
}

const STORAGE_KEY = "furniai-product-reviews";

function getSavedReviews(): Review[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) as Review[] : [];
  } catch {
    return [];
  }
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const user = getCurrentUser();

  const [reviews, setReviews] = useState<Review[]>(() =>
    getSavedReviews().filter((review) => review.productId === productId)
  );

  const [name, setName] = useState(user?.name || "");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newReview: Review = {
      id: Date.now(),
      productId,
      name: name.trim(),
      rating,
      title: title.trim(),
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };

    const allReviews = getSavedReviews();
    const updatedAllReviews = [...allReviews, newReview];

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAllReviews));
      setReviews((previous) => [...previous, newReview]);
      setTitle("");
      setComment("");
      setRating(5);
      setMessage("Thank you! Your review has been submitted.");
    } catch {
      setMessage("Unable to save your review. Please try again.");
    }
  };

  const renderStars = (value: number, interactive = false) => (
    <div className="review-stars">
      {[1, 2, 3, 4, 5].map((star) =>
        interactive ? (
          <button
            key={star}
            type="button"
            className={`review-star-button ${
              star <= value ? "active" : ""
            }`}
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} out of 5 stars`}
            aria-pressed={rating === star}
          >
            <Star size={22} fill={star <= value ? "currentColor" : "none"} />
          </button>
        ) : (
          <Star
            key={star}
            size={17}
            className={star <= value ? "filled-star" : "empty-star"}
            fill={star <= value ? "currentColor" : "none"}
          />
        )
      )}
    </div>
  );

  return (
    <section className="product-reviews-section">
      <div className="reviews-heading">
        <span className="reviews-eyebrow">CUSTOMER FEEDBACK</span>
        <h2>Reviews & <em>Ratings</em></h2>
        <p>Discover what customers think about this piece.</p>
      </div>

      <div className="reviews-summary">
        <div className="average-rating">
          <strong>{averageRating.toFixed(1)}</strong>
          {renderStars(Math.round(averageRating))}
          <span>Based on {reviews.length} reviews</span>
        </div>

        <div className="rating-breakdown">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter(
              (review) => review.rating === star
            ).length;

            const percentage =
              reviews.length > 0 ? (count / reviews.length) * 100 : 0;

            return (
              <div className="rating-row" key={star}>
                <span>{star} star</span>
                <div className="rating-track">
                  <div
                    className="rating-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="reviews-content">
        <div className="review-form-container">
          <h3>Write a Review</h3>
          <p>Share your experience with this product.</p>

          <form onSubmit={handleSubmit} className="review-form">
            <label htmlFor="review-name">Your Name</label>
            <input
              id="review-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              required
              maxLength={60}
            />

            <label>Your Rating</label>
            {renderStars(rating, true)}

            <label htmlFor="review-title">Review Title</label>
            <input
              id="review-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Summarise your experience"
              required
              maxLength={100}
            />

            <label htmlFor="review-comment">Your Review</label>
            <textarea
              id="review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Tell us what you liked about this product..."
              rows={5}
              required
              maxLength={1000}
            />

            <button type="submit" className="submit-review-btn">
              Submit Review
            </button>

            {message && (
              <p className="review-message" role="status">
                {message}
              </p>
            )}
          </form>
        </div>

        <div className="customer-reviews">
          <h3>Customer Reviews ({reviews.length})</h3>

          {reviews.length === 0 ? (
            <div className="no-reviews">
              <Star size={30} />
              <h4>No reviews yet</h4>
              <p>Be the first to share your experience.</p>
            </div>
          ) : (
            [...reviews].reverse().map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card-top">
                  <div>
                    <h4>{review.name}</h4>
                    <span>
                      {new Date(review.createdAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </span>
                  </div>
                  {renderStars(review.rating)}
                </div>

                <h5>{review.title}</h5>
                <p>{review.comment}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
