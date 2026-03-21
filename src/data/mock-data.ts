import {
  Address,
  Branch,
  MenuCategory,
  MenuItem,
  NotificationItem,
  Offer,
  OrderHistoryItem,
  PaymentMethod,
  PromoSlide,
  Testimonial,
  UserProfile,
} from "@/types/models";

export const branches: Branch[] = [
  {
    id: "gulshan",
    name: "OptiZenqor Gulshan Atelier",
    area: "Gulshan 2",
    address: "House 14, Road 58, Gulshan Avenue, Dhaka",
    phone: "+880 1700-111222",
    openHours: "10:00 AM - 11:30 PM",
    distanceKm: 2.1,
    features: ["Dine-In", "Delivery", "Pickup", "Private Dining"],
    isOpen: true,
    isFlagship: true,
    bannerLabel: "Chef's Table Experience",
    averageDeliveryMinutes: 28,
  },
  {
    id: "dhanmondi",
    name: "OptiZenqor Dhanmondi Social",
    area: "Dhanmondi 27",
    address: "Plot 6A, Satmasjid Road, Dhaka",
    phone: "+880 1700-111333",
    openHours: "11:00 AM - 11:00 PM",
    distanceKm: 4.7,
    features: ["Dine-In", "Delivery", "Pickup", "Family Seating"],
    isOpen: true,
    bannerLabel: "Family Favorite Branch",
    averageDeliveryMinutes: 33,
  },
  {
    id: "banani",
    name: "OptiZenqor Banani Nights",
    area: "Banani 11",
    address: "Road 11, Block C, Banani, Dhaka",
    phone: "+880 1700-111444",
    openHours: "12:00 PM - 12:30 AM",
    distanceKm: 5.4,
    features: ["Delivery", "Pickup", "Late Night"],
    isOpen: false,
    bannerLabel: "Late Night Kitchen",
    averageDeliveryMinutes: 35,
  },
];

export const menuCategories: MenuCategory[] = [
  "Signature Plates",
  "Grills",
  "Rice Bowls",
  "Starters",
  "Desserts",
  "Beverages",
];

