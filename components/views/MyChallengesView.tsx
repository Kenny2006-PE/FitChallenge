'use client';

import { Play, Bike, Dumbbell, Clock, Flame, Footprints, Search, Filter, Plus } from 'lucide-react';

const allChallenges = [
  {
    icon: Play,
    title: '5K Challenge',
    description: 'Corre 5 kilómetros en cualquier superficie',
    progress: 65,
    current: '3.2 km',
    goal: '5 km',
    timeLeft: '2 días',
    level: 'Principiante',
    participants: 2847,
    color: 'from-blue-500 to-blue-600',
    status: 'active'
  },
  {
    icon: Bike,
    title: 'Cycling Week',
    description: 'Acumula 50km en bicicleta durante 7 días',
    progress: 40,
    current: '20 km',
    goal: '50 km',
    timeLeft: '5 días',
    level: 'Intermedio',
    participants: 1523,
    color: 'from-green-500 to-green-600',
    status: 'active'
  },
  {
    icon: Dumbbell,
    title: 'Strength 7 Days',
    description: 'Entrena fuerza durante 7 días consecutivos',
    progress: 85,
    current: '6 días',
    goal: '7 días',
    timeLeft: '1 día',
    level: 'Todos',
    participants: 3421,
    color: 'from-purple-500 to-purple-600',
    status: 'active'
  },
  {
    icon: Clock,
    title: 'Time Master',
    description: 'Acumula 10 horas de ejercicio',
    progress: 30,
    current: '3 hrs',
    goal: '10 hrs',
    timeLeft: '14 días',
    level: 'Avanzado',
    participants: 987,
    color: 'from-orange-500 to-orange-600',
    status: 'active'
  },
  {
    icon: Flame,
    title: 'Burn 3000',
    description: 'Quema 3000 calorías esta semana',
    progress: 0,
    current: '0 cal',
    goal: '3000 cal',
    timeLeft: '7 días',
    level: 'Intermedio',
    participants: 2156,
    color: 'from-red-500 to-red-600',
    status: 'available'
  },
  {
    icon: Footprints,
    title: 'Step Champion',
    description: 'Camina 100,000 pasos en 7 días',
    progress: 0,
    current: '0',
    goal: '100,000',
    timeLeft: '7 días',
    level: 'Principiante',
    participants: 4532,
    color: 'from-teal-500 to-teal-600',
    status: 'available'
  },
];

export default function MyChallengesView() {
  const activeChallenges = allChallenges.filter(c => c.status === 'active');
  const availableChallenges = allChallenges.filter(c => c.status === 'available');

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Retos 🎯</h1>
          <p className="text-gray-600 mt-1">Gestiona tus retos activos y descubre nuevos desafíos</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Explorar Retos
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar retos..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Filter className="h-5 w-5" />
          Filtros
        </button>
      </div>

      {/* Active Challenges */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Retos Activos ({activeChallenges.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeChallenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`bg-gradient-to-br ${challenge.color} p-3 rounded-lg text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{challenge.title}</h3>
                      <p className="text-sm text-gray-600">{challenge.description}</p>
                    </div>
                  </div>
                  <span className={`badge ${challenge.level === 'Principiante' ? 'bg-green-100 text-green-700' : challenge.level === 'Intermedio' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {challenge.level}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{challenge.current} de {challenge.goal}</span>
                    <span className="font-semibold text-orange-600">{challenge.timeLeft}</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`bg-gradient-to-r ${challenge.color} h-full transition-all duration-500`}
                        style={{ width: `${challenge.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-gray-700 absolute -top-5 right-0">
                      {challenge.progress}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="text-sm text-gray-500">{challenge.participants.toLocaleString()} participantes</span>
                    <button className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                      Ver Detalles →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Available Challenges */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Retos Disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableChallenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <div
                key={index}
                className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-5 hover:border-primary-500 hover:bg-primary-50 transition-all cursor-pointer group"
              >
                <div className={`bg-gradient-to-br ${challenge.color} p-3 rounded-lg text-white inline-flex mb-3`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{challenge.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                <div className="flex items-center justify-between text-sm mb-3">
                  <span className={`badge ${challenge.level === 'Principiante' ? 'bg-green-100 text-green-700' : challenge.level === 'Intermedio' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {challenge.level}
                  </span>
                  <span className="text-gray-500">{challenge.participants.toLocaleString()} atletas</span>
                </div>
                <button className="w-full py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors group-hover:shadow-lg">
                  Unirme al Reto
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
