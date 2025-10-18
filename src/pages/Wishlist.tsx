import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { Heart, ShoppingCart, Trash2, ArrowLeft, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const Wishlist: React.FC = () => {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (projectId: string) => {
    const wishlistItem = items.find(item => item.project.id === projectId);
    if (wishlistItem) {
      addToCart(wishlistItem.project);
      removeFromWishlist(projectId);
    }
  };

  const handleMoveAllToCart = () => {
    items.forEach(item => {
      addToCart(item.project);
    });
    clearWishlist();
  };

  if (items.length === 0) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Navigation />
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center py-16">
                <Heart className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
                <h1 className="text-3xl font-bold text-foreground mb-4">Your Wishlist is Empty</h1>
                <p className="text-muted-foreground mb-8">
                  Save projects you're interested in to your wishlist for later.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/">
                    <Button>
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Browse Projects
                    </Button>
                  </Link>
                  <Link to="/cart">
                    <Button variant="outline">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      View Cart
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
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Wishlist</h1>
                <p className="text-muted-foreground">
                  {items.length} {items.length === 1 ? 'project' : 'projects'} saved
                </p>
              </div>
              <div className="flex gap-2">
                {items.length > 0 && (
                  <Button onClick={handleMoveAllToCart}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add All to Cart
                  </Button>
                )}
                <Button variant="outline" onClick={clearWishlist}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Wishlist
                </Button>
              </div>
            </div>

            {/* Wishlist Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <Card key={item.project.id} className="group hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    {/* Project Image */}
                    <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center mb-4">
                      {item.project.image ? (
                        <img
                          src={item.project.image}
                          alt={item.project.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="text-muted-foreground text-center">
                          <div className="text-4xl mb-2">📋</div>
                          <div className="text-sm">Project</div>
                        </div>
                      )}
                    </div>

                    {/* Project Details */}
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg text-foreground mb-1 line-clamp-2">
                          {item.project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {item.project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{item.project.category}</Badge>
                        <Badge variant="outline">{item.project.domain}</Badge>
                        <Badge variant="outline">Code: {item.project.code}</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-primary">
                          ₹{item.project.price.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Added {item.addedAt.toLocaleDateString()}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2">
                        <Button
                          className="flex-1"
                          onClick={() => handleMoveToCart(item.project.id)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => removeFromWishlist(item.project.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            {items.length > 0 && (
              <div className="mt-12 text-center">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">Ready to purchase?</h3>
                    <p className="text-muted-foreground mb-4">
                      Move your favorite projects to cart and proceed to checkout.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button onClick={handleMoveAllToCart} size="lg">
                        <Plus className="h-4 w-4 mr-2" />
                        Add All to Cart
                      </Button>
                      <Link to="/cart">
                        <Button variant="outline" size="lg">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          View Cart
                        </Button>
                      </Link>
                      <Link to="/">
                        <Button variant="outline" size="lg">
                          <ArrowLeft className="h-4 w-4 mr-2" />
                          Continue Shopping
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default Wishlist;
