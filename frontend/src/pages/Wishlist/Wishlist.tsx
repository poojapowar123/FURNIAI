
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleWishlist } from "../../store/wishlist/wishlistSlice";
import { addToCart } from "../../store/cart/cartSlice";

import "./Wishlist.css";

export default function Wishlist() {
  const dispatch = useAppDispatch();

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.items
  );

  const handleAddToCart = (product: (typeof wishlistItems)[number]) => {
    dispatch(addToCart(product));
    dispatch(toggleWishlist(product));
  };

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="wishlist-page">
        <div className="wishlist-container">

          <div className="wishlist-heading">
            <span className="eyebrow">YOUR PERSONAL COLLECTION</span>

            <h1>
              My <em>Wishlist</em>
            </h1>

            <p>
              Keep the pieces you love close until you're ready to make them yours.
            </p>
          </div>

          <div className="wishlist-topbar">
            <Link to="/shop" className="wishlist-back-link">
              Explore More <ArrowRight size={16} />
            </Link>

            <span>
              {wishlistItems.length} saved {wishlistItems.length === 1 ? "item" : "items"}
            </span>
          </div>

          {wishlistItems.length === 0 ? (
            <div className="wishlist-empty">
              <Heart size={48} strokeWidth={1.2} />

              <h2>Your wishlist is empty</h2>

              <p>
                Save your favourite furniture pieces and find them here whenever you return.
              </p>

              <Link to="/shop" className="wishlist-shop-btn">
                Discover Furniture
              </Link>
            </div>
          ) : (
            <div className="wishlist-grid">
              {wishlistItems.map((product) => (
                <article
                  className="wishlist-card"
                  key={product.id}
                >
                  <div className="wishlist-image-wrapper">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                    </Link>

                    {product.badge && (
                      <span className="wishlist-badge">
                        {product.badge}
                      </span>
                    )}

                    <button
                      className="wishlist-remove-icon"
                      onClick={() => dispatch(toggleWishlist(product))}
                      aria-label={`Remove ${product.name} from wishlist`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="wishlist-card-info">
                    <span>{product.category}</span>

                    <Link to={`/product/${product.id}`}>
                      <h3>{product.name}</h3>
                    </Link>

                    <p className="wishlist-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <button
                      className="wishlist-add-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag size={16} />
                      Add to Bag
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
