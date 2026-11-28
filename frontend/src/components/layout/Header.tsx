
import { useEffect, useState, type FormEvent } from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Check,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { getCurrentUser } from "../../utils/auth";

import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bagAdded, setBagAdded] = useState(false);

  const currentUser = getCurrentUser();
  const navigate = useNavigate();

  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  const wishlistCount = useAppSelector(
    (state) => state.wishlist.items.length
  );

  const links = [
    { label: "Home", href: "/" },
    { label: "Living Room", href: "/shop/living-room" },
    { label: "Bedroom", href: "/shop/bedroom" },
    { label: "Dining", href: "/shop/dining" },
    { label: "Decor", href: "/shop/decor" },
    { label: "All Collections", href: "/shop" },
    { label: "About Us", href: "/#about" },
  ];

  useEffect(() => {
    let timeoutId: number;

    const handleItemAdded = () => {
      setBagAdded(true);

      window.clearTimeout(timeoutId);

      timeoutId = window.setTimeout(() => {
        setBagAdded(false);
      }, 1500);
    };

    window.addEventListener("furniai-item-added", handleItemAdded);

    return () => {
      window.removeEventListener("furniai-item-added", handleItemAdded);
      window.clearTimeout(timeoutId);
    };
  }, []);

  // Handle furniture search
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/shop?search=${encodeURIComponent(query)}`);

    setSearchOpen(false);
    setSearchQuery("");
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* Brand Logo */}
        <Link to="/" className="brand-logo">
          FURNI<span>AI.</span>
          <small>INTELLIGENT LIVING</small>
        </Link>

        {/* Main Navigation */}
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="header-actions">

          <button
            type="button"
            aria-label="Open search"
            onClick={() => setSearchOpen((previous) => !previous)}
          >
            {searchOpen ? <X size={21} /> : <Search size={21} />}
          </button>

          <Link
            to={currentUser ? "/account" : "/login"}
            aria-label={currentUser ? "My Account" : "Login"}
          >
            <UserRound size={21} />
          </Link>

          <Link
            to="/wishlist"
            className="header-icon-link"
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <Heart size={21} />

            {wishlistCount > 0 && (
              <span className="header-count">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className={`header-icon-link cart-button ${bagAdded ? "bag-added" : ""}`}
            aria-label={
              bagAdded
                ? `Product added to bag, ${cartCount} items`
                : `Shopping bag, ${cartCount} items`
            }
          >
            {bagAdded ? (
              <Check size={21} />
            ) : (
              <ShoppingBag size={21} />
            )}

            {cartCount > 0 && (
              <span className="header-count">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <form
          className="header-search-form"
          onSubmit={handleSearch}
        >
          <Search size={20} />

          <input
            type="search"
            placeholder="Search sofas, beds, tables, chairs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            aria-label="Search furniture products"
          />

          <button type="submit" disabled={!searchQuery.trim()}>
            Search
          </button>
        </form>
      )}
    </header>
  );
}
