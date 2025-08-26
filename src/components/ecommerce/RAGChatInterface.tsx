import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, ShoppingCart, Sparkles, RefreshCw, TrendingUp, TrendingDown, BarChart3, Activity, AlertTriangle, CheckCircle, Clock, DollarSign, ChevronDown, ChevronRight, Lightbulb, Target, Zap, Copy, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { ChatMessage, StoreProduct, LLMStatus, AnalyticsInsights } from '@/types/ecommerce';
import { UserRole } from '@/types/user';
import { useChat } from '@/contexts/ChatContext';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/useToast';
import { PremiumAnalyticsDashboard } from './premium-analytics';

interface RAGChatInterfaceProps {
  onProductRecommendation?: (product: StoreProduct) => void;
  userRole?: UserRole;
  className?: string;
}

interface ProductRecommendationCardProps {
  product: StoreProduct;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
}


interface EnhancedMessageRendererProps {
  content: string;
  isUser: boolean;
}

interface CopyButtonProps {
  text: string;
}

// Admin-specific suggested questions (now more flexible and open-ended)
const adminSuggestedQuestions = [
  "What insights can you provide about our business performance?",
  "How are our sales trending this period?",
  "What recommendations do you have for improving revenue?",
  "Analyze our inventory and suggest optimizations",
  "What are our biggest opportunities for growth?",
  "Show me key performance indicators and their trends",
  "What actions should we prioritize right now?",
  "Help me understand our customer behavior patterns"
];

// User-specific suggested questions
const userSuggestedQuestions = [
  "Show me headphones under $100",
  "What are the best smartphones available?",
  "I need a laptop for gaming",
  "Find eco-friendly products",
  "Show me today's deals",
  "Compare iPhone vs Android phones",
  "Best products for college students",
  "Show wireless accessories"
];



function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
    >
      {copied ? (
        <CheckCircle className="h-3 w-3 text-green-600" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
    </Button>
  );
}

function EnhancedMessageRenderer({ content, isUser }: EnhancedMessageRendererProps) {
  // Custom markdown components for better styling
  const components = {
    // Enhanced headings
    h1: ({ children }: any) => (
      <h1 className="text-2xl font-bold mt-6 mb-4 text-foreground border-b pb-2">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-xl font-semibold mt-5 mb-3 text-foreground">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-lg font-medium mt-4 mb-2 text-foreground">{children}</h3>
    ),
    // Enhanced paragraphs
    p: ({ children }: any) => (
      <p className="mb-3 leading-relaxed text-foreground/90">{children}</p>
    ),
    // Enhanced lists
    ul: ({ children }: any) => (
      <ul className="mb-4 ml-4 space-y-1 list-disc marker:text-muted-foreground">{children}</ul>
    ),
    ol: ({ children }: any) => (
      <ol className="mb-4 ml-4 space-y-1 list-decimal marker:text-muted-foreground">{children}</ol>
    ),
    li: ({ children }: any) => (
      <li className="text-foreground/90 leading-relaxed">{children}</li>
    ),
    // Enhanced blockquotes
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-muted-foreground/30 pl-4 my-4 italic text-muted-foreground bg-muted/30 py-3 rounded-r">
        {children}
      </blockquote>
    ),
    // Enhanced code blocks
    code: ({ children, className }: any) => {
      const isInline = !className;
      if (isInline) {
        return (
          <code className="bg-muted px-2 py-1 rounded text-sm font-mono text-foreground border">
            {children}
          </code>
        );
      }
      return (
        <div className="group relative">
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto border">
            <code className={className}>{children}</code>
          </pre>
          <div className="absolute top-2 right-2">
            <CopyButton text={String(children)} />
          </div>
        </div>
      );
    },
    // Enhanced tables
    table: ({ children }: any) => (
      <div className="overflow-x-auto my-4">
        <table className="min-w-full border border-muted-foreground/20 rounded-lg">
          {children}
        </table>
      </div>
    ),
    th: ({ children }: any) => (
      <th className="border border-muted-foreground/20 px-4 py-2 bg-muted font-semibold text-left">
        {children}
      </th>
    ),
    td: ({ children }: any) => (
      <td className="border border-muted-foreground/20 px-4 py-2">{children}</td>
    ),
    // Enhanced strong and emphasis
    strong: ({ children }: any) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }: any) => (
      <em className="italic text-foreground/90">{children}</em>
    ),
    // Enhanced horizontal rule
    hr: () => <Separator className="my-6" />,
  };

  return (
    <div className={cn(
      "prose prose-sm max-w-none",
      isUser ? "prose-invert" : "prose-slate dark:prose-invert"
    )}>
      <ReactMarkdown 
        components={components}
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}


