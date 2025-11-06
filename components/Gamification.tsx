'use client';

import { Award, Star, Zap, Crown, TrendingUp } from 'lucide-react';

const achievements = [
  { icon: Award, name: 'Primera Victoria', color: 'text-yellow-500', bg: 'bg-yellow-100' },
  { icon: Star, name: '10 Retos', color: 'text-blue-500', bg: 'bg-blue-100' },
  { icon: Zap, name: 'Racha 7 días', color: 'text-purple-500', bg: 'bg-purple-100' },
  { icon: Crown, name: 'Top 10', color: 'text-orange-500', bg: 'bg-orange-100' },
  { icon: TrendingUp, name: 'Nivel 5', color: 'text-green-500', bg: 'bg-green-100' },
];

export default function Gamification() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Lado izquierdo - Información */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Sistema de
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">
                Gamificación
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Cada actividad suma. Gana puntos, desbloquea insignias, sube de nivel
              y personaliza tu avatar mientras alcanzas tus objetivos.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary-500 rounded-lg p-3">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Insignias y Logros</h3>
                  <p className="text-gray-400">
                    Desbloquea más de 100 insignias únicas al completar objetivos especiales
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary-500 rounded-lg p-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Sistema de Niveles</h3>
                  <p className="text-gray-400">
                    Sube de nivel con cada entrenamiento y desbloquea beneficios exclusivos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-yellow-500 rounded-lg p-3">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Rachas de Entrenamiento</h3>
                  <p className="text-gray-400">
                    Mantén tu racha activa y recibe bonificaciones de puntos diarias
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Lado derecho - Visualización */}
          <div className="relative">
            {/* Tarjeta de perfil simulada */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-2xl font-bold">
                  JD
                </div>
                <div>
                  <h3 className="text-2xl font-bold">John Doe</h3>
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Crown className="h-5 w-5" />
                    <span>Nivel 12 • Pro</span>
                  </div>
                </div>
              </div>

              {/* Barra de progreso */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Nivel 12</span>
                  <span className="text-gray-400">8,450 / 10,000 XP</span>
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full w-[84%] bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
                </div>
              </div>

              {/* Estadísticas */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-primary-400">47</div>
                  <div className="text-xs text-gray-400">Retos</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-yellow-400">23</div>
                  <div className="text-xs text-gray-400">Victorias</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-green-400">14</div>
                  <div className="text-xs text-gray-400">Racha días</div>
                </div>
              </div>

              {/* Insignias */}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-3">Últimas Insignias</h4>
                <div className="flex gap-3">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div
                        key={index}
                        className={`${achievement.bg} ${achievement.color} w-12 h-12 rounded-lg flex items-center justify-center transform hover:scale-110 transition-transform cursor-pointer`}
                        title={achievement.name}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Notificación flotante animada */}
            <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-xl animate-float">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                <span className="font-semibold">+500 XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
