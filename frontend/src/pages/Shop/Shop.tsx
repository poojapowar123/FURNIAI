
import { useEffect, useMemo, useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import ProductCard from "../../components/product/ProductCard";
import useProducts from "../../hooks/useProducts";

import "./Shop.css";

const categories = [
  "All",
  "Living Room",
  "Bedroom",
  "Dining",
  "Decor",
];

const collectionDetails: Record<
  string,
  {
    category: string;
    eyebrow: string;
    title: string;
    description: string;
  }
> = {
  "living-room": {
    category: "Living Room",
    eyebrow: "THE LIVING ROOM COLLECTION",
    title: "Designed for Living Beautifully.",
    description:
      "Discover elegant sofas, lounge chairs and coffee tables that bring comfort and character to your living space.",
  },
  bedroom: {
    category: "Bedroom",
    eyebrow: "THE BEDROOM COLLECTION",
    title: "Create Your Personal Sanctuary.",
    description:
      "Discover beautifully crafted bedroom furniture designed to bring comfort, elegance and tranquillity to your home.",
  },
  dining: {
    category: "Dining",
    eyebrow: "THE DINING COLLECTION",
    title: "Make Every Moment Gather Around.",
    description:
      "Explore elegant dining tables and chairs designed to make every meal and gathering special.",
  },
  decor: {
    category: "Decor",
    eyebrow: "THE DECOR & LIGHTING COLLECTION",
    title: "The Details Make the Difference.",
    description:
      "Discover distinctive lighting and decorative accents that bring personality and elegance to your home.",
  },
};

const normalizeCategory = (category: string) => {
  const value = category.trim().toLowerCase();

  if (["living room", "living"].includes(value)) return "living-room";
  if (["bedroom", "bed"].includes(value)) return "bedroom";
  if (["dining", "dining room"].includes(value)) return "dining";
  if (["decor", "home decor", "decor & lighting"].includes(value)) {
    return "decor";
  }

  return value;
};

export default function Shop() {
  const { category: categorySlug } = useParams();
  const [searchParams] = useSearchParams();

  const collection = categorySlug
    ? collectionDetails[categorySlug.toLowerCase()]
    : undefined;

  const collectionCategory = collection?.category ?? "All";

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(collectionCategory);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const products = useProducts();

  // Sync search whenever the URL search query changes.
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  // Reset collection filters when navigating between collections.
  useEffect(() => {
    setCategory(collectionCategory);
    setMaxPrice(100000);
    setSortBy("featured");
    setShowFilters(false);
  }, [collectionCategory]);

  const activeCategory = collection ? collectionCategory : category;

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filtering
    if (activeCategory !== "All") {
      result = result.filter(
        (product) =>
          normalizeCategory(product.category) ===
          normalizeCategory(activeCategory)
      );
    }

    // Search filtering
    if (search.trim()) {
      const searchTerm = search.toLowerCase().trim();

      result = result.filter((product) =>
        [
          product.name,
          product.category,
          product.description,
          product.material,
          product.color,
        ]
          .filter(Boolean)
          .some((value) =>
            value.toLowerCase().includes(searchTerm)
          )
      );
    }

    // Price filtering
    result = result.filter(
      (product) => product.price <= maxPrice
    );

    // Sorting
    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, activeCategory, search, maxPrice, sortBy]);

  const clearFilters = () => {
    setCategory(collectionCategory);
    setMaxPrice(100000);
    setSearch("");
    setSortBy("featured");
  };

  const pageTitle =
    collectionCategory === "Living Room"
      ? "Explore Living Room Furniture"
      : collectionCategory === "Bedroom"
        ? "Explore Bedroom Furniture"
        : collectionCategory === "Dining"
          ? "Explore Dining Furniture"
          : collectionCategory === "Decor"
            ? "Explore Decor & Lighting"
            : "Explore Our Collection";

  const heroEyebrow =
    collection?.eyebrow ?? "THE FURNIAI COLLECTION";

  const heroTitle =
    collection?.title ?? "Furniture for the Art of Living.";

  const heroDescription =
    collection?.description ??
    "Discover timeless pieces thoughtfully designed to bring beauty, comfort and character to your home.";

  return (
    <div className="shop-page">
      <AnnouncementBar />
      <Header />

      {/* Collection Hero */}
      <section className="shop-hero">
        <div className="shop-hero-content">
          <span>{heroEyebrow}</span>
          <h1>{heroTitle}</h1>
          <p>{heroDescription}</p>
        </div>
      </section>

      <main className="shop-container">

        {/* Breadcrumb */}
        <div className="shop-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>

          {collection && (
            <>
              <span>/</span>
              <strong>{collection.category}</strong>
            </>
          )}
        </div>

        {/* Collection Heading */}
        <div className="shop-heading-row">
          <div>
            <span className="shop-eyebrow">
              {collection
                ? `CURATED ${collection.category.toUpperCase()} FURNITURE`
                : "CURATED FOR YOUR HOME"}
            </span>

            <h2>{pageTitle}</h2>

            <p>
              {collection
                ? `Find the perfect pieces for your ${collection.category.toLowerCase()}.`
                : "Find the perfect pieces for your personal space."}
            </p>
          </div>

          <div className="shop-result-count">
            {filteredProducts.length} Products
          </div>
        </div>

        {/* Search, Filter and Sorting */}
        <div className="shop-toolbar">
          <div className="shop-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search furniture..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search furniture"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="shop-filter-toggle"
            onClick={() =>
              setShowFilters((previous) => !previous)
            }
            aria-expanded={showFilters}
            aria-controls="shop-sidebar"
          >
            <SlidersHorizontal size={17} />
            Filters
          </button>

          <select
            className="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* Shop Layout */}
        <div className="shop-layout">

          {/* Sidebar */}
          <aside
            id="shop-sidebar"
            className={`shop-sidebar ${showFilters ? "show" : ""}`}
          >
            <div className="shop-sidebar-heading">
              <h3>Filters</h3>

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear all
              </button>
            </div>

            {/* Show category filters only on the main Shop page */}
            {!collection && (
              <div className="shop-filter-group">
                <h4>Categories</h4>

                {categories.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`shop-category-option ${
                      category === item ? "selected" : ""
                    }`}
                    onClick={() => setCategory(item)}
                  >
                    <span>{item}</span>
                    {category === item && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}

            {/* Price Filter */}
            <div className="shop-filter-group">
              <h4>Maximum Price</h4>

              <input
                className="shop-price-range"
                type="range"
                min="5000"
                max="100000"
                step="1000"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Number(e.target.value))
                }
                aria-label="Maximum product price"
              />

              <div className="shop-price-values">
                <span>₹5,000</span>

                <strong>
                  ₹{maxPrice.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="shop-products-area">
            {filteredProducts.length > 0 ? (
              <div className="shop-products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="shop-empty-state">
                <Search size={35} />

                <h3>No products found</h3>

                <p>
                  Try changing your search or filter options.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
