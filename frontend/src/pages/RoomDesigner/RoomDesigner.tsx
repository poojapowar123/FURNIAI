
import { useMemo, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  Upload,
  ImagePlus,
  X,
  Sparkles,
  ArrowRight,
  Palette,
  Sofa,
} from "lucide-react";

import AnnouncementBar from "../../components/layout/AnnouncementBar";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { products } from "../../data/products";

import "./RoomDesigner.css";

const designStyles = [
  { id: "modern", name: "Modern", description: "Clean lines and elegant details" },
  { id: "minimal", name: "Minimalist", description: "Simple, calm and uncluttered" },
  { id: "scandinavian", name: "Scandinavian", description: "Natural textures and warmth" },
  { id: "contemporary", name: "Contemporary", description: "Sophisticated modern living" },
];

const roomTypes = [
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Home Office",
];

const budgetOptions = [
  { label: "Any Budget", value: "all" },
  { label: "Under ₹15,000", value: "15000" },
  { label: "Under ₹25,000", value: "25000" },
  { label: "Under ₹50,000", value: "50000" },
  { label: "Under ₹75,000", value: "75000" },
];

const styleKeywords: Record<string, string[]> = {
  modern: ["modern", "minimal", "sleek", "contemporary"],
  minimal: ["minimal", "simple", "clean", "neutral"],
  scandinavian: ["wood", "oak", "natural", "nordic"],
  contemporary: ["luxury", "elegant", "contemporary", "premium"],
};

