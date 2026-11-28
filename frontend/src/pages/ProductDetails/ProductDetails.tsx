
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Check } from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import useProducts from "../../hooks/useProducts";

import { useAppDispatch } from "../../store/hooks";
import { addToCart } from "../../store/cart/cartSlice";

import ProductReviews from "../../components/product/ProductReviews";

import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const products = useProducts();
  const product = products.find(
    (item) => item.id === Number(id)
  );
  const [added, setAdded] = useState(false);
  const dispatch = useAppDispatch();

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/shop">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="shop-page">
      <AnnouncementBar />
      <Header />

      <main className="product-details-container">
        <Link to="/shop" className="product-back-link">
          <ArrowLeft size={16} />
          Back to Collection
        </Link>

        <div className="product-details-grid">
          <div className="product-details-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="product-details-info">
            <span className="shop-eyebrow">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="product-details-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="product-details-description">
              {product.description}
            </p>

            <div className="product-specifications">
              <div>
                <span>Material</span>
                <strong>{product.material}</strong>
              </div>

              <div>
                <span>Colour</span>
                <strong>{product.color}</strong>
              </div>

              <div>
                <span>Dimensions</span>
                <strong>{product.dimensions}</strong>
              </div>
            </div>

            <button
              className="product-add-button"
              onClick={handleAddToCart}
            >
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
              {added ? "Added to Bag" : "Add to Bag"}
            </button>

            {added && (
              <p className="product-added-message" role="status">
                Product added to your bag.
              </p>
            )}
          </div>
        </div>
        <ProductReviews productId={product.id} />
      </main>



      <Footer />
    </div>
  );
}
