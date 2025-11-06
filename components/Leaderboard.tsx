'use client';

import { Medal, TrendingUp, Award } from 'lucide-react';

const leaderboardData = [
  { rank: 1, name: 'Carlos Rodríguez', avatar: 'CR', points: 12450, level: 25, streak: 45, country: '🇲🇽' },
  { rank: 2, name: 'Ana Martínez', avatar: 'AM', points: 11890, level: 24, streak: 38, country: '🇪🇸' },
  { rank: 3, name: 'Luis Pérez', avatar: 'LP', points: 10780, level: 23, streak: 52, country: '🇦🇷' },
  { rank: 4, name: 'María González', avatar: 'MG', points: 9650, level: 22, streak: 29, country: '🇨🇴' },
  { rank: 5, name: 'Jorge Sánchez', avatar: 'JS', points: 9320, level: 21, streak: 41, country: '🇨🇱' },
  { rank: 6, name: 'Sofia Torres', avatar: 'ST', points: 8940, level: 20, streak: 33, country: '🇵🇪' },
  { rank: 7, name: 'Diego Ramírez', avatar: 'DR', points: 8560, level: 19, streak: 27, country: '🇺🇾' },
  { rank: 8, name: 'Laura Fernández', avatar: 'LF', points: 8210, level: 19, streak: 36, country: '🇻🇪' },
];

const getRankColor = (rank: number) => {
  if (rank === 1) return 'from-yellow-400 to-yellow-600';
  if (rank === 2) return 'from-gray-300 to-gray-500';
  if (rank === 3) return 'from-orange-400 to-orange-600';
  return 'from-primary-400 to-primary-600';
};

const getRankIcon = (rank: number) => {
  if (rank <= 3) return <Medal className="h-6 w-6" />;
  return <span className="text-lg font-bold">#{rank}</span>;
};

export default function Leaderboard() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tabla de <span className="text-primary-600">Líderes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Los mejores atletas de esta semana. ¿Llegarás al top 10?
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Filtros */}
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium">
              Esta Semana
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
              Este Mes
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
              Todo el Tiempo
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
              Mi País
            </button>
          </div>

          {/* Tabla de líderes */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {leaderboardData.map((user, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 ${
                  index !== leaderboardData.length - 1 ? 'border-b border-gray-100' : ''
                } hover:bg-gray-50 transition-colors`}
              >
                {/* Rank */}
                <div className={`w-12 h-12 bg-gradient-to-br ${getRankColor(user.rank)} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                  {getRankIcon(user.rank)}
                </div>

                {/* Avatar */}
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {user.avatar}
                </div>

                {/* Nombre y País */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 truncate">
                    {user.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {user.country} Nivel {user.level}
                  </p>
                </div>

                {/* Racha */}
                <div className="hidden sm:flex items-center gap-1 text-orange-500">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-semibold">{user.streak} días</span>
                </div>

                {/* Puntos */}
                <div className="text-right">
                  <div className="flex items-center gap-1 text-primary-600 font-bold">
                    <Award className="h-5 w-5" />
                    <span>{user.points.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500">puntos</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tu posición */}
          <div className="mt-8 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6 border-2 border-primary-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg flex items-center justify-center text-white font-bold">
                  #127
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Tu Posición</h4>
                  <p className="text-sm text-gray-600">¡Sigue entrenando para subir!</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">3,450</div>
                <p className="text-sm text-gray-600">puntos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
