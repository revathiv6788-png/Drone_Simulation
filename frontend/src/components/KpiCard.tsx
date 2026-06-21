import React from 'react';

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  trend?: string;
}

const colorMap = {
  blue: { bg: 'bg-primary-500/10', border: 'border-primary-500/20', icon: 'text-primary-400', value: 'text-primary-300', glow: 'shadow-primary-500/10' },
  green: { bg: 'bg-accent-500/10', border: 'border-accent-500/20', icon: 'text-accent-400', value: 'text-accent-300', glow: 'shadow-accent-500/10' },
  yellow: { bg: 'bg-warn-500/10', border: 'border-warn-500/20', icon: 'text-warn-400', value: 'text-warn-300', glow: 'shadow-warn-500/10' },
  red: { bg: 'bg-danger-500/10', border: 'border-danger-500/20', icon: 'text-danger-400', value: 'text-danger-300', glow: 'shadow-danger-500/10' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', icon: 'text-purple-400', value: 'text-purple-300', glow: 'shadow-purple-500/10' },
};

export default function KpiCard({ title, value, subtitle, icon, color, trend }: Props) {
  const c = colorMap[color];
  return (
    <div className={`kpi-card shadow-lg ${c.glow}`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.bg} border ${c.border} ${c.icon}`}>
          {icon}
        </div>
        {trend && (
          <span className="text-xs font-medium text-accent-400 bg-accent-500/10 px-2 py-0.5 rounded-full border border-accent-500/20">
            {trend}
          </span>
        )}
      </div>
      <div className={`text-2xl font-bold ${c.value} font-mono mb-0.5`}>{value}</div>
      <div className="text-sm font-medium text-slate-300">{title}</div>
      {subtitle && <div className="text-xs text-slate-500 mt-0.5">{subtitle}</div>}
    </div>
  );
}