export const menuItems: MenuItem[] = [
  {
    id: "smoked-saffron-biryani",
    name: "Smoked Saffron Biryani",
    description:
      "Long-grain basmati layered with saffron butter, caramelized onion, and slow-braised chicken.",
    category: "Signature Plates",
    price: 18,
    calories: 690,
    spicyLevel: "Medium",
    prepTimeMinutes: 24,
    popular: true,
    recommended: true,
    featured: true,
    availableBranchIds: ["gulshan", "dhanmondi"],
    addOns: [
      { id: "egg", label: "Soft Egg", price: 1.5 },
      { id: "extra-meat", label: "Extra Chicken", price: 4 },
      { id: "mint-raita", label: "Mint Raita", price: 1.2 },
    ],
    imageAccent: "from-amber-200 via-orange-100 to-rose-100",
    tags: ["Chef Pick", "Weekend Favorite"],
  },
  {
    id: "charred-ribeye",
    name: "Charred Ribeye Skillet",
    description:
      "Butter-seared ribeye with roasted garlic glaze, wilted greens, and ember potatoes.",
    category: "Grills",
    price: 26,
    calories: 780,
    spicyLevel: "Mild",
    prepTimeMinutes: 21,
    popular: true,
    availableBranchIds: ["gulshan"],
    addOns: [
      { id: "peppercorn", label: "Peppercorn Sauce", price: 2.5 },
      { id: "truffle-fries", label: "Truffle Fries", price: 3.5 },
    ],
    imageAccent: "from-stone-200 via-orange-100 to-red-100",
    tags: ["Flagship Only", "Premium Cut"],
  },
  {
    id: "crispy-lotus-prawns",
    name: "Crispy Lotus Prawns",
    description:
      "Tempura prawns with lotus crisps, citrus aioli, and toasted chili oil.",
    category: "Starters",
    price: 14,
    calories: 430,
    spicyLevel: "Bold",
    prepTimeMinutes: 15,
    recommended: true,
    availableBranchIds: ["gulshan", "banani", "dhanmondi"],
    addOns: [
      { id: "extra-aioli", label: "Extra Citrus Aioli", price: 1.2 },
      { id: "lemon-zest", label: "Lemon Zest Dust", price: 0.8 },
    ],
    imageAccent: "from-yellow-100 via-orange-100 to-amber-200",
    tags: ["Starter", "Shareable"],
  },
  {
    id: "ember-beef-bowl",
    name: "Ember Beef Rice Bowl",
    description:
      "Grilled beef slices over fragrant rice with sesame greens and tamarind glaze.",
    category: "Rice Bowls",
    price: 16,
    calories: 610,
    spicyLevel: "Medium",
    prepTimeMinutes: 17,
    popular: true,
    availableBranchIds: ["dhanmondi", "banani"],
    addOns: [
      { id: "kimchi", label: "Kimchi", price: 1.5 },
      { id: "fried-egg", label: "Fried Egg", price: 1.3 },
    ],
    imageAccent: "from-emerald-100 via-lime-50 to-orange-100",
    tags: ["Balanced", "Lunch"],
  },
  {
    id: "date-pudding",
    name: "Warm Date Pudding",
    description:
      "Sticky date sponge with salted caramel gloss and cultured cream.",
    category: "Desserts",
    price: 9,
    calories: 360,
    spicyLevel: "Mild",
    prepTimeMinutes: 9,
    featured: true,
    availableBranchIds: ["gulshan", "dhanmondi", "banani"],
    addOns: [{ id: "vanilla-cream", label: "Vanilla Cream", price: 1 }],
    imageAccent: "from-amber-100 via-rose-50 to-orange-50",
    tags: ["Dessert", "Best Seller"],
  },
  {
    id: "rose-lime-sparkler",
    name: "Rose Lime Sparkler",
    description:
      "House soda with rose cordial, basil seeds, lime mist, and crushed ice.",
    category: "Beverages",
    price: 6,
    calories: 120,
    spicyLevel: "Mild",
    prepTimeMinutes: 4,
    availableBranchIds: ["gulshan", "dhanmondi", "banani"],
    addOns: [{ id: "extra-lime", label: "Extra Lime", price: 0.5 }],
    imageAccent: "from-pink-100 via-rose-50 to-lime-50",
    tags: ["Refresh", "House Drink"],
  },
];

export const offers: Offer[] = [
  {
    id: "golden-hour",
    title: "Golden Hour Delivery",
    subtitle: "Order before 6 PM",
    description:
      "Enjoy 20% off signature plates across all active branches during the evening early-access window.",
    code: "GOLDEN20",
    savingsLabel: "Save 20%",
    endsOn: "Ends Mar 31",
    type: "Coupon",
  },
  {
    id: "atelier-combo",
    title: "Atelier Dinner Duo",
    subtitle: "Dinner for two",
    description:
      "Two signature mains, one starter, and two sparkling beverages curated for date night.",
    savingsLabel: "Bundle ৳900 value",
    endsOn: "Daily after 7 PM",
    type: "Combo",
  },
  {
    id: "late-night",
    title: "Banani After Hours",
    subtitle: "Late-night kitchen special",
    description:
      "Flat delivery fee on all Banani orders after 10 PM with a complimentary house drink.",
    code: "NIGHTSIP",
    savingsLabel: "Free drink",
    endsOn: "This weekend only",
    type: "Limited",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Samira N.",
    role: "Weekend regular",
    quote:
      "The Gulshan branch feels like a boutique dining room, and the delivery experience is just as polished.",
  },
  {
    id: "2",
    name: "Rahad T.",
    role: "Office lunch customer",
    quote:
      "Branch selection actually matters here. I can see what is available nearby, and the timing feels reliable.",
  },
  {
    id: "3",
    name: "Nadia S.",
    role: "Family host",
    quote:
      "The food presentation and menu customization make it feel like a premium restaurant app, not a generic ordering site.",
  },
];

