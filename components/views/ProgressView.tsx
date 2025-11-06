'use client';

import { Calendar, TrendingUp, Activity, Zap } from 'lucide-react';

const monthlyData = [
  { week: 'Sem 1', distance: 15, calories: 1200, time: 3.5 },
  { week: 'Sem 2', distance: 22, calories: 1800, time: 5.2 },
  { week: 'Sem 3', distance: 18, calories: 1450, time: 4.1 },
  { week: 'Sem 4', distance: 25, calories: 2100, time: 6.3 },
];

const stats = [
  {
    label: 'Distancia Total',
    value: '247 km',
    change: '+12%',
    icon: Activity,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    label: 'Calorías Quemadas',
    value: '18,450',
    change: '+8%',
    icon: Zap,
    color: 'text-orange-600',
    bg: 'bg-orange-50'
  },
  {
    label: 'Tiempo de Ejercicio',
    value: '42.5 hrs',
    change: '+15%',
    icon: Calendar,
    color: 'text-purple-600',
    bg: 'bg-purple-50'
  },
  {
    label: 'Racha Máxima',
    value: '21 días',
    change: 'Record!',
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50'
  },
];

export default function ProgressView() {
  const maxDistance = Math.max(...monthlyData.map(d => d.distance));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mi Progreso 📈</h1>
        <p className="text-gray-600 mt-1">Visualiza tu evolución y mejora continua</p>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium">
          Este Mes
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
          3 Meses
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
          6 Meses
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
          Este Año
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold text-green-600">{stat.change}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distance Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Distancia por Semana</h2>
          <div className="flex items-end justify-between gap-4 h-64">
            {monthlyData.map((data, index) => {
              const height = (data.distance / maxDistance) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full flex flex-col justify-end h-full">
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-semibold text-gray-700">
                      {data.distance}km
                    </div>
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-600 hover:to-blue-500"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-600">{data.week}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calories Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Calorías por Semana</h2>
          <div className="flex items-end justify-between gap-4 h-64">
            {monthlyData.map((data, index) => {
              const maxCalories = Math.max(...monthlyData.map(d => d.calories));
              const height = (data.calories / maxCalories) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full flex flex-col justify-end h-full">
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-semibold text-gray-700">
                      {data.calories}
                    </div>
                    <div
                      className="w-full bg-gradient-to-t from-orange-500 to-orange-400 rounded-t-lg transition-all duration-500 hover:from-orange-600 hover:to-orange-500"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-600">{data.week}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Activity Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Desglose de Actividades</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">🏃‍♂️ Carrera</span>
              <span className="font-bold text-gray-900">45%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">🚴‍♀️ Ciclismo</span>
              <span className="font-bold text-gray-900">30%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }}></div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">💪 Fuerza</span>
              <span className="font-bold text-gray-900">25%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '25%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Records */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-4">🏆 Récords Personales</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-white/80 text-sm mb-1">Mayor distancia en un día</p>
            <p className="text-3xl font-bold">15.2 km</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-white/80 text-sm mb-1">Más calorías en un día</p>
            <p className="text-3xl font-bold">850 cal</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-white/80 text-sm mb-1">Racha más larga</p>
            <p className="text-3xl font-bold">21 días 🔥</p>
          </div>
        </div>
      </div>
    </div>
  );
}
