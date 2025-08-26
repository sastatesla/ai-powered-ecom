import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { RAGChatInterface } from '@/components/ecommerce/RAGChatInterface';
import { ChatProvider } from '@/contexts/ChatContext';
import { UserRole } from '@/types/user';
import { StoreProduct } from '@/types/ecommerce';
import { useToast } from '@/hooks/useToast';

interface ChatPageProps {
  userRole?: UserRole;
  className?: string;
}


export default function ChatPage({ userRole, className }: ChatPageProps) {
  const location = useLocation();
  const { toast } = useToast();

  // Handle product recommendation actions
  const handleProductRecommendation = (product: StoreProduct) => {
    toast({
      title: "Product Action",
      description: `Action performed on ${product.product_name}`,
    });
  };

  // Handle initial message from navigation state (can be implemented later if needed)
  useEffect(() => {
    if (location.state?.initialMessage) {
      // This could be used to pre-fill the chat input if needed
      console.log('Initial message from navigation:', location.state.initialMessage);
    }
  }, [location.state]);

  return (
    <ChatProvider>
      <RAGChatInterface
        onProductRecommendation={handleProductRecommendation}
        userRole={userRole}
        className={className}
      />
    </ChatProvider>
  );
}