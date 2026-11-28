import { useState } from "react";
import { Heart, ShoppingBag, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/cart/cartSlice";
import { toggleWishlist } from "../../store/wishlist/wishlistSlice";
import type { Product } from "../../data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);

  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id)
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
      window.dispatchEvent(new Event("furniai-item-added"));
      
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <article className="shop-product-card">
      <div className="shop-product-image">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {product.badge && (
          <span className="shop-product-badge">
            {product.badge}
          </span>
        )}

        <button
          className={`shop-wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={handleWishlist}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
        >
          <Heart
            size={19}
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>

        <button
          className="shop-quick-add"
          onClick={handleAddToCart}
        >
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? "Added to Bag" : "Add to Bag"}
        </button>
      </div>

      <div className="shop-product-info">
        <span className="shop-product-category">
          {product.category}
        </span>

        <div className="shop-product-title-row">
          <Link
            to={`/product/${product.id}`}
            className="shop-product-name"
          >
            {product.name}
          </Link>
          <ArrowUpRight size={17} />
        </div>

        <p className="shop-product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
      </div>
    </article>
  );
}