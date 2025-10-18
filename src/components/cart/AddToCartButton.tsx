import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Project } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';

interface AddToCartButtonProps {
  project: Project;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showQuantity?: boolean;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  project,
  variant = 'default',
  size = 'default',
  className = '',
  showQuantity = false
}) => {
  const { addToCart, isInCart, getItemQuantity, updateQuantity } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToCart(project);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    updateQuantity(project.id, newQuantity);
  };

  const isInCartItem = isInCart(project.id);
  const quantity = getItemQuantity(project.id);

  if (showQuantity && isInCartItem) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleQuantityChange(quantity - 1)}
          disabled={quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="min-w-[2rem] text-center font-medium">{quantity}</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleQuantityChange(quantity + 1)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant={isInCartItem ? 'secondary' : variant}
      size={size}
      onClick={handleAddToCart}
      className={`${isInCartItem ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''} ${className}`}
    >
      <ShoppingCart className="h-4 w-4 mr-2" />
      {isInCartItem ? 'In Cart' : 'Add to Cart'}
    </Button>
  );
};

export default AddToCartButton;
