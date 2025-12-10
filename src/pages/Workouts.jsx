import { useState } from 'react';
import useAppStore from '../stores/useAppStore';
import { getTodayWorkout } from '../utils/workoutProgram';

function Workouts() {
  const today = new Date().toISOString().split('T')[0];
  const workoutLogs = useAppStore((state) => state.workoutLogs);
  const addWorkoutLog = useAppStore((state) => state.addWorkoutLog);
  const updateWorkoutLog = useAppStore((state) => state.updateWorkoutLog);

  const todayWorkout = getTodayWorkout();
  const existingLog = workoutLogs.find((log) => log.date === today);

  const [currentLog, setCurrentLog] = useState(
    existingLog || {
      id: `workout-${Date.now()}`,
      userId: 'user-1',
      date: today,
      phase: '1-3',
      day: todayWorkout?.day || 'monday',
      exercises: todayWorkout
        ? [
            ...todayWorkout.mainRoutine.map((ex) => ({
              name: ex.name,
              targetSets: ex.targetSets,
              targetReps: ex.targetReps,
              targetRest: ex.targetRest,
              completedSets: Array(ex.targetSets)
                .fill(0)
                .map((_, i) => ({
                  setNumber: i + 1,
                  reps: 0,
                  completed: false,
                })),
              notes: '',
            })),
            ...todayWorkout.abFinisher.map((ex) => ({
              name: ex.name,
              targetSets: ex.targetSets,
              targetReps: ex.targetReps,
              targetRest: ex.targetRest,
              completedSets: Array(ex.targetSets)
                .fill(0)
                .map((_, i) => ({
                  setNumber: i + 1,
                  reps: 0,
                  completed: false,
                })),
              notes: '',
            })),
          ]
        : [],
      overallNotes: '',
      howYouFelt: 'good',
      duration: 0,
      timestamp: new Date().toISOString(),
    }
  );

  const [overallNotes, setOverallNotes] = useState(existingLog?.overallNotes || '');
  const [howFelt, setHowFelt] = useState(existingLog?.howYouFelt || 'good');

  if (!todayWorkout) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-primary-navy mb-6">Workouts</h1>
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-neutral-gray text-lg">
            No workout scheduled for today. Enjoy your rest day!
          </p>
        </div>
      </div>
    );
  }

  const handleSetChange = (exerciseIndex, setIndex, reps) => {
    const updatedExercises = [...currentLog.exercises];
    updatedExercises[exerciseIndex].completedSets[setIndex].reps = parseInt(reps) || 0;
    setCurrentLog({ ...currentLog, exercises: updatedExercises });
  };

  const handleSetComplete = (exerciseIndex, setIndex) => {
    const updatedExercises = [...currentLog.exercises];
    const currentSet = updatedExercises[exerciseIndex].completedSets[setIndex];
    currentSet.completed = !currentSet.completed;
    currentSet.timestamp = new Date().toISOString();
    setCurrentLog({ ...currentLog, exercises: updatedExercises });
  };

  const handleSaveWorkout = () => {
    const workoutToSave = {
      ...currentLog,
      overallNotes,
      howYouFelt: howFelt,
    };

    if (existingLog) {
      updateWorkoutLog(existingLog.id, workoutToSave);
    } else {
      addWorkoutLog(workoutToSave);
    }

    alert('Workout saved successfully!');
  };

  const mainRoutineExercises = currentLog.exercises.slice(
    0,
    todayWorkout.mainRoutine.length
  );
  const finisherExercises = currentLog.exercises.slice(
    todayWorkout.mainRoutine.length
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-navy">
          {todayWorkout.day.charAt(0).toUpperCase() + todayWorkout.day.slice(1)}{' '}
          Workout Log
        </h1>
        <p className="text-neutral-gray mt-1">Track your sets, reps, and progress</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Main Routine */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary-navy mb-4 border-b pb-2">
            Main Routine
          </h2>
          <div className="space-y-6">
            {mainRoutineExercises.map((exercise, exerciseIndex) => (
              <div key={exerciseIndex} className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-bold text-primary-navy mb-2">
                  {exerciseIndex + 1}. {exercise.name}
                </h3>
                <p className="text-sm text-neutral-gray mb-3">
                  Target: {exercise.targetSets} x {exercise.targetReps} |{' '}
                  {exercise.targetRest}s rest
                </p>

                {/* Sets */}
                <div className="space-y-2">
                  {exercise.completedSets.map((set, setIndex) => (
                    <div
                      key={setIndex}
                      className="flex items-center space-x-3 bg-white p-3 rounded border border-gray-200"
                    >
                      <span className="text-sm font-medium text-primary-navy w-16">
                        Set {set.setNumber}:
                      </span>
                      <input
                        type="number"
                        value={set.reps || ''}
                        onChange={(e) =>
                          handleSetChange(exerciseIndex, setIndex, e.target.value)
                        }
                        placeholder="0"
                        className="w-20 px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-accent-navy focus:border-transparent"
                      />
                      <span className="text-sm text-neutral-gray">reps</span>
                      <button
                        onClick={() => handleSetComplete(exerciseIndex, setIndex)}
                        className={`ml-auto px-4 py-1 rounded font-medium transition-colors ${
                          set.completed
                            ? 'bg-success-green text-white'
                            : 'bg-gray-200 text-neutral-gray hover:bg-accent-navy hover:text-white'
                        }`}
                      >
                        {set.completed ? '✓ Done' : 'Mark Done'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ab Finisher */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary-navy mb-4 border-b pb-2">
            Ab Finisher
          </h2>
          <div className="space-y-6">
            {finisherExercises.map((exercise, exerciseIndex) => {
              const actualIndex = mainRoutineExercises.length + exerciseIndex;
              return (
                <div key={exerciseIndex} className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-primary-navy mb-2">
                    {exerciseIndex + 1}. {exercise.name}
                  </h3>
                  <p className="text-sm text-neutral-gray mb-3">
                    Target: {exercise.targetSets} x {exercise.targetReps} |{' '}
                    {exercise.targetRest}s rest
                  </p>

                  {/* Sets */}
                  <div className="space-y-2">
                    {exercise.completedSets.map((set, setIndex) => (
                      <div
                        key={setIndex}
                        className="flex items-center space-x-3 bg-white p-3 rounded border border-gray-200"
                      >
                        <span className="text-sm font-medium text-primary-navy w-16">
                          Set {set.setNumber}:
                        </span>
                        <input
                          type="number"
                          value={set.reps || ''}
                          onChange={(e) =>
                            handleSetChange(actualIndex, setIndex, e.target.value)
                          }
                          placeholder="0"
                          className="w-20 px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-accent-navy focus:border-transparent"
                        />
                        <span className="text-sm text-neutral-gray">reps</span>
                        <button
                          onClick={() => handleSetComplete(actualIndex, setIndex)}
                          className={`ml-auto px-4 py-1 rounded font-medium transition-colors ${
                            set.completed
                              ? 'bg-success-green text-white'
                              : 'bg-gray-200 text-neutral-gray hover:bg-accent-navy hover:text-white'
                          }`}
                        >
                          {set.completed ? '✓ Done' : 'Mark Done'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Overall Notes */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-primary-navy mb-2">
            Overall Notes:
          </label>
          <textarea
            value={overallNotes}
            onChange={(e) => setOverallNotes(e.target.value)}
            placeholder="How did the workout go? Any observations?"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            rows="3"
          />
        </div>

        {/* How You Felt */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-primary-navy mb-2">
            How you felt:
          </label>
          <div className="flex space-x-4">
            {['great', 'good', 'ok', 'tired'].map((feeling) => (
              <label key={feeling} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="feeling"
                  value={feeling}
                  checked={howFelt === feeling}
                  onChange={(e) => setHowFelt(e.target.value)}
                  className="w-4 h-4 text-accent-navy focus:ring-accent-navy"
                />
                <span className="text-sm text-primary-navy capitalize">{feeling}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={handleSaveWorkout}
            className="bg-accent-navy text-white px-6 py-3 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
          >
            Save Workout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Workouts;
