import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  subtitle?: string;
  className?: string;
}

export function StatCard({ title, value, icon, subtitle, className = "" }: StatCardProps) {
  return (
    <div className={`bg-card p-6 rounded-2xl shadow-soft border border-gray-100 flex flex-col transition-transform hover:-translate-y-1 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-500 font-medium text-sm">{title}</h3>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
      <div className="text-3xl font-bold text-text mb-1">{value}</div>
      {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
    </div>
  );
}
