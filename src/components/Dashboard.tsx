import { Heart, Calendar, CheckCircle, Brain, Image as ImageIcon, ChevronRight, Star, Activity, ArrowRight } from 'lucide-react';
import { NavigationPage, EmotionEntry, ScheduleItem, Alert } from '../App';

interface DashboardProps {
  onNavigate: (page: NavigationPage) => void;
  emotionEntries: EmotionEntry[];
  scheduleItems: ScheduleItem[];
  alerts: Alert[];
}

export function Dashboard({ onNavigate, emotionEntries, scheduleItems }: DashboardProps) {
  const completedTasks = scheduleItems.filter(item => item.completed).length;
  const totalTasks = scheduleItems.length;
  const progressPercentage = Math.round((completedTasks / totalTasks) * 100) || 0;
  
  const now = new Date();

  return (
    <div className="space-y-6">
      {/* Search Bar Placeholder (Visual only, to match image style if not in header) */}
      <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 flex items-center gap-3 text-gray-400">
         <Activity className="w-5 h-5 text-teal-500" />
         <span className="text-sm">How is your memory today?</span>
      </div>

      {/* Main Status Card - Matches "Welcome John" card */}
      <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-teal-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black opacity-5 rounded-full -translate-x-5 translate-y-5"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-teal-50 text-sm font-medium mb-1">
                {now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
              <h2 className="text-2xl font-bold">Daily Goals</h2>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold border border-white/30">
              Pro Care
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10">
            <div className="relative w-16 h-16 flex items-center justify-center">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-teal-800/30" />
                 <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray={175} strokeDashoffset={175 - (175 * progressPercentage) / 100} className="text-white transition-all duration-1000" />
               </svg>
               <span className="absolute text-sm font-bold">{progressPercentage}%</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-lg">Daily Score</p>
              <p className="text-teal-100 text-sm">{completedTasks} of {totalTasks} tasks completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Explore Specialties -> Quick Actions */}
      <div>
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-bold text-gray-800 text-lg">Quick Actions</h3>
          <button className="text-teal-600 text-sm font-medium hover:text-teal-700">See all</button>
        </div>
        
        <div className="flex justify-between gap-2">
          {[
            { id: 'games', label: 'Brain', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-50' },
            { id: 'emotion', label: 'Heart', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
            { id: 'schedule', label: 'Plan', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
            { id: 'memory', label: 'Photos', icon: ImageIcon, color: 'text-orange-500', bg: 'bg-orange-50' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as NavigationPage)}
              className="flex flex-col items-center gap-2 flex-1"
            >
              <div className={`${item.bg} w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-sm hover:scale-105 transition-transform duration-200`}>
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </div>
              <span className="text-xs font-medium text-gray-600">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Top Doctors -> Upcoming Schedule */}
      <div>
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-bold text-gray-800 text-lg">Upcoming Schedule</h3>
          <button onClick={() => onNavigate('schedule')} className="text-teal-600 text-sm font-medium hover:text-teal-700">See all</button>
        </div>

        <div className="space-y-4">
          {scheduleItems.slice(0, 3).map((item, idx) => (
            <div key={item.id} className="bg-white rounded-[2rem] p-4 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-50 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                item.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
              }`}>
                {item.completed ? <CheckCircle className="w-6 h-6" /> : <Calendar className="w-6 h-6" />}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                   <h4 className={`font-bold text-base ${item.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>{item.title}</h4>
                   {idx === 0 && !item.completed && <Activity className="w-4 h-4 text-teal-500 animate-pulse" />}
                </div>
                <p className="text-gray-500 text-sm">{item.time}</p>
              </div>

              <div className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs font-bold text-gray-600">4.8</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Advertisement / Tip Card */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-[2rem] p-6 text-white shadow-lg flex items-center justify-between">
         <div>
           <p className="font-bold text-lg mb-1">Memory Tip</p>
           <p className="text-blue-100 text-sm max-w-[200px]">Drink water to stay hydrated and keep your brain sharp!</p>
         </div>
         <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <ArrowRight className="w-6 h-6" />
         </div>
      </div>
    </div>
  );
}