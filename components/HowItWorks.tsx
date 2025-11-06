'use client';

import { UserPlus, Target, Trophy, Gift } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Regístrate Gratis',
    description: 'Crea tu cuenta en segundos y conecta tu app deportiva favorita.',
    number: '01'
  },
  {
    icon: Target,
    title: 'Elige tu Reto',
    description: 'Selecciona entre cientos de retos según tu nivel y objetivos.',
    number: '02'
  },
  {
    icon: Trophy,
    title: 'Compite y Mejora',
    description: 'Entrena, sube en el ranking y alcanza tus metas personales.',
    number: '03'
  },
  {
    icon: Gift,
    title: 'Gana Recompensas',
    description: 'Acumula puntos y canjéalos por premios, descuentos y más.',
    number: '04'
  }
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-white relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ¿Cómo <span className="text-primary-600">Funciona?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            En solo 4 pasos estarás compitiendo y mejorando tu salud
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Línea conectora (solo en desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary-200 to-primary-400 z-0">
                    <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-primary-400 rounded-full"></div>
                  </div>
                )}

                <div className="relative z-10 text-center">
                  {/* Número */}
                  <div className="text-7xl font-bold text-primary-100 mb-4">
                    {step.number}
                  </div>

                  {/* Icono */}
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform hover:scale-110 transition-transform duration-300">
                    <Icon className="h-10 w-10 text-white" />
                  </div>

                  {/* Contenido */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary text-lg px-8 py-4">
            Comenzar Ahora
          </button>
        </div>
      </div>
    </section>
  );
}
