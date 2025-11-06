'use client';

import { Play, Bike, Dumbbell, Clock, Flame, Footprints, Users, Target } from 'lucide-react';

const challenges = [
  {
    icon: Play,
    title: '5K Challenge',
    description: 'Corre 5 kilómetros',
    duration: '7 días',
    participants: 2847,
    level: 'Principiante',
    reward: '100 puntos',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Bike,
    title: 'Cycling Marathon',
    description: 'Acumula 100km en bicicleta',
    duration: '30 días',
    participants: 1523,
    level: 'Intermedio',
    reward: '500 puntos',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Dumbbell,
    title: 'Strength Week',
    description: '7 días consecutivos de fuerza',
    duration: '7 días',
    participants: 3421,
    level: 'Todos',
    reward: '200 puntos',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Clock,
    title: 'Time Master',
    description: '20 horas de ejercicio',
    duration: '30 días',
    participants: 987,
    level: 'Avanzado',
    reward: '750 puntos',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Flame,
    title: 'Burn 5000',
    description: 'Quema 5000 calorías',
    duration: '14 días',
    participants: 2156,
    level: 'Intermedio',
    reward: '350 puntos',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Footprints,
    title: 'Step Champion',
    description: '100,000 pasos',
    duration: '7 días',
    participants: 4532,
    level: 'Principiante',
    reward: '150 puntos',
    color: 'from-teal-500 to-teal-600'
  }
];

export default function Challenges() {
  return (
    <section id="retos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Retos <span className="text-primary-600">Activos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra el reto perfecto para ti. Cada uno diseñado para diferentes niveles y objetivos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`bg-gradient-to-r ${challenge.color} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="h-10 w-10" />
                    <span className="badge bg-white/20 text-white backdrop-blur-sm">
                      {challenge.level}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{challenge.title}</h3>
                  <p className="text-white/90">{challenge.description}</p>
                </div>

                <div className="p-6">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Duración
                      </span>
                      <span className="font-semibold text-gray-900">{challenge.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Participantes
                      </span>
                      <span className="font-semibold text-gray-900">{challenge.participants.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Recompensa
                      </span>
                      <span className="font-semibold text-primary-600">{challenge.reward}</span>
                    </div>
                  </div>

                  <button className="w-full btn-primary">
                    Unirme al Reto
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button className="btn-secondary">
            Ver Todos los Retos
          </button>
        </div>
      </div>
    </section>
  );
}
