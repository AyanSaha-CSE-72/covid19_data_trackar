import React from 'react';
import { Users, Activity, ShieldCheck, Skull } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  type: 'total' | 'active' | 'recovered' | 'deaths';
  icon: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, type }) => {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', { notation: "compact", compactDisplay: "short" }).format(num);
  };

  const styles = {
    total: { border: 'border-blue-500/20', text: 'text-blue-500', bg: 'bg-blue-500/10', icon: Users },
    active: { border: 'border-yellow-500/20', text: 'text-yellow-500', bg: 'bg-yellow-500/10', icon: Activity },
    recovered: { border: 'border-green-500/20', text: 'text-green-500', bg: 'bg-green-500/10', icon: ShieldCheck },
    deaths: { border: 'border-red-500/20', text: 'text-red-500', bg: 'bg-red-500/10', icon: Skull },
  };

  const style = styles[type];
  const Icon = style.icon;

  return (
    <div className={`bg-slate-900 rounded-xl p-6 border ${style.border} shadow-sm relative overflow-hidden group`}>
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            {formatNumber(value)}
          </h3>
        </div>
        <div className={`p-3 rounded-lg ${style.bg}`}>
          <Icon className={`h-6 w-6 ${style.text}`} />
        </div>
      </div>
      
      {/* Decorative Background Blur */}
      <div className={`absolute -right-6 -bottom-6 h-24 w-24 rounded-full ${style.bg} blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
    </div>
  );
};
