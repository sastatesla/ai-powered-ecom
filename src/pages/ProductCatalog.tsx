import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Grid3X3, List, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { StoreProduct, ProductFilters, ProductSearchResult } from '@/types/ecommerce';
import { productsApi } from '@/apis/ecommerce';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

// Mock data for demonstration
const mockProducts: StoreProduct[] = Array.from({ length: 24 }, (_, i) => ({
  id: `product-${i + 1}`,
  storeId: 'store-1',
  product_name: `Product ${i + 1} - High Quality Item with Amazing Features`,
  brand_name: ['TechBrand', 'FashionCorp', 'HomeGoods', 'SportsPro'][i % 4],
  product_mrp: 99.99 + (i * 10),
  selling_price: 79.99 + (i * 8),
  product_img: [`/api/placeholder/400/400?text=Product${i + 1}`],
  product_category: ['Electronics', 'Fashion', 'Home & Garden', 'Sports'][i % 4],
  description: `This is a fantastic product with great features and quality materials.`,
  total_stock: Math.max(0, 50 - (i % 8) * 10),
  threshold_stock: 10,
  gst: 18,
  discount: i % 3 === 0,
  discount_value: i % 3 === 0 ? 20 : 0,
  discount_price: i % 3 === 0 ? 79.99 + (i * 8) : 0,
  hasVariants: i % 4 === 0,
  availableVariants: i % 4 === 0 ? [{ name: 'Color', options: ['Red', 'Blue', 'Green'] }] : [],
  product_type: 'physical',
  specifications: {},
  createdAt: new Date(),
  updatedAt: new Date(),
}));

const mockCategories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports'];
const mockBrands = ['TechBrand', 'FashionCorp', 'HomeGoods', 'SportsPro'];

interface FilterSidebarProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  availableCategories: string[];
  availableBrands: string[];
  priceRange: { min: number; max: number };
}

