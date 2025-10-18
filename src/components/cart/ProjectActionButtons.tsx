import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Heart, Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { Project } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';

interface ProjectActionButtonsProps {
  project: Project;
  layout?: 'horizontal' | 'vertical' | 'compact';
  showQuantity?: boolean;
  className?: string;
}

const ProjectActionButtons: React.FC<ProjectActionButtonsProps> = ({
  project,
  layout = 'horizontal',
  showQuantity = false,
  className = ''
}) => {
  const { addToCart, isInCart, getItemQuantity, updateQuantity } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToCart(project);
  };

  const handleWishlistToggle = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isInWishlist(project.id)) {
      removeFromWishlist(project.id);
    } else {
      addToWishlist(project);
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    updateQuantity(project.id, newQuantity);
  };

  const isInCartItem = isInCart(project.id);
  const isInWishlistItem = isInWishlist(project.id);
  const quantity = getItemQuantity(project.id);

  if (layout === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Button
          variant="outline"
          size="sm"
          onClick={handleWishlistToggle}
          className={`${isInWishlistItem ? 'bg-red-100 text-red-600 hover:bg-red-200 border-red-200' : ''}`}
        >
          <Heart className={`h-4 w-4 ${isInWishlistItem ? 'fill-current' : ''}`} />
        </Button>
        
        {isInCartItem && showQuantity ? (
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="min-w-[1.5rem] text-center text-sm font-medium">{quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        ) : (
          <Button
            variant={isInCartItem ? 'secondary' : 'default'}
            size="sm"
            onClick={handleAddToCart}
            className={`${isInCartItem ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''}`}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        )}
      </div>
    );
  }

  if (layout === 'vertical') {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <Button
          variant={isInCartItem ? 'secondary' : 'default'}
          onClick={handleAddToCart}
          className={`w-full ${isInCartItem ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isInCartItem ? 'In Cart' : 'Add to Cart'}
        </Button>
        
        <Button
          variant="outline"
          onClick={handleWishlistToggle}
          className={`w-full ${isInWishlistItem ? 'bg-red-100 text-red-600 hover:bg-red-200 border-red-200' : ''}`}
        >
          <Heart className={`h-4 w-4 mr-2 ${isInWishlistItem ? 'fill-current' : ''}`} />
          {isInWishlistItem ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </Button>
      </div>
    );
  }

  // Default horizontal layout
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Button
        variant={isInCartItem ? 'secondary' : 'default'}
        onClick={handleAddToCart}
        className={`${isInCartItem ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''}`}
      >
        <ShoppingCart className="h-4 w-4 mr-2" />
        {isInCartItem ? 'In Cart' : 'Add to Cart'}
      </Button>
      
      <Button
        variant="outline"
        onClick={handleWishlistToggle}
        className={`${isInWishlistItem ? 'bg-red-100 text-red-600 hover:bg-red-200 border-red-200' : ''}`}
      >
        <Heart className={`h-4 w-4 mr-2 ${isInWishlistItem ? 'fill-current' : ''}`} />
        {isInWishlistItem ? 'Remove' : 'Wishlist'}
      </Button>
    </div>
  );
};

export default ProjectActionButtons;
