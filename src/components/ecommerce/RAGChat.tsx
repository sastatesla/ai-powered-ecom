import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, Loader2, ShoppingCart, Sparkles, RefreshCw, TrendingUp, TrendingDown, BarChart3, PieChart, Activity, AlertTriangle, CheckCircle, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChatMessage, StoreProduct, LLMStatus, AnalyticsInsights } from '@/types/ecommerce';
import { UserRole } from '@/types/user';
import { useChat } from '@/contexts/ChatContext';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/useToast';

interface RAGChatProps {
  isOpen: boolean;
  onClose: () => void;
  onProductRecommendation?: (product: StoreProduct) => void;
  userRole?: UserRole;
  className?: string;
}

interface ProductRecommendationCardProps {
  product: StoreProduct;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
}

interface AnalyticsInsightsProps {
  insights: AnalyticsInsights;
}

interface MetricCardProps {
  name: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
}

interface ActionItemProps {
  item: {
    priority: 'high' | 'medium' | 'low';
    task: string;
    description: string;
    category?: string;
    dueDate?: Date;
  };
}

// Admin-specific suggested questions
const adminSuggestedQuestions = [
  "Show me today's sales performance",
  "What are the top-selling products?",
  "Generate inventory analysis report",
  "Show customer acquisition trends",
  "Analyze conversion rates by category",
  "Which products need restocking?",
  "Compare this month vs last month",
  "Show revenue by store location"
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

function MetricCard({ name, value, change, trend, icon }: MetricCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Activity;
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-muted-foreground';

  return (
    <Card className="w-48 flex-shrink-0">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium text-sm text-muted-foreground">{name}</h4>
          {icon === 'dollar' ? <DollarSign className="h-4 w-4 text-muted-foreground" /> : 
           icon === 'chart' ? <BarChart3 className="h-4 w-4 text-muted-foreground" /> : 
           <Activity className="h-4 w-4 text-muted-foreground" />}
        </div>
        <div className="text-2xl font-bold mb-1">{value}</div>
        {change && (
          <div className={cn("flex items-center text-sm", trendColor)}>
            <TrendIcon className="h-3 w-3 mr-1" />
            <span>{change}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ActionItem({ item }: ActionItemProps) {
  const priorityColor = {
    high: 'text-red-600 bg-red-50',
    medium: 'text-orange-600 bg-orange-50', 
    low: 'text-green-600 bg-green-50'
  }[item.priority];

  const PriorityIcon = item.priority === 'high' ? AlertTriangle : CheckCircle;

  return (
    <Card className="w-80 flex-shrink-0">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2">
            <PriorityIcon className={cn("h-4 w-4", priorityColor)} />
            <Badge variant="outline" className={cn("text-xs", priorityColor)}>
              {item.priority.toUpperCase()}
            </Badge>
          </div>
          {item.dueDate && (
            <div className="flex items-center text-xs text-muted-foreground">
              <Clock className="h-3 w-3 mr-1" />
              {item.dueDate.toLocaleDateString()}
            </div>
          )}
        </div>
        <h4 className="font-medium text-sm mb-1">{item.task}</h4>
        <p className="text-xs text-muted-foreground mb-2">{item.description}</p>
        {item.category && (
          <Badge variant="secondary" className="text-xs">
            {item.category}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

function ProductRecommendationCard({ product, onAddToCart, onViewDetails }: ProductRecommendationCardProps) {
  return (
    <Card className="w-64 flex-shrink-0">
      <CardContent className="p-4">
        <div className="aspect-square mb-3 overflow-hidden rounded-lg">
          <img
            src={product.product_img[0] || '/api/placeholder/200/200'}
            alt={product.product_name}
            className="w-full h-full object-cover"
          />
        </div>
        <h4 className="font-medium text-sm line-clamp-2 mb-2">
          {product.product_name}
        </h4>
        {product.brand_name && (
          <p className="text-xs text-muted-foreground mb-2">
            {product.brand_name}
          </p>
        )}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-sm">
              ${product.selling_price.toFixed(2)}
            </span>
            {product.discount && (
              <span className="text-xs text-muted-foreground line-through">
                ${product.product_mrp.toFixed(2)}
              </span>
            )}
          </div>
          {product.discount && (
            <Badge variant="destructive" className="text-xs">
              {product.discount_value}% OFF
            </Badge>
          )}
        </div>
        <div className="flex space-x-2">
          <Button size="sm" className="flex-1" onClick={onAddToCart}>
            <ShoppingCart className="h-3 w-3 mr-1" />
            Add
          </Button>
          <Button size="sm" variant="outline" onClick={onViewDetails}>
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function AnalyticsInsightsDisplay({ insights }: AnalyticsInsightsProps) {
  return (
    <div className="space-y-4">
      {/* Metrics */}
      {insights.metrics && insights.metrics.length > 0 && (
        <div>
          <div className="flex items-center space-x-1 mb-3">
            <BarChart3 className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Key Metrics</span>
          </div>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {insights.metrics.map((metric, index) => (
              <MetricCard
                key={index}
                name={metric.name}
                value={metric.value}
                change={metric.change}
                trend={metric.trend}
                icon={metric.icon}
              />
            ))}
          </div>
        </div>
      )}

      {/* Charts */}
      {insights.charts && insights.charts.length > 0 && (
        <div>
          <div className="flex items-center space-x-1 mb-3">
            <PieChart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Analytics Charts</span>
          </div>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {insights.charts.map((chart, index) => (
              <Card key={index} className="w-80 flex-shrink-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">{chart.title}</CardTitle>
                  {chart.description && (
                    <p className="text-xs text-muted-foreground">{chart.description}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="h-32 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      {chart.type === 'bar' ? <BarChart3 className="h-8 w-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" /> :
                       chart.type === 'pie' ? <PieChart className="h-8 w-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" /> :
                       <TrendingUp className="h-8 w-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" />}
                      <p className="text-xs text-muted-foreground">{chart.type.toUpperCase()} Chart</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Action Items */}
      {insights.actionItems && insights.actionItems.length > 0 && (
        <div>
          <div className="flex items-center space-x-1 mb-3">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Action Items</span>
          </div>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {insights.actionItems.map((item, index) => (
              <ActionItem key={index} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MessageBubble({ message, onProductRecommendation, userRole }: { 
  message: ChatMessage;
  onProductRecommendation?: (product: StoreProduct) => void;
  userRole?: UserRole;
}) {
  return (
    <div className={cn(
      "flex w-full mb-4",
      message.isUser ? "justify-end" : "justify-start"
    )}>
      <div className={cn(
        "flex max-w-[80%] space-x-3",
        message.isUser ? "flex-row-reverse space-x-reverse" : "flex-row"
      )}>
        {/* Avatar */}
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarFallback className={cn(
            message.isUser 
              ? "bg-primary text-primary-foreground" 
              : "bg-muted text-muted-foreground"
          )}>
            {message.isUser ? (
              userRole === 'admin' ? <BarChart3 className="h-4 w-4" /> : <User className="h-4 w-4" />
            ) : (
              <Bot className="h-4 w-4" />
            )}
          </AvatarFallback>
        </Avatar>

        {/* Message Content */}
        <div className={cn(
          "rounded-lg px-4 py-3 max-w-full",
          message.isUser
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-foreground"
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.isUser ? message.message : message.response || message.message}
          </p>
          
          {/* Product Recommendations */}
          {message.productRecommendations && message.productRecommendations.length > 0 && (
            <div className="mt-4">
              <div className="flex items-center space-x-1 mb-3">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Recommended Products</span>
              </div>
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {message.productRecommendations.map((product) => (
                  <ProductRecommendationCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => onProductRecommendation?.(product)}
                    onViewDetails={() => onProductRecommendation?.(product)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Analytics Insights */}
          {message.analyticsInsights && (
            <div className="mt-4">
              <AnalyticsInsightsDisplay insights={message.analyticsInsights} />
            </div>
          )}
          
          {/* Timestamp */}
          <div className={cn(
            "text-xs mt-2 opacity-70",
            message.isUser ? "text-right" : "text-left"
          )}>
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function LLMStatusIndicator({ status }: { status: LLMStatus }) {
  return (
    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
      <div className={cn(
        "h-2 w-2 rounded-full",
        status.isAvailable ? "bg-green-500" : "bg-red-500"
      )} />
      <span>
        {status.isAvailable ? 'AI Online' : 'AI Offline'} · {status.model} ({status.provider})
      </span>
    </div>
  );
}

export function RAGChat({ isOpen, onClose, onProductRecommendation, userRole, className }: RAGChatProps) {
  const { chat, sendMessage, clearChat, refreshLLMStatus, updateAdminContext } = useChat();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  
  // Use provided userRole or derive from chat context
  const currentUserRole = userRole || chat.userRole;

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Load LLM status when chat opens
  useEffect(() => {
    if (isOpen && !chat.llmStatus) {
      refreshLLMStatus();
    }
  }, [isOpen, chat.llmStatus, refreshLLMStatus]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || chat.isLoading) return;

    try {
      await sendMessage(inputValue.trim());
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

  const handleTimeRangeChange = (timeRange: string) => {
    updateAdminContext({ timeRange: timeRange as any });
  };

  const handleAnalyticsTypeChange = (analyticsType: string) => {
    updateAdminContext({ analyticsType: analyticsType as any });
  };

  const suggestedQuestions = currentUserRole === 'admin' ? adminSuggestedQuestions : userSuggestedQuestions;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent 
        className={cn("w-full sm:max-w-lg p-0 flex flex-col h-screen overflow-hidden", className)} 
        side="right"
        style={{ position: 'fixed', top: 0, right: 0, bottom: 0 }}
      >
        {/* Fixed Header */}
        <SheetHeader className="flex-shrink-0 p-6 pb-0">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <SheetTitle className="flex items-center space-x-2 text-base">
                {currentUserRole === 'admin' ? <BarChart3 className="h-5 w-5 flex-shrink-0" /> : <Bot className="h-5 w-5 flex-shrink-0" />}
                <span className="truncate">
                  {currentUserRole === 'admin' ? 'AI Analytics Assistant' : 'AI Shopping Assistant'}
                </span>
              </SheetTitle>
              {chat.llmStatus && (
                <div className="mt-1">
                  <LLMStatusIndicator status={chat.llmStatus} />
                </div>
              )}
            </div>
            <div className="flex items-center space-x-1 ml-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRefreshStatus}
                className="h-8 w-8 flex-shrink-0"
                title="Refresh AI status"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClearChat}
                className="h-8 w-8 flex-shrink-0"
                title="Clear chat history"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        {/* Admin Context Controls */}
        {currentUserRole === 'admin' && (
          <div className="flex-shrink-0 px-6 py-4 border-b">
            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                    Time Range
                  </label>
                  <Select 
                    value={chat.adminContext.timeRange} 
                    onValueChange={handleTimeRangeChange}
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                    Analytics Type
                  </label>
                  <Select 
                    value={chat.adminContext.analyticsType} 
                    onValueChange={handleAnalyticsTypeChange}
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                      <SelectItem value="inventory">Inventory</SelectItem>
                      <SelectItem value="customers">Customers</SelectItem>
                      <SelectItem value="performance">Performance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Messages Area */}
        <div className="flex-1 min-h-0 relative">
          <div className="absolute inset-0 overflow-y-auto overscroll-contain">
            <div className="px-6 py-4 space-y-4 min-h-full">
              {/* Messages */}
              {chat.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  onProductRecommendation={onProductRecommendation}
                  userRole={currentUserRole}
                />
              ))}
              
              {/* Loading indicator */}
              {chat.isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-lg px-4 py-3 flex-1">
                      <div className="flex items-center space-x-2">
                        <Loader2 className="h-4 w-4 animate-spin flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Suggested Questions (when chat is empty) */}
              {chat.messages.length <= 1 && (
                <div className="py-4">
                  <p className="text-sm text-muted-foreground mb-3 font-medium">
                    {currentUserRole === 'admin' ? 'Try asking for analytics:' : 'Try asking:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((question) => (
                      <button
                        key={question}
                        onClick={() => setInputValue(question)}
                        className="text-xs bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground px-3 py-2 rounded-md transition-colors text-left border border-border/40 hover:border-border"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Scroll anchor */}
              <div ref={messagesEndRef} className="h-1" />
            </div>
          </div>
        </div>

        {/* Fixed Input Area */}
        <div className="flex-shrink-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="px-6 py-4">
            <form onSubmit={handleSendMessage} className="flex space-x-3">
              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={currentUserRole === 'admin' 
                    ? "Ask for analytics, reports, insights..."
                    : "Ask about products, get recommendations..."
                  }
                  disabled={chat.isLoading || !chat.llmStatus?.isAvailable}
                  className="pr-12 resize-none min-h-[40px] py-3"
                />
              </div>
              <Button 
                type="submit" 
                size="icon"
                disabled={!inputValue.trim() || chat.isLoading || !chat.llmStatus?.isAvailable}
                className="h-[40px] w-[40px] flex-shrink-0"
              >
                {chat.isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </form>
            
            {!chat.llmStatus?.isAvailable && (
              <p className="text-xs text-muted-foreground mt-3 flex items-center space-x-1">
                <div className="h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span>AI assistant is currently offline. Please try again later.</span>
              </p>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}