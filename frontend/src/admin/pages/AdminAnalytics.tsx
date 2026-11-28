
import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  IndianRupee,
  ShoppingBag,
  Package,
  TrendingUp,
  CalendarDays,
} from "lucide-react";

import {
  getOrders,
  subscribeToOrders,
  type CustomerOrder,
} from "../../utils/orders";

import "./AdminAnalytics.css";

const orderStatuses = [
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

function formatCurrency(value: number) {
  return `₹${value.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;
}

function formatMonth(key: string) {
  const [year, month] = key.split("-").map(Number);

  return new Date(year, month - 1, 1).toLocaleDateString(
    "en-IN",
    {
      month: "short",
      year: "2-digit",
    }
  );
}

export default function AdminAnalytics() {
  const [orders, setOrders] = useState<CustomerOrder[]>(() =>
    getOrders()
  );

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    return subscribeToOrders(() => {
      setOrders(getOrders());
    });
  }, []);

  const filteredOrders = useMemo(() => {
    const start = fromDate
      ? new Date(`${fromDate}T00:00:00`).getTime()
      : null;

    const end = toDate
      ? new Date(`${toDate}T23:59:59.999`).getTime()
      : null;

    return orders.filter((order) => {
      const orderTime = new Date(order.createdAt).getTime();

      if (!Number.isFinite(orderTime)) return false;
      if (start !== null && orderTime < start) return false;
      if (end !== null && orderTime > end) return false;

      return true;
    });
  }, [orders, fromDate, toDate]);

  const analytics = useMemo(() => {
    const activeOrders = filteredOrders.filter(
      (order) => order.status !== "Cancelled"
    );

    const revenue = activeOrders.reduce(
      (sum, order) => sum + order.total,
      0
    );

    const unitsSold = activeOrders.reduce(
      (sum, order) =>
        sum +
        order.items.reduce(
          (itemSum, item) => itemSum + item.quantity,
          0
        ),
      0
    );

    const averageOrderValue =
      activeOrders.length > 0
        ? revenue / activeOrders.length
        : 0;

    // Monthly revenue
    const monthlyMap = new Map<
      string,
      { revenue: number; orders: number }
    >();

    activeOrders.forEach((order) => {
      const key = getMonthKey(new Date(order.createdAt));
      const current = monthlyMap.get(key) ?? {
        revenue: 0,
        orders: 0,
      };

      current.revenue += order.total;
      current.orders += 1;

      monthlyMap.set(key, current);
    });

    const monthlySales = Array.from(monthlyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, values]) => ({
        month,
        label: formatMonth(month),
        ...values,
      }));

    // Best-selling products
    const productMap = new Map<
      number,
      {
        id: number;
        name: string;
        image: string;
        quantity: number;
        revenue: number;
      }
    >();

    activeOrders.forEach((order) => {
      order.items.forEach((item) => {
        const product = item.product;
        const existing = productMap.get(product.id);

        const quantity = item.quantity;
        const itemRevenue = product.price * quantity;

        if (existing) {
          existing.quantity += quantity;
          existing.revenue += itemRevenue;
        } else {
          productMap.set(product.id, {
            id: product.id,
            name: product.name,
            image: product.image,
            quantity,
            revenue: itemRevenue,
          });
        }
      });
    });

    const bestSellingProducts = Array.from(
      productMap.values()
    )
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // Category-wise sales
    const categoryMap = new Map<
      string,
      { quantity: number; revenue: number }
    >();

    activeOrders.forEach((order) => {
      order.items.forEach((item) => {
        const category = item.product.category || "Other";
        const existing = categoryMap.get(category) ?? {
          quantity: 0,
          revenue: 0,
        };

        existing.quantity += item.quantity;
        existing.revenue +=
          item.product.price * item.quantity;

        categoryMap.set(category, existing);
      });
    });

    const categories = Array.from(categoryMap.entries())
      .map(([name, values]) => ({
        name,
        ...values,
      }))
      .sort((a, b) => b.revenue - a.revenue);

    // Order status distribution
    const statusCounts = orderStatuses.map((status) => ({
      status,
      count: filteredOrders.filter(
        (order) => order.status === status
      ).length,
    }));

    return {
      revenue,
      unitsSold,
      averageOrderValue,
      totalOrders: filteredOrders.length,
      activeOrders: activeOrders.length,
      cancelledOrders: filteredOrders.filter(
        (order) => order.status === "Cancelled"
      ).length,
      monthlySales,
      bestSellingProducts,
      categories,
      statusCounts,
    };
  }, [filteredOrders]);

  const maxMonthlyRevenue = Math.max(
    ...analytics.monthlySales.map((item) => item.revenue),
    1
  );

  const maxCategoryRevenue = Math.max(
    ...analytics.categories.map((item) => item.revenue),
    1
  );

  const maxProductQuantity = Math.max(
    ...analytics.bestSellingProducts.map(
      (item) => item.quantity
    ),
    1
  );

  const clearFilters = () => {
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="admin-analytics-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">
            BUSINESS PERFORMANCE
          </span>
          <h1>Analytics & Reports</h1>
          <p>
            Monitor your store sales, orders and product performance.
          </p>
        </div>

        <div className="admin-analytics-date-label">
          <CalendarDays size={17} />
          Sales Analytics
        </div>
      </div>

      {/* Date Filters */}
      <section className="admin-analytics-filters">
        <div className="admin-analytics-filter-field">
          <label htmlFor="analytics-from">From Date</label>
          <input
            id="analytics-from"
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>

        <div className="admin-analytics-filter-field">
          <label htmlFor="analytics-to">To Date</label>
          <input
            id="analytics-to"
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="admin-analytics-reset"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </section>

      {/* Statistics */}
      <section className="admin-analytics-stats">
        <article className="admin-analytics-stat">
          <div className="admin-analytics-stat-icon">
            <IndianRupee size={21} />
          </div>
          <span>Recorded Revenue</span>
          <h2>{formatCurrency(analytics.revenue)}</h2>
          <p>Excluding cancelled orders</p>
        </article>

        <article className="admin-analytics-stat">
          <div className="admin-analytics-stat-icon">
            <ShoppingBag size={21} />
          </div>
          <span>Total Orders</span>
          <h2>{analytics.totalOrders}</h2>
          <p>{analytics.cancelledOrders} cancelled orders</p>
        </article>

        <article className="admin-analytics-stat">
          <div className="admin-analytics-stat-icon">
            <Package size={21} />
          </div>
          <span>Units Sold</span>
          <h2>{analytics.unitsSold}</h2>
          <p>Across non-cancelled orders</p>
        </article>

        <article className="admin-analytics-stat">
          <div className="admin-analytics-stat-icon">
            <TrendingUp size={21} />
          </div>
          <span>Average Order Value</span>
          <h2>
            {formatCurrency(analytics.averageOrderValue)}
          </h2>
          <p>Per non-cancelled order</p>
        </article>
      </section>

      {/* Monthly Sales Chart */}
      <section className="admin-analytics-panel">
        <div className="admin-analytics-panel-heading">
          <div>
            <span className="admin-eyebrow">
              REVENUE PERFORMANCE
            </span>
            <h2>Monthly Sales</h2>
          </div>
          <BarChart3 size={23} />
        </div>

        {analytics.monthlySales.length === 0 ? (
          <div className="admin-analytics-empty">
            No sales data available for this date range.
          </div>
        ) : (
          <div className="admin-sales-chart">
            {analytics.monthlySales.map((item) => {
              const height = Math.max(
                (item.revenue / maxMonthlyRevenue) * 100,
                3
              );

              return (
                <div className="admin-sales-chart-column" key={item.month}>
                  <div className="admin-sales-chart-value">
                    {formatCurrency(item.revenue)}
                  </div>

                  <div className="admin-sales-chart-track">
                    <div
                      className="admin-sales-chart-bar"
                      style={{ height: `${height}%` }}
                      title={`${item.label}: ${formatCurrency(item.revenue)}`}
                    />
                  </div>

                  <span>{item.label}</span>
                  <small>{item.orders} orders</small>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Product and Category Reports */}
      <section className="admin-analytics-two-column">
        <article className="admin-analytics-panel">
          <div className="admin-analytics-panel-heading">
            <div>
              <span className="admin-eyebrow">
                PRODUCT PERFORMANCE
              </span>
              <h2>Best-Selling Products</h2>
            </div>
            <Package size={22} />
          </div>

          {analytics.bestSellingProducts.length === 0 ? (
            <div className="admin-analytics-empty">
              No product sales available.
            </div>
          ) : (
            <div className="admin-best-products">
              {analytics.bestSellingProducts.map(
                (product, index) => (
                  <div
                    className="admin-best-product"
                    key={product.id}
                  >
                    <span className="admin-product-rank">
                      {index + 1}
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div className="admin-best-product-info">
                      <strong>{product.name}</strong>
                      <span>
                        {product.quantity} units sold
                      </span>
                      <div className="admin-product-progress">
                        <div
                          style={{
                            width: `${
                              (product.quantity /
                                maxProductQuantity) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <strong className="admin-best-product-revenue">
                      {formatCurrency(product.revenue)}
                    </strong>
                  </div>
                )
              )}
            </div>
          )}
        </article>

        <article className="admin-analytics-panel">
          <div className="admin-analytics-panel-heading">
            <div>
              <span className="admin-eyebrow">
                CATEGORY PERFORMANCE
              </span>
              <h2>Sales by Category</h2>
            </div>
            <ShoppingBag size={22} />
          </div>

          {analytics.categories.length === 0 ? (
            <div className="admin-analytics-empty">
              No category sales available.
            </div>
          ) : (
            <div className="admin-category-list">
              {analytics.categories.map((category) => (
                <div
                  className="admin-category-item"
                  key={category.name}
                >
                  <div className="admin-category-info">
                    <strong>{category.name}</strong>
                    <span>
                      {category.quantity} units ·{" "}
                      {formatCurrency(category.revenue)}
                    </span>
                  </div>

                  <div className="admin-category-track">
                    <div
                      style={{
                        width: `${
                          (category.revenue /
                            maxCategoryRevenue) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>

      {/* Order Status */}
      <section className="admin-analytics-panel admin-analytics-status-panel">
        <div className="admin-analytics-panel-heading">
          <div>
            <span className="admin-eyebrow">
              ORDER MANAGEMENT
            </span>
            <h2>Order Status Breakdown</h2>
          </div>
          <ShoppingBag size={22} />
        </div>

        <div className="admin-analytics-status-grid">
          {analytics.statusCounts.map((item) => (
            <div
              className="admin-analytics-status-item"
              key={item.status}
            >
              <span>{item.status}</span>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </section>

      <p className="admin-analytics-disclaimer">
        Reports are calculated from locally stored demo orders.
        Revenue represents recorded order value, not verified payments.
      </p>
    </div>
  );
}
