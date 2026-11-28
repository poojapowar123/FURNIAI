
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Package,
} from "lucide-react";

import type { Product } from "../../data/products";
import {
  getStoredProducts,
  saveProducts,
} from "../../utils/productStorage";

const emptyProduct: Omit<Product, "id"> = {
  name: "",
  category: "Living Room",
  price: 0,
  image: "",
  description: "",
  material: "",
  color: "",
  dimensions: "",
};

const categories = [
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Lighting",
  "Decor",
  "Office",
];

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>(getStoredProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(emptyProduct);
  const [error, setError] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const updateProducts = (updated: Product[]) => {
    setProducts(updated);
    saveProducts(updated);
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyProduct);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingId(product.id);

    const { id, ...productData } = product;
    setForm(productData);

    setError("");
    setShowForm(true);
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (form.price <= 0 || !Number.isFinite(form.price)) {
      setError("Please enter a valid product price.");
      return;
    }

    if (editingId !== null) {
      const updated = products.map((product) =>
        product.id === editingId
          ? { ...form, id: editingId }
          : product
      );

      updateProducts(updated);
    } else {
      const newId =
        products.length > 0
          ? Math.max(...products.map((product) => product.id)) + 1
          : 1;

      updateProducts([
        { ...form, id: newId },
        ...products,
      ]);
    }

    setShowForm(false);
    setForm(emptyProduct);
    setEditingId(null);
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    updateProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div className="admin-products">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">CATALOGUE MANAGEMENT</span>
          <h1>Products</h1>
          <p>Add, edit and manage your furniture collection.</p>
        </div>

        <button className="admin-add-product" onClick={openAddForm}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <section className="admin-panel">
        <div className="admin-product-toolbar">
          <div className="admin-product-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter products by category"
          >
            <option value="All">All Categories</option>
            {categories.map((item) => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-products-count">
          Showing {filteredProducts.length} of {products.length} products
        </div>

        {filteredProducts.length === 0 ? (
          <div className="admin-no-orders">
            <Package size={34} />
            <h3>No products found</h3>
            <p>Try another search or add a new product.</p>
          </div>
        ) : (
          <div className="admin-products-grid">
            {filteredProducts.map((product) => (
              <article className="admin-product-card" key={product.id}>
                <div className="admin-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />
                </div>

                <div className="admin-product-details">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <div className="admin-product-actions">
                    <button
                      onClick={() => openEditForm(product)}
                      aria-label={`Edit ${product.name}`}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className="admin-delete-product"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {showForm && (
        <div className="admin-modal-backdrop">
          <section
            className="admin-product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-product-form-title"
          >
            <div className="admin-modal-heading">
              <div>
                <span className="admin-eyebrow">
                  PRODUCT INFORMATION
                </span>
                <h2 id="admin-product-form-title">
                  {editingId !== null ? "Edit Product" : "Add New Product"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-product-form-grid">
                <label>
                  Product Name
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Price (₹)
                  <input
                    name="price"
                    type="number"
                    min="1"
                    step="1"
                    value={form.price || ""}
                    onChange={handleChange}
                    placeholder="Enter price"
                    required
                  />
                </label>

                <label>
                  Image URL
                  <input
                    name="image"
                    type="url"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </label>

                <label>
                  Material
                  <input
                    name="material"
                    value={form.material}
                    onChange={handleChange}
                    placeholder="e.g. Solid Oak Wood"
                    required
                  />
                </label>

                <label>
                  Colour
                  <input
                    name="color"
                    value={form.color}
                    onChange={handleChange}
                    placeholder="e.g. Natural Brown"
                    required
                  />
                </label>

                <label className="admin-form-full">
                  Dimensions
                  <input
                    name="dimensions"
                    value={form.dimensions}
                    onChange={handleChange}
                    placeholder="e.g. 180 x 85 x 75 cm"
                    required
                  />
                </label>

                <label className="admin-form-full">
                  Description
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your furniture product..."
                    rows={4}
                    required
                  />
                </label>
              </div>

              {error && (
                <p className="admin-login-error" role="alert">
                  {error}
                </p>
              )}

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-save-product">
                  {editingId !== null ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
