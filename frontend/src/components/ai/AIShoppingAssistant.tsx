
import { useState, type FormEvent } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { products, type Product } from "../../data/products";
import "./AIShoppingAssistant.css";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  recommendations?: Product[];
}

const quickPrompts = [
  "Suggest a comfortable sofa",
  "Show wooden furniture",
  "Furniture under ₹25,000",
  "Ideas for a minimalist home",
];

function getRecommendations(query: string): Product[] {
  const normalized = query.toLowerCase();

  const budgetMatch = normalized.match(
    /(?:under|below|less than)\s*₹?\s*([\d,]+)/
  );

  const budget = budgetMatch
    ? Number(budgetMatch[1].replace(/,/g, ""))
    : Infinity;

  const keywords = normalized
    .replace(/₹|,/g, "")
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 2 &&
        !["the", "for", "and", "with", "show", "suggest", "under", "below", "less", "than", "need", "want", "some", "please"].includes(word)
    );

  const scoredProducts = products
    .filter((product) => product.price <= budget)
    .map((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.description,
        product.material,
        product.color,
      ]
        .join(" ")
        .toLowerCase();

      const score = keywords.reduce(
        (total, keyword) =>
          total + (searchableText.includes(keyword) ? 1 : 0),
        0
      );

      return { product, score };
    });

  const matchingProducts = scoredProducts
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);

  if (matchingProducts.length > 0) {
    return matchingProducts.slice(0, 3);
  }

  return scoredProducts
    .sort((a, b) => a.product.price - b.product.price)
    .slice(0, 3)
    .map((item) => item.product);
}

function createAssistantReply(
  query: string,
  recommendations: Product[]
): string {
  const normalized = query.toLowerCase();

  if (
    normalized.includes("hello") ||
    normalized.includes("hi") ||
    normalized.includes("hey")
  ) {
    return "Hello! Welcome to FurniAI. Tell me what kind of furniture you're looking for, and I'll help you explore our collection.";
  }

  if (recommendations.length === 0) {
    return "I couldn't find a suitable product within that budget. Try increasing your budget or exploring our full collection.";
  }

  if (
    normalized.includes("bedroom") ||
    normalized.includes("bed") ||
    normalized.includes("minimalist")
  ) {
    return "Here are a few pieces that may work beautifully in your space. Explore these recommendations:";
  }

  if (
    normalized.includes("sofa") ||
    normalized.includes("chair") ||
    normalized.includes("table")
  ) {
    return "I've found some furniture options based on your request. Take a look at these selections:";
  }

  return "Here are some FurniAI pieces that may match your preferences:";
}

export default function AIShoppingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: "Welcome to FurniAI! I'm your shopping assistant. Tell me about your space, style or budget, and I'll help you discover furniture.",
    },
  ]);

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = input.trim();
    if (!query) return;

    const recommendations = getRecommendations(query);

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      text: query,
    };

    const assistantMessage: ChatMessage = {
      id: Date.now() + 1,
      role: "assistant",
      text: createAssistantReply(query, recommendations),
      recommendations,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);

    setInput("");
  };

  const handleQuickPrompt = (prompt: string) => {
    const recommendations = getRecommendations(prompt);

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        role: "user",
        text: prompt,
      },
      {
        id: Date.now() + 1,
        role: "assistant",
        text: createAssistantReply(prompt, recommendations),
        recommendations,
      },
    ]);
  };

  return (
    <div className="ai-assistant-widget">
      {isOpen && (
        <section
          className="ai-chat-window"
          aria-label="FurniAI shopping assistant"
        >
          <div className="ai-chat-header">
            <div className="ai-chat-brand">
              <div className="ai-brand-icon">
                <Sparkles size={20} />
              </div>

              <div>
                <h3>FurniAI Assistant</h3>
                <span>Furniture discovery companion</span>
              </div>
            </div>

            <button
              type="button"
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close shopping assistant"
            >
              <X size={21} />
            </button>
          </div>

          <div className="ai-chat-messages" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`ai-message ${
                  message.role === "user" ? "user-message" : "assistant-message"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="ai-message-icon">
                    <Bot size={17} />
                  </div>
                )}

                <div className="ai-message-content">
                  <p>{message.text}</p>

                  {message.recommendations &&
                    message.recommendations.length > 0 && (
                      <div className="ai-recommendations">
                        {message.recommendations.map((product) => (
                          <Link
                            to={`/product/${product.id}`}
                            className="ai-product-card"
                            key={product.id}
                            onClick={() => setIsOpen(false)}
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                            />

                            <div>
                              <h4>{product.name}</h4>
                              <span>
                                ₹{product.price.toLocaleString("en-IN")}
                              </span>
                            </div>

                            <ArrowUpRight size={16} />
                          </Link>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="ai-quick-prompts">
              <span>TRY ASKING</span>

              {quickPrompts.map((prompt) => (
                <button
                  type="button"
                  key={prompt}
                  onClick={() => handleQuickPrompt(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form className="ai-chat-input" onSubmit={handleSend}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about furniture..."
              aria-label="Ask the shopping assistant"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="ai-demo-note">
            Demo assistant · Recommendations use the FurniAI catalogue
          </div>
        </section>
      )}

      <button
        type="button"
        className={`ai-launcher ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={
          isOpen ? "Close shopping assistant" : "Open AI shopping assistant"
        }
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && <span>Ask FurniAI</span>}
      </button>
    </div>
  );
}
