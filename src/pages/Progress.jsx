import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import useAppStore from '../stores/useAppStore';

function Progress() {
  const progressStats = useAppStore((state) => state.progressStats);
  const workoutLogs = useAppStore((state) => state.workoutLogs);
  const runLogs = useAppStore((state) => state.runLogs);
  const user = useAppStore((state) => state.user);

  // Sample weight data for demonstration
  const weightData = progressStats.length > 0
    ? progressStats.map((stat) => ({
        date: new Date(stat.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        weight: stat.weight,
      }))
    : [
        { date: 'Nov 15', weight: 72.0 },
        { date: 'Nov 22', weight: 71.5 },
        { date: 'Nov 29', weight: 71.2 },
        { date: 'Dec 6', weight: 70.8 },
        { date: 'Dec 10', weight: 70.5 },
      ];

  // Workout completion data
  const workoutData = [
    { week: 'Week 1', completed: 3, total: 3 },
    { week: 'Week 2', completed: 3, total: 3 },
    { week: 'Week 3', completed: 2, total: 3 },
    { week: 'Week 4', completed: workoutLogs.length, total: 3 },
  ];

  // Run completion data
  const runData = [
    { week: 'Week 1', distance: 9.5 },
    { week: 'Week 2', distance: 10.2 },
    { week: 'Week 3', distance: 8.8 },
    { week: 'Week 4', distance: runLogs.reduce((sum, log) => sum + (log.distance || 0), 0) },
  ];

  const totalWorkouts = 12;
  const completedWorkouts = workoutLogs.filter((log) => log.exercises.some((ex) => ex.completedSets.some((s) => s.completed))).length;
  const workoutCompletionRate = totalWorkouts > 0 ? (completedWorkouts / totalWorkouts) * 100 : 0;

  const totalRuns = 8;
  const completedRuns = runLogs.filter((log) => log.completed).length;
  const runCompletionRate = totalRuns > 0 ? (completedRuns / totalRuns) * 100 : 0;

  const weightLoss = user.weight - (weightData[weightData.length - 1]?.weight || user.weight);
  const goalRemaining = (weightData[weightData.length - 1]?.weight || user.weight) - user.goalWeight;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-navy">Progress</h1>
        <p className="text-neutral-gray mt-1">Track your fitness journey and achievements</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-accent-navy">
          <h3 className="text-sm font-semibold text-neutral-gray mb-2">Weight Progress</h3>
          <p className="text-3xl font-bold font-mono text-primary-navy mb-1">
            {(weightData[weightData.length - 1]?.weight || user.weight).toFixed(1)} kg
          </p>
          <p className="text-sm text-success-green">
            ↓ {weightLoss.toFixed(1)} kg lost
          </p>
          <p className="text-xs text-neutral-gray mt-1">
            {goalRemaining.toFixed(1)} kg to goal
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-success-green">
          <h3 className="text-sm font-semibold text-neutral-gray mb-2">Workouts</h3>
          <p className="text-3xl font-bold font-mono text-primary-navy mb-1">
            {completedWorkouts}/{totalWorkouts}
          </p>
          <p className="text-sm text-success-green">
            {workoutCompletionRate.toFixed(0)}% complete
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="h-2 rounded-full bg-success-green"
              style={{ width: `${workoutCompletionRate}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-warning-orange">
          <h3 className="text-sm font-semibold text-neutral-gray mb-2">Runs</h3>
          <p className="text-3xl font-bold font-mono text-primary-navy mb-1">
            {completedRuns}/{totalRuns}
          </p>
          <p className="text-sm text-success-green">
            {runCompletionRate.toFixed(0)}% complete
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="h-2 rounded-full bg-warning-orange"
              style={{ width: `${runCompletionRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Weight Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Weight Progress</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={['dataMin - 1', 'dataMax + 1']} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ fill: '#3B82F6', r: 5 }}
              name="Weight (kg)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Workout Completion Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Workout Completion</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={workoutData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="completed" fill="#10B981" name="Completed" />
            <Bar dataKey="total" fill="#E5E7EB" name="Total" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Run Distance Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Weekly Run Distance</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={runData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="distance" fill="#F59E0B" name="Distance (km)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Progress;
