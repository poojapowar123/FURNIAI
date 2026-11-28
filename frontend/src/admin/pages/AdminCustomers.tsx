
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  ShoppingBag,
  IndianRupee,
  X,
  Mail,
  CalendarDays,
  Eye,
} from "lucide-react";

import {
  getDemoCustomers,
  subscribeToCustomers,
  type DemoCustomer,
} from "../../utils/auth";

import {
  getOrders,
  subscribeToOrders,
  type CustomerOrder,
} from "../../utils/orders";

interface CustomerRecord {
  name: string;
  email: string;
  orders: CustomerOrder[];
  totalSpent: number;
  lastOrder: string | null;
}

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<DemoCustomer[]>([]);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRecord | null>(null);

  const refreshData = () => {
    setCustomers(getDemoCustomers());
    setOrders(getOrders());
  };

  useEffect(() => {
    refreshData();

    const unsubscribeCustomers =
      subscribeToCustomers(refreshData);

    const unsubscribeOrders =
      subscribeToOrders(refreshData);

    return () => {
      unsubscribeCustomers();
      unsubscribeOrders();
    };
  }, []);

  const customerRecords = useMemo(() => {
    const customerMap = new Map<string, CustomerRecord>();

    customers.forEach((customer) => {
      customerMap.set(customer.email.toLowerCase(), {
        name: customer.name,
        email: customer.email,
        orders: [],
        totalSpent: 0,
        lastOrder: null,
      });
    });

    orders.forEach((order) => {
      const email = order.email.toLowerCase();

      if (!customerMap.has(email)) {
        customerMap.set(email, {
          name: order.customerName,
          email: order.email,
          orders: [],
          totalSpent: 0,
          lastOrder: null,
        });
      }

      const customer = customerMap.get(email)!;

      customer.orders.push(order);

      if (order.status !== "Cancelled") {
        customer.totalSpent += order.total;
      }

      if (
        !customer.lastOrder ||
        new Date(order.createdAt).getTime() >
          new Date(customer.lastOrder).getTime()
      ) {
        customer.lastOrder = order.createdAt;
      }
    });

    return Array.from(customerMap.values()).sort(
      (a, b) => b.orders.length - a.orders.length
    );
  }, [customers, orders]);

  const filteredCustomers = customerRecords.filter((customer) => {
    const query = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query)
    );
  });

  const totalOrders = orders.length;

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const formatDate = (date: string | null) => {
    if (!date) return "No orders yet";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-customers-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">CUSTOMER MANAGEMENT</span>
          <h1>Customers</h1>
          <p>View your registered customers and their purchase activity.</p>
        </div>
      </div>

      <div className="admin-customer-stats">
        <div className="admin-customer-stat">
          <div className="admin-stat-icon">
            <Users size={21} />
          </div>
          <div>
            <span>Total Customers</span>
            <strong>{customerRecords.length}</strong>
          </div>
        </div>

        <div className="admin-customer-stat">
          <div className="admin-stat-icon">
            <ShoppingBag size={21} />
          </div>
          <div>
            <span>Total Orders</span>
            <strong>{totalOrders}</strong>
          </div>
        </div>

        <div className="admin-customer-stat">
          <div className="admin-stat-icon">
            <IndianRupee size={21} />
          </div>
          <div>
            <span>Recorded Revenue</span>
            <strong>₹{totalRevenue.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>

      <div className="admin-customer-toolbar">
        <div className="admin-customer-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by customer name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{filteredCustomers.length} customers</span>
      </div>

      <div className="admin-customer-table-wrapper">
        <table className="admin-customer-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Orders</th>
              <th>Total Spent</th>
              <th>Last Order</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.email}>
                <td>
                  <div className="admin-customer-name">
                    <div className="admin-customer-avatar">
                      {customer.name.charAt(0).toUpperCase()}
                    </div>
                    <strong>{customer.name}</strong>
                  </div>
                </td>

                <td>{customer.email}</td>

                <td>{customer.orders.length}</td>

                <td>
                  ₹{customer.totalSpent.toLocaleString("en-IN")}
                </td>

                <td>{formatDate(customer.lastOrder)}</td>

                <td>
                  <button
                    className="admin-customer-view-btn"
                    onClick={() => setSelectedCustomer(customer)}
                    aria-label={`View ${customer.name}`}
                  >
                    <Eye size={16} />
                    View
                  </button>
                </td>
              </tr>
            ))}

            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan={6}>
                  <div className="admin-customer-empty">
                    <Users size={35} />
                    <h3>No customers found</h3>
                    <p>
                      {search
                        ? "Try another search term."
                        : "Registered customers will appear here."}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedCustomer && (
        <div
          className="admin-customer-modal-overlay"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="admin-customer-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-customer-modal-header">
              <div>
                <span>CUSTOMER PROFILE</span>
                <h2>{selectedCustomer.name}</h2>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close customer details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-customer-contact">
              <div>
                <Mail size={17} />
                <span>{selectedCustomer.email}</span>
              </div>

              <div>
                <ShoppingBag size={17} />
                <span>
                  {selectedCustomer.orders.length} total orders
                </span>
              </div>
            </div>

            <div className="admin-customer-modal-stats">
              <div>
                <span>Total Spent</span>
                <strong>
                  ₹{selectedCustomer.totalSpent.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Last Order</span>
                <strong>
                  {formatDate(selectedCustomer.lastOrder)}
                </strong>
              </div>
            </div>

            <div className="admin-customer-history">
              <h3>Purchase History</h3>

              {selectedCustomer.orders.length === 0 ? (
                <p className="admin-customer-no-orders">
                  This customer has not placed any orders yet.
                </p>
              ) : (
                selectedCustomer.orders
                  .slice()
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt).getTime() -
                      new Date(a.createdAt).getTime()
                  )
                  .map((order) => (
                    <div
                      className="admin-customer-order"
                      key={order.id}
                    >
                      <div>
                        <strong>{order.id}</strong>
                        <span>
                          <CalendarDays size={13} />
                          {formatDate(order.createdAt)}
                        </span>
                      </div>

                      <div className="admin-customer-order-right">
                        <strong>
                          ₹{order.total.toLocaleString("en-IN")}
                        </strong>
                        <span
                          className={`admin-order-status ${order.status
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
