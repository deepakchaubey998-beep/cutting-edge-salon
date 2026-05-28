import type { Customer, InventoryItem, Service, Stylist } from "./types";

export const services: Service[] = [
  {
    id: "men-haircut",
    name: "Haircut",
    price: 100,
    duration: 25,
    description: "Precision cut finished with a premium blow dry.",
    addOns: ["Hair wash", "Scalp massage", "Quick styling"],
    category: "Men"
  },
  {
    id: "men-beard",
    name: "Beard",
    price: 50,
    duration: 15,
    description: "Clean shaping, line-up and warm towel finish.",
    addOns: ["Beard oil", "Black mask"],
    category: "Men"
  },
  {
    id: "men-fade",
    name: "Fade",
    price: 180,
    duration: 35,
    description: "Detailed skin, mid or low fade with finishing style.",
    addOns: ["Design line", "Hair wax"],
    category: "Men"
  },
  {
    id: "men-styling",
    name: "Hair Styling",
    price: 250,
    duration: 30,
    description: "Event-ready styling with premium finishing products.",
    addOns: ["Volumizer", "Shine spray"],
    category: "Men"
  },
  {
    id: "men-color",
    name: "Hair Color",
    price: 799,
    duration: 90,
    description: "Modern color work with consultation and aftercare.",
    addOns: ["Ammonia-free color", "Protein care"],
    category: "Men"
  },
  {
    id: "women-spa",
    name: "Hair Spa",
    price: 999,
    duration: 60,
    description: "Repair ritual for shine, softness and scalp comfort.",
    addOns: ["Steam boost", "Anti-frizz serum"],
    category: "Women"
  },
  {
    id: "women-facial",
    name: "Facial",
    price: 1199,
    duration: 55,
    description: "Glow-focused facial selected for skin needs.",
    addOns: ["De-tan", "Eye care"],
    category: "Women"
  },
  {
    id: "women-keratin",
    name: "Keratin",
    price: 3499,
    duration: 150,
    description: "Smooth, frizz-controlled hair with luxe finish.",
    addOns: ["Aftercare kit", "Protein mask"],
    category: "Women"
  },
  {
    id: "women-makeup",
    name: "Makeup",
    price: 2499,
    duration: 90,
    description: "Occasion makeup with refined skin and hair pairing.",
    addOns: ["Lashes", "Hair setting"],
    category: "Women"
  },
  {
    id: "women-smoothening",
    name: "Smoothening",
    price: 4499,
    duration: 180,
    description: "Premium smoothening consultation and treatment.",
    addOns: ["Bond repair", "Aftercare kit"],
    category: "Women"
  }
];

export const stylists: Stylist[] = [
  { id: "aarav", name: "Aarav Singh", role: "Fade Specialist", rating: 4.9, revenue: 18450, customers: 72, target: 25000 },
  { id: "meera", name: "Meera Khan", role: "Hair Spa Artist", rating: 4.8, revenue: 22600, customers: 61, target: 28000 },
  { id: "riya", name: "Riya Sharma", role: "Makeup & Color", rating: 4.9, revenue: 31250, customers: 48, target: 35000 },
  { id: "kabir", name: "Kabir Verma", role: "Senior Stylist", rating: 4.7, revenue: 15700, customers: 65, target: 22000 }
];

export const customers: Customer[] = [
  {
    id: "c1",
    name: "Ananya Tiwari",
    phone: "+91 98765 12001",
    gender: "Female",
    visits: 9,
    favoriteStylist: "Riya Sharma",
    favoriteService: "Hair Spa",
    totalSpending: 16800,
    notes: "Prefers soft curls and low fragrance products.",
    vip: true,
    loyaltyPoints: 860
  },
  {
    id: "c2",
    name: "Rohit Mishra",
    phone: "+91 98765 12002",
    gender: "Male",
    visits: 14,
    favoriteStylist: "Aarav Singh",
    favoriteService: "Fade",
    totalSpending: 7450,
    notes: "Usually books Sunday evening.",
    vip: false,
    loyaltyPoints: 420
  }
];

export const inventory: InventoryItem[] = [
  { id: "wax", name: "Wax", stock: 6, unit: "packs", monthlyExpense: 3200, lowStockAt: 5 },
  { id: "shampoo", name: "Shampoo", stock: 11, unit: "bottles", monthlyExpense: 5400, lowStockAt: 4 },
  { id: "color", name: "Hair Color", stock: 4, unit: "kits", monthlyExpense: 8700, lowStockAt: 6 },
  { id: "facial", name: "Facial Kits", stock: 3, unit: "kits", monthlyExpense: 6500, lowStockAt: 5 }
];

export const revenueSeries = [
  { name: "Mon", revenue: 6200, bookings: 12, walkIns: 7 },
  { name: "Tue", revenue: 7100, bookings: 14, walkIns: 9 },
  { name: "Wed", revenue: 5400, bookings: 10, walkIns: 6 },
  { name: "Thu", revenue: 8900, bookings: 16, walkIns: 12 },
  { name: "Fri", revenue: 11200, bookings: 22, walkIns: 15 },
  { name: "Sat", revenue: 18400, bookings: 33, walkIns: 28 },
  { name: "Sun", revenue: 15650, bookings: 29, walkIns: 23 }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80"
];

export const memberships = [
  { name: "Silver", price: 999, benefits: ["5% service discount", "Birthday offer", "Loyalty rewards"] },
  { name: "Gold", price: 1999, benefits: ["10% service discount", "Priority booking", "Monthly grooming package"] },
  { name: "Premium", price: 3499, benefits: ["15% discount", "VIP slots", "Quarterly makeover consultation"] }
];
