import React from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadialBarChart,
  RadialBar
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// Premium color palettes
const chartColors = {
  primary: ['#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#D946EF'],
  success: ['#10B981', '#059669', '#047857', '#065F46', '#064E3B'],
  warning: ['#F59E0B', '#D97706', '#B45309', '#92400E', '#78350F'],
  gradient: {
    blue: { start: '#3B82F6', end: '#1E40AF' },
    green: { start: '#10B981', end: '#047857' },
    purple: { start: '#8B5CF6', end: '#5B21B6' },
    orange: { start: '#F59E0B', end: '#92400E' }
  }
};

interface ChartData {
  type: 'bar' | 'line' | 'pie' | 'area' | 'radial';
  title: string;
  data: any[];
  description?: string;
  color?: keyof typeof chartColors.gradient;
}

interface PremiumChartProps {
  chart: ChartData;
  className?: string;
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3">
        <p className="font-medium text-gray-900 dark:text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {entry.name}: {typeof entry.value === 'number' && entry.value > 1000 
                ? `₹${(entry.value / 1000).toFixed(1)}k` 
                : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Area Chart Component
const PremiumAreaChart = ({ data, color = 'blue' }: { data: any[], color?: keyof typeof chartColors.gradient }) => {
  const gradientColor = chartColors.gradient[color];
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={gradientColor.start} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={gradientColor.end} stopOpacity={0.05}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} />
        <XAxis 
          dataKey="name" 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
          tickFormatter={(value) => typeof value === 'number' && value > 1000 ? `₹${(value/1000).toFixed(1)}k` : value}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={gradientColor.start}
          strokeWidth={3}
          fill={`url(#gradient-${color})`}
          fillOpacity={1}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

// Bar Chart Component
const PremiumBarChart = ({ data, color = 'blue' }: { data: any[], color?: keyof typeof chartColors.gradient }) => {
  const gradientColor = chartColors.gradient[color];
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <defs>
          <linearGradient id={`bar-gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={gradientColor.start} stopOpacity={0.9}/>
            <stop offset="95%" stopColor={gradientColor.end} stopOpacity={0.7}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} />
        <XAxis 
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
          tickFormatter={(value) => typeof value === 'number' && value > 1000 ? `₹${(value/1000).toFixed(1)}k` : value}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="value" 
          fill={`url(#bar-gradient-${color})`}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Line Chart Component
const PremiumLineChart = ({ data, color = 'blue' }: { data: any[], color?: keyof typeof chartColors.gradient }) => {
  const gradientColor = chartColors.gradient[color];
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} />
        <XAxis 
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
          tickFormatter={(value) => typeof value === 'number' && value > 1000 ? `₹${(value/1000).toFixed(1)}k` : value}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="value"
          stroke={gradientColor.start}
          strokeWidth={3}
          dot={{ fill: gradientColor.start, strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: gradientColor.start, strokeWidth: 2, fill: '#fff' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// Pie Chart Component
const PremiumPieChart = ({ data }: { data: any[] }) => {
  const COLORS = chartColors.primary;
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          innerRadius={40}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          verticalAlign="bottom" 
          height={36}
          iconType="circle"
          wrapperStyle={{ fontSize: '12px', color: '#6B7280' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

// Radial Progress Chart
const PremiumRadialChart = ({ data, color = 'blue' }: { data: any[], color?: keyof typeof chartColors.gradient }) => {
  const gradientColor = chartColors.gradient[color];
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={data}>
        <defs>
          <linearGradient id={`radial-gradient-${color}`}>
            <stop offset="0%" stopColor={gradientColor.start} />
            <stop offset="100%" stopColor={gradientColor.end} />
          </linearGradient>
        </defs>
        <RadialBar 
          dataKey="value" 
          fill={`url(#radial-gradient-${color})`} 
          cornerRadius={4}
        />
        <Tooltip content={<CustomTooltip />} />
      </RadialBarChart>
    </ResponsiveContainer>
  );
};

export function PremiumChart({ chart, className }: PremiumChartProps) {
  const renderChart = () => {
    switch (chart.type) {
      case 'area':
        return <PremiumAreaChart data={chart.data} color={chart.color} />;
      case 'bar':
        return <PremiumBarChart data={chart.data} color={chart.color} />;
      case 'line':
        return <PremiumLineChart data={chart.data} color={chart.color} />;
      case 'pie':
        return <PremiumPieChart data={chart.data} />;
      case 'radial':
        return <PremiumRadialChart data={chart.data} color={chart.color} />;
      default:
        return <PremiumAreaChart data={chart.data} color={chart.color} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("group", className)}
    >
      <Card className="relative overflow-hidden border-2 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 hover:shadow-xl transition-all duration-300">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-white/30 dark:from-slate-800/30 dark:to-slate-900/50" />
        
        <CardHeader className="relative pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                {chart.title}
              </CardTitle>
              {chart.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {chart.description}
                </p>
              )}
            </div>
            <Badge variant="outline" className="capitalize">
              {chart.type} chart
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="relative">
          <div className="w-full">
            {renderChart()}
          </div>
        </CardContent>

        {/* Premium Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-blue-400/5 via-transparent to-purple-400/5" />
      </Card>
    </motion.div>
  );
}

// Multi-Chart Dashboard Component
interface PremiumChartDashboardProps {
  charts: ChartData[];
  title?: string;
}

export function PremiumChartDashboard({ charts, title = "Analytics Dashboard" }: PremiumChartDashboardProps) {
  if (!charts || charts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
          <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full mr-3" />
          {title}
        </h3>
        <Badge variant="outline" className="text-xs">
          {charts.length} chart{charts.length !== 1 ? 's' : ''}
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {charts.map((chart, index) => (
          <PremiumChart 
            key={index} 
            chart={chart}
            className="h-full"
          />
        ))}
      </div>
    </motion.div>
  );
}