function ProductRecommendationCard({ product, onAddToCart, onViewDetails }: ProductRecommendationCardProps) {
  return (
    <Card className="w-64 flex-shrink-0">
      <div className="aspect-square relative overflow-hidden rounded-t-lg">
        <img
          src={product.product_image || (product.product_img && product.product_img[0]) || '/placeholder.svg'}
          alt={product.product_name}
          className="object-cover w-full h-full"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder.svg';
          }}
        />
        {(product.discount_percentage || product.discount_value > 0) && (
          <Badge className="absolute top-2 left-2" variant="destructive">
            -{product.discount_percentage || product.discount_value}%
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h4 className="font-medium line-clamp-2 mb-2">{product.product_name}</h4>
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-lg font-bold">₹{product.finalPrice || product.selling_price}</span>
          {(product.originalPrice || product.product_mrp) && (product.originalPrice !== product.finalPrice || product.product_mrp !== product.selling_price) && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{product.originalPrice || product.product_mrp}
            </span>
          )}
        </div>
        <div className="flex space-x-2">
          <Button size="sm" className="flex-1" onClick={onAddToCart}>
            <ShoppingCart className="h-3 w-3 mr-1" />
            Add to Cart
          </Button>
          <Button size="sm" variant="outline" onClick={onViewDetails}>
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function LLMStatusIndicator({ status }: { status: LLMStatus }) {
  const isOnline = status.geminiAvailable || status.localLLMAvailable || status.groqAvailable || status.isAvailable;
  
  return (
    <div className="flex items-center space-x-2 text-xs">
      <div className={cn(
        "h-2 w-2 rounded-full flex-shrink-0",
        isOnline ? "bg-green-500" : "bg-red-500"
      )} />
      <span className="text-muted-foreground">
        {status.currentProvider || status.provider} • {status.currentModel || status.model}
      </span>
    </div>
  );
}

export function RAGChatInterface({ onProductRecommendation, userRole, className }: RAGChatInterfaceProps) {
  const { chat, sendMessage, clearChat, refreshLLMStatus, setUserRole, updateAdminContext } = useChat();
  const { toast } = useToast();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  
  // Use prop userRole or chat context role
  const currentUserRole = userRole || chat.userRole;

  useEffect(() => {
    if (userRole && userRole !== chat.userRole) {
      setUserRole(userRole);
    }
  }, [userRole, chat.userRole, setUserRole]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || chat.isLoading) return;

    try {
      await sendMessage(inputValue);
      setInputValue('');
    } catch (error) {
      console.error('Failed to send message:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again or check your connection.",
        variant: "destructive",
      });
    }
  };

  const handleSuggestedQuestion = async (question: string) => {
    if (chat.isLoading) return;
    
    try {
      await sendMessage(question);
    } catch (error) {
      console.error('Failed to send message:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again or check your connection.",
        variant: "destructive",
      });
    }
  };

  const handleClearChat = () => {
    clearChat();
    toast({
      title: "Chat cleared",
      description: "Your conversation has been reset.",
    });
  };

  const handleRefreshStatus = () => {
    refreshLLMStatus();
    toast({
      title: "Status refreshed",
      description: "AI status has been updated.",
    });
  };

  // Removed restrictive admin context filters - now allowing free-form queries

  const suggestedQuestions = currentUserRole === 'admin' ? adminSuggestedQuestions : userSuggestedQuestions;

  return (
    <div className={cn("flex flex-col h-screen bg-background", className)}>
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-semibold flex items-center space-x-3">
                {currentUserRole === 'admin' ? (
                  <BarChart3 className="h-7 w-7 flex-shrink-0" />
                ) : (
                  <Bot className="h-7 w-7 flex-shrink-0" />
                )}
                <span className="truncate">
                  {currentUserRole === 'admin' ? 'AI Analytics Assistant' : 'AI Shopping Assistant'}
                </span>
              </h1>
              {chat.llmStatus && (
                <div className="mt-2">
                  <LLMStatusIndicator status={chat.llmStatus} />
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshStatus}
                className="flex items-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span className="hidden sm:inline">Refresh Status</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearChat}
                className="flex items-center space-x-2"
              >
                <Bot className="h-4 w-4" />
                <span className="hidden sm:inline">Clear Chat</span>
              </Button>
            </div>
          </div>

          {/* Enhanced Admin Interface - Free-form analytics queries */}
          {currentUserRole === 'admin' && (
            <div className="mt-6 border-t pt-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Lightbulb className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-foreground">AI-Powered Business Intelligence</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Ask any business question - our AI will analyze your data and provide actionable insights with visualizations.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto chat-scroll">
          <div className="container mx-auto px-4 py-6 space-y-8">
            {chat.messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-4 max-w-4xl",
                  message.isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback>
                    {message.isUser ? (
                      <User className="h-4 w-4" />
                    ) : (
                      currentUserRole === 'admin' ? <BarChart3 className="h-4 w-4" /> : <Bot className="h-4 w-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                
                <div className={cn(
                  "flex-1 space-y-3",
                  message.isUser ? "text-right" : "text-left"
                )}>
                  {message.message && (
                    <div className={cn(
                      "inline-block px-6 py-4 rounded-xl max-w-full shadow-sm",
                      message.isUser 
                        ? "bg-primary text-primary-foreground ml-auto" 
                        : "bg-muted border"
                    )}>
                      <EnhancedMessageRenderer 
                        content={message.message} 
                        isUser={message.isUser} 
                      />
                    </div>
                  )}
                  
                  {message.response && (
                    <div className="space-y-6">
                      <div className={cn(
                        "inline-block px-6 py-4 rounded-xl max-w-full shadow-sm group",
                        message.isUser 
                          ? "bg-primary text-primary-foreground ml-auto" 
                          : "bg-muted border"
                      )}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <EnhancedMessageRenderer 
                              content={message.response} 
                              isUser={message.isUser} 
                            />
                          </div>
                          {!message.isUser && (
                            <div className="ml-4 flex-shrink-0">
                              <CopyButton text={message.response} />
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Premium Analytics Insights for Admin */}
                      {!message.isUser && currentUserRole === 'admin' && message.analyticsInsights && (
                        <div className="w-full">
                          <PremiumAnalyticsDashboard insights={message.analyticsInsights} />
                        </div>
                      )}
                      
                      {/* Product Recommendations for Users */}
                      {!message.isUser && currentUserRole !== 'admin' && message.productRecommendations && message.productRecommendations.length > 0 && (
                        <div className="w-full">
                          <h4 className="font-medium mb-3 flex items-center">
                            <Sparkles className="h-4 w-4 mr-2" />
                            Recommended Products
                          </h4>
                          <div className="flex space-x-4 overflow-x-auto pb-2">
                            {message.productRecommendations.map((product, index) => (
                              <ProductRecommendationCard
                                key={index}
                                product={product}
                                onAddToCart={() => onProductRecommendation?.(product)}
                                onViewDetails={() => onProductRecommendation?.(product)}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Suggested Questions */}
        {chat.messages.length <= 1 && (
          <div className="flex-shrink-0 border-t bg-muted/50">
            <div className="container mx-auto px-4 py-4">
              <h3 className="font-medium mb-3 text-sm text-muted-foreground">
                {currentUserRole === 'admin' ? 'Suggested Analytics Questions:' : 'Suggested Questions:'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {suggestedQuestions.slice(0, 8).map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="text-left h-auto py-2 px-3 justify-start"
                    onClick={() => handleSuggestedQuestion(question)}
                    disabled={chat.isLoading}
                  >
                    <span className="text-xs line-clamp-2">{question}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Input Area */}
        <div className="flex-shrink-0 border-t bg-card">
          <div className="container mx-auto px-4 py-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-end space-x-4">
                <div className="flex-1">
                  <Textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      currentUserRole === 'admin' 
                        ? "Ask me anything about your business - sales performance, customer insights, inventory analysis, growth opportunities, or any other business question..."
                        : "Ask me about products, recommendations, comparisons, or any shopping questions..."
                    }
                    disabled={chat.isLoading || !(chat.llmStatus?.geminiAvailable || chat.llmStatus?.isAvailable)}
                    className="min-h-[80px] max-h-[200px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg"
                  disabled={!inputValue.trim() || chat.isLoading || !(chat.llmStatus?.geminiAvailable || chat.llmStatus?.isAvailable)}
                  className="h-[80px] px-8 rounded-xl"
                >
                  {chat.isLoading ? (
                    <div className="flex flex-col items-center space-y-1">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span className="text-xs">Thinking...</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center space-y-1">
                      <Send className="h-5 w-5" />
                      <span className="text-xs">Send</span>
                    </div>
                  )}
                </Button>
              </div>
            </form>
            
            {!(chat.llmStatus?.geminiAvailable || chat.llmStatus?.isAvailable) && (
              <p className="text-sm text-muted-foreground mt-3 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                <span>AI assistant is currently offline. Please try again later.</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}