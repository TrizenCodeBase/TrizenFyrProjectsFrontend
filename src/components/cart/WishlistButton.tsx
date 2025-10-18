import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { Project } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';

interface WishlistButtonProps {
  project: Project;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showText?: boolean;
}

const WishlistButton: React.FC<WishlistButtonProps> = ({
  project,
  variant = 'outline',
  size = 'default',
  className = '',
  showText = false
}) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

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

  const isInWishlistItem = isInWishlist(project.id);

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleWishlistToggle}
      className={`${isInWishlistItem ? 'bg-red-100 text-red-600 hover:bg-red-200 border-red-200' : ''} ${className}`}
    >
      <Heart 
        className={`h-4 w-4 ${showText ? 'mr-2' : ''} ${isInWishlistItem ? 'fill-current' : ''}`} 
      />
      {showText && (isInWishlistItem ? 'Remove from Wishlist' : 'Add to Wishlist')}
    </Button>
  );
};

export default WishlistButton;
