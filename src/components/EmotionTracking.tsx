import { useState } from 'react';
import { Smile, Frown, Meh, Heart, Angry, Cloud, HelpCircle, Check, Camera } from 'lucide-react';
import { EmotionEntry } from '../App';
import { CameraEmotionDetection } from './CameraEmotionDetection';

interface EmotionTrackingProps {
  entries: EmotionEntry[];
  onAddEntry: (emotion: string) => void;
}

export function EmotionTracking({ entries, onAddEntry }: EmotionTrackingProps) {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const emotions = [
    { id: 'happy', label: 'Happy', icon: Smile, color: 'bg-green-500' },
    { id: 'sad', label: 'Sad', icon: Frown, color: 'bg-blue-500' },
    { id: 'calm', label: 'Calm', icon: Heart, color: 'bg-teal-500' },
    { id: 'worried', label: 'Worried', icon: Cloud, color: 'bg-cyan-500' },
    { id: 'angry', label: 'Angry', icon: Angry, color: 'bg-red-500' },
    { id: 'confused', label: 'Confused', icon: HelpCircle, color: 'bg-purple-500' },
  ];

  const handleSubmit = () => {
    if (selectedEmotion) {
      onAddEntry(selectedEmotion);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedEmotion(null);
      }, 2000);
    }
  };

  const handleCameraDetect = (emotion: string) => {
    onAddEntry(emotion);
    setShowCamera(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  if (showCamera) {
    return (
      <CameraEmotionDetection
        onDetect={handleCameraDetect}
        onClose={() => setShowCamera(false)}
      />
    );
  }

  if (showSuccess) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-2xl p-12 shadow-md border border-gray-200 text-center">
          <div className="w-24 h-24 bg-teal-600 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Check className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-teal-700 mb-4 font-semibold">Thank You!</h2>
          <p className="text-gray-600 text-xl">Your emotional state has been recorded</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 text-center">
        <h2 className="text-gray-800 mb-3">Emotional Wellbeing Check</h2>
        <p className="text-gray-600 text-xl">Select your current emotional state</p>
      </div>

      {/* Camera Detection Button */}
      <button
        onClick={() => setShowCamera(true)}
        className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-2xl p-8 shadow-md flex items-center justify-center gap-4 border border-teal-700"
      >
        <Camera className="w-12 h-12" />
        <div className="text-left">
          <p className="mb-1 font-medium">Camera Detection</p>
          <p className="text-sm text-teal-100">Automatic mood analysis</p>
        </div>
      </button>

      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-gray-500 text-lg">or select manually</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      {/* Large Emotion Buttons */}
      <div className="grid grid-cols-2 gap-4">
        {emotions.map((emotion) => {
          const Icon = emotion.icon;
          const isSelected = selectedEmotion === emotion.id;
          return (
            <button
              key={emotion.id}
              onClick={() => setSelectedEmotion(emotion.id)}
              className={`${emotion.color} rounded-2xl p-8 flex flex-col items-center gap-4 transition-all shadow-md border-2 ${
                isSelected
                  ? 'ring-4 ring-teal-600 scale-105 border-white'
                  : 'border-transparent'
              }`}
            >
              <Icon className="w-20 h-20 text-white" />
              <span className="text-white text-xl font-medium">{emotion.label}</span>
            </button>
          );
        })}
      </div>

      {/* Submit Button */}
      {selectedEmotion && (
        <button
          onClick={handleSubmit}
          className="w-full bg-teal-600 text-white rounded-2xl p-8 shadow-md text-center border border-teal-700 hover:bg-teal-700 transition-colors"
        >
          <p className="font-medium">Save Emotional State</p>
        </button>
      )}

      {/* Recent Feelings */}
      {entries.length > 0 && (
        <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
          <h3 className="text-gray-800 mb-4 text-center font-semibold">Recent Records</h3>
          <div className="space-y-3">
            {entries.slice(0, 3).map((entry) => {
              const emotionData = emotions.find(e => e.id === entry.emotion);
              const Icon = emotionData?.icon || Meh;
              return (
                <div key={entry.id} className={`${emotionData?.color || 'bg-gray-400'} rounded-xl p-6 flex items-center gap-4 border-2 border-white shadow-sm`}>
                  <Icon className="w-12 h-12 text-white" />
                  <div className="flex-1 text-white">
                    <p className="text-xl capitalize font-medium">{entry.emotion}</p>
                    <p className="text-sm opacity-90">
                      {entry.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}