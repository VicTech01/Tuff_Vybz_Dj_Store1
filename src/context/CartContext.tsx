import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type CurrencyCode = "KES" | "UGX" | "USD" | "GBP";

export interface CurrencyInfo {
  code: CurrencyCode;
  label: string;
  flag: string;
  symbol: string;
  rate: number; // relative to KES
}

export const CURRENCIES: CurrencyInfo[] = [
  { code: "KES", label: "Kenya", flag: "🇰🇪", symbol: "Ksh", rate: 1 },
  { code: "UGX", label: "Uganda", flag: "🇺🇬", symbol: "USh", rate: 25.33 },
  { code: "USD", label: "United States", flag: "🇺🇸", symbol: "$", rate: 0.0077 },
  { code: "GBP", label: "United Kingdom", flag: "🇬🇧", symbol: "£", rate: 0.0061 },
];

export interface CartItem {
  id: string;
  title: string;
  price: number; // in KES
  type: "plan" | "track";
  duration?: string;
  category?: string;
}

interface CartContextType {
  items: CartItem[];
  currency: CurrencyInfo;
  setCurrency: (c: CurrencyInfo) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  paymentOpen: boolean;
  setPaymentOpen: (open: boolean) => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  itemCount: number;
  totalKES: number;
  formatPrice: (kes: number) => string;
}

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [currency, setCurrencyState] = useState<CurrencyInfo>(CURRENCIES[0]);
  const [cartOpen, setCartOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);

  const setCurrency = useCallback((c: CurrencyInfo) => setCurrencyState(c), []);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
    setCartOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = items.length;
  const totalKES = items.reduce((sum, i) => sum + i.price, 0);

  const formatPrice = useCallback(
    (kes: number) => {
      const converted = kes * currency.rate;
      const formatted =
        currency.code === "USD" || currency.code === "GBP"
          ? converted.toFixed(2)
          : Math.round(converted).toLocaleString();
      return `${currency.symbol} ${formatted}`;
    },
    [currency]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        currency,
        setCurrency,
        cartOpen,
        setCartOpen,
        paymentOpen,
        setPaymentOpen,
        addItem,
        removeItem,
        clearCart,
        itemCount,
        totalKES,
        formatPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
