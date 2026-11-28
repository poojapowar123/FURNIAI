
import { Link, Navigate } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { getCurrentUser } from "../../utils/auth";
import { getCustomerOrders } from "../../utils/orders";

import "./Orders.css";

export default function Orders() {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const orders = getCustomerOrders(user.email);

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="orders-page">
        <div className="orders-container">
          <div className="orders-page-heading">
            <span>YOUR FURNIAI ACCOUNT</span>
            <h1>My <em>Orders</em></h1>
            <p>View your purchases and follow your order progress.</p>
          </div>

          <div className="orders-top-bar">
            <div>
              <h2>Order History</h2>
              <span>{orders.length} order(s)</span>
            </div>

            <Link to="/shop" className="orders-shop-link">
              Continue Shopping <ArrowRight size={16} />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="orders-empty">
              <div className="orders-empty-icon">
                <ShoppingBag size={32} />
              </div>
              <h2>No orders yet</h2>
              <p>
                Your purchases will appear here after you place an order.
              </p>
              <Link to="/shop" className="orders-primary-btn">
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <article className="order-card" key={order.id}>
                  <div className="order-card-header">
                    <div>
                      <span>ORDER NUMBER</span>
                      <strong>{order.id}</strong>
                    </div>

                    <div className="order-status">
                      <span className="order-status-dot" />
                      {order.status}
                    </div>
                  </div>

                  <div className="order-card-content">
                    <div className="order-products-preview">
                      {order.items.slice(0, 3).map((item, index) => (
                        <img
                          key={`${item.product.id}-${index}`}
                          src={item.product.image}
                          alt={item.product.name}
                          title={item.product.name}
                        />
                      ))}

                      {order.items.length > 3 && (
                        <span className="order-extra-items">
                          +{order.items.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="order-card-info">
                      <span>ORDERED ON</span>
                      <strong>
                        {new Date(order.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </strong>
                    </div>

                    <div className="order-card-info">
                      <span>ITEMS</span>
                      <strong>
                        {order.items.reduce(
                          (total, item) => total + item.quantity,
                          0
                        )}
                      </strong>
                    </div>

                    <div className="order-card-info">
                      <span>ORDER TOTAL</span>
                      <strong>
                        ₹{order.total.toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <Link
                      to={`/orders/${order.id}`}
                      className="order-details-link"
                    >
                      View Details <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <Link to="/account" className="orders-back-link">
            Back to My Account
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
