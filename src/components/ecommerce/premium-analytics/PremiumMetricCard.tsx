import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  IndianRupee, 
  DollarSign, 
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  Eye,
  Target,
  Zap
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface PremiumMetricCardProps {
  name: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
  description?: string;
  color?: 'blue' | 'green' | 'orange' | 'purple' | 'red' | 'emerald';
}

// Premium color schemes for different metrics
const colorSchemes = {
  blue: {
    gradient: 'from-blue-500/10 to-cyan-500/5',
    border: 'border-blue-200/50 dark:border-blue-800/30',
    icon: 'text-blue-600 dark:text-blue-400',
    trend: {
      up: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30',
      down: 'text-red-600 bg-red-50 dark:bg-red-950/30',
      neutral: 'text-slate-600 bg-slate-50 dark:bg-slate-950/30'
    },
    shadow: 'shadow-blue-100/50 dark:shadow-blue-900/20',
    glow: 'hover:shadow-blue-200/30 dark:hover:shadow-blue-800/20'
  },
  green: {
    gradient: 'from-emerald-500/10 to-green-500/5',
    border: 'border-emerald-200/50 dark:border-emerald-800/30',
    icon: 'text-emerald-600 dark:text-emerald-400',
    trend: {
      up: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30',
      down: 'text-red-600 bg-red-50 dark:bg-red-950/30',
      neutral: 'text-slate-600 bg-slate-50 dark:bg-slate-950/30'
    },
    shadow: 'shadow-emerald-100/50 dark:shadow-emerald-900/20',
    glow: 'hover:shadow-emerald-200/30 dark:hover:shadow-emerald-800/20'
  },
  orange: {
    gradient: 'from-orange-500/10 to-amber-500/5',
    border: 'border-orange-200/50 dark:border-orange-800/30',
    icon: 'text-orange-600 dark:text-orange-400',
    trend: {
      up: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30',
      down: 'text-red-600 bg-red-50 dark:bg-red-950/30',
      neutral: 'text-slate-600 bg-slate-50 dark:bg-slate-950/30'
    },
    shadow: 'shadow-orange-100/50 dark:shadow-orange-900/20',
    glow: 'hover:shadow-orange-200/30 dark:hover:shadow-orange-800/20'
  },
  purple: {
    gradient: 'from-purple-500/10 to-violet-500/5',
    border: 'border-purple-200/50 dark:border-purple-800/30',
    icon: 'text-purple-600 dark:text-purple-400',
    trend: {
      up: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30',
      down: 'text-red-600 bg-red-50 dark:bg-red-950/30',
      neutral: 'text-slate-600 bg-slate-50 dark:bg-slate-950/30'
    },
    shadow: 'shadow-purple-100/50 dark:shadow-purple-900/20',
    glow: 'hover:shadow-purple-200/30 dark:hover:shadow-purple-800/20'
  },
  red: {
    gradient: 'from-red-500/10 to-rose-500/5',
    border: 'border-red-200/50 dark:border-red-800/30',
    icon: 'text-red-600 dark:text-red-400',
    trend: {
      up: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30',
      down: 'text-red-600 bg-red-50 dark:bg-red-950/30',
      neutral: 'text-slate-600 bg-slate-50 dark:bg-slate-950/30'
    },
    shadow: 'shadow-red-100/50 dark:shadow-red-900/20',
    glow: 'hover:shadow-red-200/30 dark:hover:shadow-red-800/20'
  },
  emerald: {
    gradient: 'from-emerald-500/10 to-teal-500/5',
    border: 'border-emerald-200/50 dark:border-emerald-800/30',
    icon: 'text-emerald-600 dark:text-emerald-400',
    trend: {
      up: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30',
      down: 'text-red-600 bg-red-50 dark:bg-red-950/30',
      neutral: 'text-slate-600 bg-slate-50 dark:bg-slate-950/30'
    },
    shadow: 'shadow-emerald-100/50 dark:shadow-emerald-900/20',
    glow: 'hover:shadow-emerald-200/30 dark:hover:shadow-emerald-800/20'
  }
};

