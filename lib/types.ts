export type ServiceCategory = "Men" | "Women" | "Custom";
export type PaymentMethod = "Cash" | "UPI" | "Card" | "Razorpay";
export type Role = "customer" | "staff" | "admin";

export type Service = {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
  addOns: string[];
  category: ServiceCategory;
};

export type Stylist = {
  id: string;
  name: string;
  role: string;
  rating: number;
  revenue: number;
  customers: number;
  target: number;
};

export type Booking = {
  id: string;
  serviceId: string;
  stylistId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  gender: string;
  status: "Confirmed" | "Waiting" | "Completed";
  source: "Online" | "Walk-In";
  total: number;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  gender: string;
  visits: number;
  favoriteStylist: string;
  favoriteService: string;
  totalSpending: number;
  notes: string;
  vip: boolean;
  loyaltyPoints: number;
};

export type InventoryItem = {
  id: string;
  name: string;
  stock: number;
  unit: string;
  monthlyExpense: number;
  lowStockAt: number;
};
