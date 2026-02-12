import { useState, useEffect } from 'react';
import { TrendingUp, Award, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface PerformanceData {
  date: string;
  score: number;
}

interface WeeklyGoal {
  day: string;
  completed: boolean;
  goalLevel: number;
}

export function PerformanceTracking() {
  const [performanceScore, setPerformanceScore] = useState(60);
  const [weeklyGoals, setWeeklyGoals] = useState<WeeklyGoal[]>([
    { day: 'Mo', completed: false, goalLevel: 1 },
    { day: 'Tu', completed: false, goalLevel: 1 },
    { day: 'We', completed: true, goalLevel: 3 },
    { day: 'Th', completed: false, goalLevel: 1 },
    { day: 'Fr', completed: false, goalLevel: 1 },
    { day: 'Sa', completed: false, goalLevel: 1 },
    { day: 'Su', completed: false, goalLevel: 1 },
  ]);

  const [progressData, setProgressData] = useState<PerformanceData[]>([
    { date: 'Week 1', score: 150 },
    { date: 'Week 2', score: 165 },
    { date: 'Week 3', score: 180 },
    { date: 'Week 4', score: 195 },
    { date: 'Week 5', score: 210 },
    { date: 'Week 6', score: 219 },
  ]);

  // Calculate gauge rotation based on performance score
  const getGaugeRotation = (score: number) => {
    // Score range 0-100 maps to -90deg to 90deg
    return (score / 100) * 180 - 90;
  };

  // Get color based on performance level
  const getPerformanceColor = (score: number) => {
    if (score >= 80) return '#22c55e'; // green
    if (score >= 60) return '#eab308'; // yellow
    if (score >= 40) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-gray-800 mb-2">Cognitive Performance</h2>
        <p className="text-gray-600 text-xl">Track your progress</p>
      </div>

      {/* Performance Gauge */}
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
        <div className="text-center mb-6">
          <p className="text-gray-700 text-lg mb-4 font-medium">Performance compared to peer group</p>
        </div>

        <div className="max-w-xs mx-auto mb-8">
          {/* Number Display */}
          <div className="text-center mb-3">
             <span className="text-6xl font-bold text-teal-600 tracking-tight">{performanceScore}%</span>
          </div>
          
          {/* Linear Progress Bar */}
          <div className="relative h-4 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-1000 ease-out"
              style={{ width: `${performanceScore}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between max-w-xs mx-auto text-gray-500 text-sm font-medium">
          <span>Newcomer</span>
          <span>Expert</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Goals */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
          <div className="mb-4">
            <h3 className="text-gray-800 font-semibold mb-2">Weekly Training Goals</h3>
            <p className="text-gray-600 text-sm mb-4">
              Medical studies recommend brain training on at least 3 different days each week.
            </p>
          </div>

          <div className="flex justify-between gap-1 mb-4 overflow-x-auto pb-2">
            {weeklyGoals.map((goal, index) => (
              <div key={goal.day} className="flex flex-col items-center min-w-[3rem]">
                <button
                  onClick={() => {
                    const newGoals = [...weeklyGoals];
                    newGoals[index].completed = !newGoals[index].completed;
                    setWeeklyGoals(newGoals);
                  }}
                  className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center text-xs transition-all border-2 ${
                    goal.completed
                      ? 'bg-teal-600 text-white border-teal-700'
                      : 'bg-white text-gray-600 border-gray-300'
                  }`}
                >
                  <span className="font-bold">{goal.day}</span>
                  {goal.completed && (
                    <span className="text-[9px]">✓</span>
                  )}
                </button>
                <span className="text-[10px] text-gray-500 mt-1">
                  Lvl {goal.goalLevel}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-teal-50 p-3 rounded-xl text-center border border-teal-200">
            <p className="text-gray-700 text-sm">
              <span className="font-bold text-teal-700">
                {weeklyGoals.filter(g => g.completed).length}
              </span>{' '}
              days completed this week.
            </p>
          </div>
        </div>

        {/* Score and Progress Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 overflow-hidden">
          <div className="text-center mb-4">
            <h3 className="text-gray-800 text-lg mb-1 font-semibold">Score and Progress</h3>
            <div className="flex items-center justify-center gap-2">
              <span className="text-3xl font-bold text-gray-800">
                {progressData[progressData.length - 1].score}
              </span>
              <TrendingUp className="w-5 h-5 text-teal-600" />
            </div>
          </div>

          <div className="h-32 w-full relative" style={{ minWidth: 0 }}>
            <ResponsiveContainer width="99%" height="100%">
              <LineChart data={progressData}>
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#6b7280', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fill: '#6b7280', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    fontSize: '12px'
                  }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#0d9488"
                  strokeWidth={2}
                  dot={{ fill: '#0d9488', r: 3 }}
                  activeDot={{ r: 5 }}
                  fill="url(#scoreGradient)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 bg-green-50 p-4 rounded-xl border border-green-200">
            <div className="flex items-start gap-3">
              <Award className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-semibold mb-0.5 text-sm">Excellent Progress!</p>
                <p className="text-gray-600 text-xs">
                  Keep up the routine!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Tips Section */}
      <div className="bg-gradient-to-br from-teal-600 to-cyan-600 rounded-2xl p-8 shadow-md text-white border border-teal-700">
        <h3 className="mb-4 font-semibold">Daily Medical Guidelines</h3>
        <ul className="space-y-3 text-lg">
          <li className="flex items-start gap-3">
            <span className="text-2xl">🧠</span>
            <span>Complete brain exercises daily</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">💚</span>
            <span>Monitor emotional wellbeing</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">📸</span>
            <span>Document memories regularly</span>
          </li>
        </ul>
      </div>
    </div>
  );
}