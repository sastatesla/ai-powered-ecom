
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster } from './components/toaster/toaster';
import MainLayout from './components/layout/MainLayout';
import ProductCatalog from './pages/ProductCatalog';
import ProductDetail from './pages/ProductDetail';
import ChatPage from './pages/ChatPage';
import { UserRole } from './types/user';

// Home page component focused on RAG chat
function HomePage({ userRole }: { userRole: UserRole }) {
  const navigate = useNavigate();
  
  const handleSampleQuestionClick = (question: string) => {
    // Navigate to chat page with the pre-filled question
    navigate('/chat', { state: { initialMessage: question } });
  };

  const handleChatBoxClick = () => {
    navigate('/chat');
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            RAG Shop
          </h1>
          <p className="text-2xl font-light text-muted-foreground">
            AI-Powered Shopping Experience
          </p>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Welcome to the future of e-commerce! Our advanced RAG (Retrieval-Augmented Generation) 
          system provides intelligent product recommendations, answers your questions, and guides 
          your shopping journey with personalized AI assistance.
        </p>
      </div>

      {/* Central Chat Box */}
      <div className="max-w-2xl mx-auto">
        <div 
          onClick={handleChatBoxClick}
          className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-8 border-2 border-blue-200 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
        >
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {userRole === 'buyer' ? 'Start Shopping with AI' : 'Get Business Insights'}
              </h2>
              <p className="text-muted-foreground">
                {userRole === 'buyer' 
                  ? "Ask me anything about products, get recommendations, and shop smarter with AI assistance"
                  : "Query your business data, get analytics, and unlock insights with AI-powered intelligence"
                }
              </p>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-blue-600 dark:text-blue-400 font-medium">
              <span>Click to start chatting</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Questions */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-center mb-6">Try These Sample Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(userRole === 'buyer' ? [
            {
              category: "Product Discovery",
              questions: [
                "Show me laptops under $1000",
                "What's the best phone for photography?",
                "Find eco-friendly products"
              ],
              icon: "🔍"
            },
            {
              category: "Comparisons",
              questions: [
                "Compare iPhone vs Samsung",
                "Which laptop is better for gaming?",
                "Best headphones for the price"
              ],
              icon: "⚖️"
            },
            {
              category: "Recommendations",
              questions: [
                "Recommend products for a college student",
                "What's trending in electronics?",
                "Best gifts under $200"
              ],
              icon: "✨"
            }
          ] : [
            {
              category: "Sales Analytics",
              questions: [
                "Show me this month's sales trends",
                "Which products are performing best?",
                "What's the conversion rate by category?"
              ],
              icon: "📊"
            },
            {
              category: "Customer Insights",
              questions: [
                "Analyze customer feedback sentiment",
                "What's the customer acquisition cost?",
                "Show user engagement patterns"
              ],
              icon: "👥"
            },
            {
              category: "Business Reports",
              questions: [
                "Generate inventory report",
                "Compare Q1 vs Q2 revenue",
                "Which stores need restocking?"
              ],
              icon: "📈"
            }
          ]).map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-3">
              <div className="flex items-center space-x-2 font-semibold text-lg">
                <span>{category.icon}</span>
                <span>{category.category}</span>
              </div>
              <div className="space-y-2">
                {category.questions.map((question, questionIndex) => (
                  <button
                    key={questionIndex}
                    onClick={() => handleSampleQuestionClick(question)}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-200 text-left text-sm"
                  >
                    "{question}"
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl font-semibold text-center mb-8">Why Choose RAG Shop?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(userRole === 'buyer' ? [
            {
              title: "Intelligent Recommendations",
              description: "Our AI analyzes your preferences and suggests products tailored just for you.",
              icon: "🎯"
            },
            {
              title: "Natural Conversations",
              description: "Ask questions in plain English and get helpful, contextual responses.",
              icon: "💬"
            },
            {
              title: "Real-time Assistance",
              description: "Get instant help with product comparisons, specifications, and availability.",
              icon: "⚡"
            }
          ] : [
            {
              title: "Data-Driven Insights",
              description: "Transform your business data into actionable insights with AI-powered analytics.",
              icon: "📊"
            },
            {
              title: "Natural Language Queries",
              description: "Ask complex business questions in plain English and get detailed reports.",
              icon: "💬"
            },
            {
              title: "Real-time Analytics",
              description: "Get instant access to live business metrics and performance data.",
              icon: "⚡"
            }
          ]).map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <a 
          href="/products" 
          className="inline-flex items-center justify-center rounded-lg text-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-8 py-4 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {userRole === 'buyer' ? 'Explore Products' : 'View Dashboard'}
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>('buyer');

  const handleRoleChange = (role: UserRole) => {
    console.log('Role changing from', userRole, 'to', role);
    setUserRole(role);
  };

  return (
    <>
      <Toaster />
      <Router>
        <MainLayout userRole={userRole} onRoleChange={handleRoleChange}>
          <Routes>
            <Route path="/" element={<HomePage userRole={userRole} />} />
            <Route path="/chat" element={<ChatPage userRole={userRole} />} />
            <Route path="/products" element={<ProductCatalog />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/categories" element={<div>Categories Page Coming Soon</div>} />
            <Route path="/stores" element={<div>Stores Page Coming Soon</div>} />
            <Route path="/search" element={<ProductCatalog />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </Router>
    </>
  );
}