export const promoSlides: PromoSlide[] = [
  {
    id: "slide-1",
    eyebrow: "Signature Dining",
    title: "Crafted plates, delivered from the right branch.",
    description:
      "Switch between branches, explore chef-led menus, and order with the polish of a premium restaurant brand.",
    ctaLabel: "Explore Menu",
    ctaHref: "/menu",
  },
  {
    id: "slide-2",
    eyebrow: "Branch Spotlight",
    title: "Discover the flagship atelier in Gulshan.",
    description:
      "Private dining, chef specials, and exclusive grill selections are available from our flagship kitchen.",
    ctaLabel: "Browse Branches",
    ctaHref: "/branches",
  },
  {
    id: "slide-3",
    eyebrow: "Member Favorite",
    title: "Save with curated offers and dinner bundles.",
    description:
      "Premium combos, loyalty-ready deals, and thoughtful add-ons make each order feel elevated.",
    ctaLabel: "View Offers",
    ctaHref: "/offers",
  },
];

export const userProfile: UserProfile = {
  name: "Ariana Rahman",
  phone: "+880 1711-223344",
  email: "ariana@optizenqor-demo.com",
  membershipTier: "Gold Table Club",
};

export const addresses: Address[] = [
  {
    id: "home",
    label: "Home",
    area: "Gulshan 1",
    addressLine: "Flat 6B, House 10, Road 13, Gulshan 1",
    instructions: "Call on arrival, use east gate",
    isDefault: true,
  },
  {
    id: "office",
    label: "Office",
    area: "Tejgaon",
    addressLine: "12th Floor, Orion Tower, Tejgaon Link Road",
    instructions: "Leave with front desk after 6 PM",
  },
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: "card-1",
    type: "Card",
    label: "Visa ending 2048",
    details: "Saved securely for faster checkout",
    isDefault: true,
  },
  {
    id: "wallet-1",
    type: "Wallet",
    label: "bKash",
    details: "Primary mobile wallet",
  },
  {
    id: "cash-1",
    type: "Cash",
    label: "Cash on Delivery",
    details: "Pay at doorstep",
  },
];

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Order update",
    message: "Your Atelier Dinner Duo is being prepared at OptiZenqor Gulshan Atelier.",
    time: "10 minutes ago",
    isUnread: true,
  },
  {
    id: "n2",
    title: "New offer unlocked",
    message: "You now have access to Golden Hour Delivery with 20% savings.",
    time: "Today",
  },
  {
    id: "n3",
    title: "Favorites reminder",
    message: "Warm Date Pudding is back in stock at your selected branch.",
    time: "Yesterday",
  },
];

export const orderHistory: OrderHistoryItem[] = [
  {
    id: "o1",
    orderNumber: "OPT-30291",
    branchId: "gulshan",
    createdAt: "Today, 7:15 PM",
    status: "Out for delivery",
    total: 43.2,
    itemIds: ["smoked-saffron-biryani", "date-pudding", "rose-lime-sparkler"],
  },
  {
    id: "o2",
    orderNumber: "OPT-30014",
    branchId: "dhanmondi",
    createdAt: "Mar 17, 1:20 PM",
    status: "Delivered",
    total: 32.8,
    itemIds: ["ember-beef-bowl", "crispy-lotus-prawns"],
  },
];

export const whyChooseUs = [
  {
    title: "Branch-first ordering",
    description:
      "Menus, delivery timing, and branch highlights adapt to the location you choose first.",
  },
  {
    title: "Premium menu experience",
    description:
      "Elegant presentation, useful filters, and thoughtful customization for every signature dish.",
  },
  {
    title: "Built for repeat ordering",
    description:
      "Favorites, order history, saved addresses, and one-tap reordering keep the experience frictionless.",
  },
];
