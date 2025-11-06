'use client';

import { Award, Star, Trophy, Crown, Medal, Zap, Target, TrendingUp, Flame, Lock } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'Primera Victoria',
    description: 'Completa tu primer reto',
    progress: 100,
    unlocked: true,
    date: '15 Oct 2024',
    color: 'from-yellow-400 to-yellow-600',
    points: 100
  },
  {
    icon: Star,
    title: '10 Retos Completados',
    description: 'Completa 10 retos diferentes',
    progress: 100,
    unlocked: true,
    date: '22 Oct 2024',
    color: 'from-blue-400 to-blue-600',
    points: 250
  },
  {
    icon: Flame,
    title: 'Racha de Fuego',
    description: 'Entrena 7 días seguidos',
    progress: 100,
    unlocked: true,
    date: '28 Oct 2024',
    color: 'from-orange-400 to-orange-600',
    points: 150
  },
  {
    icon: Crown,
    title: 'Top 10',
    description: 'Alcanza el top 10 del ranking',
    progress: 70,
    unlocked: false,
    date: '',
    color: 'from-purple-400 to-purple-600',
    points: 500
  },
  {
    icon: Zap,
    title: 'Velocista',
    description: 'Corre 5K en menos de 25 minutos',
    progress: 85,
    unlocked: false,
    date: '',
    color: 'from-green-400 to-green-600',
    points: 300
  },
  {
    icon: Medal,
    title: 'Maratonista',
    description: 'Acumula 100km en un mes',
    progress: 45,
    unlocked: false,
    date: '',
    color: 'from-red-400 to-red-600',
    points: 1000
  },
  {
    icon: Target,
    title: '50 Retos Completados',
    description: 'La constancia es la clave',
    progress: 46,
    unlocked: false,
    date: '',
    color: 'from-indigo-400 to-indigo-600',
    points: 750
  },
  {
    icon: TrendingUp,
    title: 'Nivel 25',
    description: 'Alcanza el nivel 25',
    progress: 48,
    unlocked: false,
    date: '',
    color: 'from-pink-400 to-pink-600',
    points: 500
  },
];

const categories = [
  { name: 'Todos', count: achievements.length, active: true },
  { name: 'Desbloqueados', count: achievements.filter(a => a.unlocked).length, active: false },
  { name: 'En Progreso', count: achievements.filter(a => !a.unlocked && a.progress > 0).length, active: false },
  { name: 'Bloqueados', count: achievements.filter(a => !a.unlocked && a.progress === 0).length, active: false },
];

export default function AchievementsView() {
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalPoints = achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.points, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Logros 🏆</h1>
        <p className="text-gray-600 mt-1">Desbloquea insignias y demuestra tu dedicación</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border-2 border-yellow-200">
          <div className="flex items-center gap-3 mb-2">
            <Award className="h-8 w-8 text-yellow-600" />
            <div>
              <p className="text-sm text-yellow-700">Logros Desbloqueados</p>
              <p className="text-3xl font-bold text-yellow-900">{unlockedCount}/{achievements.length}</p>
            </div>
          </div>
          <div className="w-full bg-yellow-200 rounded-full h-2 mt-3">
            <div 
              className="bg-yellow-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <Star className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-sm text-blue-700">Puntos de Logros</p>
              <p className="text-3xl font-bold text-blue-900">{totalPoints}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-purple-600" />
            <div>
              <p className="text-sm text-purple-700">En Progreso</p>
              <p className="text-3xl font-bold text-purple-900">{achievements.filter(a => !a.unlocked && a.progress > 0).length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              cat.active
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-xl p-6 border-2 transition-all hover:shadow-lg ${
                achievement.unlocked
                  ? 'border-gray-200 hover:border-primary-300'
                  : 'border-dashed border-gray-300 opacity-75'
              }`}
            >
              <div className="text-center">
                {/* Icon */}
                <div className={`relative inline-flex mb-4`}>
                  <div className={`bg-gradient-to-br ${achievement.color} p-4 rounded-2xl ${!achievement.unlocked && 'grayscale'}`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  {!achievement.unlocked && (
                    <div className="absolute -top-1 -right-1 bg-gray-600 rounded-full p-1">
                      <Lock className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <h3 className="font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>

                {/* Progress or Date */}
                {achievement.unlocked ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2 text-green-600">
                      <Award className="h-4 w-4" />
                      <span className="text-sm font-semibold">Desbloqueado</span>
                    </div>
                    <p className="text-xs text-gray-500">{achievement.date}</p>
                    <div className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                      <Star className="h-3 w-3" />
                      +{achievement.points} pts
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progreso</span>
                      <span className="font-semibold text-gray-900">{achievement.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${achievement.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">+{achievement.points} pts al desbloquear</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Next Achievement */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl p-6 text-white">
        <h2 className="text-xl font-bold mb-4">🎯 Próximo Logro</h2>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-xl">
              <Crown className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">Top 10</h3>
              <p className="text-white/80 text-sm mb-2">Solo necesitas 57 puntos más!</p>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
