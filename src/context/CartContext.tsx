import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import type { Watch, CartItem } from '../types/watch';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'ADD_ITEM'; payload: { watch: Watch; quantity?: number } }
  | { type: 'REMOVE_ITEM'; payload: { watchId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { watchId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

interface ToastInfo {
  message: string;
  watchName: string;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (watch: Watch, quantity?: number) => void;
  removeItem: (watchId: string) => void;
  updateQuantity: (watchId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  toast: ToastInfo | null;
}

const STORAGE_KEY = 'vertice_cart_v1';

const getInitialCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error al cargar la bolsa desde localStorage', e);
  }
  return [];
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'OPEN_CART':
      return { ...state, isOpen: true };
    case 'CLOSE_CART':
      return { ...state, isOpen: false };
    case 'ADD_ITEM': {
      const { watch, quantity = 1 } = action.payload;
      const existingIndex = state.items.findIndex(item => item.watch.id === watch.id);
      let newItems = [...state.items];
      
      if (existingIndex > -1) {
        const currentQty = newItems[existingIndex].quantity;
        const targetQty = currentQty + quantity;
        const finalQty = targetQty > watch.stock ? watch.stock : targetQty;
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: finalQty
        };
      } else {
        const finalQty = quantity > watch.stock ? watch.stock : quantity;
        newItems.push({ watch, quantity: finalQty });
      }
      return { ...state, items: newItems };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter(item => item.watch.id !== action.payload.watchId)
      };
    }
    case 'UPDATE_QUANTITY': {
      const { watchId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.watch.id !== watchId)
        };
      }
      return {
        ...state,
        items: state.items.map(item => {
          if (item.watch.id === watchId) {
            const validQty = quantity > item.watch.stock ? item.watch.stock : quantity;
            return { ...item, quantity: validQty };
          }
          return item;
        })
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: getInitialCart(),
    isOpen: false,
  });
  const [toast, setToast] = useState<ToastInfo | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch (e) {
      console.error('Error al guardar la bolsa en localStorage', e);
    }
  }, [state.items]);

  const openCart = () => dispatch({ type: 'OPEN_CART' });
  const closeCart = () => dispatch({ type: 'CLOSE_CART' });

  const addItem = (watch: Watch, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { watch, quantity } });
    setToast({
      message: 'Guardatiempo añadido a la bolsa',
      watchName: watch.name
    });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const removeItem = (watchId: string) => dispatch({ type: 'REMOVE_ITEM', payload: { watchId } });
  const updateQuantity = (watchId: string, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { watchId, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const totalItems = state.items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum: number, item: CartItem) => sum + (item.watch.price * item.quantity), 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        isOpen: state.isOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        toast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser utilizado dentro de un CartProvider');
  }
  return context;
};
