import NutritionCard from '../components/dashboard/NutritionCard';
import WorkoutCard from '../components/dashboard/WorkoutCard';
import RunCard from '../components/dashboard/RunCard';

function Dashboard() {
  return (
    <div>
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-navy">Dashboard</h1>
        <p className="text-neutral-gray mt-1">
          Track your daily progress and stay on top of your goals
        </p>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NutritionCard />
        <WorkoutCard />
        <RunCard />
      </div>
    </div>
  );
}

export default Dashboard;
