
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Living Room",
    slug: "living-room",
    count: "24 PRODUCTS",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
  },
  {
    name: "Bedroom",
    slug: "bedroom",
    count: "18 PRODUCTS",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700",
  },
  {
    name: "Dining Room",
    slug: "dining",
    count: "16 PRODUCTS",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
  },
  {
    name: "Home Decor",
    slug: "decor",
    count: "32 PRODUCTS",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700",
  },
];

export default function Categories() {
  return (
    <section className="section-container" id="collections">
      <div className="section-heading">
        <div>
          <span className="eyebrow">CURATED FOR YOUR HOME</span>
          <h2>
            Explore Our <em>Collections</em>
          </h2>
        </div>

        <Link to="/shop" className="text-link">
          VIEW ALL COLLECTIONS <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => (
          <Link
            to={`/shop/${category.slug}`}
            className="category-card"
            key={category.slug}
          >
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
            />

            <div className="category-overlay">
              <span>{category.count}</span>
              <h3>{category.name}</h3>
              <ArrowUpRight size={20} />
            </div>

            <span className="category-number">
              0{index + 1}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
