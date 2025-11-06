'use client';

import { Medal, Crown, TrendingUp } from 'lucide-react';

const topUsers = [
  { rank: 1, name: 'Carlos R.', points: 12450, avatar: 'CR', trend: 'up' },
  { rank: 2, name: 'Ana M.', points: 11890, avatar: 'AM', trend: 'same' },
  { rank: 3, name: 'Luis P.', points: 10780, avatar: 'LP', trend: 'up' },
  { rank: 4, name: 'María G.', points: 9650, avatar: 'MG', trend: 'down' },
  { rank: 5, name: 'Jorge S.', points: 9320, avatar: 'JS', trend: 'up' },
];

const getRankColor = (rank: number) => {
  if (rank === 1) return 'from-yellow-400 to-yellow-600';
  if (rank === 2) return 'from-gray-300 to-gray-500';
  if (rank === 3) return 'from-orange-400 to-orange-600';
  return 'from-gray-400 to-gray-500';
};

export default function LiveRanking() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Ranking en Vivo</h2>
        <div className="flex items-center gap-1 text-green-600">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-medium">LIVE</span>
        </div>
      </div>

      {/* Current Week */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Esta Semana</span>
          <button className="text-primary-600 hover:text-primary-700 font-medium">
            Ver completo
          </button>
        </div>
      </div>

      {/* Top Users */}
      <div className="space-y-3 mb-6">
        {topUsers.map((user, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 p-3 rounded-lg ${
              user.rank <= 3 ? 'bg-gradient-to-r from-gray-50 to-transparent' : 'hover:bg-gray-50'
            } transition-colors`}
          >
            {/* Rank Badge */}
            <div className={`w-8 h-8 bg-gradient-to-br ${getRankColor(user.rank)} rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
              {user.rank <= 3 ? <Medal className="h-4 w-4" /> : user.rank}
            </div>

            {/* Avatar */}
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {user.avatar}
            </div>

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500">{user.points.toLocaleString()} pts</p>
            </div>

            {/* Trend */}
            <div className="flex-shrink-0">
              {user.trend === 'up' && (
                <TrendingUp className="h-4 w-4 text-green-500" />
              )}
              {user.trend === 'down' && (
                <TrendingUp className="h-4 w-4 text-red-500 transform rotate-180" />
              )}
              {user.trend === 'same' && (
                <div className="w-4 h-0.5 bg-gray-400 rounded"></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Your Position */}
      <div className="border-t border-gray-200 pt-4">
        <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-4 border-2 border-primary-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              JD
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">Tú</p>
              <p className="text-xs text-gray-600">Posición #127</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary-600">3,450</p>
              <p className="text-xs text-gray-500">pts</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span className="text-green-600 font-medium">↑ 15 puestos esta semana</span>
          </div>
        </div>
      </div>
    </div>
  );
}
