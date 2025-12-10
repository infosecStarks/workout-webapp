import { useNavigate } from 'react-router-dom';
import useAppStore from '../../stores/useAppStore';
import { getTodayWorkout } from '../../utils/workoutProgram';

function WorkoutCard() {
  const navigate = useNavigate();
  const workoutLogs = useAppStore((state) => state.workoutLogs);

  const today = new Date().toISOString().split('T')[0];
  const todayLog = workoutLogs.find((log) => log.date === today);
  const todayWorkout = getTodayWorkout();

  if (!todayWorkout) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-primary-navy mb-4">
          Workout Today
        </h2>
        <p className="text-neutral-gray text-center py-8">
          No workout scheduled for today. Rest day!
        </p>
      </div>
    );
  }

  const allExercises = [
    ...todayWorkout.mainRoutine,
    ...todayWorkout.abFinisher,
  ];

  const completedExercises = todayLog
    ? allExercises.filter((exercise) => {
        const logExercise = todayLog.exercises.find(
          (e) => e.name === exercise.name
        );
        return (
          logExercise &&
          logExercise.completedSets.filter((s) => s.completed).length >=
            exercise.targetSets
        );
      })
    : [];

  const isCompleted = todayLog && completedExercises.length === allExercises.length;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {/* Header */}
      <h2 className="text-xl font-bold text-primary-navy mb-2">
        Workout ({todayWorkout.day.charAt(0).toUpperCase() + todayWorkout.day.slice(1)})
      </h2>

      {/* Status */}
      <div className="mb-4">
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            isCompleted
              ? 'bg-success-green text-white'
              : todayLog
              ? 'bg-warning-orange text-white'
              : 'bg-gray-200 text-neutral-gray'
          }`}
        >
          {isCompleted
            ? '✓ Completed'
            : todayLog
            ? 'In Progress'
            : 'Not Started'}
        </span>
      </div>

      {/* Main Routine */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-primary-navy mb-2">
          Main Routine
        </h3>
        <div className="space-y-2">
          {todayWorkout.mainRoutine.slice(0, 6).map((exercise, idx) => {
            const isExerciseCompleted = completedExercises.some(
              (e) => e.name === exercise.name
            );
            return (
              <div
                key={idx}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-neutral-gray">{exercise.name}</span>
                <input
                  type="checkbox"
                  checked={isExerciseCompleted}
                  readOnly
                  className="w-4 h-4 text-accent-navy rounded focus:ring-accent-navy"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Ab Finisher */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-primary-navy mb-2">
          Ab Finisher
        </h3>
        <div className="space-y-2">
          {todayWorkout.abFinisher.slice(0, 4).map((exercise, idx) => {
            const isExerciseCompleted = completedExercises.some(
              (e) => e.name === exercise.name
            );
            return (
              <div
                key={idx}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-neutral-gray">{exercise.name}</span>
                <input
                  type="checkbox"
                  checked={isExerciseCompleted}
                  readOnly
                  className="w-4 h-4 text-accent-navy rounded focus:ring-accent-navy"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={() => navigate('/workouts')}
          className="flex-1 bg-accent-navy text-white py-2 px-4 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
        >
          {todayLog ? 'Continue' : 'Start Workout'}
        </button>
      </div>
    </div>
  );
}

export default WorkoutCard;
