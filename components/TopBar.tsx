'use client';

import { Menu, Bell, Search } from 'lucide-react';

interface TopBarProps {
  onMenuClick: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Left - Menu Button (Mobile) */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-600 hover:text-gray-900"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Center - Search (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-lg mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar retos, atletas..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right - Notifications & Streak */}
        <div className="flex items-center gap-4">
          {/* Streak Counter */}
          <div className="hidden sm:flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-lg">
            <span className="text-2xl">🔥</span>
            <div>
              <p className="text-sm font-bold text-orange-600">14 días</p>
              <p className="text-xs text-orange-500">Racha actual</p>
            </div>
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
