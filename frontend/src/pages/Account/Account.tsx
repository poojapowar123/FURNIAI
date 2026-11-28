
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  UserRound,
  MapPin,
  Heart,
  Package,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import {
  getCurrentUser,
  logoutUser,
  updateCurrentUser,
} from "../../utils/auth";

import { useAppSelector } from "../../store/hooks";
import "./Account.css";

interface Address {
  id: number;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const ADDRESS_KEY = "furniai-demo-addresses";

function getSavedAddresses(): Address[] {
  try {
    return JSON.parse(localStorage.getItem(ADDRESS_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function Account() {
  const navigate = useNavigate();

  const user = getCurrentUser();

  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  const wishlistCount = useAppSelector(
    (state) => state.wishlist.items.length
  );

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [addresses, setAddresses] = useState<Address[]>(getSavedAddresses);
  const [editingProfile, setEditingProfile] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [addressForm, setAddressForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    localStorage.setItem(ADDRESS_KEY, JSON.stringify(addresses));
  }, [addresses]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleProfileSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      updateCurrentUser(profile.name.trim(), profile.email.trim());
      setEditingProfile(false);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update profile.");
    }
  };

  const handleAddressChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setAddressForm({
      ...addressForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleAddressSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newAddress: Address = {
      id: Date.now(),
      ...addressForm,
    };

    setAddresses((current) => [...current, newAddress]);
    setAddressForm({
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

    setShowAddressForm(false);
    setMessage("Address saved successfully.");
  };

  const handleDeleteAddress = (id: number) => {
    setAddresses((current) => current.filter((address) => address.id !== id));
    setMessage("Address removed.");
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="account-page">
        <div className="account-container">

          <div className="account-heading">
            <span className="eyebrow">YOUR PERSONAL SPACE</span>
            <h1>My <em>Account</em></h1>
            <p>Manage your profile, addresses and shopping preferences.</p>
          </div>

          <div className="account-welcome">
            <div className="account-avatar">
              <UserRound size={28} />
            </div>

            <div>
              <span>Welcome back,</span>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>

            <button onClick={handleLogout} className="account-logout">
              <LogOut size={17} />
              Log Out
            </button>
          </div>

          {message && (
            <p className="account-message" role="status">{message}</p>
          )}

          {error && (
            <p className="account-error" role="alert">{error}</p>
          )}

          <div className="account-shortcuts">
            <Link to="/cart" className="account-shortcut">
              <Package size={22} />
              <span>Shopping Bag</span>
              <strong>{cartCount}</strong>
            </Link>

            <Link to="/wishlist" className="account-shortcut">
              <Heart size={22} />
              <span>Wishlist</span>
              <strong>{wishlistCount}</strong>
            </Link>

            <Link to="/shop" className="account-shortcut">
              <Package size={22} />
              <span>Explore Shop</span>
            </Link>
          </div>

          <div className="account-content">

            <section className="account-card">
              <div className="account-card-heading">
                <div>
                  <span className="eyebrow">PERSONAL DETAILS</span>
                  <h2>Profile Information</h2>
                </div>

                <button
                  className="account-edit-btn"
                  onClick={() => {
                    setEditingProfile(!editingProfile);
                    setProfile({ name: user.name, email: user.email });
                    setError("");
                  }}
                >
                  {editingProfile ? <X size={16} /> : <Pencil size={16} />}
                  {editingProfile ? "Cancel" : "Edit"}
                </button>
              </div>

              {editingProfile ? (
                <form onSubmit={handleProfileSave} className="account-form">
                  <div className="account-field">
                    <label htmlFor="profile-name">Full Name</label>
                    <input
                      id="profile-name"
                      value={profile.name}
                      onChange={(event) =>
                        setProfile({ ...profile, name: event.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label htmlFor="profile-email">Email Address</label>
                    <input
                      id="profile-email"
                      type="email"
                      value={profile.email}
                      onChange={(event) =>
                        setProfile({ ...profile, email: event.target.value })
                      }
                      required
                    />
                  </div>

                  <button type="submit" className="account-primary-btn">
                    Save Changes
                  </button>
                </form>
              ) : (
                <div className="account-profile-details">
                  <div>
                    <span>Full Name</span>
                    <strong>{user.name}</strong>
                  </div>

                  <div>
                    <span>Email Address</span>
                    <strong>{user.email}</strong>
                  </div>
                </div>
              )}
            </section>

            <section className="account-card">
              <div className="account-card-heading">
                <div>
                  <span className="eyebrow">DELIVERY DETAILS</span>
                  <h2>Saved Addresses</h2>
                </div>

                <button
                  className="account-edit-btn"
                  onClick={() => setShowAddressForm(!showAddressForm)}
                >
                  {showAddressForm ? <X size={16} /> : <Plus size={16} />}
                  {showAddressForm ? "Close" : "Add Address"}
                </button>
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddressSubmit} className="account-form">
                  <div className="account-form-grid">
                    <div className="account-field">
                      <label htmlFor="address-name">Full Name</label>
                      <input id="address-name" name="fullName" value={addressForm.fullName} onChange={handleAddressChange} required />
                    </div>

                    <div className="account-field">
                      <label htmlFor="address-phone">Phone Number</label>
                      <input id="address-phone" name="phone" type="tel" value={addressForm.phone} onChange={handleAddressChange} pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" required />
                    </div>
                  </div>

                  <div className="account-field">
                    <label htmlFor="address-street">Complete Address</label>
                    <textarea id="address-street" name="address" value={addressForm.address} onChange={handleAddressChange} rows={3} required />
                  </div>

                  <div className="account-form-grid">
                    <div className="account-field">
                      <label htmlFor="address-city">City</label>
                      <input id="address-city" name="city" value={addressForm.city} onChange={handleAddressChange} required />
                    </div>

                    <div className="account-field">
                      <label htmlFor="address-state">State</label>
                      <input id="address-state" name="state" value={addressForm.state} onChange={handleAddressChange} required />
                    </div>
                  </div>

                  <div className="account-field">
                    <label htmlFor="address-pincode">PIN Code</label>
                    <input id="address-pincode" name="pincode" value={addressForm.pincode} onChange={handleAddressChange} pattern="[1-9][0-9]{5}" title="Enter a valid 6-digit PIN code" required />
                  </div>

                  <button type="submit" className="account-primary-btn">
                    Save Address
                  </button>
                </form>
              )}

              {addresses.length === 0 ? (
                <div className="account-empty-address">
                  <MapPin size={28} />
                  <p>You haven't saved a delivery address yet.</p>
                </div>
              ) : (
                <div className="account-address-list">
                  {addresses.map((address) => (
                    <article className="account-address" key={address.id}>
                      <div>
                        <h3><MapPin size={16} /> {address.fullName}</h3>
                        <p>{address.address}</p>
                        <p>{address.city}, {address.state} – {address.pincode}</p>
                        <p>Phone: {address.phone}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteAddress(address.id)}
                        aria-label={`Delete address for ${address.fullName}`}
                        className="account-delete-btn"
                      >
                        <Trash2 size={17} />
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="account-card account-orders">
              <div className="account-card">
                <div className="account-card-heading">
                  <h2>Order History</h2>
                  <Package size={20} />
                </div>

                <p>View your purchases and track your orders.</p>

                <Link to="/orders" className="account-action-btn">
                  View My Orders
                </Link>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
