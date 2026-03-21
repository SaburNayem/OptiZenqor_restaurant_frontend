"use client";

import { createContext, useEffect, useMemo, useReducer } from "react";

import {
  addresses,
  branches,
  menuItems,
  notifications,
  orderHistory,
  paymentMethods,
  userProfile,
} from "@/data/mock-data";
import { CartItem } from "@/types/models";

type State = {
  selectedBranchId: string;
  favorites: string[];
  cart: CartItem[];
  specialInstructions: string;
  appliedCoupon: string;
  selectedAddressId: string;
  selectedPaymentMethodId: string;
};

type Action =
  | { type: "SET_BRANCH"; payload: string }
  | { type: "TOGGLE_FAVORITE"; payload: string }
  | {
      type: "ADD_TO_CART";
      payload: { menuItemId: string; addOnIds: string[] };
    }
  | { type: "UPDATE_CART_QTY"; payload: { cartItemId: string; quantity: number } }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "SET_CART_INSTRUCTIONS"; payload: string }
  | { type: "APPLY_COUPON"; payload: string }
  | { type: "SET_ADDRESS"; payload: string }
  | { type: "SET_PAYMENT_METHOD"; payload: string }
  | { type: "REORDER"; payload: string }
  | { type: "CLEAR_CART" };

const initialState: State = {
  selectedBranchId: branches.find((branch) => branch.isFlagship)?.id ?? branches[0].id,
  favorites: ["smoked-saffron-biryani", "date-pudding"],
  cart: [
    {
      id: "line-1",
      menuItemId: "smoked-saffron-biryani",
      quantity: 1,
      addOnIds: ["mint-raita"],
    },
    {
      id: "line-2",
      menuItemId: "rose-lime-sparkler",
      quantity: 2,
      addOnIds: [],
    },
  ],
  specialInstructions: "No cutlery needed.",
  appliedCoupon: "GOLDEN20",
  selectedAddressId: addresses.find((address) => address.isDefault)?.id ?? addresses[0].id,
  selectedPaymentMethodId:
    paymentMethods.find((method) => method.isDefault)?.id ?? paymentMethods[0].id,
};

