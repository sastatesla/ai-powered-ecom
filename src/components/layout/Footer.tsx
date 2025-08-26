import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">R</span>
              </div>
              <span className="font-bold text-xl text-foreground">RAG Shop</span>
            </div>
            <p className="text-muted-foreground text-sm leading-6">
              Your AI-powered e-commerce destination. Shop smart with our RAG-enhanced product recommendations and personalized shopping experience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-3">
              <Link 
                to="/products" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                All Products
              </Link>
              <Link 
                to="/categories" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Categories
              </Link>
              <Link 
                to="/stores" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Stores Near You
              </Link>
              <Link 
                to="/deals" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Special Deals
              </Link>
              <Link 
                to="/new-arrivals" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                New Arrivals
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Customer Service</h3>
            <nav className="flex flex-col space-y-3">
              <Link 
                to="/help" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Help Center
              </Link>
              <Link 
                to="/orders/track" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Track Your Order
              </Link>
              <Link 
                to="/returns" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Returns & Exchanges
              </Link>
              <Link 
                to="/shipping" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Shipping Info
              </Link>
              <Link 
                to="/faq" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                FAQ
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground text-sm">support@ragshop.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  123 Commerce Street<br />
                  Shopping District<br />
                  New York, NY 10001
                </span>
              </div>
            </div>

            {/* AI Chat Info */}
            <div className="mt-6 p-3 bg-muted/50 rounded-lg">
              <h4 className="font-medium text-foreground text-sm mb-2">AI Shopping Assistant</h4>
              <p className="text-muted-foreground text-xs">
                Get instant help and product recommendations with our AI-powered chat assistant.
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <p className="text-muted-foreground text-sm">
              © 2024 RAG Shop. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <Link 
                to="/privacy" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Terms of Service
              </Link>
              <Link 
                to="/cookies" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Cookie Policy
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-muted-foreground text-sm">
            <span>Powered by</span>
            <span className="font-semibold text-primary">RAG AI Technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
}