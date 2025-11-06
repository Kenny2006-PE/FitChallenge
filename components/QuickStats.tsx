'use client';

import { Trophy, Target, Flame, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Trophy,
    label: 'Puntos',
    value: '8,450',
    change: '+340',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  {
    icon: Target,
    label: 'Retos Activos',
    value: '5',
    change: '3 por completar',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Flame,
    label: 'Calorías (Hoy)',
    value: '420',
    change: '+120',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: TrendingUp,
    label: 'Posición',
    value: '#127',
    change: '↑ 15 puestos',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
];

export default function QuickStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