function normalizeCartItems(cart: CartItem[]) {
  return cart.map((item, index) => ({
    ...item,
    id: item.id || `line-restored-${index}-${item.menuItemId}`,
  }));
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_BRANCH":
      return { ...state, selectedBranchId: action.payload };
    case "TOGGLE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.includes(action.payload)
          ? state.favorites.filter((id) => id !== action.payload)
          : [...state.favorites, action.payload],
      };
    case "ADD_TO_CART": {
      const existing = state.cart.find(
        (item) =>
          item.menuItemId === action.payload.menuItemId &&
          item.addOnIds.join(",") === action.payload.addOnIds.join(","),
      );

      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item === existing ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          {
            id: `line-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            menuItemId: action.payload.menuItemId,
            quantity: 1,
            addOnIds: action.payload.addOnIds,
          },
        ],
      };
    }
    case "UPDATE_CART_QTY":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload.cartItemId
              ? { ...item, quantity: action.payload.quantity }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case "SET_CART_INSTRUCTIONS":
      return { ...state, specialInstructions: action.payload };
    case "APPLY_COUPON":
      return { ...state, appliedCoupon: action.payload };
    case "SET_ADDRESS":
      return { ...state, selectedAddressId: action.payload };
    case "SET_PAYMENT_METHOD":
      return { ...state, selectedPaymentMethodId: action.payload };
    case "REORDER": {
      const order = orderHistory.find((item) => item.id === action.payload);

      if (!order) {
        return state;
      }

      return {
        ...state,
        selectedBranchId: order.branchId,
        cart: order.itemIds.map((itemId) => ({
          id: `line-${itemId}`,
          menuItemId: itemId,
          quantity: 1,
          addOnIds: [],
        })),
      };
    }
    case "CLEAR_CART":
      return { ...state, cart: [] };
    default:
      return state;
  }
}

function getCartTotals(cart: CartItem[], coupon: string) {
  const subtotal = cart.reduce((sum, item) => {
    const menuItem = menuItems.find((entry) => entry.id === item.menuItemId);

    if (!menuItem) {
      return sum;
    }

    const addOnTotal = item.addOnIds.reduce((addOnSum, addOnId) => {
      const addOn = menuItem.addOns.find((entry) => entry.id === addOnId);
      return addOnSum + (addOn?.price ?? 0);
    }, 0);

    return sum + (menuItem.price + addOnTotal) * item.quantity;
  }, 0);

  const discount = coupon.trim().toUpperCase() === "GOLDEN20" ? subtotal * 0.2 : 0;
  const tax = subtotal * 0.08;
  const delivery = subtotal > 35 ? 0 : 3.5;

  return {
    subtotal,
    discount,
    tax,
    delivery,
    total: subtotal + tax + delivery - discount,
  };
}

export const AppStateContext = createContext<{
  state: State;
  selectedBranch: (typeof branches)[number];
  favoriteItems: typeof menuItems;
  selectedBranchMenu: typeof menuItems;
  cartDetails: Array<{
    cartItemId: string;
    item: (typeof menuItems)[number];
    quantity: number;
    addOnIds: string[];
    lineTotal: number;
  }>;
  totals: ReturnType<typeof getCartTotals>;
  profile: typeof userProfile;
  addresses: typeof addresses;
  paymentMethods: typeof paymentMethods;
  notifications: typeof notifications;
  orderHistory: typeof orderHistory;
  setBranch: (branchId: string) => void;
  toggleFavorite: (itemId: string) => void;
  addToCart: (menuItemId: string, addOnIds: string[]) => void;
  updateCartQty: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  setCartInstructions: (value: string) => void;
  applyCoupon: (code: string) => void;
  setAddress: (id: string) => void;
  setPaymentMethod: (id: string) => void;
  reorder: (orderId: string) => void;
  placeOrder: () => string;
} | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (value) => {
    if (typeof window === "undefined") {
      return value;
    }

    const saved = window.localStorage.getItem("optizenqor-state");
    if (!saved) {
      return value;
    }

    const parsed = JSON.parse(saved) as Partial<State>;

    return {
      ...value,
      ...parsed,
      cart: normalizeCartItems((parsed.cart as CartItem[] | undefined) ?? value.cart),
    };
  });

  useEffect(() => {
    window.localStorage.setItem("optizenqor-state", JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => {
    const selectedBranch =
      branches.find((branch) => branch.id === state.selectedBranchId) ?? branches[0];
    const favoriteItems = menuItems.filter((item) => state.favorites.includes(item.id));
    const selectedBranchMenu = menuItems.filter((item) =>
      item.availableBranchIds.includes(selectedBranch.id),
    );
    const cartDetails = state.cart
      .map((entry) => {
        const item = menuItems.find((menuItem) => menuItem.id === entry.menuItemId);
        if (!item) {
          return null;
        }

        const addOnTotal = entry.addOnIds.reduce((sum, addOnId) => {
          const addOn = item.addOns.find((currentAddOn) => currentAddOn.id === addOnId);
          return sum + (addOn?.price ?? 0);
        }, 0);

        return {
          cartItemId: entry.id,
          item,
          quantity: entry.quantity,
          addOnIds: entry.addOnIds,
          lineTotal: (item.price + addOnTotal) * entry.quantity,
        };
      })
      .filter(Boolean) as Array<{
      cartItemId: string;
      item: (typeof menuItems)[number];
      quantity: number;
      addOnIds: string[];
      lineTotal: number;
    }>;
    const totals = getCartTotals(state.cart, state.appliedCoupon);

    return {
      state,
      selectedBranch,
      favoriteItems,
      selectedBranchMenu,
      cartDetails,
      totals,
      profile: userProfile,
      addresses,
      paymentMethods,
      notifications,
      orderHistory,
      setBranch: (branchId: string) => dispatch({ type: "SET_BRANCH", payload: branchId }),
      toggleFavorite: (itemId: string) =>
        dispatch({ type: "TOGGLE_FAVORITE", payload: itemId }),
      addToCart: (menuItemId: string, addOnIds: string[]) =>
        dispatch({ type: "ADD_TO_CART", payload: { menuItemId, addOnIds } }),
      updateCartQty: (cartItemId: string, quantity: number) =>
        dispatch({ type: "UPDATE_CART_QTY", payload: { cartItemId, quantity } }),
      removeFromCart: (cartItemId: string) =>
        dispatch({ type: "REMOVE_FROM_CART", payload: cartItemId }),
      setCartInstructions: (value: string) =>
        dispatch({ type: "SET_CART_INSTRUCTIONS", payload: value }),
      applyCoupon: (code: string) => dispatch({ type: "APPLY_COUPON", payload: code }),
      setAddress: (id: string) => dispatch({ type: "SET_ADDRESS", payload: id }),
      setPaymentMethod: (id: string) =>
        dispatch({ type: "SET_PAYMENT_METHOD", payload: id }),
      reorder: (orderId: string) => dispatch({ type: "REORDER", payload: orderId }),
      placeOrder: () => {
        const orderNumber = `OPT-${Math.floor(10000 + Math.random() * 90000)}`;
        dispatch({ type: "CLEAR_CART" });
        return orderNumber;
      },
    };
  }, [state]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}
