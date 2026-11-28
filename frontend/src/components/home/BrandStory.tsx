
import { ArrowUpRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="brand-story">
      <div className="brand-story-image">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200"
          alt="Luxury contemporary furniture interior"
          loading="lazy"
        />
      </div>

      <div className="brand-story-content">
        <span className="eyebrow">OUR PHILOSOPHY</span>

        <h2>
          More Than Furniture.
          <br />
          <em>A Way of Living.</em>
        </h2>

        <p>
          At FurniAI, we believe that beautiful spaces begin
          with thoughtful choices. Every piece is selected
          to bring together timeless craftsmanship, refined
          aesthetics and everyday comfort.
        </p>

        <a href="#collections" className="primary-button">
          DISCOVER OUR STORY <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
