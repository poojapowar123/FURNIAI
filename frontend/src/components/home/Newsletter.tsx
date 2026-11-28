
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="newsletter-section">
      <span className="eyebrow">THE FURNIAI JOURNAL</span>

      <h2>Inspiration, Delivered.</h2>

      <p>
        Subscribe for new collections, interior inspiration
        and exclusive updates.
      </p>

      <form onSubmit={handleSubmit} className="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setSubmitted(false);
          }}
          required
        />

        <button type="submit" aria-label="Subscribe">
          <ArrowRight />
        </button>
      </form>

      {submitted && (
        <p className="newsletter-success">
          Thank you for subscribing!
        </p>
      )}
    </section>
  );
}
