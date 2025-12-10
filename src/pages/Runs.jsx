import { useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import useAppStore from '../stores/useAppStore';
import { getTodayRun } from '../utils/workoutProgram';

// Fix for default marker icon in React-Leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function Runs() {
  const today = new Date().toISOString().split('T')[0];
  const runLogs = useAppStore((state) => state.runLogs);
  const addRunLog = useAppStore((state) => state.addRunLog);

  const [showRecorder, setShowRecorder] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [distance, setDistance] = useState(0);

  const todayRun = getTodayRun();
  const pastRuns = runLogs.filter((log) => log.completed).sort((a, b) => new Date(b.date) - new Date(a.date));

  // Sample route for demonstration
  const sampleRoute = [
    [40.7128, -74.0060],
    [40.7138, -74.0050],
    [40.7148, -74.0040],
    [40.7158, -74.0030],
  ];

  const handleStartRun = () => {
    setShowRecorder(true);
    setIsRecording(true);
    setDuration(0);
    setDistance(0);
  };

  const handleStopRun = () => {
    setIsRecording(false);

    // Save the run
    const newRun = {
      id: `run-${Date.now()}`,
      userId: 'user-1',
      date: today,
      type: todayRun?.type || 'easy',
      startTime: new Date().toISOString(),
      endTime: new Date().toISOString(),
      duration: duration,
      distance: distance,
      avgPace: distance > 0 ? (duration / 60) / distance : 0,
      route: sampleRoute,
      caloriesBurned: Math.round(distance * 65),
      avgHeartRate: 0,
      maxHeartRate: 0,
      notes: '',
      completed: true,
    };

    addRunLog(newRun);
    setShowRecorder(false);
    alert('Run saved successfully!');
  };

  // Simulate run progress
  const simulateRun = () => {
    if (isRecording) {
      setDuration((prev) => prev + 1);
      setDistance((prev) => prev + 0.001);
    }
  };

  useState(() => {
    const interval = setInterval(simulateRun, 1000);
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-navy">Runs</h1>
        <p className="text-neutral-gray mt-1">Track your running progress with GPS</p>
      </div>

      {/* Today's Run */}
      {todayRun && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-primary-navy mb-4">Today's Run</h2>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-neutral-gray">
                <span className="font-semibold">Type:</span> {todayRun.type.charAt(0).toUpperCase() + todayRun.type.slice(1)}
              </p>
              <p className="text-neutral-gray">
                <span className="font-semibold">Duration:</span> {todayRun.duration}
              </p>
              <p className="text-neutral-gray">
                <span className="font-semibold">Distance:</span> {todayRun.distance}
              </p>
            </div>
            <button
              onClick={handleStartRun}
              className="bg-accent-navy text-white px-6 py-3 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
            >
              Start Run
            </button>
          </div>
        </div>
      )}

      {/* Run Recorder Modal */}
      {showRecorder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-primary-navy mb-4">Running Session</h2>

              {/* Map */}
              <div className="h-96 mb-4 rounded-lg overflow-hidden border-2 border-gray-200">
                <MapContainer
                  center={[40.7128, -74.0060]}
                  zoom={14}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Polyline positions={sampleRoute} color="blue" />
                  <Marker position={sampleRoute[0]} />
                </MapContainer>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-sm text-neutral-gray">Time</p>
                  <p className="text-2xl font-bold font-mono text-primary-navy">
                    {formatTime(duration)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-neutral-gray">Distance</p>
                  <p className="text-2xl font-bold font-mono text-primary-navy">
                    {distance.toFixed(2)} km
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-neutral-gray">Pace</p>
                  <p className="text-2xl font-bold font-mono text-primary-navy">
                    {distance > 0 ? ((duration / 60) / distance).toFixed(2) : '0.00'} /km
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-neutral-gray">Calories</p>
                  <p className="text-2xl font-bold font-mono text-primary-navy">
                    {Math.round(distance * 65)}
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex space-x-3">
                <button
                  onClick={handleStopRun}
                  className="flex-1 bg-success-green text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Stop & Save
                </button>
                <button
                  onClick={() => {
                    setShowRecorder(false);
                    setIsRecording(false);
                  }}
                  className="flex-1 border border-gray-300 text-neutral-gray py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Run History */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Run History</h2>

        {pastRuns.length === 0 ? (
          <p className="text-neutral-gray text-center py-8">
            No runs recorded yet. Start your first run today!
          </p>
        ) : (
          <div className="space-y-4">
            {pastRuns.map((run) => (
              <div
                key={run.id}
                className="border border-gray-200 rounded-lg p-4 bg-gray-50 hover:border-accent-navy transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-primary-navy">
                      {new Date(run.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      - {run.type.charAt(0).toUpperCase() + run.type.slice(1)}
                    </h3>
                    <p className="text-xs text-neutral-gray">
                      {new Date(run.startTime).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-success-green text-white rounded-full text-xs font-medium">
                    Completed
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-xs text-neutral-gray">Distance</p>
                    <p className="font-mono font-semibold text-primary-navy">
                      {run.distance.toFixed(2)} km
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-gray">Duration</p>
                    <p className="font-mono font-semibold text-primary-navy">
                      {formatTime(run.duration)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-gray">Avg Pace</p>
                    <p className="font-mono font-semibold text-primary-navy">
                      {run.avgPace.toFixed(2)} /km
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-gray">Calories</p>
                    <p className="font-mono font-semibold text-primary-navy">
                      {run.caloriesBurned}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Runs;
