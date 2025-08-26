import React from 'react';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { CartItem as CartItemType } from '@/types/ecommerce';
import { cn } from '@/lib/utils';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

// Mock cart data - in real app this would come from context/state management
const mockCartItems: CartItemType[] = [
  {
    product: {
      id: '1',
      storeId: 'store1',
      product_name: 'Wireless Bluetooth Headphones',
      brand_name: 'TechSound',
      product_mrp: 199.99,
      selling_price: 149.99,
      product_img: ['/api/placeholder/300/300'],
      product_category: 'Electronics',
      description: 'Premium wireless headphones with noise cancellation',
      total_stock: 50,
      threshold_stock: 10,
      gst: 18,
      discount: true,
      discount_value: 25,
      discount_price: 149.99,
      hasVariants: true,
      availableVariants: [{ name: 'Color', options: ['Black', 'White'] }],
      product_type: 'physical',
      specifications: {},
      createdAt: new Date(),
      updatedAt: new Date()
    },
    quantity: 2,
    selectedVariants: { Color: 'Black' }
  },
  {
    product: {
      id: '2',
      storeId: 'store1',
      product_name: 'Smartphone Case',
      brand_name: 'ProtectPlus',
      product_mrp: 29.99,
      selling_price: 24.99,
      product_img: ['/api/placeholder/300/300'],
      product_category: 'Accessories',
      description: 'Durable phone case with screen protection',
      total_stock: 100,
      threshold_stock: 20,
      gst: 12,
      discount: false,
      discount_value: 0,
      discount_price: 0,
      hasVariants: false,
      availableVariants: [],
      product_type: 'physical',
      specifications: {},
      createdAt: new Date(),
      updatedAt: new Date()
    },
    quantity: 1,
    selectedVariants: {}
  }
];

function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity, selectedVariants } = item;
  const itemTotal = product.selling_price * quantity;

  return (
    <div className="flex items-start space-x-4 py-4">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <img
          src={product.product_img[0] || '/api/placeholder/80/80'}
          alt={product.product_name}
          className="h-20 w-20 rounded-lg object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-foreground line-clamp-2">
          {product.product_name}
        </h4>
        {product.brand_name && (
          <p className="text-xs text-muted-foreground mt-1">
            by {product.brand_name}
          </p>
        )}
        
        {/* Selected Variants */}
        {Object.keys(selectedVariants || {}).length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {Object.entries(selectedVariants || {}).map(([key, value]) => (
              <Badge key={key} variant="secondary" className="text-xs">
                {key}: {value}
              </Badge>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center space-x-2 mt-2">
          <span className="text-sm font-semibold text-foreground">
            ${product.selling_price.toFixed(2)}
          </span>
          {product.discount && (
            <span className="text-xs text-muted-foreground line-through">
              ${product.product_mrp.toFixed(2)}
            </span>
          )}
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onUpdateQuantity(product.id, Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm font-medium w-8 text-center">
              {quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold">
              ${itemTotal.toFixed(2)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => onRemove(product.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 p-3 rounded-full bg-muted">
        <ShoppingBag className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
      <p className="text-muted-foreground text-sm mb-6">
        Add some items to get started
      </p>
      <Button variant="outline">
        Continue Shopping
      </Button>
    </div>
  );
}


export function Cart({ isOpen, onClose, className }: CartProps) {
  const [cartItems, setCartItems] = React.useState<CartItemType[]>(mockCartItems);

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(items => items.filter(item => item.product.id !== productId));
  };

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => 
    sum + (item.product.selling_price * item.quantity), 0
  );
  const totalMRP = cartItems.reduce((sum, item) => 
    sum + (item.product.product_mrp * item.quantity), 0
  );
  const totalDiscount = totalMRP - subtotal;
  const estimatedTax = subtotal * 0.1; // 10% tax estimate
  const total = subtotal + estimatedTax;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className={cn("w-full sm:max-w-lg", className)}>
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Shopping Cart ({cartItems.length})</SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {cartItems.length === 0 ? (
            <EmptyCart />
          ) : (
            <>
              {/* Cart Items */}
              <ScrollArea className="flex-1 -mx-6">
                <div className="px-6">
                  {cartItems.map((item, index) => (
                    <React.Fragment key={item.product.id}>
                      <CartItem
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveItem}
                      />
                      {index < cartItems.length - 1 && <Separator />}
                    </React.Fragment>
                  ))}
                </div>
              </ScrollArea>

              {/* Order Summary */}
              <div className="border-t pt-4 mt-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${totalDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated Tax</span>
                    <span>${estimatedTax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button className="w-full mt-4" size="lg">
                  Proceed to Checkout
                </Button>

                {/* Continue Shopping */}
                <Button 
                  variant="outline" 
                  className="w-full mt-2"
                  onClick={onClose}
                >
                  Continue Shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}