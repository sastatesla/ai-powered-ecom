import { 
  StoreProduct, 
  Store, 
  Order, 
  ProductSearchResult, 
  ProductFilters,
  ApiResponse,
  Cart,
  CheckoutForm,
  OrderProduct
} from '@/types/ecommerce';
import { axiosClient } from './axios';

// Products API
export const productsApi = {
  // Get all products with optional filters
  getProducts: async (filters?: ProductFilters): Promise<ApiResponse<ProductSearchResult>> => {
    const params = new URLSearchParams();
    
    if (filters?.category?.length) {
      filters.category.forEach(cat => params.append('category', cat));
    }
    if (filters?.brands?.length) {
      filters.brands.forEach(brand => params.append('brand', brand));
    }
    if (filters?.priceRange) {
      params.append('minPrice', filters.priceRange.min.toString());
      params.append('maxPrice', filters.priceRange.max.toString());
    }
    if (filters?.inStock !== undefined) {
      params.append('inStock', filters.inStock.toString());
    }
    if (filters?.sortBy) {
      params.append('sortBy', filters.sortBy);
    }
    if (filters?.searchQuery) {
      params.append('search', filters.searchQuery);
    }

    const response = await axiosClient.get(`/v1/products?${params.toString()}`);
    return response.data;
  },

  // Get product by ID
  getProductById: async (id: string): Promise<ApiResponse<StoreProduct>> => {
    const response = await axiosClient.get(`/v1/products/${id}`);
    return response.data;
  },

  // Get products by store
  getProductsByStore: async (storeId: string, filters?: ProductFilters): Promise<ApiResponse<ProductSearchResult>> => {
    const params = new URLSearchParams();
    if (filters?.category?.length) {
      filters.category.forEach(cat => params.append('category', cat));
    }
    if (filters?.sortBy) {
      params.append('sortBy', filters.sortBy);
    }

    const response = await axiosClient.get(`/v1/stores/${storeId}/products?${params.toString()}`);
    return response.data;
  },

  // Search products
  searchProducts: async (query: string, filters?: ProductFilters): Promise<ApiResponse<ProductSearchResult>> => {
    const params = new URLSearchParams({ search: query });
    
    if (filters?.category?.length) {
      filters.category.forEach(cat => params.append('category', cat));
    }
    if (filters?.brands?.length) {
      filters.brands.forEach(brand => params.append('brand', brand));
    }

    const response = await axiosClient.get(`/v1/products/search?${params.toString()}`);
    return response.data;
  }
};

// Stores API
export const storesApi = {
  // Get all stores
  getStores: async (): Promise<ApiResponse<Store[]>> => {
    const response = await axiosClient.get('/v1/stores');
    return response.data;
  },

  // Get store by ID
  getStoreById: async (id: string): Promise<ApiResponse<Store>> => {
    const response = await axiosClient.get(`/v1/stores/${id}`);
    return response.data;
  },

  // Get nearby stores
  getNearbyStores: async (lat: number, lng: number, radius?: number): Promise<ApiResponse<Store[]>> => {
    const params = new URLSearchParams({
      latitude: lat.toString(),
      longitude: lng.toString(),
      ...(radius && { radius: radius.toString() })
    });

    const response = await axiosClient.get(`/v1/stores/nearby?${params.toString()}`);
    return response.data;
  }
};

// Cart API (if backend supports cart management)
export const cartApi = {
  // Get user's cart
  getCart: async (userId: string): Promise<ApiResponse<Cart>> => {
    const response = await axiosClient.get(`/v1/cart/${userId}`);
    return response.data;
  },

  // Add item to cart
  addToCart: async (userId: string, productId: string, quantity: number, selectedVariants?: { [key: string]: string }): Promise<ApiResponse<Cart>> => {
    const response = await axiosClient.post(`/v1/cart/${userId}/add`, {
      productId,
      quantity,
      selectedVariants
    });
    return response.data;
  },

  // Update cart item
  updateCartItem: async (userId: string, productId: string, quantity: number): Promise<ApiResponse<Cart>> => {
    const response = await axiosClient.put(`/v1/cart/${userId}/update`, {
      productId,
      quantity
    });
    return response.data;
  },

  // Remove item from cart
  removeFromCart: async (userId: string, productId: string): Promise<ApiResponse<Cart>> => {
    const response = await axiosClient.delete(`/v1/cart/${userId}/remove/${productId}`);
    return response.data;
  },

  // Clear cart
  clearCart: async (userId: string): Promise<ApiResponse<void>> => {
    const response = await axiosClient.delete(`/v1/cart/${userId}/clear`);
    return response.data;
  }
};

