import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, MessageSquare, X, BarChart3, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types/user';

interface HeaderProps {
  cartItemsCount?: number;
  onSearchSubmit?: (query: string) => void;
  onToggleCart?: () => void;
  onToggleChat?: () => void;
  userRole?: UserRole;
  onRoleToggle?: (role: UserRole) => void;
  className?: string;
}

export default function Header({ 
  cartItemsCount = 0, 
  onSearchSubmit, 
  onToggleCart,
  onToggleChat,
  userRole = 'buyer',
  onRoleToggle,
  className 
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit?.(searchQuery.trim());
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };


  const NavLinks = () => (
    <>
      <Link 
        to="/products" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
      >
        Products
      </Link>
      <Link 
        to="/categories" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
      >
        Categories
      </Link>
      <Link 
        to="/stores" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
      >
        Stores
      </Link>
      <Link 
        to="/orders" 
        className="text-foreground/80 hover:text-foreground transition-colors font-medium"
      >
        Orders
      </Link>
    </>
  );

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-200",
        isScrolled && "shadow-sm",
        className
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">R</span>
            </div>
            <span className="font-bold text-xl text-foreground">RAG Shop</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <NavLinks />
        </nav>

        {/* Search Bar */}
        <div className="flex-1 max-w-sm mx-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4"
            />
          </form>
        </div>

        {/* Role Toggle */}
        <div className="flex items-center space-x-3 mr-4">
          <div className="flex items-center space-x-2 bg-muted rounded-full p-1">
            <button
              onClick={() => onRoleToggle?.('buyer')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium transition-all cursor-pointer hover:bg-background/80",
                userRole === 'buyer' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Buyer</span>
            </button>
            <button
              onClick={() => onRoleToggle?.('admin')}
              className={cn(
                "flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium transition-all cursor-pointer hover:bg-background/80",
                userRole === 'admin' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Admin</span>
            </button>
          </div>
          <Switch
            checked={userRole === 'admin'}
            onCheckedChange={(checked) => onRoleToggle?.(checked ? 'admin' : 'buyer')}
            className="data-[state=checked]:bg-blue-600"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* RAG Chat Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleChat}
            className="relative"
          >
            <MessageSquare className="h-5 w-5" />
            <span className="sr-only">AI Chat</span>
          </Button>

          {/* Shopping Cart */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCart}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs flex items-center justify-center"
              >
                {cartItemsCount > 99 ? '99+' : cartItemsCount}
              </Badge>
            )}
            <span className="sr-only">Shopping cart</span>
          </Button>

          {/* Guest User Indicator */}
          <div className="flex items-center space-x-2">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Guest User</span>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm">R</span>
                    </div>
                    <span className="font-bold text-xl text-foreground">RAG Shop</span>
                  </div>
                  
                  <nav className="flex flex-col space-y-4">
                    <Link 
                      to="/products" 
                      className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
                    >
                      Products
                    </Link>
                    <Link 
                      to="/categories" 
                      className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
                    >
                      Categories
                    </Link>
                    <Link 
                      to="/stores" 
                      className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
                    >
                      Stores
                    </Link>
                    <div className="border-t pt-4 mt-4">
                      <div className="text-sm text-muted-foreground py-2">
                        👋 Browsing as Guest
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Try our AI chat for personalized recommendations!
                      </div>
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}