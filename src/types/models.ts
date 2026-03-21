export type BranchFeature =
  | "Dine-In"
  | "Delivery"
  | "Pickup"
  | "Private Dining"
  | "Late Night"
  | "Family Seating";

export type Branch = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  openHours: string;
  distanceKm: number;
  features: BranchFeature[];
  isOpen: boolean;
  isFlagship?: boolean;
  bannerLabel: string;
  averageDeliveryMinutes: number;
};

export type MenuCategory =
  | "Signature Plates"
  | "Grills"
  | "Rice Bowls"
  | "Desserts"
  | "Beverages"
  | "Starters";

export type AddOn = {
  id: string;
  label: string;
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  calories: number;
  spicyLevel: "Mild" | "Medium" | "Bold";
  prepTimeMinutes: number;
  popular?: boolean;
  recommended?: boolean;
  featured?: boolean;
  availableBranchIds: string[];
  addOns: AddOn[];
  imageAccent: string;
  tags: string[];
};

export type Offer = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  code?: string;
  savingsLabel: string;
  endsOn: string;
  type: "Coupon" | "Combo" | "Limited";
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

export type PromoSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export type Address = {
  id: string;
  label: string;
  area: string;
  addressLine: string;
  instructions?: string;
  isDefault?: boolean;
};

export type PaymentMethod = {
  id: string;
  type: "Card" | "Cash" | "Wallet";
  label: string;
  details: string;
  isDefault?: boolean;
};

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  time: string;
  isUnread?: boolean;
};

export type OrderStatus =
  | "Confirmed"
  | "Preparing"
  | "Out for delivery"
  | "Delivered";

export type OrderHistoryItem = {
  id: string;
  orderNumber: string;
  branchId: string;
  createdAt: string;
  status: OrderStatus;
  total: number;
  itemIds: string[];
};

export type UserProfile = {
  name: string;
  phone: string;
  email: string;
  membershipTier: string;
};

export type CartItem = {
  id: string;
  menuItemId: string;
  quantity: number;
  addOnIds: string[];
  instructions?: string;
};
