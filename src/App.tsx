import { useState, useEffect, useRef } from 'react';
import { Home, Heart, Image, Gamepad2, Calendar, Bell, TrendingUp, GripHorizontal, User, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import logoImage from 'figma:asset/6530ff62ba4ba55efffeec66f45683fb868e2133.png';
import { Dashboard } from './components/Dashboard';
import { EmotionTracking } from './components/EmotionTracking';
import { MemoryAssistance } from './components/MemoryAssistance';
import { BrainGames } from './components/BrainGames';
import { DailySchedule } from './components/DailySchedule';
import { CaregiverAlerts } from './components/CaregiverAlerts';
import { PerformanceTracking } from './components/PerformanceTracking';

export type NavigationPage = 'dashboard' | 'emotion' | 'memory' | 'games' | 'schedule' | 'alerts' | 'performance';

export interface EmotionEntry {
  id: string;
  emotion: string;
  timestamp: Date;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  completed: boolean;
}

export interface Alert {
  id: string;
  type: 'emotion' | 'schedule' | 'game' | 'emergency';
  message: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState<NavigationPage>('dashboard');
  const [emotionEntries, setEmotionEntries] = useState<EmotionEntry[]>([]);
  const constraintsRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([
    { id: '1', time: '8:00 AM', title: 'Breakfast & Medicine', completed: false },
    { id: '2', time: '10:00 AM', title: 'Morning Walk', completed: false },
    { id: '3', time: '12:00 PM', title: 'Lunch', completed: false },
    { id: '4', time: '2:00 PM', title: 'Brain Games', completed: false },
    { id: '5', time: '6:00 PM', title: 'Dinner & Medicine', completed: false },
    { id: '6', time: '9:00 PM', title: 'Bedtime', completed: false },
  ]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const addEmotionEntry = (emotion: string) => {
    const entry: EmotionEntry = {
      id: Date.now().toString(),
      emotion,
      timestamp: new Date(),
    };
    setEmotionEntries([entry, ...emotionEntries]);

    if (['sad', 'angry', 'anxious', 'confused'].includes(emotion)) {
      addAlert({
        type: 'emotion',
        message: `Feeling ${emotion}`,
        severity: 'medium',
      });
    }
  };

  const addAlert = (alert: Omit<Alert, 'id' | 'timestamp'>) => {
    const newAlert: Alert = {
      ...alert,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setAlerts([newAlert, ...alerts]);
  };

  const toggleScheduleItem = (id: string) => {
    setScheduleItems(scheduleItems.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const navigationItems = [
    { id: 'dashboard' as NavigationPage, label: 'Home', icon: Home },
    { id: 'emotion' as NavigationPage, label: 'Feelings', icon: Heart },
    { id: 'memory' as NavigationPage, label: 'Photos', icon: Image },
    { id: 'games' as NavigationPage, label: 'Games', icon: Gamepad2 },
    { id: 'schedule' as NavigationPage, label: 'Today', icon: Calendar },
    { id: 'performance' as NavigationPage, label: 'Stats', icon: TrendingUp },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={setCurrentPage}
            emotionEntries={emotionEntries}
            scheduleItems={scheduleItems}
            alerts={alerts}
          />
        );
      case 'emotion':
        return <EmotionTracking entries={emotionEntries} onAddEntry={addEmotionEntry} />;
      case 'memory':
        return <MemoryAssistance />;
      case 'games':
        return <BrainGames onGameComplete={() => addAlert({ type: 'game', message: 'Game completed!', severity: 'low' })} />;
      case 'schedule':
        return <DailySchedule items={scheduleItems} onToggleItem={toggleScheduleItem} />;
      case 'alerts':
        return <CaregiverAlerts alerts={alerts} onClearAlert={(id) => setAlerts(alerts.filter(a => a.id !== id))} />;
      case 'performance':
        return <PerformanceTracking />;
      default:
        return (
          <Dashboard
            onNavigate={setCurrentPage}
            emotionEntries={emotionEntries}
            scheduleItems={scheduleItems}
            alerts={alerts}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FE] relative overflow-hidden font-sans" ref={constraintsRef}>
      {showSplash && (
        <div className="fixed inset-0 bg-white flex items-center justify-center z-[100] animate-fade-out">
          <div className="flex flex-col items-center">
             <img src={logoImage} alt="Aurea Logo" className="w-80 h-80 object-contain animate-pulse" />
          </div>
        </div>
      )}

      {/* Modern Header - Matches Image Style */}
      <header className="px-6 pt-12 pb-4 bg-transparent flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
             <User className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">Good Morning</p>
            <h1 className="text-gray-900 text-xl font-bold">Beloved Patient</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-400 hover:text-teal-600 transition-colors">
             <Search className="w-5 h-5" />
           </button>
           <button 
             onClick={() => setCurrentPage('alerts')}
             className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors relative"
           >
             <Bell className="w-5 h-5" />
             {alerts.length > 0 && (
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             )}
           </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-32">
        {renderPage()}
      </main>

      {/* Movable Floating Navigation Bar - Image Style */}
      <motion.div
        drag
        dragMomentum={false}
        dragConstraints={constraintsRef}
        className="fixed z-50 bottom-8 left-1/2 cursor-grab active:cursor-grabbing w-full max-w-sm px-4"
        style={{ x: '-50%' }}
      >
        <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/50 p-2 flex items-center justify-between">
          <div className="pl-3 pr-1 text-gray-300 cursor-move border-r border-gray-100">
            <GripHorizontal className="w-5 h-5" />
          </div>
          <div className="flex-1 flex justify-around">
            {navigationItems.slice(0, 4).map((item) => { // Showing first 4 main items + separate menu? Or just all icons smaller?
              // Let's show all but compact
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`relative flex flex-col items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'text-white bg-teal-600 shadow-lg shadow-teal-200 translate-y-[-4px]' 
                      : 'text-gray-400 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {isActive && (
                    <span className="absolute -bottom-2 w-1 h-1 bg-teal-600 rounded-full opacity-0"></span> 
                  )}
                </button>
              );
            })}
             {/* More button for the rest? Or just fit them all. I will fit 5 items, slice was just a thought. */}
          </div>
        </div>
      </motion.div>
    </div>
  );
}