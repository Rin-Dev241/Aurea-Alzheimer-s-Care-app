import { useState } from 'react';
import { Heart, Calendar, Brain, AlertTriangle, Bell, Phone, Clock, CheckCircle, History } from 'lucide-react';
import { Alert } from '../App';

interface CaregiverAlertsProps {
  alerts: Alert[];
  onClearAlert: (id: string) => void;
}

export function CaregiverAlerts({ alerts, onClearAlert }: CaregiverAlertsProps) {
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  // Mock history data
  const historyAlerts = [
    { id: 'h1', type: 'schedule', message: 'Missed Lunch', timestamp: new Date(Date.now() - 86400000), severity: 'medium' },
    { id: 'h2', type: 'game', message: 'Game completed!', timestamp: new Date(Date.now() - 172800000), severity: 'low' },
    { id: 'h3', type: 'emotion', message: 'Feeling anxious', timestamp: new Date(Date.now() - 259200000), severity: 'medium' },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'emotion': return Heart;
      case 'schedule': return Calendar;
      case 'game': return Brain;
      case 'emergency': return AlertTriangle;
      default: return Bell;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-600';
      case 'medium': return 'bg-orange-500';
      case 'low': return 'bg-cyan-600';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 text-center">
        <h2 className="text-gray-800 mb-2 font-bold text-xl">Caregiver System</h2>
        <p className="text-gray-600">Monitor health & safety</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-200 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
            activeTab === 'active' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:bg-gray-300'
          }`}
        >
          <Bell className="w-5 h-5" />
          <span>Active Alerts ({alerts.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
            activeTab === 'history' ? 'bg-white text-teal-700 shadow-sm' : 'text-gray-600 hover:bg-gray-300'
          }`}
        >
          <History className="w-5 h-5" />
          <span>History</span>
        </button>
      </div>

      {activeTab === 'active' && (
        <>
          {alerts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-md border border-gray-200">
              <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-teal-600" />
              </div>
              <h3 className="text-teal-700 mb-2 font-bold text-lg">All Clear</h3>
              <p className="text-gray-500">No active alerts at this time.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => {
                const Icon = getAlertIcon(alert.type);
                const colorClass = getAlertColor(alert.severity);
                return (
                  <div
                    key={alert.id}
                    className={`${colorClass} text-white rounded-2xl p-6 shadow-md border-2 border-white relative overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                      <Icon className="w-24 h-24 transform rotate-12" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="bg-white bg-opacity-20 p-3 rounded-xl">
                           <Icon className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="font-bold text-lg leading-tight mb-1">{alert.message}</p>
                          <p className="text-sm opacity-90 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {alert.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => onClearAlert(alert.id)}
                        className="w-full bg-white text-gray-800 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm"
                      >
                        Acknowledge & Clear
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {historyAlerts.map((alert) => {
             const Icon = getAlertIcon(alert.type);
             return (
               <div key={alert.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 opacity-75">
                 <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                   <Icon className="w-5 h-5" />
                 </div>
                 <div className="flex-1">
                   <p className="text-gray-800 font-medium">{alert.message}</p>
                   <p className="text-xs text-gray-400">
                     {alert.timestamp.toLocaleDateString()} • {alert.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                   </p>
                 </div>
                 <div className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">
                   RESOLVED
                 </div>
               </div>
             );
          })}
        </div>
      )}

      {/* Persistent Emergency Contacts */}
      <div className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-2xl p-6 shadow-md border border-teal-700">
        <h3 className="mb-4 text-center font-bold text-lg">Caregiver Contacts</h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          <div className="bg-white/20 p-4 rounded-xl flex-1 min-w-[140px] backdrop-blur-sm text-center">
            <p className="font-bold">Mary</p>
            <p className="text-xs text-teal-100 mb-3">Primary</p>
            <a href="tel:5553692580" className="block bg-white text-teal-700 py-2 rounded-lg font-bold text-sm">Call</a>
          </div>
          <div className="bg-white/20 p-4 rounded-xl flex-1 min-w-[140px] backdrop-blur-sm text-center">
            <p className="font-bold">Sarah</p>
            <p className="text-xs text-teal-100 mb-3">Family</p>
            <a href="tel:5551234567" className="block bg-white text-teal-700 py-2 rounded-lg font-bold text-sm">Call</a>
          </div>
        </div>
      </div>
    </div>
  );
}