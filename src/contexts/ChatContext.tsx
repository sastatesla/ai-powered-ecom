import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { ChatMessage, ChatHistory, LLMStatus, AdminContext, UserContext } from '@/types/ecommerce';
import { UserRole } from '@/types/user';
import { ragApi } from '@/apis/ecommerce';

interface ChatState {
  messages: ChatMessage[];
  sessionId?: string;
  llmStatus: LLMStatus | null;
  isLoading: boolean;
  isConnected: boolean;
  userRole: UserRole;
  adminContext: AdminContext;
  userContext: UserContext;
}

type ChatAction =
  | { type: 'ADD_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_MESSAGES'; payload: ChatMessage[] }
  | { type: 'SET_SESSION_ID'; payload: string }
  | { type: 'SET_LLM_STATUS'; payload: LLMStatus }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CONNECTED'; payload: boolean }
  | { type: 'SET_USER_ROLE'; payload: UserRole }
  | { type: 'UPDATE_ADMIN_CONTEXT'; payload: Partial<AdminContext> }
  | { type: 'UPDATE_USER_CONTEXT'; payload: Partial<UserContext> }
  | { type: 'CLEAR_CHAT' };

interface ChatContextType {
  chat: ChatState;
  sendMessage: (message: string) => Promise<void>;
  clearChat: () => void;
  refreshLLMStatus: () => Promise<void>;
  switchLLMModel: (model: string) => Promise<void>;
  setUserRole: (role: UserRole) => void;
  updateAdminContext: (context: Partial<AdminContext>) => void;
  updateUserContext: (context: Partial<UserContext>) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const CHAT_STORAGE_KEY = 'ragshop_chat_history';
const SESSION_STORAGE_KEY = 'ragshop_chat_session';

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };

    case 'SET_MESSAGES':
      return {
        ...state,
        messages: action.payload,
      };

    case 'SET_SESSION_ID':
      return {
        ...state,
        sessionId: action.payload,
      };

    case 'SET_LLM_STATUS':
      return {
        ...state,
        llmStatus: action.payload,
        isConnected: action.payload.geminiAvailable || action.payload.localLLMAvailable || action.payload.groqAvailable,
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'SET_CONNECTED':
      return {
        ...state,
        isConnected: action.payload,
      };

    case 'SET_USER_ROLE':
      return {
        ...state,
        userRole: action.payload,
      };

    case 'UPDATE_ADMIN_CONTEXT':
      return {
        ...state,
        adminContext: { ...state.adminContext, ...action.payload },
      };

    case 'UPDATE_USER_CONTEXT':
      return {
        ...state,
        userContext: { ...state.userContext, ...action.payload },
      };

    case 'CLEAR_CHAT':
      const welcomeMessage = state.userRole === 'admin' 
        ? "Hello! I'm your AI analytics assistant. How can I help you with business insights today?"
        : "Hello! I'm your AI shopping assistant. How can I help you find the perfect products today?";
      
      return {
        ...state,
        messages: [
          {
            id: 'welcome',
            message: welcomeMessage,
            timestamp: new Date(),
            isUser: false,
            userRole: state.userRole,
          }
        ],
        sessionId: undefined,
      };

    default:
      return state;
  }
}

const getUserRoleFromStorage = (): UserRole => {
  try {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const user = JSON.parse(userData);
      return user.roleId ? 'admin' : 'buyer';
    }
  } catch (error) {
    console.error('Failed to get user role from storage:', error);
  }
  return 'buyer'; // default to buyer
};

