import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { ShoppingCart, Trash2, Heart, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const Cart: React.FC = () => {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const { addToWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleMoveToWishlist = (projectId: string) => {
    const cartItem = items.find(item => item.project.id === projectId);
    if (cartItem) {
      addToWishlist(cartItem.project);
      removeFromCart(projectId);
    }
  };

  const handleCheckout = () => {
    // Navigate to checkout page
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Navigation />
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center py-16">
                <ShoppingCart className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
                <h1 className="text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">
                  Looks like you haven't added any projects to your cart yet.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/">
                    <Button>
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Continue Shopping
                    </Button>
                  </Link>
                  <Link to="/wishlist">
                    <Button variant="outline">
                      <Heart className="h-4 w-4 mr-2" />
                      View Wishlist
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            {/* Header - Mobile responsive */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Shopping Cart</h1>
                <p className="text-muted-foreground">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
                </p>
              </div>
              <Button variant="outline" onClick={clearCart} className="w-full sm:w-auto">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Cart
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4 order-2 lg:order-1">
                {items.map((item) => (
                  <Card key={item.project.id}>
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Project Image */}
                        <div className="w-full sm:w-32 h-32 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                          {item.project.image ? (
                            <img
                              src={item.project.image}
                              alt={item.project.title}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <div className="text-muted-foreground text-center">
                              <div className="text-2xl mb-2">📋</div>
                              <div className="text-xs">Project</div>
                            </div>
                          )}
                        </div>

                        {/* Project Details - Mobile responsive */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-lg text-foreground mb-1 line-clamp-2">
                                {item.project.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                {item.project.description.substring(0, 100)}...
                              </p>
                              <div className="flex flex-wrap gap-2 mb-3">
                                <Badge variant="secondary" className="text-xs">{item.project.category}</Badge>
                                <Badge variant="outline" className="text-xs">{item.project.domain}</Badge>
                                <Badge variant="outline" className="text-xs">Code: {item.project.code}</Badge>
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-xl sm:text-2xl font-bold text-primary">
                                ₹{item.project.price.toLocaleString()}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                per project
                              </p>
                            </div>
                          </div>

                          {/* Quantity Controls - Mobile responsive */}
                          <div className="space-y-4">
                            {/* Quantity Selector */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateQuantity(item.project.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="min-w-[2rem] text-center font-medium">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateQuantity(item.project.id, item.quantity + 1)}
                                >
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            {/* Action Buttons - Mobile responsive grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleMoveToWishlist(item.project.id)}
                                className="w-full"
                              >
                                <Heart className="h-4 w-4 mr-2" />
                                <span className="hidden sm:inline">Move to Wishlist</span>
                                <span className="sm:hidden">Wishlist</span>
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => removeFromCart(item.project.id)}
                                className="text-destructive hover:text-destructive w-full"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary - Mobile responsive */}
              <div className="lg:col-span-1 order-1 lg:order-2">
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle className="text-lg sm:text-xl">Order Summary</CardTitle>
                    <CardDescription>
                      Review your order before checkout
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.project.id} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            {item.project.title} × {item.quantity}
                          </span>
                          <span className="font-medium">
                            ₹{(item.project.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">₹{totalPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Processing Fee</span>
                        <span className="font-medium">₹0</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">GST (18%)</span>
                        <span className="font-medium">₹{(totalPrice * 0.18).toLocaleString()}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">
                        ₹{(totalPrice * 1.18).toLocaleString()}
                      </span>
                    </div>

                    <Button 
                      className="w-full" 
                      size="lg"
                      onClick={handleCheckout}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Proceed to Checkout
                    </Button>

                    <Link to="/" className="block">
                      <Button variant="outline" className="w-full">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Continue Shopping
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default Cart;
