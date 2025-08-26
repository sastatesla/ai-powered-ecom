// Core E-commerce Types based on Prisma Schema

export interface Customer {
  id: string;
  name?: string;
  phone: string;
  email?: string;
  date: Date;
  secretKey: string;
  deliveryAddress: string[];
}

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface OperatingTime {
  [day: string]: {
    open: string;
    close: string;
    closed?: boolean;
  };
}

export interface Store {
  id: string;
  logo: string;
  storeCategory?: string;
  businessType?: string;
  gstNumber?: string;
  storeName: string;
  email?: string;
  address?: string;
  location: Location;
  deliveryRadius?: number;
  deliveryDuration?: number;
  phoneNumber: string;
  isClosed: boolean;
  operatingTime: OperatingTime;
  notes: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface ProductSpecifications {
  [key: string]: string | number | boolean;
}

export interface StoreProduct {
  id: string;
  storeId: string;
  product_name: string;
  brand_name?: string;
  product_mrp: number;
  selling_price: number;
  product_quantity?: string;
  product_img: string[];
  product_image?: string; // Convenience property for compatibility
  product_category?: string;
  description?: string;
  total_stock: number;
  threshold_stock: number;
  gst: number;
  offerId?: string;
  discount: boolean;
  discount_value: number;
  discount_price: number;
  discount_percentage?: number; // Convenience property for compatibility
  hasVariants: boolean;
  availableVariants: ProductVariant[];
  product_type: string;
  specifications: ProductSpecifications;
  createdAt: Date;
  updatedAt: Date;
  // Convenience properties for easier access
  finalPrice?: number;
  originalPrice?: number;
}

export interface OrderProduct {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  selectedVariants?: { [key: string]: string };
}

export interface OrderStatusHistory {
  status: string;
  timestamp: Date;
  notes?: string;
}

export interface Order {
  id: string;
  userId: string;
  orderId: string;
  products: OrderProduct[];
  totalBill: number;
  totalGst: number;
  totalDiscount: number;
  deliveryCharge: number;
  finalBillToPay: number;
  status: string;
  deliveryAddress?: string;
  storeId: string;
  statusHistory: OrderStatusHistory[];
  createdAt: Date;
  updatedAt: Date;
}

// Cart and UI specific types
export interface CartItem {
  product: StoreProduct;
  quantity: number;
  selectedVariants?: { [key: string]: string };
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  totalMRP: number;
  totalDiscount: number;
  totalGST: number;
}

// Search and Filter types
export interface ProductFilters {
  category?: string[];
  priceRange?: {
    min: number;
    max: number;
  };
  inStock?: boolean;
  brands?: string[];
  sortBy?: 'name' | 'price_low' | 'price_high' | 'newest';
  searchQuery?: string;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductSearchResult {
  products: StoreProduct[];
  pagination: PaginationInfo;
  filters: {
    availableCategories: string[];
    availableBrands: string[];
    priceRange: {
      min: number;
      max: number;
    };
  };
}

// RAG Chat types
export interface ChatMessage {
  id: string;
  message: string;
  response?: string;
  timestamp: Date;
  isUser: boolean;
  userRole?: 'user' | 'admin';
  productRecommendations?: StoreProduct[];
  analyticsInsights?: AnalyticsInsights;
}

export interface AnalyticsInsights {
  metrics?: Array<{
    name?: string;
    title?: string;
    value: string | number;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon?: string;
    description?: string;
  }>;
  charts?: Array<{
    type: 'bar' | 'line' | 'pie' | 'area';
    title: string;
    data: any;
    description?: string;
  }>;
  actionItems?: Array<{
    priority: 'high' | 'medium' | 'low';
    task: string;
    description: string;
    category?: string;
    dueDate?: Date;
    impact?: 'high' | 'medium' | 'low';
    effort?: 'high' | 'medium' | 'low';
  }>;
}

export interface ChatHistory {
  messages: ChatMessage[];
  sessionId?: string;
}

export interface AdminContext {
  timeRange?: 'today' | 'week' | 'month' | 'quarter' | 'year';
  storeFilter?: string;
  analyticsType?: 'sales' | 'inventory' | 'customers' | 'performance' | 'general';
}

export interface UserContext {
  preferences?: string[];
  searchHistory?: string[];
  location?: string;
}

export interface LLMStatus {
  isAvailable: any;
  currentProvider?: string;
  currentModel?: string;
  model: string;
  provider: string;
  geminiAvailable?: any;
  localLLMAvailable?: boolean;
  groqAvailable?: boolean;
  providers: {
    gemini: { enabled: boolean; available: any; model: string };
    local: { enabled: boolean; available: boolean; model: string };
    groq: { enabled: boolean; available: boolean; model: string };
  };
  availableModels: any[];
  uptime: number;
  lastCheck: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  message: string;
  code?: number;
  details?: any;
}

// Form types
export interface CheckoutForm {
  deliveryAddress: string;
  paymentMethod: 'cash' | 'card' | 'upi';
  notes?: string;
}

export interface UserProfile {
  name?: string;
  email?: string;
  phone: string;
  addresses: string[];
}

// Component props types
export interface ProductCardProps {
  product: StoreProduct;
  onAddToCart?: (product: StoreProduct, quantity?: number) => void;
  onQuickView?: (product: StoreProduct) => void;
}

export interface CartItemProps {
  item: CartItem;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export interface OrderStatusBadgeProps {
  status: string;
  className?: string;
}

// Constants for order status
export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  OUT_FOR_DELIVERY = 'out_for_delivery',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded'
}

export enum ProductType {
  PHYSICAL = 'physical',
  DIGITAL = 'digital',
  SERVICE = 'service'
}

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  UPI = 'upi'
}