const initialState: ChatState = {
  messages: [
    {
      id: 'welcome',
      message: "Hello! I'm your AI shopping assistant. How can I help you find the perfect products today?",
      timestamp: new Date(),
      isUser: false,
      userRole: 'buyer',
    }
  ],
  sessionId: undefined,
  llmStatus: null,
  isLoading: false,
  isConnected: false,
  userRole: getUserRoleFromStorage(),
  adminContext: { timeRange: 'today', analyticsType: 'general' },
  userContext: {},
};

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [chat, dispatch] = useReducer(chatReducer, initialState);

  // Load chat history and session from localStorage on mount
  useEffect(() => {
    try {
      const savedMessages = localStorage.getItem(CHAT_STORAGE_KEY);
      const savedSessionId = localStorage.getItem(SESSION_STORAGE_KEY);

      if (savedMessages) {
        const messages: ChatMessage[] = JSON.parse(savedMessages);
        // Convert timestamp strings back to Date objects
        const messagesWithDates = messages.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
        dispatch({ type: 'SET_MESSAGES', payload: messagesWithDates });
      }

      if (savedSessionId) {
        dispatch({ type: 'SET_SESSION_ID', payload: savedSessionId });
      }
    } catch (error) {
      console.error('Failed to load chat history from storage:', error);
    }
  }, []);

  // Save chat history to localStorage whenever messages change
  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chat.messages));
    } catch (error) {
      console.error('Failed to save chat history to storage:', error);
    }
  }, [chat.messages]);

  // Save session ID to localStorage whenever it changes
  useEffect(() => {
    try {
      if (chat.sessionId) {
        localStorage.setItem(SESSION_STORAGE_KEY, chat.sessionId);
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Failed to save session ID to storage:', error);
    }
  }, [chat.sessionId]);

  // Load LLM status on mount
  useEffect(() => {
    refreshLLMStatus();
  }, []);

  // Update user role when storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const newRole = getUserRoleFromStorage();
      if (newRole !== chat.userRole) {
        dispatch({ type: 'SET_USER_ROLE', payload: newRole });
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [chat.userRole]);

  const sendMessage = async (messageText: string): Promise<void> => {
    if (!messageText.trim() || chat.isLoading) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      message: messageText.trim(),
      timestamp: new Date(),
      isUser: true,
      userRole: chat.userRole,
    };

    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      // Build context based on user role
      const context = chat.userRole === 'admin' 
        ? {
            userRole: 'admin' as const,
            timeRange: chat.adminContext.timeRange,
            storeFilter: chat.adminContext.storeFilter,
            analyticsType: chat.adminContext.analyticsType,
          }
        : {
            userRole: 'user' as const,
            preferences: chat.userContext.preferences,
            location: chat.userContext.location,
          };

      const response = await ragApi.sendMessage(
        'user-123', // This should come from auth context in real app
        messageText.trim(),
        chat.sessionId,
        context
      );

      if (response.success && response.data) {
        // Create analytics insights from the response
        const analyticsInsights: AnalyticsInsights = {};
        
        if (response.data.insights && response.data.insights.length > 0) {
          analyticsInsights.metrics = response.data.insights.map(insight => ({
            name: insight.type,
            value: insight.value
          }));
        }
        
        if (response.data.actionItems && response.data.actionItems.length > 0) {
          analyticsInsights.actionItems = response.data.actionItems.map(item => ({
            priority: 'medium' as const,
            task: item,
            description: item
          }));
        }

        // Add AI response
        const aiMessage: ChatMessage = {
          id: `ai_${Date.now()}`,
          message: '',
          response: response.data.response,
          timestamp: new Date(),
          isUser: false,
          userRole: chat.userRole,
          productRecommendations: response.data.productRecommendations || [],
          analyticsInsights: Object.keys(analyticsInsights).length > 0 ? analyticsInsights : undefined,
        };

        dispatch({ type: 'ADD_MESSAGE', payload: aiMessage });

        // Update session ID if provided
        if (response.data.sessionId) {
          dispatch({ type: 'SET_SESSION_ID', payload: response.data.sessionId });
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      
      // Add error message
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        message: '',
        response: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
        isUser: false,
        userRole: chat.userRole,
      };

      dispatch({ type: 'ADD_MESSAGE', payload: errorMessage });
      dispatch({ type: 'SET_CONNECTED', payload: false });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const clearChat = () => {
    dispatch({ type: 'CLEAR_CHAT' });
    localStorage.removeItem(CHAT_STORAGE_KEY);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const refreshLLMStatus = async (): Promise<void> => {
    try {
      const response = await ragApi.getLLMStatus();
      if (response.success && response.data) {
        dispatch({ type: 'SET_LLM_STATUS', payload: response.data });
      }
    } catch (error) {
      console.error('Failed to refresh LLM status:', error);
      dispatch({ type: 'SET_CONNECTED', payload: false });
    }
  };

  const switchLLMModel = async (model: string): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await ragApi.switchModel(model);
      
      if (response.success) {
        // Refresh status to get updated model info
        await refreshLLMStatus();
        
        // Add system message about model switch
        const systemMessage: ChatMessage = {
          id: `system_${Date.now()}`,
          message: '',
          response: `Switched to ${model}. How can I help you?`,
          timestamp: new Date(),
          isUser: false,
          userRole: chat.userRole,
        };
        
        dispatch({ type: 'ADD_MESSAGE', payload: systemMessage });
      }
    } catch (error) {
      console.error('Failed to switch LLM model:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const setUserRole = (role: UserRole) => {
    dispatch({ type: 'SET_USER_ROLE', payload: role });
  };

  const updateAdminContext = (context: Partial<AdminContext>) => {
    dispatch({ type: 'UPDATE_ADMIN_CONTEXT', payload: context });
  };

  const updateUserContext = (context: Partial<UserContext>) => {
    dispatch({ type: 'UPDATE_USER_CONTEXT', payload: context });
  };

  return (
    <ChatContext.Provider
      value={{
        chat,
        sendMessage,
        clearChat,
        refreshLLMStatus,
        switchLLMModel,
        setUserRole,
        updateAdminContext,
        updateUserContext,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}