// Orders API
export const ordersApi = {
  // Create new order
  createOrder: async (orderData: {
    userId: string;
    storeId: string;
    products: OrderProduct[];
    deliveryAddress: string;
    paymentMethod: string;
    notes?: string;
  }): Promise<ApiResponse<Order>> => {
    const response = await axiosClient.post('/v1/orders', orderData);
    return response.data;
  },

  // Get user's orders
  getUserOrders: async (userId: string): Promise<ApiResponse<Order[]>> => {
    const response = await axiosClient.get(`/v1/orders/user/${userId}`);
    return response.data;
  },

  // Get order by ID
  getOrderById: async (orderId: string): Promise<ApiResponse<Order>> => {
    const response = await axiosClient.get(`/v1/orders/${orderId}`);
    return response.data;
  },

  // Update order status (for store owners)
  updateOrderStatus: async (orderId: string, status: string, notes?: string): Promise<ApiResponse<Order>> => {
    const response = await axiosClient.put(`/v1/orders/${orderId}/status`, {
      status,
      notes
    });
    return response.data;
  },

  // Cancel order
  cancelOrder: async (orderId: string, reason?: string): Promise<ApiResponse<Order>> => {
    const response = await axiosClient.put(`/v1/orders/${orderId}/cancel`, {
      reason
    });
    return response.data;
  }
};

// RAG Chat API
export const ragApi = {
  // Send chat message
  sendMessage: async (
    userId: string, 
    message: string, 
    sessionId?: string, 
    context?: {
      userRole?: 'user' | 'admin';
      timeRange?: string;
      storeFilter?: string;
      analyticsType?: string;
      preferences?: any;
      location?: any;
    }
  ): Promise<ApiResponse<{
    response: string;
    sessionId: string;
    timestamp: string;
    type: 'customer_support' | 'admin_analytics';
    productRecommendations?: StoreProduct[];
    insights?: Array<{ type: string; value: string; }>;
    actionItems?: Array<string>;
  }>> => {
    const response = await axiosClient.post('/v1/rag/chat', {
      userId,
      message,
      sessionId,
      userRole: context?.userRole || 'user',
      context: context?.analyticsType || context?.preferences || 'General assistance',
      isAdmin: context?.userRole === 'admin'
    });
    return response.data;
  },

  // Get LLM status
  getLLMStatus: async (): Promise<ApiResponse<{
    isAvailable: any;
    currentProvider: string;
    currentModel: string;
    model: string;
    provider: string;
    geminiAvailable: any;
    localLLMAvailable: boolean;
    groqAvailable: boolean;
    providers: {
      gemini: { enabled: boolean; available: any; model: string };
      local: { enabled: boolean; available: boolean; model: string };
      groq: { enabled: boolean; available: boolean; model: string };
    };
    availableModels: any[];
    uptime: number;
    lastCheck: string;
  }>> => {
    const response = await axiosClient.get('/v1/rag/llm/status');
    return response.data;
  },

  // Switch LLM model
  switchModel: async (model: string): Promise<ApiResponse<{ success: boolean; currentModel: string }>> => {
    const response = await axiosClient.post('/v1/rag/llm/switch', { model });
    return response.data;
  },

  // Get chat history
  getChatHistory: async (userId: string, sessionId?: string): Promise<ApiResponse<{
    messages: Array<{
      id: string;
      message: string;
      response: string;
      timestamp: Date;
      productRecommendations?: StoreProduct[];
    }>;
  }>> => {
    const params = sessionId ? `?sessionId=${sessionId}` : '';
    const response = await axiosClient.get(`/v1/rag/history/${userId}${params}`);
    return response.data;
  }
};

// Checkout API
export const checkoutApi = {
  // Calculate order totals
  calculateTotals: async (products: OrderProduct[], storeId: string): Promise<ApiResponse<{
    subtotal: number;
    totalGST: number;
    totalDiscount: number;
    deliveryCharge: number;
    finalAmount: number;
  }>> => {
    const response = await axiosClient.post('/v1/checkout/calculate', {
      products,
      storeId
    });
    return response.data;
  },

  // Process checkout
  processCheckout: async (checkoutData: CheckoutForm & {
    userId: string;
    storeId: string;
    products: OrderProduct[];
  }): Promise<ApiResponse<Order>> => {
    const response = await axiosClient.post('/v1/checkout/process', checkoutData);
    return response.data;
  }
};

// Categories API
export const categoriesApi = {
  // Get all categories
  getCategories: async (): Promise<ApiResponse<string[]>> => {
    const response = await axiosClient.get('/v1/categories');
    return response.data;
  },

  // Get categories by store
  getCategoriesByStore: async (storeId: string): Promise<ApiResponse<string[]>> => {
    const response = await axiosClient.get(`/v1/stores/${storeId}/categories`);
    return response.data;
  }
};

// Brands API
export const brandsApi = {
  // Get all brands
  getBrands: async (): Promise<ApiResponse<string[]>> => {
    const response = await axiosClient.get('/v1/brands');
    return response.data;
  },

  // Get brands by category
  getBrandsByCategory: async (category: string): Promise<ApiResponse<string[]>> => {
    const response = await axiosClient.get(`/v1/brands?category=${category}`);
    return response.data;
  }
};