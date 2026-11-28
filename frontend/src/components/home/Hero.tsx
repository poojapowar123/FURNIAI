
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-image" />

      <div className="hero-content">
        <span className="eyebrow">THE ART OF ELEGANT LIVING</span>

        <h1>
          Designed for
          <br />
          <em>Beautiful Living.</em>
        </h1>

        <p>
          Discover thoughtfully crafted furniture that
          transforms your home into a timeless expression
          of comfort and sophistication.
        </p>

        <a href="#featured" className="primary-button">
          EXPLORE COLLECTION <ArrowRight size={17} />
        </a>

        <div className="hero-caption">
          <span>01 / 03</span>
          <span>TIMELESS DESIGN · MODERN COMFORT</span>
        </div>
      </div>

      <div className="hero-side-label">
        FURNITURE FOR INSPIRED LIVING
      </div>
    </section>
  );
}
