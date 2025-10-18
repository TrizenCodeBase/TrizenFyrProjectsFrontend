import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Project } from '@/contexts/CartContext';

interface FloatingActionButtonsProps {
  project: Project;
  className?: string;
}

const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
  project,
  className = ''
}) => {
  const { addToCart, isInCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToCart(project);
  };

  const handleAddToWishlist = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToWishlist(project);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3 ${className}`}>
      {/* Add to Cart Button */}
      <Button
        size="lg"
        className={`rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${
          isInCart(project.id)
            ? 'bg-green-600 hover:bg-green-700 text-white'
            : 'bg-purple-600 hover:bg-purple-700 text-white'
        }`}
        onClick={handleAddToCart}
      >
        <ShoppingCart className="h-5 w-5" />
        {isInCart(project.id) && (
          <span className="ml-2 text-sm font-medium">In Cart</span>
        )}
      </Button>

      {/* Add to Wishlist Button */}
      <Button
        size="lg"
        variant="outline"
        className={`rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${
          isInWishlist(project.id)
            ? 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100'
            : 'bg-white border-purple-300 text-purple-700 hover:bg-purple-50'
        }`}
        onClick={handleAddToWishlist}
      >
        <Heart className={`h-5 w-5 ${isInWishlist(project.id) ? 'fill-current' : ''}`} />
        {isInWishlist(project.id) && (
          <span className="ml-2 text-sm font-medium">Saved</span>
        )}
      </Button>
    </div>
  );
};

export default FloatingActionButtons;
