import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { StoreProduct } from '@/types/ecommerce';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

// Mock product data
const mockProduct: StoreProduct = {
  id: 'product-1',
  storeId: 'store-1',
  product_name: 'Wireless Bluetooth Headphones Pro Max',
  brand_name: 'TechSound',
  product_mrp: 299.99,
  selling_price: 199.99,
  product_img: [
    '/api/placeholder/600/600?text=Headphones+1',
    '/api/placeholder/600/600?text=Headphones+2',
    '/api/placeholder/600/600?text=Headphones+3',
    '/api/placeholder/600/600?text=Headphones+4'
  ],
  product_category: 'Electronics',
  description: `Experience premium sound quality with our Wireless Bluetooth Headphones Pro Max. 
    Featuring advanced noise cancellation technology, 40-hour battery life, and premium materials 
    for ultimate comfort. Perfect for music lovers, gamers, and professionals who demand the best 
    audio experience.`,
  total_stock: 25,
  threshold_stock: 10,
  gst: 18,
  discount: true,
  discount_value: 33,
  discount_price: 199.99,
  hasVariants: true,
  availableVariants: [
    { name: 'Color', options: ['Midnight Black', 'Arctic White', 'Ocean Blue'] },
    { name: 'Size', options: ['Regular', 'Large'] }
  ],
  product_type: 'physical',
  specifications: {
    'Driver Size': '40mm',
    'Frequency Response': '20Hz - 20kHz',
    'Battery Life': '40 hours',
    'Charging Time': '2 hours',
    'Connectivity': 'Bluetooth 5.0, 3.5mm Jack',
    'Weight': '280g',
    'Warranty': '2 Years'
  },
  createdAt: new Date(),
  updatedAt: new Date()
};

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
        <img
          src={images[currentImageIndex]}
          alt={`${productName} - View ${currentImageIndex + 1}`}
          className="h-full w-full object-cover"
        />
        
        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
        
        {/* Image counter */}
        {images.length > 1 && (
          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Grid */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={cn(
                "aspect-square overflow-hidden rounded-lg bg-muted transition-all",
                index === currentImageIndex
                  ? "ring-2 ring-primary ring-offset-2"
                  : "hover:opacity-80"
              )}
            >
              <img
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface VariantSelectorProps {
  variants: Array<{ name: string; options: string[] }>;
  selectedVariants: { [key: string]: string };
  onVariantChange: (variantName: string, option: string) => void;
}

function VariantSelector({ variants, selectedVariants, onVariantChange }: VariantSelectorProps) {
  return (
    <div className="space-y-4">
      {variants.map((variant) => (
        <div key={variant.name}>
          <label className="font-medium text-sm mb-2 block">
            {variant.name}
            {selectedVariants[variant.name] && (
              <span className="text-muted-foreground ml-1">
                - {selectedVariants[variant.name]}
              </span>
            )}
          </label>
          <div className="flex flex-wrap gap-2">
            {variant.options.map((option) => (
              <button
                key={option}
                onClick={() => onVariantChange(variant.name, option)}
                className={cn(
                  "px-3 py-2 text-sm border rounded-md transition-colors",
                  selectedVariants[variant.name] === option
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary hover:bg-accent"
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductSpecifications({ specifications }: { specifications: { [key: string]: any } }) {
  return (
    <div className="space-y-3">
      {Object.entries(specifications).map(([key, value]) => (
        <div key={key} className="flex justify-between py-2 border-b border-border/50">
          <span className="font-medium text-sm">{key}</span>
          <span className="text-sm text-muted-foreground">{value}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { toast } = useToast();
  
  const [product, setProduct] = useState<StoreProduct | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load product data
  useEffect(() => {
    const loadProduct = async () => {
      setIsLoading(true);
      try {
        // In real app, this would call: await productsApi.getProductById(id)
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate loading
        setProduct(mockProduct);
        
        // Initialize variants with first options
        if (mockProduct.hasVariants && mockProduct.availableVariants.length > 0) {
          const initialVariants: { [key: string]: string } = {};
          mockProduct.availableVariants.forEach(variant => {
            if (variant.options.length > 0) {
              initialVariants[variant.name] = variant.options[0];
            }
          });
          setSelectedVariants(initialVariants);
        }
      } catch (error) {
        toast({
          title: "Error loading product",
          description: "Failed to load product details. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [id, toast]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg"></div>
              <div className="grid grid-cols-4 gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg"></div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-6 bg-muted rounded w-1/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
                <div className="h-4 bg-muted rounded w-4/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => navigate('/products')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariants);
    toast({
      title: "Added to cart",
      description: `${quantity} ${product.product_name} added to your cart.`,
      duration: 3000,
    });
  };

  const handleQuantityChange = (change: number) => {
    setQuantity(prev => Math.max(1, Math.min(product.total_stock, prev + change)));
  };

  const handleVariantChange = (variantName: string, option: string) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantName]: option
    }));
  };

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from favorites" : "Added to favorites",
      description: `${product.product_name} ${isFavorite ? 'removed from' : 'added to'} your favorites.`,
      duration: 2000,
    });
  };

  const discountPercentage = product.discount ?
    Math.round(((product.product_mrp - product.selling_price) / product.product_mrp) * 100) : 0;

  const isOutOfStock = product.total_stock <= 0;
  const isLowStock = product.total_stock <= product.threshold_stock && !isOutOfStock;
  const inCart = isInCart(product.id);
  const cartQuantity = getItemQuantity(product.id);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <ImageGallery images={product.product_img} productName={product.product_name} />
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            {product.brand_name && (
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                {product.brand_name}
              </p>
            )}
            <h1 className="text-3xl font-bold mb-2">{product.product_name}</h1>
            
            {/* Rating and Reviews */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < 4 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
                    )}
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-2">(4.2) • 127 reviews</span>
              </div>
            </div>

            {/* Category and Stock Status */}
            <div className="flex items-center space-x-2 mb-4">
              {product.product_category && (
                <Badge variant="secondary">{product.product_category}</Badge>
              )}
              {isOutOfStock && (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
              {isLowStock && (
                <Badge variant="outline" className="border-orange-500 text-orange-600">
                  Low Stock ({product.total_stock} left)
                </Badge>
              )}
              {!isOutOfStock && !isLowStock && (
                <Badge variant="outline" className="border-green-500 text-green-600">
                  In Stock
                </Badge>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold">
                ${product.selling_price.toFixed(2)}
              </span>
              {product.discount && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.product_mrp.toFixed(2)}
                  </span>
                  <Badge variant="destructive" className="text-sm">
                    {discountPercentage}% OFF
                  </Badge>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Price includes GST ({product.gst}%)
            </p>
          </div>

          <Separator />

          {/* Description */}
          <div>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Variants */}
          {product.hasVariants && product.availableVariants.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-4">Options</h3>
                <VariantSelector
                  variants={product.availableVariants}
                  selectedVariants={selectedVariants}
                  onVariantChange={handleVariantChange}
                />
              </div>
            </>
          )}

          <Separator />

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div>
              <label className="font-medium text-sm mb-2 block">Quantity</label>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.total_stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground ml-4">
                  {product.total_stock} available
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1"
                size="lg"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                {inCart ? `Add More (${cartQuantity} in cart)` : 'Add to Cart'}
              </Button>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleFavoriteToggle}
                  className={cn(
                    "px-4",
                    isFavorite && "text-red-500 border-red-500 hover:bg-red-50"
                  )}
                >
                  <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
                </Button>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="lg" className="px-4">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Copy Link</DropdownMenuItem>
                    <DropdownMenuItem>Share via Email</DropdownMenuItem>
                    <DropdownMenuItem>Share on Social</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <Truck className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium text-sm">Free Shipping</p>
                <p className="text-xs text-muted-foreground">Orders over $50</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <RotateCcw className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium text-sm">Easy Returns</p>
                <p className="text-xs text-muted-foreground">30-day policy</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <Shield className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium text-sm">Warranty</p>
                <p className="text-xs text-muted-foreground">2-year coverage</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="specifications" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews (127)</TabsTrigger>
            <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
          </TabsList>
          
          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ProductSpecifications specifications={product.specifications} />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Reviews coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="shipping" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping & Returns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Shipping Information</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Free shipping on orders over $50</li>
                    <li>• Standard shipping: 3-5 business days</li>
                    <li>• Express shipping: 1-2 business days (additional cost)</li>
                    <li>• Ships from authorized retailers</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Return Policy</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 30-day return window</li>
                    <li>• Items must be unused and in original packaging</li>
                    <li>• Free return shipping provided</li>
                    <li>• Refunds processed within 5-7 business days</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}