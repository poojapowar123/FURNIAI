
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
  material: string;
  color: string;
  dimensions: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Atelier Luxury Sofa",
    category: "Living Room",
    price: 48500,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
    badge: "Bestseller",
    description: "A beautifully proportioned sofa designed for relaxed, refined living.",
    material: "Premium fabric and solid wood",
    color: "Warm Beige",
    dimensions: "220 × 90 × 85 cm",
  },
  {
    id: 2,
    name: "Nordic Lounge Chair",
    category: "Living Room",
    price: 22900,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900",
    badge: "Popular",
    description: "A sculptural lounge chair combining comfort with modern simplicity.",
    material: "Solid wood and upholstery",
    color: "Natural Beige",
    dimensions: "75 × 80 × 82 cm",
  },
  {
    id: 3,
    name: "Oakwood Dining Table",
    category: "Dining",
    price: 36500,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900",
    description: "A timeless dining table made for memorable moments and everyday gatherings.",
    material: "Solid oak wood",
    color: "Natural Oak",
    dimensions: "180 × 90 × 75 cm",
  },
  {
    id: 4,
    name: "Minimal Accent Chair",
    category: "Living Room",
    price: 18900,
    image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=900",
    description: "An elegant accent chair that brings understated character to any room.",
    material: "Wood and premium fabric",
    color: "Cream",
    dimensions: "72 × 76 × 80 cm",
  },
  {
    id: 5,
    name: "Serene King Bed",
    category: "Bedroom",
    price: 62900,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
    badge: "New Arrival",
    description: "A sophisticated bed frame designed to make your bedroom a peaceful retreat.",
    material: "Solid wood and upholstered headboard",
    color: "Ivory",
    dimensions: "200 × 210 × 110 cm",
  },
  {
    id: 6,
    name: "Luna Bedside Table",
    category: "Bedroom",
    price: 12400,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900",
    description: "A compact bedside companion with clean lines and practical storage.",
    material: "Engineered wood with oak finish",
    color: "Light Oak",
    dimensions: "50 × 40 × 55 cm",
  },
  {
    id: 7,
    name: "Aura Pendant Light",
    category: "Decor",
    price: 8900,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    badge: "Trending",
    description: "A warm statement light that adds atmosphere and elegance to your space.",
    material: "Metal and glass",
    color: "Antique Gold",
    dimensions: "40 × 40 × 35 cm",
  },
  {
    id: 8,
    name: "Forma Coffee Table",
    category: "Living Room",
    price: 15900,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=900",
    description: "A contemporary coffee table with a refined silhouette and versatile design.",
    material: "Solid wood",
    color: "Walnut",
    dimensions: "100 × 60 × 42 cm",
  },
];
