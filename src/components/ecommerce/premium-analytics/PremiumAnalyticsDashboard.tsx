import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Target, 
  TrendingUp,
  ChevronDown,
  ChevronRight,
  Maximize2,
  Minimize2,
  Download,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

import { PremiumMetricCard } from './PremiumMetricCard';
import { PremiumChartDashboard } from './PremiumCharts';
import { PremiumActionDashboard } from './PremiumActionItems';
import { AnalyticsInsights } from '@/types/ecommerce';

interface PremiumAnalyticsDashboardProps {
  insights: AnalyticsInsights;
  className?: string;
}

// Transform backend metrics to premium format
const transformMetrics = (metrics: any[]) => {
  return metrics.map(metric => ({
    name: metric.title || metric.name,
    value: metric.value,
    change: metric.change,
    trend: metric.trend,
    icon: metric.icon,
    description: metric.description
  }));
};

// Generate sample chart data from metrics (since backend doesn't provide charts yet)
const generateSampleCharts = (metrics: any[]) => {
  const charts = [];
  
  // Revenue trend chart
  const revenueMetric = metrics.find(m => 
    m.name?.toLowerCase().includes('revenue') || 
    m.title?.toLowerCase().includes('revenue')
  );
  
  if (revenueMetric) {
    charts.push({
      type: 'area' as const,
      title: 'Revenue Trend',
      description: 'Monthly revenue performance',
      color: 'green' as const,
      data: [
        { name: 'Jan', value: 45000 },
        { name: 'Feb', value: 52000 },
        { name: 'Mar', value: 48000 },
        { name: 'Apr', value: 61000 },
        { name: 'May', value: 55000 },
        { name: 'Jun', value: 67000 },
      ]
    });
  }
  
  // Orders chart
  const orderMetric = metrics.find(m => 
    m.name?.toLowerCase().includes('order') || 
    m.title?.toLowerCase().includes('order')
  );
  
  if (orderMetric) {
    charts.push({
      type: 'bar' as const,
      title: 'Orders by Category',
      description: 'Product category performance',
      color: 'blue' as const,
      data: [
        { name: 'Electronics', value: 45 },
        { name: 'Clothing', value: 32 },
        { name: 'Home', value: 28 },
        { name: 'Books', value: 19 },
        { name: 'Sports', value: 15 },
      ]
    });
  }
  
  // Customer metrics
  const customerMetric = metrics.find(m => 
    m.name?.toLowerCase().includes('customer') || 
    m.title?.toLowerCase().includes('customer')
  );
  
  if (customerMetric) {
    charts.push({
      type: 'line' as const,
      title: 'Customer Growth',
      description: 'New customer acquisition',
      color: 'purple' as const,
      data: [
        { name: 'Week 1', value: 120 },
        { name: 'Week 2', value: 145 },
        { name: 'Week 3', value: 135 },
        { name: 'Week 4', value: 168 },
        { name: 'Week 5', value: 192 },
        { name: 'Week 6', value: 210 },
      ]
    });
  }
  
  // If we have multiple metrics, create a summary pie chart
  if (metrics.length >= 3) {
    charts.push({
      type: 'pie' as const,
      title: 'Performance Overview',
      description: 'Key metrics distribution',
      data: metrics.slice(0, 5).map((metric, index) => ({
        name: metric.name || metric.title,
        value: typeof metric.value === 'string' 
          ? parseInt(metric.value.replace(/[^\d]/g, '')) || (100 - index * 20)
          : metric.value || (100 - index * 20)
      }))
    });
  }
  
  return charts;
};

