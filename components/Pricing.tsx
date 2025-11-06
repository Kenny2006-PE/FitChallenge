'use client';

import { Check, X, Star } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '0',
    period: 'Gratis para siempre',
    description: 'Perfecto para comenzar tu viaje fitness',
    features: [
      'Acceso a retos públicos',
      'Ranking por nivel',
      'Estadísticas básicas',
      'Premios básicos',
      '10 retos activos máximo',
    ],
    limitations: [
      'Publicidad',
      'Sin retos exclusivos',
      'Personalización limitada',
    ],
    cta: 'Comenzar Gratis',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '9.99',
    period: 'por mes',
    description: 'Para atletas comprometidos con sus objetivos',
    features: [
      'Todo lo de Free',
      'Retos exclusivos ilimitados',
      'Sin publicidad',
      'Estadísticas avanzadas',
      'Personalización completa',
      'Misiones diarias',
      'Equipos y ligas privadas',
      'Premios premium',
      'Soporte prioritario',
    ],
    limitations: [],
    cta: 'Comenzar Pro',
    highlighted: true,
    badge: 'Más Popular',
  },
  {
    name: 'Premium',
    price: '19.99',
    period: 'por mes',
    description: 'Para empresas y sponsors',
    features: [
      'Todo lo de Pro',
      'Branding en retos',
      'Analytics de audiencia',
      'Retos patrocinados',
      'Visibilidad destacada',
      'Panel de administración',
      'API de integración',
      'Soporte dedicado 24/7',
    ],
    limitations: [],
    cta: 'Contactar Ventas',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Planes y <span className="text-primary-600">Precios</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Elige el plan que mejor se adapte a tus objetivos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                plan.highlighted ? 'ring-4 ring-primary-500 scale-105' : ''
              }`}
            >
              {plan.badge && (
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-center py-2 font-semibold text-sm">
                  <Star className="inline h-4 w-4 mr-1" />
                  {plan.badge}
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </div>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                    plan.highlighted
                      ? 'btn-primary'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </button>

                <div className="mt-8 space-y-4">
                  <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                    Incluye:
                  </p>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}

                  {plan.limitations.length > 0 && (
                    <>
                      <div className="border-t border-gray-200 pt-4 mt-4">
                        <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
                          Limitaciones:
                        </p>
                        {plan.limitations.map((limitation, idx) => (
                          <div key={idx} className="flex items-start gap-3 mb-3">
                            <X className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-500">{limitation}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Garantía */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-green-50 border-2 border-green-200 rounded-xl px-6 py-4">
            <p className="text-green-800 font-semibold">
              ✅ Garantía de satisfacción de 30 días o te devolvemos tu dinero
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