// Smart color assignment based on metric name and trend
const getSmartColor = (name: string, trend?: string): keyof typeof colorSchemes => {
  const lowerName = name.toLowerCase();
  
  // Revenue/Sales metrics
  if (lowerName.includes('revenue') || lowerName.includes('sales') || lowerName.includes('income')) {
    return trend === 'down' ? 'red' : 'green';
  }
  
  // Customer metrics
  if (lowerName.includes('customer') || lowerName.includes('user')) {
    return 'blue';
  }
  
  // Order metrics
  if (lowerName.includes('order') || lowerName.includes('transaction')) {
    return 'purple';
  }
  
  // Growth/Performance metrics
  if (lowerName.includes('growth') || lowerName.includes('performance') || lowerName.includes('conversion')) {
    return trend === 'down' ? 'red' : 'emerald';
  }
  
  // Inventory/Stock metrics
  if (lowerName.includes('inventory') || lowerName.includes('stock') || lowerName.includes('product')) {
    return 'orange';
  }
  
  // Default based on trend
  if (trend === 'up') return 'emerald';
  if (trend === 'down') return 'red';
  return 'blue';
};

// Icon mapping with better coverage
const getIconComponent = (icon?: string, color?: string) => {
  const iconClass = `h-6 w-6`;
  
  switch(icon) {
    case 'rupee':
    case 'currency':
      return <IndianRupee className={iconClass} />;
    case 'dollar': 
      return <DollarSign className={iconClass} />;
    case 'chart':
    case 'analytics':
      return <BarChart3 className={iconClass} />;
    case 'users':
    case 'customers':
      return <Users className={iconClass} />;
    case 'orders':
    case 'cart':
      return <ShoppingCart className={iconClass} />;
    case 'products':
    case 'inventory':
      return <Package className={iconClass} />;
    case 'views':
    case 'visibility':
      return <Eye className={iconClass} />;
    case 'target':
    case 'goal':
      return <Target className={iconClass} />;
    case 'performance':
    case 'speed':
      return <Zap className={iconClass} />;
    default:
      return <Activity className={iconClass} />;
  }
};

export function PremiumMetricCard({ 
  name, 
  value, 
  change, 
  trend, 
  icon,
  description,
  color
}: PremiumMetricCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Activity;
  const smartColor = color || getSmartColor(name, trend);
  const scheme = colorSchemes[smartColor];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="group"
    >
      <Card className={cn(
        "relative overflow-hidden border-2 backdrop-blur-sm",
        "bg-white/70 dark:bg-gray-900/70",
        scheme.border,
        scheme.shadow,
        "transition-all duration-300 ease-out",
        scheme.glow,
        "hover:shadow-xl hover:scale-[1.02]"
      )}>
        {/* Gradient Background */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-50",
          scheme.gradient
        )} />
        
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" 
             style={{
               backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
               backgroundSize: '20px 20px'
             }} 
        />
        
        <CardContent className="relative p-6">
          {/* Header with Icon */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={cn(
                "p-2 rounded-xl backdrop-blur-sm border",
                "bg-white/50 dark:bg-gray-800/50",
                scheme.border,
                scheme.icon
              )}>
                {getIconComponent(icon, smartColor)}
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                  {name}
                </h4>
                {description && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {description}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Value Display */}
          <div className="mb-4">
            <motion.div 
              className="text-3xl font-bold text-gray-900 dark:text-white"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            >
              {typeof value === 'number' && value > 1000 
                ? `₹${(value / 1000).toFixed(1)}k` 
                : value
              }
            </motion.div>
          </div>

          {/* Trend Indicator */}
          {change && trend && (
            <motion.div 
              className={cn(
                "inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium",
                "backdrop-blur-sm border",
                scheme.trend[trend]
              )}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.3 }}
            >
              <TrendIcon className="h-4 w-4 mr-2" />
              <span>{change}</span>
            </motion.div>
          )}

          {/* Decorative Element */}
          <div className="absolute -bottom-2 -right-2 w-24 h-24 opacity-5">
            <div className={cn("w-full h-full rounded-full", scheme.icon)}>
              {getIconComponent(icon, smartColor)}
            </div>
          </div>
        </CardContent>

        {/* Premium Glow Effect */}
        <div className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          "bg-gradient-to-r",
          smartColor === 'blue' && "from-blue-400/10 via-transparent to-cyan-400/10",
          smartColor === 'green' && "from-emerald-400/10 via-transparent to-green-400/10",
          smartColor === 'orange' && "from-orange-400/10 via-transparent to-amber-400/10",
          smartColor === 'purple' && "from-purple-400/10 via-transparent to-violet-400/10",
          smartColor === 'red' && "from-red-400/10 via-transparent to-rose-400/10",
          smartColor === 'emerald' && "from-emerald-400/10 via-transparent to-teal-400/10"
        )} />
      </Card>
    </motion.div>
  );
}