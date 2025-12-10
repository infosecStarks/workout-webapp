import { useState } from 'react';
import useAppStore from '../stores/useAppStore';
import { getAllMealOptions } from '../utils/mealPlan';

function Nutrition() {
  const today = new Date().toISOString().split('T')[0];
  const nutritionTargets = useAppStore((state) => state.nutritionTargets);
  const nutritionLogs = useAppStore((state) => state.nutritionLogs);
  const addMealToLog = useAppStore((state) => state.addMealToLog);
  const deleteMealFromLog = useAppStore((state) => state.deleteMealFromLog);
  const calculateDailyTotals = useAppStore((state) => state.calculateDailyTotals);

  const [showAddMeal, setShowAddMeal] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState('breakfast');

  const todayLog = nutritionLogs.find((log) => log.date === today);
  const meals = todayLog?.meals || [];
  const totals = meals.length > 0 ? calculateDailyTotals(meals) : { calories: 0, protein: 0, carbs: 0, fat: 0 };

  const mealOptions = getAllMealOptions();

  const handleAddMeal = (mealOption) => {
    const newMeal = {
      id: `meal-${Date.now()}`,
      mealType: selectedMealType,
      foods: mealOption.foods,
      timestamp: new Date().toISOString(),
      notes: '',
    };
    addMealToLog(today, newMeal);
    setShowAddMeal(false);
  };

  const handleDeleteMeal = (mealId) => {
    if (confirm('Are you sure you want to delete this meal?')) {
      deleteMealFromLog(today, mealId);
    }
  };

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
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-primary-navy">{label}:</span>
          <span className="text-sm font-mono font-semibold text-primary-navy">
            {Math.round(current)} / {target}{label === 'Calories' ? ' cal' : 'g'}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full ${color} transition-all duration-300`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-navy">Nutrition</h1>
        <p className="text-neutral-gray mt-1">Track your daily meals and macros</p>
      </div>

      {/* Daily Targets */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Daily Targets</h2>
        <div className="space-y-4">
          <ProgressBar current={totals.calories} target={nutritionTargets.calories} label="Calories" />
          <ProgressBar current={totals.protein} target={nutritionTargets.protein} label="Protein" />
          <ProgressBar current={totals.carbs} target={nutritionTargets.carbs} label="Carbs" />
          <ProgressBar current={totals.fat} target={nutritionTargets.fat} label="Fat" />
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-lg font-semibold text-primary-navy">
            Remaining Calories:{' '}
            <span className="font-mono">
              {Math.max(nutritionTargets.calories - totals.calories, 0)}
            </span>
          </p>
        </div>
      </div>

      {/* Meals */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Today's Meals</h2>

        {meals.length === 0 ? (
          <p className="text-neutral-gray text-center py-8">
            No meals logged yet. Click "Add Meal" to get started!
          </p>
        ) : (
          <div className="space-y-4">
            {meals.map((meal) => {
              const mealTotals = meal.foods.reduce(
                (acc, food) => ({
                  calories: acc.calories + food.calories,
                  protein: acc.protein + food.protein,
                  carbs: acc.carbs + food.carbs,
                  fat: acc.fat + food.fat,
                }),
                { calories: 0, protein: 0, carbs: 0, fat: 0 }
              );

              return (
                <div
                  key={meal.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-primary-navy capitalize">
                        {meal.mealType}
                      </h3>
                      <p className="text-xs text-neutral-gray">
                        {new Date(meal.timestamp).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteMeal(meal.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>

                  <div className="space-y-1 mb-3">
                    {meal.foods.map((food, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-neutral-gray">{food.name}</span>
                        <span className="font-mono text-primary-navy">
                          {food.calories} cal
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-gray-300">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-primary-navy">Subtotal:</span>
                      <div className="font-mono text-sm text-primary-navy">
                        {mealTotals.calories} cal | P: {Math.round(mealTotals.protein)}g | C:{' '}
                        {Math.round(mealTotals.carbs)}g | F: {Math.round(mealTotals.fat)}g
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={() => setShowAddMeal(true)}
          className="mt-4 w-full bg-accent-navy text-white py-3 px-4 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
        >
          + Add Meal
        </button>
      </div>

      {/* Add Meal Modal */}
      {showAddMeal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-primary-navy">Add Meal</h2>
                <button
                  onClick={() => setShowAddMeal(false)}
                  className="text-neutral-gray hover:text-primary-navy"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Meal Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-primary-navy mb-2">
                  Meal Type:
                </label>
                <div className="flex space-x-2">
                  {['breakfast', 'lunch', 'dinner', 'snack'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedMealType(type)}
                      className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                        selectedMealType === type
                          ? 'bg-accent-navy text-white'
                          : 'bg-gray-200 text-neutral-gray hover:bg-gray-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Meal Options */}
              <div>
                <h3 className="text-lg font-semibold text-primary-navy mb-3">
                  {selectedMealType.charAt(0).toUpperCase() + selectedMealType.slice(1)} Options
                </h3>
                <div className="space-y-3">
                  {mealOptions[selectedMealType]?.map((option) => (
                    <div
                      key={option.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-accent-navy cursor-pointer transition-colors"
                      onClick={() => handleAddMeal(option)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-primary-navy">{option.name}</h4>
                        <span className="font-mono font-semibold text-accent-navy">
                          {option.totalCalories} cal
                        </span>
                      </div>
                      <div className="text-sm text-neutral-gray space-y-1">
                        {option.foods.map((food, idx) => (
                          <div key={idx}>• {food.name} ({food.portion})</div>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t border-gray-200 text-xs font-mono text-neutral-gray">
                        P: {option.totalProtein}g | C: {option.totalCarbs}g | F:{' '}
                        {option.totalFat}g
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Nutrition;
