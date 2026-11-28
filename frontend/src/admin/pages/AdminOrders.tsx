
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Eye,
  X,
  Package,
  ShoppingBag,
  IndianRupee,
  CalendarDays,
} from "lucide-react";

import {
  getOrders,
  updateOrderStatus,
  subscribeToOrders,
  type CustomerOrder,
  type OrderStatus,
} from "../../utils/orders";

const statuses: OrderStatus[] = [
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

export default function AdminOrders() {
  const [orders, setOrders] = useState<CustomerOrder[]>(getOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] =
    useState<CustomerOrder | null>(null);

  useEffect(() => {
    return subscribeToOrders(() => {
      setOrders(getOrders());

      setSelectedOrder((current) => {
        if (!current) return null;

        return getOrders().find(
          (order) => order.id === current.id
        ) ?? null;
      });
    });
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const handleStatusChange = (
    orderId: string,
    status: OrderStatus
  ) => {
    const updated = updateOrderStatus(orderId, status);

    if (updated) {
      setOrders(getOrders());

      setSelectedOrder(
        getOrders().find((order) => order.id === orderId) ?? null
      );
    }
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="admin-orders-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">SALES MANAGEMENT</span>
          <h1>Orders</h1>
          <p>View customer purchases and manage order progress.</p>
        </div>
      </div>

      <section className="admin-order-stats">
        <article className="admin-panel">
          <ShoppingBag size={21} />
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </article>

        <article className="admin-panel">
          <IndianRupee size={21} />
          <span>Recorded Revenue</span>
          <strong>₹{totalRevenue.toLocaleString("en-IN")}</strong>
        </article>

        <article className="admin-panel">
          <Package size={21} />
          <span>Pending Orders</span>
          <strong>
            {orders.filter(
              (order) =>
                order.status === "Confirmed" ||
                order.status === "Processing"
            ).length}
          </strong>
        </article>
      </section>

      <section className="admin-panel admin-order-management">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-eyebrow">CUSTOMER PURCHASES</span>
            <h2>All Orders</h2>
          </div>

          <span className="admin-order-count">
            {filteredOrders.length} results
          </span>
        </div>

        <div className="admin-order-toolbar">
          <div className="admin-product-search">
            <Search size={18} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search order ID, customer or email..."
              aria-label="Search orders"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by order status"
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option value={status} key={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="admin-no-orders">
            <ShoppingBag size={35} />
            <h3>No orders found</h3>
            <p>Customer orders will appear here after checkout.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-orders-table">
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>DATE</th>
                  <th>ITEMS</th>
                  <th>TOTAL</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td><strong>{order.id}</strong></td>
                    <td>
                      <strong>{order.customerName}</strong>
                      <br />
                      <span>{order.email}</span>
                    </td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>
                      {order.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0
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
                    <td>
                      <button
                        className="admin-view-order"
                        onClick={() => setSelectedOrder(order)}
                        aria-label={`View order ${order.id}`}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedOrder && (
        <div className="admin-modal-backdrop">
          <section
            className="admin-order-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-order-modal-title"
          >
            <div className="admin-modal-heading">
              <div>
                <span className="admin-eyebrow">ORDER DETAILS</span>
                <h2 id="admin-order-modal-title">
                  {selectedOrder.id}
                </h2>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-order-customer">
              <h3>Customer Information</h3>
              <p>{selectedOrder.customerName}</p>
              <p>{selectedOrder.email}</p>
              <p>{selectedOrder.address.phone}</p>
            </div>

            <div className="admin-order-customer">
              <h3>Delivery Address</h3>
              <p>{selectedOrder.address.address}</p>
              {selectedOrder.address.landmark && (
                <p>{selectedOrder.address.landmark}</p>
              )}
              <p>
                {selectedOrder.address.city},{" "}
                {selectedOrder.address.state} -{" "}
                {selectedOrder.address.pincode}
              </p>
            </div>

            <div className="admin-order-customer">
              <h3>Products Ordered</h3>

              {selectedOrder.items.map((item) => (
                <div className="admin-order-product" key={item.product.id}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                  />

                  <div>
                    <strong>{item.product.name}</strong>
                    <span>
                      Quantity: {item.quantity}
                    </span>
                  </div>

                  <strong>
                    ₹{(
                      item.product.price * item.quantity
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>

            <div className="admin-order-payment">
              <div>
                <span>Subtotal</span>
                <strong>
                  ₹{selectedOrder.subtotal.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Delivery</span>
                <strong>
                  ₹{selectedOrder.deliveryCharge.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Total</span>
                <strong>
                  ₹{selectedOrder.total.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <div className="admin-order-status-control">
              <label htmlFor="admin-order-status">
                Update Order Status
              </label>

              <select
                id="admin-order-status"
                value={selectedOrder.status}
                onChange={(event) =>
                  handleStatusChange(
                    selectedOrder.id,
                    event.target.value as OrderStatus
                  )
                }
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-order-date">
              <CalendarDays size={16} />
              Placed on {formatDate(selectedOrder.createdAt)}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
