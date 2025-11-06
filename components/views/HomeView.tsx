'use client';

import ActiveChallenges from '../ActiveChallenges';
import WeeklyProgress from '../WeeklyProgress';
import QuickStats from '../QuickStats';
import LiveRanking from '../LiveRanking';

export default function HomeView() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">¡Bienvenido, Atleta! 🏆</h1>
        <p className="text-gray-600 mt-1">Continúa tu racha de entrenamiento</p>
      </div>

      {/* Quick Stats */}
      <QuickStats />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Challenges & Progress */}
        <div className="lg:col-span-2 space-y-6">
          <ActiveChallenges />
          <WeeklyProgress />
        </div>

        {/* Right Column - Ranking */}
        <div className="lg:col-span-1">
          <LiveRanking />
        </div>
      </div>
    </div>
  );
}
