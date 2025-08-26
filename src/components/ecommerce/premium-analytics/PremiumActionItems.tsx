import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Clock,
  CheckCircle,
  Target,
  Zap,
  TrendingUp,
  Users,
  ShoppingCart,
  Package,
  Star,
  ArrowRight,
  Calendar,
  Flag,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ActionItemData {
  priority: 'high' | 'medium' | 'low';
  task: string;
  description: string;
  category?: string;
  dueDate?: Date;
  impact?: 'high' | 'medium' | 'low';
  effort?: 'high' | 'medium' | 'low';
}

interface PremiumActionItemProps {
  item: ActionItemData;
  index: number;
}

// Premium priority configurations
const priorityConfigs = {
  high: {
    gradient: 'from-red-500/20 via-red-400/10 to-orange-400/5',
    border: 'border-red-200 dark:border-red-800/50',
    icon: AlertTriangle,
    iconBg: 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400',
    badge: 'bg-red-100 dark:bg-red-950/50 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800',
    glow: 'hover:shadow-red-200/30 dark:hover:shadow-red-900/20',
    accent: 'border-l-red-500'
  },
  medium: {
    gradient: 'from-amber-500/20 via-yellow-400/10 to-orange-400/5',
    border: 'border-amber-200 dark:border-amber-800/50',
    icon: Clock,
    iconBg: 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    glow: 'hover:shadow-amber-200/30 dark:hover:shadow-amber-900/20',
    accent: 'border-l-amber-500'
  },
  low: {
    gradient: 'from-blue-500/20 via-blue-400/10 to-indigo-400/5',
    border: 'border-blue-200 dark:border-blue-800/50',
    icon: CheckCircle,
    iconBg: 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400',
    badge: 'bg-blue-100 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    glow: 'hover:shadow-blue-200/30 dark:hover:shadow-blue-900/20',
    accent: 'border-l-blue-500'
  }
};

// Category icons
const getCategoryIcon = (category?: string) => {
  const lowerCategory = category?.toLowerCase() || '';
  
  if (lowerCategory.includes('sales') || lowerCategory.includes('revenue')) {
    return TrendingUp;
  } else if (lowerCategory.includes('customer') || lowerCategory.includes('user')) {
    return Users;
  } else if (lowerCategory.includes('inventory') || lowerCategory.includes('product')) {
    return Package;
  } else if (lowerCategory.includes('marketing') || lowerCategory.includes('promotion')) {
    return Star;
  } else if (lowerCategory.includes('order') || lowerCategory.includes('checkout')) {
    return ShoppingCart;
  } else if (lowerCategory.includes('performance') || lowerCategory.includes('optimization')) {
    return Zap;
  }
  
  return Target;
};

// Impact and effort indicators
const getImpactColor = (impact?: string) => {
  switch (impact) {
    case 'high': return 'text-green-600 bg-green-50 dark:bg-green-950/30';
    case 'medium': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/30';
    case 'low': return 'text-gray-600 bg-gray-50 dark:bg-gray-950/30';
    default: return 'text-gray-600 bg-gray-50 dark:bg-gray-950/30';
  }
};

const getEffortColor = (effort?: string) => {
  switch (effort) {
    case 'high': return 'text-red-600 bg-red-50 dark:bg-red-950/30';
    case 'medium': return 'text-orange-600 bg-orange-50 dark:bg-orange-950/30';
    case 'low': return 'text-blue-600 bg-blue-50 dark:bg-blue-950/30';
    default: return 'text-gray-600 bg-gray-50 dark:bg-gray-950/30';
  }
};

