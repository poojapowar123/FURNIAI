
import { Link, Navigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Package,
  Truck,
  Home,
  Clock,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { getCurrentUser } from "../../utils/auth";
import {
  getCustomerOrders,
  subscribeToOrders,
  type CustomerOrder,
} from "../../utils/orders";

import "./Orders.css";

const statusSteps = [
  { label: "Order Confirmed", icon: CheckCircle2 },
  { label: "Processing", icon: Package },
  { label: "Shipped", icon: Truck },
  { label: "Out for Delivery", icon: Truck },
  { label: "Delivered", icon: Home },
];

const statusIndex: Record<string, number> = {
  Confirmed: 0,
  Processing: 1,
  Shipped: 2,
  "Out for Delivery": 3,
  Delivered: 4,
};

export default function OrderDetails() {
  const { orderId } = useParams();
  const user = getCurrentUser();

  const [orders, setOrders] = useState<CustomerOrder[]>(() =>
    user ? getCustomerOrders(user.email) : []
  );

  useEffect(() => {
    if (!user) return;

    return subscribeToOrders(() => {
      setOrders(getCustomerOrders(user.email));
    });
  }, [user?.email]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Find the order belonging to the currently logged-in customer.
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <>
        <AnnouncementBar />
        <Header />

        <main className="order-not-found">
          <Package size={40} />
          <h1>Order not found</h1>
          <p>
            This order may not exist or may belong to another account.
          </p>
          <Link to="/orders">Return to My Orders</Link>
        </main>

        <Footer />
      </>
    );
  }

  const currentStep = statusIndex[order.status] ?? -1;
  const isCancelled = order.status === "Cancelled";

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="orders-page">
        <div className="orders-container">
          <Link to="/orders" className="order-back-link">
            <ArrowLeft size={16} />
            Back to Orders
          </Link>

          <div className="order-details-heading">
            <div>
              <span>ORDER DETAILS</span>
              <h1>{order.id}</h1>
              <p>
                Placed on{" "}
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <span
              className={`order-status ${
                isCancelled ? "cancelled" : ""
              }`}
            >
              <span className="order-status-dot" />
              {order.status}
            </span>
          </div>

          {!isCancelled && (
            <section className="order-tracking-card">
              <h2>Order Tracking</h2>
              <p>Follow the progress of your purchase.</p>

              <div className="order-timeline">
                {statusSteps.map((step, index) => {
                  const StepIcon = step.icon;
                  const completed = index <= currentStep;

                  return (
                    <div
                      className={`timeline-step ${
                        completed ? "completed" : ""
                      }`}
                      key={step.label}
                    >
                      <div className="timeline-icon">
                        <StepIcon size={18} />
                      </div>

                      <span>{step.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="demo-tracking-note">
                <Clock size={15} />
                Demo tracking: order status is not updated by a delivery
                service.
              </div>
            </section>
          )}

          {isCancelled && (
            <div className="cancelled-order-note">
              This demo order has been marked as cancelled.
            </div>
          )}

          <div className="order-details-grid">
            <section className="order-detail-panel">
              <h2>Items Ordered</h2>

              {order.items.map((item) => (
                <div
                  className="order-detail-product"
                  key={item.product.id}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                  />

                  <div className="order-detail-product-info">
                    <h3>{item.product.name}</h3>
                    <span>Quantity: {item.quantity}</span>

                    <strong>
                      ₹
                      {(
                        item.product.price * item.quantity
                      ).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              ))}
            </section>

            <div className="order-detail-side">
              <section className="order-detail-panel">
                <h2>Delivery Address</h2>

                <div className="order-address">
                  <strong>{order.address.fullName}</strong>
                  <p>{order.address.address}</p>

                  {order.address.landmark && (
                    <p>{order.address.landmark}</p>
                  )}

                  <p>
                    {order.address.city}, {order.address.state} -{" "}
                    {order.address.pincode}
                  </p>

                  <p>Phone: {order.address.phone}</p>
                </div>
              </section>

              <section className="order-detail-panel">
                <h2>Payment Summary</h2>

                <div className="order-summary-row">
                  <span>Subtotal</span>
                  <strong>
                    ₹{order.subtotal.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="order-summary-row">
                  <span>Delivery</span>
                  <strong>
                    {order.deliveryCharge === 0
                      ? "FREE"
                      : `₹${order.deliveryCharge.toLocaleString("en-IN")}`}
                  </strong>
                </div>

                <div className="order-summary-row">
                  <span>Payment Method</span>
                  <strong>{order.paymentMethod}</strong>
                </div>

                <div className="order-summary-total">
                  <span>Total Paid (Demo)</span>
                  <strong>
                    ₹{order.total.toLocaleString("en-IN")}
                  </strong>
                </div>
              </section>
            </div>
          </div>

          <Link to="/shop" className="orders-primary-btn">
            Continue Shopping
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
