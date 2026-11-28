import ProductCard from "../product/ProductCard";
import type { Product } from "../../data/products";
import { ArrowRight } from "lucide-react";

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({
  products,
}: FeaturedProductsProps) {
  return (
    <section className="featured-section" id="featured">
      <div className="section-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>
              Our Signature <em>Pieces</em>
            </h2>
          </div>

          <a href="/shop" className="text-link">
            EXPLORE ALL <ArrowRight size={17} />
          </a>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}