
import { useState } from "react";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  Store,
  Package,
  ShoppingBag,
  Users,
  BarChart3,
} from "lucide-react";

import {
  Link,
  Navigate,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { getAdmin, logoutAdmin } from "../utils/adminAuth";

export default function AdminLayout() {
  const navigate = useNavigate();
  const admin = getAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-shell">
      {mobileMenuOpen && (
        <button
          className="admin-sidebar-overlay"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${mobileMenuOpen ? "open" : ""}`}>
        <div className="admin-sidebar-brand">
          <Link to="/admin">
            FURNI<span>AI</span>
            <small>ADMIN PANEL</small>
          </Link>

          <button
            className="admin-mobile-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="admin-sidebar-label">MAIN MENU</div>

        <nav className="admin-navigation">
          <NavLink
            to="/admin"
            end
            onClick={() => setMobileMenuOpen(false)}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/products"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Package size={19} />
            Products
          </NavLink>

          <NavLink
            to="/admin/orders"
            onClick={() => setMobileMenuOpen(false)}
          >
            <ShoppingBag size={19} />
            Orders
          </NavLink>

          <NavLink
            to="/admin/customers"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Users size={19} />
            Customers
          </NavLink>

          <NavLink
            to="/admin/analytics"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BarChart3 size={19} />
            Analytics
          </NavLink>

        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-store-link">
            <Store size={18} />
            Visit Store
          </Link>

          <button onClick={handleLogout} className="admin-logout">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-mobile-menu"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>

          <div>
            <span>FURNIAI MANAGEMENT</span>
            <strong>Admin Dashboard</strong>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <span>{admin.name}</span>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
