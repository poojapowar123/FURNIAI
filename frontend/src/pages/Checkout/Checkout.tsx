
import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, LockKeyhole, ShoppingBag } from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearCart } from "../../store/cart/cartSlice";

import { getCurrentUser } from "../../utils/auth";
import { saveOrder } from "../../utils/orders";

import "./Checkout.css";

export default function Checkout() {
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector((state) => state.cart.items);

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const delivery = subtotal === 0 || subtotal >= 50000 ? 0 : 999;
  const total = subtotal + delivery;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (cartItems.length === 0) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {
      setError("Please log in before placing your order.");
      return;
    }

    try {
      saveOrder({
        customerName: form.fullName,
        email: currentUser.email,
        items: cartItems,
        address: {
          fullName: form.fullName,
          phone: form.phone,
          address: form.address,
          landmark: form.landmark,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
        subtotal,
        deliveryCharge: delivery,
        total,
        paymentMethod: "Cash on Delivery (Demo)",
      });

      dispatch(clearCart());
      setError("");
      setOrderPlaced(true);
    } catch {
      setError("Unable to save your order. Please try again.");
    }
  };

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="checkout-page">
        <div className="checkout-container">

          {orderPlaced ? (
            <section className="checkout-success">
              <CheckCircle2 size={64} strokeWidth={1.3} />

              <span className="eyebrow">THANK YOU FOR CHOOSING FURNIAI</span>

              <h1>Your demo order is confirmed!</h1>

              <p>
                Your checkout experience is working. This is a frontend
                demonstration, so no real order or payment has been processed.
              </p>

              <Link to="/shop" className="checkout-primary-btn">
                Continue Shopping
              </Link>
            </section>
          ) : cartItems.length === 0 ? (
            <section className="checkout-empty">
              <ShoppingBag size={48} />
              <h1>Your shopping bag is empty</h1>
              <p>Add some furniture before proceeding to checkout.</p>
              <Link to="/shop" className="checkout-primary-btn">
                Explore Furniture
              </Link>
            </section>
          ) : (
            <>
              <div className="checkout-heading">
                <span className="eyebrow">THE FINAL STEP</span>
                <h1>Complete Your <em>Order</em></h1>
                <p>Almost there. Tell us where to deliver your furniture.</p>
              </div>

              <div className="checkout-layout">

                <form
                  className="checkout-form"
                  onSubmit={handleSubmit}
                >
                  <section className="checkout-section">
                    <h2>01. Contact Information</h2>

                    <div className="checkout-field">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        id="fullName"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        autoComplete="name"
                      />
                    </div>

                    <div className="checkout-form-grid">
                      <div className="checkout-field">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          autoComplete="email"
                        />
                      </div>

                      <div className="checkout-field">
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile number"
                          pattern="[6-9][0-9]{9}"
                          title="Enter a valid 10-digit Indian mobile number"
                          required
                          autoComplete="tel"
                        />
                      </div>
                    </div>
                  </section>

                  <section className="checkout-section">
                    <h2>02. Delivery Address</h2>

                    <div className="checkout-field">
                      <label htmlFor="address">House / Flat / Street *</label>
                      <textarea
                        id="address"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        placeholder="Enter your complete delivery address"
                        rows={3}
                        required
                        autoComplete="street-address"
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="landmark">Landmark</label>
                      <input
                        id="landmark"
                        name="landmark"
                        value={form.landmark}
                        onChange={handleChange}
                        placeholder="Nearby landmark (optional)"
                      />
                    </div>

                    <div className="checkout-form-grid">
                      <div className="checkout-field">
                        <label htmlFor="city">City *</label>
                        <input
                          id="city"
                          name="city"
                          value={form.city}
                          onChange={handleChange}
                          placeholder="City"
                          required
                          autoComplete="address-level2"
                        />
                      </div>

                      <div className="checkout-field">
                        <label htmlFor="state">State *</label>
                        <input
                          id="state"
                          name="state"
                          value={form.state}
                          onChange={handleChange}
                          placeholder="State"
                          required
                          autoComplete="address-level1"
                        />
                      </div>
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="pincode">PIN Code *</label>
                      <input
                        id="pincode"
                        name="pincode"
                        value={form.pincode}
                        onChange={handleChange}
                        placeholder="6-digit PIN code"
                        inputMode="numeric"
                        pattern="[1-9][0-9]{5}"
                        title="Enter a valid 6-digit Indian PIN code"
                        required
                        autoComplete="postal-code"
                      />
                    </div>
                  </section>

                  <div className="checkout-demo-note">
                    <LockKeyhole size={17} />
                    <p>
                      Demo checkout only. Real payment processing will be
                      integrated after backend development.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="checkout-primary-btn checkout-submit-btn"
                  >
                    {error && (
                      <p className="checkout-error" role="alert">
                        {error}
                      </p>
                    )}
                    Place Demo Order · ₹{total.toLocaleString("en-IN")}
                  </button>
                </form>

                <aside className="checkout-summary">
                  <h2>Your Order</h2>

                  {cartItems.map((item) => (
                    <div className="checkout-product" key={item.product.id}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                      />

                      <div>
                        <h3>{item.product.name}</h3>
                        <p>Quantity: {item.quantity}</p>
                        <strong>
                          ₹{(
                            item.product.price * item.quantity
                          ).toLocaleString("en-IN")}
                        </strong>
                      </div>
                    </div>
                  ))}

                  <div className="checkout-total-row">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="checkout-total-row">
                    <span>Delivery</span>
                    <span>
                      {delivery === 0
                        ? "FREE"
                        : `₹${delivery.toLocaleString("en-IN")}`}
                    </span>
                  </div>

                  <div className="checkout-grand-total">
                    <strong>Total</strong>
                    <strong>₹{total.toLocaleString("en-IN")}</strong>
                  </div>

                  <Link to="/cart" className="checkout-edit-cart">
                    Edit Shopping Bag
                  </Link>
                </aside>

              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
