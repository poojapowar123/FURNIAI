
import AnnouncementBar from "../components/layout/AnnouncementBar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import BrandStory from "../components/home/BrandStory";
import Newsletter from "../components/home/Newsletter";
import { MessageCircle } from "lucide-react";
import useProducts from "../hooks/useProducts";

export default function Home() {
  const products = useProducts();

  return (
    <div id="top">
      <AnnouncementBar />

      <Header />

      <main>
        <Hero />
        <Categories />

        <FeaturedProducts products={products} />

        <BrandStory />
        <Newsletter />
      </main>

      <Footer />

      <button
        className="ai-assistant-button"
        aria-label="Open AI shopping assistant"
        title="AI Shopping Assistant – Coming Soon"
        onClick={() =>
          alert(
            "AI Shopping Assistant will be available in our next development phase!"
          )
        }
      >
        <MessageCircle size={23} />
        <span>Ask FurniAI</span>
      </button>
    </div>
  );
}
