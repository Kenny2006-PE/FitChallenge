'use client';

const weekDays = [
  { day: 'Lun', completed: true, calories: 520 },
  { day: 'Mar', completed: true, calories: 380 },
  { day: 'Mié', completed: true, calories: 450 },
  { day: 'Jue', completed: true, calories: 510 },
  { day: 'Vie', completed: true, calories: 420 },
  { day: 'Sáb', completed: false, calories: 0 },
  { day: 'Dom', completed: false, calories: 0 },
];

export default function WeeklyProgress() {
  const maxCalories = Math.max(...weekDays.map(d => d.calories));
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Progreso Semanal</h2>

      <div className="flex items-end justify-between gap-3 h-48">
        {weekDays.map((day, index) => {
          const height = day.calories > 0 ? (day.calories / maxCalories) * 100 : 5;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              {/* Bar */}
              <div className="relative w-full flex flex-col justify-end" style={{ height: '160px' }}>
                <div
                  className={`w-full rounded-t-lg transition-all duration-500 ${
                    day.completed
                      ? 'bg-gradient-to-t from-primary-500 to-primary-400'
                      : 'bg-gray-200'
                  }`}
                  style={{ height: `${height}%` }}
                >
                  {day.completed && (
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700">
                      {day.calories}
                    </div>
                  )}
                </div>
              </div>

              {/* Day Label */}
              <div className="text-center">
                <p className={`text-sm font-medium ${day.completed ? 'text-primary-600' : 'text-gray-400'}`}>
                  {day.day}
                </p>
                {day.completed && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1 mx-auto">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 grid grid-cols-3 gap-4">
        <div>
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-lg font-bold text-gray-900">2,280 cal</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Promedio</p>
          <p className="text-lg font-bold text-gray-900">456 cal</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Racha</p>
          <p className="text-lg font-bold text-orange-600">5 días 🔥</p>
        </div>
      </div>
    </div>
  );
}
