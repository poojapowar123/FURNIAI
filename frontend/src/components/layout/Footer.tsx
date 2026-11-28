
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="/" className="logo footer-logo">
            Furni<span>AI.</span>
          </a>

          <p>
            Where Luxury Meets Intelligent Living.
            Discover thoughtfully designed furniture
            for beautiful spaces.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest">P</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/#featured">Collections</a>
          <a href="/#about">About Us</a>
        </div>

        <div className="footer-column">
          <h4>Customer Care</h4>
          <a href="#contact">Contact Us</a>
          <a href="#contact">Shipping Information</a>
          <a href="#contact">Returns & Refunds</a>
          <a href="#contact">FAQs</a>
        </div>

        <div className="footer-column">
          <h4>Get in Touch</h4>
          <p>hello@furniai.com</p>
          <p>+91 98765 43210</p>
          <a href="#contact" className="footer-contact-link">
            Contact our team <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FurniAI. All rights reserved.</p>
        <p>Designed for beautiful living.</p>
      </div>
    </footer>
  );
}
