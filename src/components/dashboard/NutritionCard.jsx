import { useNavigate } from 'react-router-dom';
import useAppStore from '../../stores/useAppStore';

function NutritionCard() {
  const navigate = useNavigate();
  const nutritionTargets = useAppStore((state) => state.nutritionTargets);
  const nutritionLogs = useAppStore((state) => state.nutritionLogs);
  const calculateDailyTotals = useAppStore((state) => state.calculateDailyTotals);

  const today = new Date().toISOString().split('T')[0];
  const todayLog = nutritionLogs.find((log) => log.date === today);

  const totals = todayLog?.meals
    ? calculateDailyTotals(todayLog.meals)
    : { calories: 0, protein: 0, carbs: 0, fat: 0 };

  const getProgressColor = (current, target) => {
    const percent = (current / target) * 100;
    if (percent > 110) return 'bg-warning-orange';
    if (percent >= 90) return 'bg-success-green';
    return 'bg-accent-navy';
  };

  const ProgressBar = ({ current, target, label }) => {
    const percent = Math.min((current / target) * 100, 100);
    const color = getProgressColor(current, target);

    return (
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-neutral-gray">{label}:</span>
          <span className="font-mono font-semibold text-primary-navy">
            {Math.round(current)}g / {target}g
            {current >= target * 0.9 && current <= target * 1.1 && (
              <span className="text-success-green ml-1">✓</span>
            )}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${color} transition-all duration-300`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {/* Header */}
      <h2 className="text-xl font-bold text-primary-navy mb-4">
        Nutrition Today
      </h2>

      {/* Calories */}
      <div className="mb-6">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-3xl font-bold font-mono text-primary-navy">
            {Math.round(totals.calories)}
          </span>
          <span className="text-lg text-neutral-gray">
            / {nutritionTargets.calories} cal
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full ${getProgressColor(
              totals.calories,
              nutritionTargets.calories
            )} transition-all duration-300`}
            style={{
              width: `${Math.min(
                (totals.calories / nutritionTargets.calories) * 100,
                100
              )}%`,
            }}
          />
        </div>
      </div>

      {/* Macros */}
      <div className="space-y-3 mb-6">
        <ProgressBar
          current={totals.protein}
          target={nutritionTargets.protein}
          label="Protein"
        />
        <ProgressBar
          current={totals.carbs}
          target={nutritionTargets.carbs}
          label="Carbs"
        />
        <ProgressBar
          current={totals.fat}
          target={nutritionTargets.fat}
          label="Fat"
        />
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={() => navigate('/nutrition')}
          className="flex-1 bg-accent-navy text-white py-2 px-4 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
        >
          Add Meal
        </button>
        <button
          onClick={() => navigate('/nutrition')}
          className="flex-1 border border-accent-navy text-accent-navy py-2 px-4 rounded-lg hover:bg-light-navy transition-colors font-medium"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default NutritionCard;
