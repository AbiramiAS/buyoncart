export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "prod_urban_daypack",
    slug: "urban-daypack",
    name: "Urban Daypack",
    category: "Bags",
    price: 3499,
    rating: 4.8,
    stock: 18,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    description: "Weather-resistant daypack with padded laptop storage and quick-access pockets.",
  },
  {
    id: "prod_pulse_earbuds",
    slug: "pulse-wireless-earbuds",
    name: "Pulse Wireless Earbuds",
    category: "Electronics",
    price: 2299,
    rating: 4.6,
    stock: 26,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=80",
    description: "Noise-isolating wireless earbuds with touch controls and fast charging.",
  },
  {
    id: "prod_aeroknit",
    slug: "aeroknit-running-shoes",
    name: "AeroKnit Running Shoes",
    category: "Footwear",
    price: 5199,
    rating: 4.7,
    stock: 14,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description: "Responsive running shoes with breathable knit uppers and soft foam support.",
  },
  {
    id: "prod_orbit_watch",
    slug: "orbit-smart-watch",
    name: "Orbit Smart Watch",
    category: "Electronics",
    price: 6899,
    rating: 4.5,
    stock: 9,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description: "Fitness tracking, smart alerts, sleep metrics, and seven-day battery life.",
  },
  {
    id: "prod_trailshell",
    slug: "trailshell-jacket",
    name: "TrailShell Jacket",
    category: "Clothing",
    price: 4299,
    rating: 4.4,
    stock: 11,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    description: "Lightweight weather shell with breathable rain protection and packable storage.",
  },
  {
    id: "prod_gripflow",
    slug: "gripflow-yoga-mat",
    name: "GripFlow Yoga Mat",
    category: "Fitness",
    price: 1299,
    rating: 4.6,
    stock: 20,
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=900&q=80",
    description: "Non-slip yoga and training mat with alignment guides and carry strap.",
  },
];

export const categories = Array.from(new Set(products.map((product) => product.category)));

export const orders = [
  {
    id: "ORD-1042",
    date: "May 27, 2026",
    status: "Processing",
    total: 5798,
    items: "Urban Daypack, Pulse Wireless Earbuds",
  },
  {
    id: "ORD-1038",
    date: "May 21, 2026",
    status: "Delivered",
    total: 5199,
    items: "AeroKnit Running Shoes",
  },
];

export function currency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
