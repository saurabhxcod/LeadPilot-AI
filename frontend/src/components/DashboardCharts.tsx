import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  Legend
} from 'recharts';

interface ChartProps {
  data: any[];
}

// Chart Colors
const COLORS = [
<<<<<<< HEAD
  '#DAA464', // Ochre Gold
  '#DEC384', // Champagne Gold
  '#E8DDB4', // Pearl Cream
  '#767F9E', // Slate Grey-Blue
  '#68A691', // Soft Teal
  '#D96B62'  // Soft Rose-Rust
=======
  '#a855f7', // Violet
  '#3b82f6', // Blue
  '#06b6d4', // Cyan
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#f43f5e'  // Rose
>>>>>>> origin/main
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e293b] border border-white/10 p-3 rounded-lg shadow-xl text-xs">
        {label && <p className="font-semibold text-white mb-1">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color || entry.fill }} className="font-medium">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// 1. Pie Chart - Lead Source Distribution
export const LeadSourceChart: React.FC<ChartProps> = ({ data }) => {
<<<<<<< HEAD
  if (!data || data.length === 0) {
    return (
      <div className="h-72 flex items-center justify-center">
        <p className="text-xs text-text-muted">No source data yet</p>
      </div>
    );
  }
  return (
    <div style={{ width: '100%', height: 288 }}>
      <ResponsiveContainer width="100%" height={288}>
=======
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
>>>>>>> origin/main
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle" 
            iconSize={8}
            formatter={(value) => <span className="text-xs text-text-muted font-medium">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// 2. Line/Area Chart - Monthly Lead Trend
export const LeadTrendChart: React.FC<ChartProps> = ({ data }) => {
  return (
<<<<<<< HEAD
    <div style={{ width: '100%', height: 288 }}>
      <ResponsiveContainer width="100%" height={288}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#DAA464" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#DAA464" stopOpacity={0}/>
=======
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
>>>>>>> origin/main
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis 
            dataKey="name" 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
          />
          <YAxis 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
            allowDecimals={false} 
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="Leads" 
<<<<<<< HEAD
            stroke="#DAA464" 
=======
            stroke="#a855f7" 
>>>>>>> origin/main
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorTrend)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// 3. Bar Chart - Lead Status Pipeline
export const LeadStatusChart: React.FC<ChartProps> = ({ data }) => {
  return (
<<<<<<< HEAD
    <div style={{ width: '100%', height: 288 }}>
      <ResponsiveContainer width="100%" height={288}>
=======
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
>>>>>>> origin/main
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis 
            dataKey="name" 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
          />
          <YAxis 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
            allowDecimals={false} 
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="Count" fill="#3b82f6" radius={[4, 4, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// 4. Histogram - AI Score Distribution
export const AIScoreChart: React.FC<ChartProps> = ({ data }) => {
  return (
<<<<<<< HEAD
    <div style={{ width: '100%', height: 288 }}>
      <ResponsiveContainer width="100%" height={288}>
=======
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
>>>>>>> origin/main
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis 
            dataKey="range" 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
          />
          <YAxis 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
            allowDecimals={false} 
          />
          <Tooltip content={<CustomTooltip />} />
<<<<<<< HEAD
          <Bar dataKey="Leads" fill="#DAA464" radius={[4, 4, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={index === 4 ? '#DAA464' : index === 3 ? '#DEC384' : index === 2 ? '#767F9E' : '#D96B62'} />
=======
          <Bar dataKey="Leads" fill="#10b981" radius={[4, 4, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={index === 4 ? '#10b981' : index === 3 ? '#3b82f6' : index === 2 ? '#f59e0b' : '#f43f5e'} />
>>>>>>> origin/main
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
