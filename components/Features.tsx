'use client';

import { Trophy, Users, Gift, TrendingUp, Shield, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Trophy,
    title: 'Competencias Reales',
    description: 'Participa en retos deportivos globales con objetivos claros y rankings en tiempo real.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50'
  },
  {
    icon: Users,
    title: 'Comunidad Activa',
    description: 'Únete a equipos, compite con amigos y conoce personas con tus mismos objetivos.',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    icon: Gift,
    title: 'Premios y Recompensas',
    description: 'Gana puntos, insignias y canjea premios reales: descuentos, accesorios y más.',
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  {
    icon: TrendingUp,
    title: 'Progreso Visible',
    description: 'Sube de nivel, desbloquea logros y observa tu evolución con estadísticas detalladas.',
    color: 'text-green-500',
    bg: 'bg-green-50'
  },
  {
    icon: Shield,
    title: 'Datos Verificados',
    description: 'Conecta tu Google Fit, Apple Health o Strava. Sin trampas, solo resultados reales.',
    color: 'text-red-500',
    bg: 'bg-red-50'
  },
  {
    icon: Smartphone,
    title: 'Multiplataforma',
    description: 'Accede desde cualquier dispositivo: web, iOS o Android. Tu progreso siempre contigo.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ¿Por qué <span className="text-primary-600">FitChallenge?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transformamos la actividad física en una experiencia emocionante con competencia,
            progreso visible y recompensas reales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="card group hover:scale-105 transition-transform duration-300"
              >
                <div className={`${feature.bg} ${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