export function PremiumAnalyticsDashboard({ insights, className }: PremiumAnalyticsDashboardProps) {
  const [metricsExpanded, setMetricsExpanded] = useState(true);
  const [chartsExpanded, setChartsExpanded] = useState(true);
  const [actionsExpanded, setActionsExpanded] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Transform data for premium components
  const transformedMetrics = insights.metrics ? transformMetrics(insights.metrics) : [];
  const chartData = insights.charts || generateSampleCharts(insights.metrics || []);
  const actionItems = insights.actionItems || [];

  const handleExport = () => {
    // Implementation for exporting analytics data
    console.log('Export analytics data');
  };

  return (
    <div className={cn(
      "space-y-8 transition-all duration-300",
      isFullscreen && "fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-auto p-6",
      className
    )}>
      {/* Dashboard Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-blue-200/50 dark:border-blue-800/50">
            <Sparkles className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Analytics
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              AI-powered business intelligence with actionable insights
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleExport}
            className="text-xs"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="text-xs"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 mr-2" />
            ) : (
              <Maximize2 className="h-4 w-4 mr-2" />
            )}
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </Button>
        </div>
      </motion.div>

      {/* Key Metrics Section */}
      {transformedMetrics.length > 0 && (
        <Collapsible open={metricsExpanded} onOpenChange={setMetricsExpanded}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="p-0 h-auto hover:bg-transparent group w-full">
              <Card className="w-full cursor-pointer transition-all hover:shadow-lg group-hover:bg-muted/30 border-l-4 border-l-emerald-500">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold flex items-center text-gray-900 dark:text-white">
                      <TrendingUp className="h-6 w-6 mr-3 text-emerald-600" />
                      Key Performance Indicators
                      <Badge className="ml-3 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                        {transformedMetrics.length} metrics
                      </Badge>
                    </CardTitle>
                    <motion.div
                      animate={{ rotate: metricsExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Real-time business performance metrics with trend analysis
                  </p>
                </CardHeader>
              </Card>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6"
            >
              {transformedMetrics.map((metric, index) => (
                <PremiumMetricCard
                  key={index}
                  name={metric.name}
                  value={metric.value}
                  change={metric.change}
                  trend={metric.trend}
                  icon={metric.icon}
                  description={metric.description}
                />
              ))}
            </motion.div>
          </CollapsibleContent>
        </Collapsible>
      )}

      {/* Charts Section */}
      {chartData.length > 0 && (
        <Collapsible open={chartsExpanded} onOpenChange={setChartsExpanded}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="p-0 h-auto hover:bg-transparent group w-full">
              <Card className="w-full cursor-pointer transition-all hover:shadow-lg group-hover:bg-muted/30 border-l-4 border-l-blue-500">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold flex items-center text-gray-900 dark:text-white">
                      <BarChart3 className="h-6 w-6 mr-3 text-blue-600" />
                      Interactive Data Visualization
                      <Badge className="ml-3 bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
                        {chartData.length} chart{chartData.length !== 1 ? 's' : ''}
                      </Badge>
                    </CardTitle>
                    <motion.div
                      animate={{ rotate: chartsExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Professional charts and graphs for data-driven decision making
                  </p>
                </CardHeader>
              </Card>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <PremiumChartDashboard 
              charts={chartData} 
              title="Business Intelligence Charts"
            />
          </CollapsibleContent>
        </Collapsible>
      )}

      {/* Action Items Section */}
      {actionItems.length > 0 && (
        <Collapsible open={actionsExpanded} onOpenChange={setActionsExpanded}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="p-0 h-auto hover:bg-transparent group w-full">
              <Card className="w-full cursor-pointer transition-all hover:shadow-lg group-hover:bg-muted/30 border-l-4 border-l-orange-500">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold flex items-center text-gray-900 dark:text-white">
                      <Target className="h-6 w-6 mr-3 text-orange-600" />
                      Strategic Action Items
                      <Badge className="ml-3 bg-orange-100 text-orange-800 dark:bg-orange-950/50 dark:text-orange-300">
                        {actionItems.length} action{actionItems.length !== 1 ? 's' : ''}
                      </Badge>
                    </CardTitle>
                    <motion.div
                      animate={{ rotate: actionsExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    AI-recommended actions to improve business performance
                  </p>
                </CardHeader>
              </Card>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <PremiumActionDashboard 
              actionItems={actionItems}
              title="Priority Business Actions"
            />
          </CollapsibleContent>
        </Collapsible>
      )}

      {/* Empty State */}
      {transformedMetrics.length === 0 && chartData.length === 0 && actionItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-700">
            <CardContent className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No Analytics Data Available
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
                  Ask the AI assistant for business insights to see premium analytics visualizations here.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}