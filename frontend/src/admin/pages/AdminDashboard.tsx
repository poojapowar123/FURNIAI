
import { useEffect, useState } from "react";
import {
  ShoppingBag,
  IndianRupee,
  Users,
  Package,
  ArrowUpRight,
  ClipboardList,
} from "lucide-react";

import {
  getStoredProducts,
  subscribeToProducts,
} from "../../utils/productStorage";

import {
  getOrders,
  subscribeToOrders,
  type CustomerOrder,
} from "../../utils/orders";

import {
  getDemoCustomers,
  subscribeToCustomers,
} from "../../utils/auth";

interface DashboardData {
  orders: CustomerOrder[];
  totalProducts: number;
  totalCustomers: number;
}

function getDashboardData(): DashboardData {
  const orders = getOrders();
  const products = getStoredProducts();
  const registeredCustomers = getDemoCustomers();

  // Include registered customers and customers found in orders.
  const customerEmails = new Set([
    ...registeredCustomers.map((customer) =>
      customer.email.toLowerCase()
    ),
    ...orders.map((order) => order.email.toLowerCase()),
  ]);

  return {
    orders,
    totalProducts: products.length,
    totalCustomers: customerEmails.size,
  };
}

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState<DashboardData>(
    getDashboardData
  );

  // Automatically refresh when products, orders or customers change.
  useEffect(() => {
    const refreshDashboard = () => {
      setDashboard(getDashboardData());
    };

    const unsubscribeOrders = subscribeToOrders(refreshDashboard);
    const unsubscribeProducts = subscribeToProducts(refreshDashboard);
    const unsubscribeCustomers = subscribeToCustomers(refreshDashboard);

    return () => {
      unsubscribeOrders();
      unsubscribeProducts();
      unsubscribeCustomers();
    };
  }, []);

  const { orders, totalProducts, totalCustomers } = dashboard;

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + order.total, 0);

  const activeOrders = orders.filter(
    (order) => order.status !== "Cancelled"
  );

  const totalUnitsSold = activeOrders.reduce(
    (total, order) =>
      total +
      order.items.reduce((count, item) => count + item.quantity, 0),
    0
  );

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      description: "From non-cancelled demo orders",
    },
    {
      title: "Total Orders",
      value: orders.length.toString(),
      icon: ShoppingBag,
      description: "All recorded orders",
    },
    {
      title: "Total Products",
      value: totalProducts.toString(),
      icon: Package,
      description: "Products in catalogue",
    },
    {
      title: "Total Customers",
      value: totalCustomers.toString(),
      icon: Users,
      description: "Registered and ordering customers",
    },
  ];

  // Display newest orders first.
  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 6);

  const orderStatuses = [
    "Confirmed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ] as const;

  return (
    <div className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">STORE OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Welcome to your FurniAI store management panel.</p>
        </div>

        <div className="admin-date">
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      {/* Dashboard Statistics */}
      <section className="admin-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="admin-stat-card" key={stat.title}>
              <div className="admin-stat-top">
                <span>{stat.title}</span>

                <div className="admin-stat-icon">
                  <Icon size={21} />
                </div>
              </div>

              <h2>{stat.value}</h2>
              <p>{stat.description}</p>
            </article>
          );
        })}
      </section>

      {/* Store Overview */}
      <section className="admin-overview-grid">
        <article className="admin-panel admin-quick-panel">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">STORE ACTIVITY</span>
              <h2>Sales Overview</h2>
            </div>

            <ClipboardList size={22} />
          </div>

          <div className="admin-overview-number">
            {totalUnitsSold}
          </div>

          <p>
            Total furniture units sold across non-cancelled orders.
          </p>

          <div className="admin-overview-footer">
            <span>Demo order data</span>
            <ArrowUpRight size={17} />
          </div>
        </article>

        <article className="admin-panel admin-quick-panel">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">ORDER MANAGEMENT</span>
              <h2>Order Status</h2>
            </div>

            <ShoppingBag size={22} />
          </div>

          <div className="admin-status-list">
            {orderStatuses.map((status) => {
              const count = orders.filter(
                (order) => order.status === status
              ).length;

              return (
                <div className="admin-status-row" key={status}>
                  <span>{status}</span>
                  <strong>{count}</strong>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* Recent Orders */}
      <section className="admin-panel admin-recent-orders">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-eyebrow">LATEST ACTIVITY</span>
            <h2>Recent Orders</h2>
          </div>

          <span className="admin-order-count">
            {orders.length} total
          </span>
        </div>

        {recentOrders.length === 0 ? (
          <div className="admin-no-orders">
            <ShoppingBag size={34} />
            <h3>No orders available</h3>
            <p>Customer orders will appear here after checkout.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                    </td>

                    <td>{order.customerName}</td>

                    <td>
                      {new Date(order.createdAt).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹{order.total.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`admin-order-status ${order.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
