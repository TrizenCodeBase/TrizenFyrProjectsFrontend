import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';

export interface Project {
  id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  technology: string[];
  domain: string;
  code: string;
  features: string[];
  deliverables: string[];
}

export interface CartItem {
  project: Project;
  quantity: number;
  addedAt: Date;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (project: Project) => void;
  removeFromCart: (projectId: string) => void;
  updateQuantity: (projectId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (projectId: string) => boolean;
  getItemQuantity: (projectId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Convert addedAt strings back to Date objects
        const cartWithDates = parsedCart.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt)
        }));
        setItems(cartWithDates);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        localStorage.removeItem('cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (project: Project) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.project.id === project.id);
      
      if (existingItem) {
        // If item already exists, increase quantity
        const updatedItems = prevItems.map(item =>
          item.project.id === project.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        toast.success(`${project.title} quantity updated in cart`);
        return updatedItems;
      } else {
        // Add new item to cart
        const newItem: CartItem = {
          project,
          quantity: 1,
          addedAt: new Date()
        };
        toast.success(`${project.title} added to cart`);
        return [...prevItems, newItem];
      }
    });
  };

  const removeFromCart = (projectId: string) => {
    setItems(prevItems => {
      const item = prevItems.find(item => item.project.id === projectId);
      const updatedItems = prevItems.filter(item => item.project.id !== projectId);
      if (item) {
        toast.success(`${item.project.title} removed from cart`);
      }
      return updatedItems;
    });
  };

  const updateQuantity = (projectId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(projectId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.project.id === projectId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    toast.success('Cart cleared');
  };

  const isInCart = (projectId: string): boolean => {
    return items.some(item => item.project.id === projectId);
  };

  const getItemQuantity = (projectId: string): number => {
    const item = items.find(item => item.project.id === projectId);
    return item ? item.quantity : 0;
  };

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = items.reduce((total, item) => total + (item.project.price * item.quantity), 0);

  const value: CartContextType = {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
