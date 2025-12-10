import { useNavigate } from 'react-router-dom';
import useAppStore from '../../stores/useAppStore';
import { getTodayRun } from '../../utils/workoutProgram';

function RunCard() {
  const navigate = useNavigate();
  const runLogs = useAppStore((state) => state.runLogs);

  const today = new Date().toISOString().split('T')[0];
  const todayLog = runLogs.find((log) => log.date === today);
  const todayRun = getTodayRun();

  if (!todayRun) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Run Today</h2>
        <p className="text-neutral-gray text-center py-8">
          No run scheduled for today. Rest day!
        </p>
      </div>
    );
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {/* Header */}
      <h2 className="text-xl font-bold text-primary-navy mb-2">
        Run ({todayRun.day.charAt(0).toUpperCase() + todayRun.day.slice(1)} -{' '}
        {todayRun.type.charAt(0).toUpperCase() + todayRun.type.slice(1)})
      </h2>

      {/* Status */}
      <div className="mb-4">
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            todayLog?.completed
              ? 'bg-success-green text-white'
              : 'bg-gray-200 text-neutral-gray'
          }`}
        >
          {todayLog?.completed ? '✓ Completed' : 'Not Started'}
        </span>
      </div>

      {todayLog?.completed ? (
        /* Completed Run Stats */
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Distance:</span>
            <span className="font-mono font-bold text-primary-navy text-lg">
              {todayLog.distance.toFixed(2)} km
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Time:</span>
            <span className="font-mono font-bold text-primary-navy text-lg">
              {formatTime(todayLog.duration)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Avg Pace:</span>
            <span className="font-mono font-bold text-primary-navy text-lg">
              {todayLog.avgPace.toFixed(2)} /km
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Calories Burned:</span>
            <span className="font-mono font-bold text-primary-navy text-lg">
              ~{todayLog.caloriesBurned}
            </span>
          </div>
        </div>
      ) : (
        /* Planned Run Details */
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Duration Goal:</span>
            <span className="font-mono font-semibold text-primary-navy">
              {todayRun.duration}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Distance Goal:</span>
            <span className="font-mono font-semibold text-primary-navy">
              {todayRun.distance}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-neutral-gray">Type:</span>
            <span className="font-semibold text-primary-navy">
              {todayRun.description}
            </span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={() => navigate('/runs')}
          className="flex-1 bg-accent-navy text-white py-2 px-4 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
        >
          {todayLog?.completed ? 'View Map' : 'Start Run'}
        </button>
      </div>
    </div>
  );
}

export default RunCard;
