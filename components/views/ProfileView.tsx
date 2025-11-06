'use client';

import { User, Mail, Calendar, MapPin, Award, Trophy, TrendingUp, Edit, Camera, Share2 } from 'lucide-react';

const userStats = [
  { label: 'Retos Completados', value: '23', icon: Trophy },
  { label: 'Total Puntos', value: '8,450', icon: Award },
  { label: 'Nivel Actual', value: '12', icon: TrendingUp },
  { label: 'Miembro desde', value: 'Jun 2024', icon: Calendar },
];

const recentActivity = [
  { activity: 'Completó "5K Challenge"', date: '2 días atrás', points: '+250' },
  { activity: 'Alcanzó nivel 12', date: '5 días atrás', points: '+500' },
  { activity: 'Racha de 14 días', date: '1 semana atrás', points: '+150' },
  { activity: 'Completó "Cycling Week"', date: '2 semanas atrás', points: '+300' },
];

const friends = [
  { name: 'Ana M.', avatar: 'AM', level: 15, points: 9200 },
  { name: 'Carlos R.', avatar: 'CR', level: 18, points: 11500 },
  { name: 'Luis P.', avatar: 'LP', level: 10, points: 7800 },
  { name: 'María G.', avatar: 'MG', level: 14, points: 8900 },
];

export default function ProfileView() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mi Perfil 👤</h1>
        <p className="text-gray-600 mt-1">Administra tu información y preferencias</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl font-bold border-4 border-white/30">
              JD
            </div>
            <button className="absolute bottom-0 right-0 bg-white text-primary-600 p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
              <Camera className="h-5 w-5" />
            </button>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <h2 className="text-3xl font-bold">John Doe</h2>
              <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                <Edit className="h-5 w-5" />
              </button>
            </div>
            <p className="text-white/90 text-lg mb-4">@johndoe • Pro Member</p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>john.doe@email.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Ciudad de México, México</span>
              </div>
            </div>

            {/* Level Progress */}
            <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Nivel 12</span>
                <span className="text-sm">8,450 / 10,000 XP</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <div className="bg-white h-3 rounded-full" style={{ width: '84.5%' }}></div>
              </div>
              <p className="text-sm text-white/80 mt-2">1,550 XP para nivel 13</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Compartir
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {userStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-primary-50 text-primary-600 p-2 rounded-lg">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Actividad Reciente</h2>
          <div className="space-y-4">
            {recentActivity.map((item, index) => (
              <div key={index} className="flex items-start justify-between pb-4 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{item.activity}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
                <span className="text-primary-600 font-bold">{item.points}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Friends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Amigos ({friends.length})</h2>
            <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {friends.map((friend, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold">
                    {friend.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{friend.name}</p>
                    <p className="text-sm text-gray-500">Nivel {friend.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary-600">{friend.points.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">puntos</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors font-medium">
            + Agregar amigos
          </button>
        </div>
      </div>

      {/* Bio Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Sobre mí</h2>
          <button className="text-primary-600 hover:text-primary-700 flex items-center gap-1">
            <Edit className="h-4 w-4" />
            Editar
          </button>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Apasionado del fitness y los retos deportivos. Me encanta superarme día a día y motivar a otros a alcanzar sus metas. 
          Actualmente enfocado en mejorar mi resistencia y velocidad. ¡Siempre listo para un nuevo desafío! 💪
        </p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="badge bg-blue-100 text-blue-700">🏃‍♂️ Running</span>
          <span className="badge bg-green-100 text-green-700">🚴‍♂️ Ciclismo</span>
          <span className="badge bg-purple-100 text-purple-700">💪 Fuerza</span>
          <span className="badge bg-orange-100 text-orange-700">🧘‍♂️ Yoga</span>
        </div>
      </div>
    </div>
  );
}