export default function RoomDesigner() {
  const [roomImage, setRoomImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("modern");
  const [selectedRoom, setSelectedRoom] = useState("Living Room");
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [error, setError] = useState("");
  const [generated, setGenerated] = useState(false);

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setGenerated(false);

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRoomImage(reader.result);
        setImageName(file.name);
      }
    };

    reader.onerror = () => {
      setError("Unable to read this image. Please try another file.");
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setRoomImage(null);
    setImageName("");
    setGenerated(false);
    setError("");
  };

  const recommendedProducts = useMemo(() => {
    const keywords = styleKeywords[selectedStyle] || [];

    const budget =
      selectedBudget === "all" ? Infinity : Number(selectedBudget);

    const roomKeywords: Record<string, string[]> = {
      "Living Room": ["sofa", "chair", "coffee table", "accent"],
      Bedroom: ["bed", "bedside"],
      "Dining Room": ["dining", "table", "chair"],
      "Home Office": ["table", "chair", "desk"],
    };

    const relevantRoomKeywords = roomKeywords[selectedRoom] || [];

    return products
      .filter((product) => product.price <= budget)
      .map((product) => {
        const productText = [
          product.name,
          product.category,
          product.description,
          product.material,
          product.color,
        ]
          .join(" ")
          .toLowerCase();

        const styleScore = keywords.reduce(
          (score, keyword) =>
            score + (productText.includes(keyword) ? 1 : 0),
          0
        );

        const roomScore = relevantRoomKeywords.reduce(
          (score, keyword) =>
            score + (productText.includes(keyword) ? 2 : 0),
          0
        );

        return {
          product,
          score: styleScore + roomScore,
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.product);
  }, [selectedStyle, selectedRoom, selectedBudget]);

  const handleGenerate = () => {
    if (!roomImage) {
      setError("Please upload a room photo before generating recommendations.");
      return;
    }

    setError("");
    setGenerated(true);
  };

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="room-designer-page">
        <section className="designer-hero">
          <span className="designer-eyebrow">
            <Sparkles size={14} />
            INTELLIGENT INTERIOR INSPIRATION
          </span>

          <h1>
            Design Your Space.
            <br />
            <em>Discover Your Style.</em>
          </h1>

          <p>
            Upload a room photo, choose your preferred aesthetic and discover
            furniture pieces that bring your vision to life.
          </p>
        </section>

        <section className="designer-workspace">
          <div className="designer-settings">
            <div className="designer-section-heading">
              <span>01</span>
              <div>
                <h2>Upload Your Room</h2>
                <p>Start with a photo of your existing space.</p>
              </div>
            </div>

            <label
              htmlFor="room-image-upload"
              className={`room-upload-area ${roomImage ? "has-image" : ""}`}
            >
              {roomImage ? (
                <img
                  src={roomImage}
                  alt="Uploaded room preview"
                  className="room-upload-preview"
                />
              ) : (
                <div className="room-upload-placeholder">
                  <ImagePlus size={36} />
                  <h3>Upload your room photo</h3>
                  <p>JPG, PNG or WEBP · Maximum 5 MB</p>
                  <span>
                    <Upload size={15} />
                    Choose Image
                  </span>
                </div>
              )}
            </label>

            <input
              id="room-image-upload"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageUpload}
              hidden
            />

            {roomImage && (
              <div className="uploaded-image-info">
                <span>{imageName}</span>
                <button
                  type="button"
                  onClick={removeImage}
                  aria-label="Remove uploaded image"
                >
                  <X size={16} />
                  Remove
                </button>
              </div>
            )}

            <div className="designer-control-group">
              <div className="designer-section-heading">
                <span>02</span>
                <div>
                  <h2>Choose Your Room</h2>
                  <p>Which space would you like to transform?</p>
                </div>
              </div>

              <div className="room-type-grid">
                {roomTypes.map((room) => (
                  <button
                    type="button"
                    key={room}
                    className={`room-type-option ${
                      selectedRoom === room ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedRoom(room);
                      setGenerated(false);
                    }}
                    aria-pressed={selectedRoom === room}
                  >
                    <Sofa size={17} />
                    {room}
                  </button>
                ))}
              </div>
            </div>

            <div className="designer-control-group">
              <div className="designer-section-heading">
                <span>03</span>
                <div>
                  <h2>Select Your Style</h2>
                  <p>Choose the look and feel you love.</p>
                </div>
              </div>

              <div className="design-style-grid">
                {designStyles.map((style) => (
                  <button
                    type="button"
                    key={style.id}
                    className={`design-style-option ${
                      selectedStyle === style.id ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedStyle(style.id);
                      setGenerated(false);
                    }}
                    aria-pressed={selectedStyle === style.id}
                  >
                    <span>{style.name}</span>
                    <small>{style.description}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="designer-control-group">
              <div className="designer-section-heading">
                <span>04</span>
                <div>
                  <h2>Set Your Budget</h2>
                  <p>Find pieces that match your budget.</p>
                </div>
              </div>

              <select
                className="designer-budget-select"
                value={selectedBudget}
                onChange={(event) => {
                  setSelectedBudget(event.target.value);
                  setGenerated(false);
                }}
                aria-label="Select furniture budget"
              >
                {budgetOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="designer-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="generate-design-btn"
              onClick={handleGenerate}
            >
              <Sparkles size={18} />
              Explore My Design
              <ArrowRight size={18} />
            </button>

            <p className="designer-demo-disclaimer">
              Demo experience: recommendations are based on your selected
              preferences. Your uploaded image is not analysed by AI yet.
            </p>
          </div>

          <div className="designer-preview-panel">
            <div className="preview-panel-heading">
              <div>
                <span>YOUR CREATIVE SPACE</span>
                <h2>Room Preview</h2>
              </div>
              <Palette size={22} />
            </div>

            {roomImage ? (
              <div className="room-preview-image">
                <img src={roomImage} alt="Your selected room" />
              </div>
            ) : (
              <div className="room-preview-empty">
                <ImagePlus size={48} />
                <h3>Your room starts here</h3>
                <p>
                  Upload a photo to see your space displayed here.
                </p>
              </div>
            )}

            <div className="preview-details">
              <div>
                <span>ROOM</span>
                <strong>{selectedRoom}</strong>
              </div>
              <div>
                <span>DESIGN STYLE</span>
                <strong>
                  {designStyles.find((style) => style.id === selectedStyle)?.name}
                </strong>
              </div>
              <div>
                <span>BUDGET</span>
                <strong>
                  {budgetOptions.find(
                    (option) => option.value === selectedBudget
                  )?.label}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {generated && (
          <section className="designer-results">
            <div className="designer-results-heading">
              <span>YOUR DESIGN INSPIRATION</span>
              <h2>Furniture for Your <em>Space</em></h2>
              <p>
                Explore these pieces selected for your {selectedStyle}{" "}
                {selectedRoom.toLowerCase()}.
              </p>
            </div>

            {recommendedProducts.length > 0 ? (
              <div className="designer-product-grid">
                {recommendedProducts.map((product) => (
                  <Link
                    to={`/product/${product.id}`}
                    className="designer-product-card"
                    key={product.id}
                  >
                    <div className="designer-product-image">
                      <img src={product.image} alt={product.name} loading="lazy" />
                    </div>
                    <div className="designer-product-info">
                      <span>{product.category}</span>
                      <h3>{product.name}</h3>
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="designer-no-results">
                No products match this budget. Please choose a higher budget.
              </p>
            )}
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
