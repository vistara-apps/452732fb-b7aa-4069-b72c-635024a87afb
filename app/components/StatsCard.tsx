'use client';

import { type ReactNode } from 'react';

interface StatsCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  trend: string;
}

export function StatsCard({ icon, label, value, trend }: StatsCardProps) {
  const isPositive = trend.startsWith('+');

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card hover:shadow-xl transition-all duration-300 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-accent/10 rounded-lg text-accent">
          {icon}
        </div>
        <span className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
          {trend}
        </span>
      </div>
      <div>
        <p className="text-fg/60 text-sm mb-1">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
