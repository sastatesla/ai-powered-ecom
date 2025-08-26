import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, StoreProduct, Cart as CartType } from '@/types/ecommerce';

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  totalMRP: number;
  totalDiscount: number;
  totalGST: number;
  isLoading: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: StoreProduct; quantity?: number; selectedVariants?: { [key: string]: string } } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'HYDRATE_CART'; payload: CartItem[] };

interface CartContextType {
  cart: CartState;
  addToCart: (product: StoreProduct, quantity?: number, selectedVariants?: { [key: string]: string }) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
  isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'ragshop_cart';

function calculateTotals(items: CartItem[]): Omit<CartState, 'items' | 'isLoading'> {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalMRP = items.reduce((sum, item) => sum + (item.product.product_mrp * item.quantity), 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.product.selling_price * item.quantity), 0);
  const totalDiscount = totalMRP - totalPrice;
  const totalGST = items.reduce((sum, item) => {
    const itemTotal = item.product.selling_price * item.quantity;
    return sum + (itemTotal * (item.product.gst / 100));
  }, 0);

  return {
    totalItems,
    totalPrice,
    totalMRP,
    totalDiscount,
    totalGST,
  };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity = 1, selectedVariants = {} } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && 
        JSON.stringify(item.selectedVariants) === JSON.stringify(selectedVariants)
      );

      let newItems: CartItem[];
      
      if (existingItemIndex >= 0) {
        // Update existing item quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        newItems = [
          ...state.items,
          {
            product,
            quantity,
            selectedVariants,
          }
        ];
      }

      const totals = calculateTotals(newItems);
      return {
        ...state,
        items: newItems,
        ...totals,
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      
      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        const newItems = state.items.filter(item => item.product.id !== productId);
        const totals = calculateTotals(newItems);
        return {
          ...state,
          items: newItems,
          ...totals,
        };
      }

      const newItems = state.items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      );

      const totals = calculateTotals(newItems);
      return {
        ...state,
        items: newItems,
        ...totals,
      };
    }

    case 'REMOVE_ITEM': {
      const { productId } = action.payload;
      const newItems = state.items.filter(item => item.product.id !== productId);
      const totals = calculateTotals(newItems);
      return {
        ...state,
        items: newItems,
        ...totals,
      };
    }

    case 'CLEAR_CART': {
      return {
        ...state,
        items: [],
        totalItems: 0,
        totalPrice: 0,
        totalMRP: 0,
        totalDiscount: 0,
        totalGST: 0,
      };
    }

    case 'SET_LOADING': {
      return {
        ...state,
        isLoading: action.payload,
      };
    }

    case 'HYDRATE_CART': {
      const items = action.payload;
      const totals = calculateTotals(items);
      return {
        ...state,
        items,
        ...totals,
      };
    }

    default:
      return state;
  }
}

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  totalMRP: 0,
  totalDiscount: 0,
  totalGST: 0,
  isLoading: false,
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const cartItems: CartItem[] = JSON.parse(savedCart);
        dispatch({ type: 'HYDRATE_CART', payload: cartItems });
      }
    } catch (error) {
      console.error('Failed to load cart from storage:', error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
    } catch (error) {
      console.error('Failed to save cart to storage:', error);
    }
  }, [cart.items]);

  const addToCart = (
    product: StoreProduct,
    quantity: number = 1,
    selectedVariants: { [key: string]: string } = {}
  ) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity, selectedVariants },
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity },
    });
  };

  const removeFromCart = (productId: string) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: { productId },
    });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getItemQuantity = (productId: string): number => {
    const item = cart.items.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  };

  const isInCart = (productId: string): boolean => {
    return cart.items.some(item => item.product.id === productId);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemQuantity,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}