function FilterSidebar({ 
  filters, 
  onFiltersChange, 
  availableCategories,
  availableBrands,
  priceRange 
}: FilterSidebarProps) {
  const handleCategoryChange = (category: string, checked: boolean) => {
    const currentCategories = filters.category || [];
    const newCategories = checked
      ? [...currentCategories, category]
      : currentCategories.filter(c => c !== category);
    
    onFiltersChange({ ...filters, category: newCategories });
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    const currentBrands = filters.brands || [];
    const newBrands = checked
      ? [...currentBrands, brand]
      : currentBrands.filter(b => b !== brand);
    
    onFiltersChange({ ...filters, brands: newBrands });
  };

  const handlePriceRangeChange = (field: 'min' | 'max', value: string) => {
    const numValue = parseFloat(value) || 0;
    const newPriceRange = { ...filters.priceRange };
    newPriceRange[field] = numValue;
    onFiltersChange({ ...filters, priceRange: newPriceRange });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = !!(
    filters.category?.length || 
    filters.brands?.length || 
    filters.priceRange?.min || 
    filters.priceRange?.max ||
    filters.inStock !== undefined
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear All
          </Button>
        )}
      </div>

      {/* Stock Status */}
      <div>
        <h4 className="font-medium mb-3">Availability</h4>
        <div className="flex items-center space-x-2">
          <Switch
            id="in-stock"
            checked={filters.inStock === true}
            onCheckedChange={(checked) => 
              onFiltersChange({ ...filters, inStock: checked ? true : undefined })
            }
          />
          <label htmlFor="in-stock" className="text-sm">In Stock Only</label>
        </div>
      </div>

      <Separator />

      {/* Categories */}
      <div>
        <h4 className="font-medium mb-3">Categories</h4>
        <div className="space-y-2">
          {availableCategories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={filters.category?.includes(category) || false}
                onCheckedChange={(checked) => 
                  handleCategoryChange(category, checked as boolean)
                }
              />
              <label
                htmlFor={`category-${category}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Brands */}
      <div>
        <h4 className="font-medium mb-3">Brands</h4>
        <div className="space-y-2">
          {availableBrands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands?.includes(brand) || false}
                onCheckedChange={(checked) => 
                  handleBrandChange(brand, checked as boolean)
                }
              />
              <label
                htmlFor={`brand-${brand}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-3">Price Range</h4>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground">Min Price</label>
              <Input
                type="number"
                placeholder="0"
                value={filters.priceRange?.min || ''}
                onChange={(e) => handlePriceRangeChange('min', e.target.value)}
                className="h-8"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Max Price</label>
              <Input
                type="number"
                placeholder={priceRange.max.toString()}
                value={filters.priceRange?.max || ''}
                onChange={(e) => handlePriceRangeChange('max', e.target.value)}
                className="h-8"
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Range: ${priceRange.min} - ${priceRange.max}
          </p>
        </div>
      </div>
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-square w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex justify-between">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-8 w-16" />
      </div>
    </div>
  );
}

export default function ProductCatalog() {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price_low' | 'price_high' | 'newest'>('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const { toast } = useToast();

  // Mock data for now
  const availableCategories = mockCategories;
  const availableBrands = mockBrands;
  const priceRange = { min: 0, max: 500 };

  // Load products
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        // In real app, this would call the API
        // const response = await productsApi.getProducts({ ...filters, sortBy, searchQuery });
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Filter mock data
        let filteredProducts = mockProducts;
        
        if (searchQuery) {
          filteredProducts = filteredProducts.filter(p =>
            p.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand_name?.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        
        if (filters.category?.length) {
          filteredProducts = filteredProducts.filter(p =>
            filters.category!.includes(p.product_category!)
          );
        }
        
        if (filters.brands?.length) {
          filteredProducts = filteredProducts.filter(p =>
            filters.brands!.includes(p.brand_name!)
          );
        }
        
        if (filters.inStock) {
          filteredProducts = filteredProducts.filter(p => p.total_stock > 0);
        }
        
        if (filters.priceRange) {
          filteredProducts = filteredProducts.filter(p => {
            const price = p.selling_price;
            const min = filters.priceRange!.min || 0;
            const max = filters.priceRange!.max || Infinity;
            return price >= min && price <= max;
          });
        }
        
        // Sort products
        switch (sortBy) {
          case 'price_low':
            filteredProducts.sort((a, b) => a.selling_price - b.selling_price);
            break;
          case 'price_high':
            filteredProducts.sort((a, b) => b.selling_price - a.selling_price);
            break;
          case 'newest':
            filteredProducts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
            break;
          default:
            filteredProducts.sort((a, b) => a.product_name.localeCompare(b.product_name));
        }
        
        setProducts(filteredProducts);
      } catch (error) {
        toast({
          title: "Error loading products",
          description: "Failed to load products. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [filters, searchQuery, sortBy, toast]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.category?.length) count += filters.category.length;
    if (filters.brands?.length) count += filters.brands.length;
    if (filters.inStock) count += 1;
    if (filters.priceRange?.min || filters.priceRange?.max) count += 1;
    return count;
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Product Catalog</h1>
        
        {/* Search and Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Sort */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Sort by
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortBy('name')}>
                  Name A-Z
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price_low')}>
                  Price: Low to High
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price_high')}>
                  Price: High to Low
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('newest')}>
                  Newest First
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* View Mode */}
            <div className="hidden md:flex items-center border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Mobile Filters */}
            <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="destructive" className="ml-2 h-5 px-1.5 text-xs">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterSidebar
                    filters={filters}
                    onFiltersChange={setFilters}
                    availableCategories={availableCategories}
                    availableBrands={availableBrands}
                    priceRange={priceRange}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {filters.category?.map((category) => (
              <Badge key={category} variant="secondary" className="text-xs">
                {category}
                <button
                  onClick={() => {
                    const newCategories = filters.category!.filter(c => c !== category);
                    setFilters({ ...filters, category: newCategories });
                  }}
                  className="ml-1 hover:bg-muted-foreground/20 rounded-sm"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {filters.brands?.map((brand) => (
              <Badge key={brand} variant="secondary" className="text-xs">
                {brand}
                <button
                  onClick={() => {
                    const newBrands = filters.brands!.filter(b => b !== brand);
                    setFilters({ ...filters, brands: newBrands });
                  }}
                  className="ml-1 hover:bg-muted-foreground/20 rounded-sm"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {filters.inStock && (
              <Badge variant="secondary" className="text-xs">
                In Stock Only
                <button
                  onClick={() => setFilters({ ...filters, inStock: undefined })}
                  className="ml-1 hover:bg-muted-foreground/20 rounded-sm"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-8">
        {/* Desktop Filters */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-24">
            <FilterSidebar
              filters={filters}
              onFiltersChange={setFilters}
              availableCategories={availableCategories}
              availableBrands={availableBrands}
              priceRange={priceRange}
            />
          </div>
        </div>

        {/* Products Grid/List */}
        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-muted-foreground">
              {isLoading ? 'Loading...' : `${products.length} products found`}
            </p>
          </div>

          {isLoading ? (
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid'
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            )}>
              {Array.from({ length: 12 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="mx-auto h-12 w-12 text-muted-foreground mb-4">
                <Search className="h-full w-full" />
              </div>
              <h3 className="text-lg font-medium mb-2">No products found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filters
              </p>
              <Button onClick={() => {
                setFilters({});
                setSearchQuery('');
              }}>
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid'
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1 lg:grid-cols-2"
            )}>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={(product) => {
                    // Navigate to product detail page
                    console.log('View product:', product);
                  }}
                  onQuickView={(product) => {
                    // Open quick view modal
                    console.log('Quick view product:', product);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}