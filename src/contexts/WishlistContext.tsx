import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';
import { Project } from './CartContext';

export interface WishlistItem {
  project: Project;
  addedAt: Date;
}

interface WishlistContextType {
  items: WishlistItem[];
  addToWishlist: (project: Project) => void;
  removeFromWishlist: (projectId: string) => void;
  clearWishlist: () => void;
  isInWishlist: (projectId: string) => boolean;
  moveToCart: (projectId: string) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

interface WishlistProviderProps {
  children: ReactNode;
}

export const WishlistProvider: React.FC<WishlistProviderProps> = ({ children }) => {
  const [items, setItems] = useState<WishlistItem[]>([]);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      try {
        const parsedWishlist = JSON.parse(savedWishlist);
        // Convert addedAt strings back to Date objects
        const wishlistWithDates = parsedWishlist.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt)
        }));
        setItems(wishlistWithDates);
      } catch (error) {
        console.error('Error loading wishlist from localStorage:', error);
        localStorage.removeItem('wishlist');
      }
    }
  }, []);

  // Save wishlist to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(items));
  }, [items]);

  const addToWishlist = (project: Project) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.project.id === project.id);
      
      if (existingItem) {
        toast.info(`${project.title} is already in your wishlist`);
        return prevItems;
      } else {
        const newItem: WishlistItem = {
          project,
          addedAt: new Date()
        };
        toast.success(`${project.title} added to wishlist`);
        return [...prevItems, newItem];
      }
    });
  };

  const removeFromWishlist = (projectId: string) => {
    setItems(prevItems => {
      const item = prevItems.find(item => item.project.id === projectId);
      const updatedItems = prevItems.filter(item => item.project.id !== projectId);
      if (item) {
        toast.success(`${item.project.title} removed from wishlist`);
      }
      return updatedItems;
    });
  };

  const clearWishlist = () => {
    setItems([]);
    toast.success('Wishlist cleared');
  };

  const isInWishlist = (projectId: string): boolean => {
    return items.some(item => item.project.id === projectId);
  };

  const moveToCart = (projectId: string) => {
    const wishlistItem = items.find(item => item.project.id === projectId);
    if (wishlistItem) {
      // This will be handled by the component that uses both contexts
      removeFromWishlist(projectId);
      return wishlistItem.project;
    }
    return null;
  };

  const value: WishlistContextType = {
    items,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    moveToCart,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
