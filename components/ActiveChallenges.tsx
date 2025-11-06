'use client';

import { Play, Bike, Dumbbell, Clock, ChevronRight } from 'lucide-react';

const activeChallenges = [
  {
    icon: Play,
    title: '5K Challenge',
    progress: 65,
    current: '3.2 km',
    goal: '5 km',
    timeLeft: '2 días',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Bike,
    title: 'Cycling Week',
    progress: 40,
    current: '20 km',
    goal: '50 km',
    timeLeft: '5 días',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Dumbbell,
    title: 'Strength 7 Days',
    progress: 85,
    current: '6 días',
    goal: '7 días',
    timeLeft: '1 día',
    color: 'from-purple-500 to-purple-600',
  },
];

export default function ActiveChallenges() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Mis Retos Activos</h2>
        <button className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1">
          Ver todos
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4">
        {activeChallenges.map((challenge, index) => {
          const Icon = challenge.icon;
          return (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className={`bg-gradient-to-br ${challenge.color} p-3 rounded-lg text-white`}>
                  <Icon className="h-6 w-6" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                      <p className="text-sm text-gray-600">
                        {challenge.current} de {challenge.goal}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-orange-600">
                      {challenge.timeLeft}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`bg-gradient-to-r ${challenge.color} h-full transition-all duration-500`}
                        style={{ width: `${challenge.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-gray-700 absolute -top-5 right-0">
                      {challenge.progress}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Challenge Button */}
      <button className="w-full mt-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors font-medium">
        + Unirme a un nuevo reto
      </button>
    </div>
  );
}
