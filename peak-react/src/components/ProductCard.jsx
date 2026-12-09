import { useState } from "react";

const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export default function ProductCard({ product, onAdd }) {
  const { name, category, price, oldPrice, rating, reviews, image } = product;
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const diskon = Math.round(((oldPrice - price) / oldPrice) * 100);

  const tambah = () => {
    onAdd?.(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="product-card">
      <div className="product-media">
        <span className="product-badge">-{diskon}%</span>

        <button
          type="button"
          className={liked ? "wish-btn liked" : "wish-btn"}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.3 1 4 2.2h4C14.7 6 16 5 18 5c3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21z"
              fill={liked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <img src={image} alt={name} loading="lazy" />
      </div>

      <div className="product-info">
        <span className="product-cat">{category}</span>
        <h3 className="product-name">{name}</h3>

        <div className="product-rating">
          <span className="stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={i < Math.round(rating) ? "on" : ""}>★</span>
            ))}
          </span>
          <span>{rating.toFixed(1)} · {reviews.toLocaleString("id-ID")} reviews</span>
        </div>

        <div className="product-price">
          <strong>{rupiah(price)}</strong>
          <s>{rupiah(oldPrice)}</s>
        </div>

        <div className="product-actions">
          <button type="button" className="pc-btn pc-btn-ghost" onClick={tambah}>
            {added ? "Added ✓" : "Add to cart"}
          </button>
          <button type="button" className="pc-btn pc-btn-solid">Buy now</button>
        </div>
      </div>
    </article>
  );
}