import React from 'react';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { StoreProduct } from '@/types/ecommerce';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: StoreProduct;
  onQuickView?: (product: StoreProduct) => void;
  onViewDetails?: (product: StoreProduct) => void;
  className?: string;
}

export function ProductCard({ 
  product, 
  onQuickView, 
  onViewDetails,
  className 
}: ProductCardProps) {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { toast } = useToast();
  const [isFavorite, setIsFavorite] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  const inCart = isInCart(product.id);
  const cartQuantity = getItemQuantity(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.product_name} has been added to your cart.`,
      duration: 3000,
    });
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from favorites" : "Added to favorites",
      description: `${product.product_name} ${isFavorite ? 'removed from' : 'added to'} your favorites.`,
      duration: 2000,
    });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const discountPercentage = product.discount ? 
    Math.round(((product.product_mrp - product.selling_price) / product.product_mrp) * 100) : 0;

  const isOutOfStock = product.total_stock <= 0;
  const isLowStock = product.total_stock <= product.threshold_stock && !isOutOfStock;

  return (
    <Card
      className={cn(
        "group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg border-0 bg-card",
        "hover:scale-[1.02] hover:shadow-xl",
        isOutOfStock && "opacity-60",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails?.(product)}
    >
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.product_img[0] || '/api/placeholder/300/300'}
            alt={product.product_name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Discount Badge */}
          {product.discount && discountPercentage > 0 && (
            <Badge
              variant="destructive"
              className="absolute top-3 left-3 px-2 py-1"
            >
              {discountPercentage}% OFF
            </Badge>
          )}

          {/* Stock Status Badge */}
          {isOutOfStock && (
            <Badge
              variant="secondary"
              className="absolute top-3 right-3 px-2 py-1 bg-background/90 text-muted-foreground"
            >
              Out of Stock
            </Badge>
          )}
          {isLowStock && (
            <Badge
              variant="outline"
              className="absolute top-3 right-3 px-2 py-1 bg-background/90 border-orange-500 text-orange-600"
            >
              Low Stock
            </Badge>
          )}

          {/* Action Buttons Overlay */}
          <div
            className={cn(
              "absolute inset-0 bg-black/20 flex items-center justify-center gap-2 transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0"
            )}
          >
            <Button
              size="icon"
              variant="secondary"
              onClick={handleFavoriteToggle}
              className="h-10 w-10 rounded-full bg-background/90 hover:bg-background shadow-lg"
            >
              <Heart 
                className={cn(
                  "h-4 w-4 transition-colors",
                  isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"
                )} 
              />
            </Button>
            
            {onQuickView && (
              <Button
                size="icon"
                variant="secondary"
                onClick={handleQuickView}
                className="h-10 w-10 rounded-full bg-background/90 hover:bg-background shadow-lg"
              >
                <Eye className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}
            
            {!isOutOfStock && (
              <Button
                size="icon"
                onClick={handleAddToCart}
                className="h-10 w-10 rounded-full shadow-lg"
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Brand */}
          {product.brand_name && (
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              {product.brand_name}
            </p>
          )}

          {/* Product Name */}
          <h3 className="font-medium text-sm leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.product_name}
          </h3>

          {/* Category */}
          {product.product_category && (
            <p className="text-xs text-muted-foreground mb-2">
              {product.product_category}
            </p>
          )}

          {/* Rating (Mock - would come from reviews) */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3 w-3",
                    i < 4 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">(4.2)</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-foreground">
                ${product.selling_price.toFixed(2)}
              </span>
              {product.discount && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.product_mrp.toFixed(2)}
                </span>
              )}
            </div>
            
            {/* Add to Cart Button (Mobile) */}
            <div className="md:hidden">
              {inCart ? (
                <Badge variant="secondary" className="text-xs">
                  In Cart ({cartQuantity})
                </Badge>
              ) : (
                <Button
                  size="sm"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="h-8 px-3"
                >
                  <ShoppingCart className="h-3 w-3 mr-1" />
                  Add
                </Button>
              )}
            </div>
          </div>

          {/* Variants Info */}
          {product.hasVariants && product.availableVariants.length > 0 && (
            <div className="mt-2">
              <p className="text-xs text-muted-foreground">
                {product.availableVariants.length} variant{product.availableVariants.length > 1 ? 's' : ''} available
              </p>
            </div>
          )}

          {/* Cart Status (Desktop) */}
          {inCart && (
            <div className="hidden md:block mt-2">
              <Badge variant="secondary" className="text-xs w-full justify-center">
                In Cart ({cartQuantity})
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}