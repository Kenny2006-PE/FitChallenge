'use client';

import { Bell, Lock, Globe, Smartphone, Shield, CreditCard, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

type SettingItem = {
  label: string;
  action: string;
  danger?: boolean;
  toggle?: boolean;
  enabled?: boolean;
  value?: string;
  connected?: boolean;
};

type SettingSection = {
  title: string;
  icon: any;
  items: SettingItem[];
};

const settingsSections: SettingSection[] = [
  {
    title: 'Cuenta',
    icon: Lock,
    items: [
      { label: 'Cambiar contraseña', action: 'password' },
      { label: 'Email y notificaciones', action: 'email' },
      { label: 'Privacidad', action: 'privacy' },
      { label: 'Eliminar cuenta', action: 'delete', danger: true },
    ]
  },
  {
    title: 'Notificaciones',
    icon: Bell,
    items: [
      { label: 'Notificaciones push', action: 'push', toggle: true, enabled: true },
      { label: 'Notificaciones por email', action: 'email-notif', toggle: true, enabled: false },
      { label: 'Recordatorios de retos', action: 'challenges', toggle: true, enabled: true },
      { label: 'Actualizaciones de ranking', action: 'ranking', toggle: true, enabled: true },
    ]
  },
  {
    title: 'Preferencias',
    icon: Globe,
    items: [
      { label: 'Idioma', action: 'language', value: 'Español' },
      { label: 'Zona horaria', action: 'timezone', value: 'GMT-6' },
      { label: 'Unidades de medida', action: 'units', value: 'Métricas (km, kg)' },
      { label: 'Tema', action: 'theme', value: 'Claro' },
    ]
  },
  {
    title: 'Dispositivos Conectados',
    icon: Smartphone,
    items: [
      { label: 'Google Fit', action: 'google-fit', connected: true },
      { label: 'Apple Health', action: 'apple-health', connected: false },
      { label: 'Strava', action: 'strava', connected: true },
      { label: 'Garmin', action: 'garmin', connected: false },
    ]
  },
];

export default function SettingsView() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configuración ⚙️</h1>
        <p className="text-gray-600 mt-1">Personaliza tu experiencia en FitChallenge</p>
      </div>

      {/* Current Plan */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="h-6 w-6" />
              <h2 className="text-2xl font-bold">Plan Pro</h2>
            </div>
            <p className="text-white/90">Renovación automática el 15 de Noviembre</p>
            <p className="text-white/80 text-sm mt-1">$9.99 USD/mes</p>
          </div>
          <button className="px-4 py-2 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Gestionar Plan
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => {
        const SectionIcon = section.icon;
        return (
          <div key={sectionIndex} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Section Header */}
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="bg-primary-100 text-primary-600 p-2 rounded-lg">
                  <SectionIcon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">{section.title}</h2>
              </div>
            </div>

            {/* Section Items */}
            <div className="divide-y divide-gray-100">
              {section.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className={`font-medium ${item.danger ? 'text-red-600' : 'text-gray-900'}`}>
                        {item.label}
                      </p>
                      {item.value && (
                        <p className="text-sm text-gray-500 mt-1">{item.value}</p>
                      )}
                    </div>

                    {/* Toggle Switch */}
                    {item.toggle && (
                      <button
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.enabled ? 'bg-primary-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}

                    {/* Connected Badge */}
                    {item.connected !== undefined && (
                      <div className="flex items-center gap-2">
                        {item.connected ? (
                          <span className="badge bg-green-100 text-green-700">Conectado</span>
                        ) : (
                          <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                            Conectar
                          </button>
                        )}
                      </div>
                    )}

                    {/* Arrow for navigation items */}
                    {!item.toggle && item.connected === undefined && (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Additional Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
              <HelpCircle className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Ayuda y Soporte</h2>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          <button className="w-full px-6 py-4 hover:bg-gray-50 transition-colors text-left flex items-center justify-between">
            <span className="font-medium text-gray-900">Centro de Ayuda</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </button>
          <button className="w-full px-6 py-4 hover:bg-gray-50 transition-colors text-left flex items-center justify-between">
            <span className="font-medium text-gray-900">Términos y Condiciones</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </button>
          <button className="w-full px-6 py-4 hover:bg-gray-50 transition-colors text-left flex items-center justify-between">
            <span className="font-medium text-gray-900">Política de Privacidad</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </button>
          <button className="w-full px-6 py-4 hover:bg-gray-50 transition-colors text-left flex items-center justify-between">
            <span className="font-medium text-gray-900">Contactar Soporte</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-red-200">
        <div className="px-6 py-4 border-b border-red-200 bg-red-50">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 text-red-600 p-2 rounded-lg">
              <Shield className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-red-900">Zona de Peligro</h2>
          </div>
        </div>

        <div className="p-6">
          <button className="w-full px-4 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
            <LogOut className="h-5 w-5" />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* App Version */}
      <div className="text-center text-sm text-gray-500 pb-4">
        FitChallenge v1.0.0 • © 2024
      </div>
    </div>
  );
}
