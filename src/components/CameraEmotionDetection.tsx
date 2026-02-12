import { useState, useRef, useEffect } from 'react';
import { Camera, X, Sparkles } from 'lucide-react';

interface CameraEmotionDetectionProps {
  onDetect: (emotion: string) => void;
  onClose: () => void;
}

export function CameraEmotionDetection({ onDetect, onClose }: CameraEmotionDetectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setCameraError(null);
    } catch (error) {
      console.error('Error accessing camera:', error);
      setCameraError('Cannot access camera. Please allow camera access.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const detectEmotion = () => {
    setIsDetecting(true);

    // Simulate emotion detection (in a real app, this would use ML/AI)
    setTimeout(() => {
      const emotions = ['happy', 'calm', 'worried', 'sad', 'confused'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      setDetectedEmotion(randomEmotion);
      setIsDetecting(false);
    }, 2000);
  };

  const handleConfirm = () => {
    if (detectedEmotion) {
      onDetect(detectedEmotion);
      stopCamera();
      onClose();
    }
  };

  const handleRetry = () => {
    setDetectedEmotion(null);
    detectEmotion();
  };

  if (cameraError) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-lg border border-gray-200">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Camera className="w-12 h-12 text-red-600" />
          </div>
          <h3 className="text-red-600 mb-4 font-semibold">Camera Access Required</h3>
          <p className="text-gray-600 text-xl mb-6">{cameraError}</p>
          <button
            onClick={onClose}
            className="w-full bg-teal-600 text-white py-4 rounded-xl font-medium hover:bg-teal-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-black to-transparent p-6 flex items-center justify-between">
        <h3 className="text-white font-medium">Mood Detection System</h3>
        <button
          onClick={() => {
            stopCamera();
            onClose();
          }}
          className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-opacity"
        >
          <X className="w-8 h-8 text-white" />
        </button>
      </div>

      {/* Camera Feed */}
      <div className="flex-1 relative flex items-center justify-center">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />

        {/* Face Outline Guide */}
        {!detectedEmotion && !isDetecting && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 h-80 border-4 border-teal-400 border-dashed rounded-full opacity-50" />
          </div>
        )}

        {/* Detecting Overlay */}
        {isDetecting && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <Sparkles className="w-16 h-16 text-teal-600 mx-auto mb-4 animate-pulse" />
              <p className="text-gray-800 text-xl font-medium">Analyzing emotional state...</p>
            </div>
          </div>
        )}

        {/* Detection Result */}
        {detectedEmotion && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md text-center shadow-lg border border-gray-200">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-gray-800 mb-3 font-semibold">Detection Complete</h3>
              <p className="text-gray-600 text-xl mb-2">Detected emotional state:</p>
              <p className="text-teal-700 mb-8 capitalize font-semibold text-2xl">{detectedEmotion}</p>
              <div className="space-y-3">
                <button
                  onClick={handleConfirm}
                  className="w-full bg-teal-600 text-white py-5 rounded-xl font-medium hover:bg-teal-700 transition-colors"
                >
                  Confirm & Save
                </button>
                <button
                  onClick={handleRetry}
                  className="w-full bg-gray-200 text-gray-700 py-5 rounded-xl font-medium hover:bg-gray-300 transition-colors"
                >
                  Detect Again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Capture Button */}
      {!isDetecting && !detectedEmotion && (
        <div className="bg-gradient-to-t from-black to-transparent p-8 flex justify-center">
          <button
            onClick={detectEmotion}
            className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center shadow-lg hover:bg-teal-700 transition-colors border-4 border-white"
          >
            <Camera className="w-10 h-10 text-white" />
          </button>
        </div>
      )}

      {/* Instructions */}
      {!isDetecting && !detectedEmotion && (
        <div className="absolute bottom-32 left-0 right-0 text-center px-6">
          <p className="text-white text-xl bg-black bg-opacity-60 py-4 px-6 rounded-xl inline-block font-medium">
            Align your face within the guide
          </p>
        </div>
      )}
    </div>
  );
}