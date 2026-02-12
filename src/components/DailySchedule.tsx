import { CheckCircle, Circle, Clock } from 'lucide-react';
import { ScheduleItem } from '../App';

interface DailyScheduleProps {
  items: ScheduleItem[];
  onToggleItem: (id: string) => void;
}

export function DailySchedule({ items, onToggleItem }: DailyScheduleProps) {
  const completedCount = items.filter(item => item.completed).length;
  const progress = (completedCount / items.length) * 100;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
        <h2 className="text-gray-800 mb-3 text-center">Daily Schedule</h2>
        <p className="text-gray-600 text-xl text-center mb-6">
          {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
        </p>

        {/* Progress */}
        <div className="bg-gray-200 rounded-full h-6 mb-3">
          <div
            className="bg-teal-600 h-6 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-center text-gray-700 text-xl font-medium">{completedCount} of {items.length} completed</p>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onToggleItem(item.id)}
            className={`w-full rounded-2xl p-8 shadow-md transition-all border-2 ${
              item.completed
                ? 'bg-teal-50 border-teal-200'
                : 'bg-white border-gray-200'
            }`}
          >
            <div className="flex items-center gap-6">
              {item.completed ? (
                <CheckCircle className="w-16 h-16 text-teal-600 flex-shrink-0" />
              ) : (
                <Circle className="w-16 h-16 text-gray-400 flex-shrink-0" />
              )}
              <div className="flex-1 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-gray-500" />
                  <span className="text-gray-700 text-xl font-medium">{item.time}</span>
                </div>
                <p className={`text-gray-800 text-xl ${item.completed ? 'line-through text-gray-500' : ''}`}>
                  {item.title}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Reminder */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-2xl p-8 shadow-md text-center border border-teal-700">
        <h3 className="mb-3 font-semibold">Instructions</h3>
        <p className="text-teal-100 text-xl">Tap each item to mark as completed</p>
      </div>
    </div>
  );
}