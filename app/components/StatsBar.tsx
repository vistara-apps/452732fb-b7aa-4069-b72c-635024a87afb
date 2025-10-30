'use client';

import { Users, FileText, DollarSign, TrendingUp } from 'lucide-react';

export function StatsBar() {
  const stats = [
    { icon: Users, label: 'Active Creators', value: '1,234' },
    { icon: FileText, label: 'Premium Posts', value: '5,678' },
    { icon: DollarSign, label: 'Total Volume', value: '$89.2K' },
    { icon: TrendingUp, label: 'Growth', value: '+24%' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
      {stats.map((stat, index) => (
        <div key={index} className="card text-center">
          <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold text-fg mb-1">{stat.value}</p>
          <p className="text-sm text-fg/60">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
