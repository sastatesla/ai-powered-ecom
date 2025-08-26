import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';

import Footer from './Footer';
import { Cart } from '@/components/ecommerce/Cart';
import { RAGChat } from '@/components/ecommerce/RAGChat';
import { CartProvider } from '@/contexts/CartContext';
import { ChatProvider } from '@/contexts/ChatContext';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types/user';

interface MainLayoutProps {
  children?: React.ReactNode;
  userRole?: UserRole;
  onRoleChange?: (role: UserRole) => void;
  className?: string;
}

export default function MainLayout({ children, userRole = 'buyer', onRoleChange, className }: MainLayoutProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const location = useLocation();
  const { toast } = useToast();
  
  // Check if we're on the chat page to adjust layout
  const isChatPage = location.pathname === '/chat';

  // Close cart and chat when navigating to new pages
  useEffect(() => {
    setIsCartOpen(false);
    setIsChatOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when chat or cart is open
  useEffect(() => {
    if (isChatOpen || isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
    };
  }, [isChatOpen, isCartOpen]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K to open search (handled by Header)
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Focus search input in header
        const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }
      
      // Ctrl/Cmd + Shift + C to open cart
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        setIsCartOpen(true);
      }
      
      // Ctrl/Cmd + Shift + A to open AI chat
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        setIsChatOpen(true);
      }
      
      // Escape to close overlays
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsChatOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchSubmit = (query: string) => {
    // This will be handled by the Header component's navigation
    console.log('Search query:', query);
  };

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
    // Close chat if open
    if (isChatOpen) {
      setIsChatOpen(false);
    }
  };

  const handleChatToggle = () => {
    setIsChatOpen(!isChatOpen);
    // Close cart if open
    if (isCartOpen) {
      setIsCartOpen(false);
    }
  };

  const handleAddToCart = (_productId: string, quantity: number = 1) => {
    // This would typically be handled by CartContext
    setCartItemsCount(prev => prev + quantity);
    toast({
      title: "Added to cart",
      description: `${quantity} item(s) added to your cart`,
      duration: 2000,
    });
  };

  return (
    <CartProvider>
      <ChatProvider>
        <div className={cn(isChatPage ? "h-screen flex flex-col" : "min-h-screen flex flex-col", className)}>
          {/* Header */}
          <Header
            cartItemsCount={cartItemsCount}
            onSearchSubmit={handleSearchSubmit}
            onToggleCart={handleCartToggle}
            onToggleChat={handleChatToggle}
            userRole={userRole}
            onRoleToggle={onRoleChange}
          />

          {/* Main Content */}
          <main className={cn("flex-1 relative", isChatPage ? "flex flex-col min-h-0" : "flex flex-col")}>
            {/* Page Content */}
            <div className={cn("w-full", isChatPage ? "flex-1 flex flex-col min-h-0" : "overflow-auto")}>
              {children || <Outlet />}
            </div>

            {/* Cart Sidebar */}
            <Cart 
              isOpen={isCartOpen} 
              onClose={() => setIsCartOpen(false)}
            />

            {/* RAG Chat Interface */}
            <RAGChat 
              isOpen={isChatOpen} 
              onClose={() => setIsChatOpen(false)}
              userRole={userRole}
              onProductRecommendation={(product) => {
                // Handle product recommendation click
                console.log('Product recommendation clicked:', product);
              }}
            />

            {/* Floating Action Button for Chat (mobile) */}
            {!isChatOpen && !isCartOpen && (
              <button
                onClick={() => setIsChatOpen(true)}
                className={cn(
                  "fixed bottom-6 right-6 z-40 md:hidden",
                  "h-14 w-14 rounded-full bg-primary text-primary-foreground",
                  "shadow-lg hover:shadow-xl transition-all duration-200",
                  "flex items-center justify-center",
                  "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  "border-2 border-background"
                )}
                aria-label="Open AI Chat"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
            )}

            {/* Background overlay when cart or chat is open */}
            {(isCartOpen || isChatOpen) && (
              <div 
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsChatOpen(false);
                }}
              />
            )}
          </main>

          {/* Footer - hidden on chat page */}
          {!isChatPage && <Footer />}

          {/* Keyboard shortcuts info (hidden, for screen readers) */}
          <div className="sr-only">
            <p>Keyboard shortcuts: Ctrl+K for search, Ctrl+Shift+C for cart, Ctrl+Shift+A for AI chat, Escape to close overlays</p>
          </div>
        </div>
      </ChatProvider>
    </CartProvider>
  );
}