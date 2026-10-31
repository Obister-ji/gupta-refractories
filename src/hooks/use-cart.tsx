import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Product } from "@/data/products";
import { toast } from "sonner";

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productSlug: string) => void;
  updateQuantity: (productSlug: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load from sessionStorage on client mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("gupta_cart");
      if (stored) {
        try {
          setItems(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to load cart", e);
        }
      }
    }
  }, []);

  // Save to sessionStorage when items change
  const saveCart = (newItems: CartItem[]) => {
    setItems(newItems);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("gupta_cart", JSON.stringify(newItems));
    }
  };

  const addToCart = (product: Product, quantity = 1) => {
    if (product.badge === "out_of_stock" || product.badge === "coming_soon") {
      toast.error("This product is currently unavailable.");
      return;
    }

    const existingIndex = items.findIndex((i) => i.product.slug === product.slug);
    let newItems = [...items];

    if (existingIndex > -1) {
      newItems[existingIndex].quantity += quantity;
    } else {
      newItems.push({ product, quantity });
    }

    saveCart(newItems);
    toast.success(`Added ${product.name} to quotation list.`);
  };

  const removeFromCart = (productSlug: string) => {
    const newItems = items.filter((i) => i.product.slug !== productSlug);
    saveCart(newItems);
  };

  const updateQuantity = (productSlug: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productSlug);
      return;
    }
    const newItems = items.map((i) =>
      i.product.slug === productSlug ? { ...i, quantity } : i
    );
    saveCart(newItems);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
