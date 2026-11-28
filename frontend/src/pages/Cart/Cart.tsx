
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../../store/cart/cartSlice";

import "./Cart.css";

export default function Cart() {
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  // Free delivery for orders above ₹50,000
  const delivery = subtotal === 0 || subtotal >= 50000 ? 0 : 999;

  const total = subtotal + delivery;

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="cart-page">
        <div className="cart-container">

          <div className="cart-heading">
            <span className="eyebrow">YOUR SELECTION</span>
            <h1>Shopping <em>Bag</em></h1>
            <p>
              Thoughtfully selected pieces for your beautiful space.
            </p>
          </div>

          <Link to="/shop" className="cart-back-link">
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={45} strokeWidth={1.2} />
              <h2>Your bag is waiting</h2>
              <p>
                Discover furniture that makes your space feel special.
              </p>
              <Link to="/shop" className="cart-shop-btn">
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="cart-layout">

              <section className="cart-items-section">
                <div className="cart-items-heading">
                  <h2>Your Items</h2>
                  <span>{cartItems.length} products</span>
                </div>

                {cartItems.map((item) => (
                  <article className="cart-item" key={item.product.id}>

                    <Link to={`/product/${item.product.id}`}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="cart-item-image"
                      />
                    </Link>

                    <div className="cart-item-info">
                      <span>{item.product.category}</span>

                      <Link to={`/product/${item.product.id}`}>
                        <h3>{item.product.name}</h3>
                      </Link>

                      <p>
                        ₹{item.product.price.toLocaleString("en-IN")}
                      </p>

                      <div className="cart-quantity">
                        <button
                          onClick={() =>
                            dispatch(decreaseQuantity(item.product.id))
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            dispatch(increaseQuantity(item.product.id))
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <strong>
                        ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                      </strong>

                      <button
                        className="cart-remove-btn"
                        onClick={() =>
                          dispatch(removeFromCart(item.product.id))
                        }
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 size={17} />
                        Remove
                      </button>
                    </div>

                  </article>
                ))}
              </section>

              <aside className="cart-summary">
                <h2>Order Summary</h2>

                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Delivery</span>
                  <span>
                    {delivery === 0
                      ? "FREE"
                      : `₹${delivery.toLocaleString("en-IN")}`}
                  </span>
                </div>

                <div className="cart-free-delivery">
                  {subtotal >= 50000
                    ? "You have unlocked free delivery!"
                    : `Add ₹${(50000 - subtotal).toLocaleString("en-IN")} more for free delivery.`}
                </div>

                <div className="cart-summary-total">
                  <strong>Total</strong>
                  <strong>₹{total.toLocaleString("en-IN")}</strong>
                </div>

                <Link to="/checkout" className="cart-checkout-btn">
                  Proceed to Checkout
                </Link>

                <p className="cart-secure-note">
                  Secure checkout experience coming soon.
                </p>
              </aside>

            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