export function PremiumActionItem({ item, index }: PremiumActionItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = priorityConfigs[item.priority];
  const PriorityIcon = config.icon;
  const CategoryIcon = getCategoryIcon(item.category);
  
  const formatDueDate = (date?: Date) => {
    if (!date) return null;
    const now = new Date();
    const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays <= 7) return `Due in ${diffDays} days`;
    return date.toLocaleDateString();
  };

  const dueDate = formatDueDate(item.dueDate);
  const isOverdue = dueDate === 'Overdue';
  const isDueToday = dueDate === 'Due today';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className="group"
    >
      <Card className={cn(
        "relative overflow-hidden border-2 border-l-4 backdrop-blur-sm",
        "bg-white/80 dark:bg-gray-900/80",
        config.border,
        config.accent,
        "transition-all duration-300 ease-out cursor-pointer",
        config.glow,
        "hover:shadow-xl"
      )}
      onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Gradient Background */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-r opacity-30",
          config.gradient
        )} />

        {/* Priority Indicator */}
        <div className="absolute top-2 right-2">
          <div className={cn(
            "w-3 h-3 rounded-full animate-pulse",
            item.priority === 'high' ? 'bg-red-500' :
            item.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
          )} />
        </div>

        <CardContent className="relative p-6">
          {/* Header */}
          <div className="flex items-start space-x-4 mb-4">
            <div className={cn(
              "p-3 rounded-xl border backdrop-blur-sm",
              config.iconBg
            )}>
              <PriorityIcon className="h-6 w-6" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {item.task}
                </h4>
                <ArrowRight className={cn(
                  "h-4 w-4 ml-2 transition-transform duration-200 text-gray-400",
                  isExpanded && "rotate-90"
                )} />
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>

          {/* Badges and Metadata */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge className={cn("text-xs font-medium", config.badge)}>
              <Flag className="h-3 w-3 mr-1" />
              {item.priority} priority
            </Badge>
            
            {item.category && (
              <Badge variant="outline" className="text-xs">
                <CategoryIcon className="h-3 w-3 mr-1" />
                {item.category}
              </Badge>
            )}
            
            {dueDate && (
              <Badge 
                variant={isOverdue ? "destructive" : isDueToday ? "secondary" : "outline"}
                className="text-xs"
              >
                <Calendar className="h-3 w-3 mr-1" />
                {dueDate}
              </Badge>
            )}
          </div>

          {/* Expanded Content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-4"
              >
                {/* Impact and Effort */}
                {(item.impact || item.effort) && (
                  <div className="grid grid-cols-2 gap-4">
                    {item.impact && (
                      <div>
                        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Impact
                        </label>
                        <div className={cn(
                          "mt-1 px-2 py-1 rounded-md text-xs font-medium inline-flex items-center",
                          getImpactColor(item.impact)
                        )}>
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {item.impact}
                        </div>
                      </div>
                    )}
                    
                    {item.effort && (
                      <div>
                        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Effort
                        </label>
                        <div className={cn(
                          "mt-1 px-2 py-1 rounded-md text-xs font-medium inline-flex items-center",
                          getEffortColor(item.effort)
                        )}>
                          <Zap className="h-3 w-3 mr-1" />
                          {item.effort}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end space-x-3 pt-2">
                  <Button size="sm" variant="outline" className="text-xs">
                    <Lightbulb className="h-3 w-3 mr-1" />
                    Learn More
                  </Button>
                  <Button size="sm" className="text-xs">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Mark Complete
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        {/* Premium Glow Effect */}
        <div className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          "bg-gradient-to-r from-white/10 via-transparent to-white/10"
        )} />
      </Card>
    </motion.div>
  );
}

// Action Items Dashboard
interface PremiumActionDashboardProps {
  actionItems: ActionItemData[];
  title?: string;
}

export function PremiumActionDashboard({ 
  actionItems, 
  title = "Recommended Actions" 
}: PremiumActionDashboardProps) {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  
  const filteredItems = actionItems.filter(item => 
    filter === 'all' || item.priority === filter
  );

  const priorityCounts = {
    high: actionItems.filter(item => item.priority === 'high').length,
    medium: actionItems.filter(item => item.priority === 'medium').length,
    low: actionItems.filter(item => item.priority === 'low').length,
  };

  if (!actionItems || actionItems.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Header with Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
            <div className="w-1 h-6 bg-gradient-to-b from-orange-500 to-red-600 rounded-full mr-3" />
            {title}
          </h3>
          <Badge variant="outline" className="text-xs">
            {actionItems.length} action{actionItems.length !== 1 ? 's' : ''}
          </Badge>
        </div>

        {/* Priority Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className="text-xs"
          >
            All ({actionItems.length})
          </Button>
          <Button
            size="sm"
            variant={filter === 'high' ? 'destructive' : 'outline'}
            onClick={() => setFilter('high')}
            className="text-xs"
          >
            <AlertTriangle className="h-3 w-3 mr-1" />
            High ({priorityCounts.high})
          </Button>
          <Button
            size="sm"
            variant={filter === 'medium' ? 'secondary' : 'outline'}
            onClick={() => setFilter('medium')}
            className="text-xs"
          >
            <Clock className="h-3 w-3 mr-1" />
            Medium ({priorityCounts.medium})
          </Button>
          <Button
            size="sm"
            variant={filter === 'low' ? 'secondary' : 'outline'}
            onClick={() => setFilter('low')}
            className="text-xs"
          >
            <CheckCircle className="h-3 w-3 mr-1" />
            Low ({priorityCounts.low})
          </Button>
        </div>
      </div>

      {/* Action Items Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <PremiumActionItem key={index} item={item} index={index} />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}