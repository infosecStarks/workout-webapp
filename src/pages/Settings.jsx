import { useState } from 'react';
import useAppStore from '../stores/useAppStore';

function Settings() {
  const user = useAppStore((state) => state.user);
  const nutritionTargets = useAppStore((state) => state.nutritionTargets);
  const setUser = useAppStore((state) => state.setUser);

  const [formData, setFormData] = useState({
    name: user.name,
    age: user.age,
    weight: user.weight,
    height: user.height,
    goalWeight: user.goalWeight,
  });

  const [targets, setTargets] = useState({
    calories: nutritionTargets.calories,
    protein: nutritionTargets.protein,
    carbs: nutritionTargets.carbs,
    fat: nutritionTargets.fat,
  });

  const handleSave = () => {
    setUser({
      ...user,
      ...formData,
    });
    alert('Settings saved successfully!');
  };

  const handleExportCSV = () => {
    alert('CSV export feature would download your data here');
  };

  const handleExportPDF = () => {
    alert('PDF export feature would generate a report here');
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-navy">Settings</h1>
        <p className="text-neutral-gray mt-1">Manage your profile and preferences</p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Age
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Current Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Height (cm)
            </label>
            <input
              type="number"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Goal Weight (kg)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.goalWeight}
              onChange={(e) => setFormData({ ...formData, goalWeight: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Nutrition Targets */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Nutrition Targets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Daily Calories
            </label>
            <input
              type="number"
              value={targets.calories}
              onChange={(e) => setTargets({ ...targets, calories: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Protein (g/day)
            </label>
            <input
              type="number"
              value={targets.protein}
              onChange={(e) => setTargets({ ...targets, protein: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Carbs (g/day)
            </label>
            <input
              type="number"
              value={targets.carbs}
              onChange={(e) => setTargets({ ...targets, carbs: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-primary-navy mb-2">
              Fat (g/day)
            </label>
            <input
              type="number"
              value={targets.fat}
              onChange={(e) => setTargets({ ...targets, fat: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-navy focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Run Tracking Preferences */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Run Tracking</h2>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="radio"
              name="tracking"
              value="gps"
              defaultChecked
              className="w-4 h-4 text-accent-navy focus:ring-accent-navy"
            />
            <span className="text-primary-navy">Use GPS (phone location)</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="radio"
              name="tracking"
              value="manual"
              className="w-4 h-4 text-accent-navy focus:ring-accent-navy"
            />
            <span className="text-primary-navy">Use manual entry</span>
          </label>
          <label className="flex items-center space-x-3 mt-4">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 text-accent-navy rounded focus:ring-accent-navy"
            />
            <span className="text-primary-navy">Estimate calories burned</span>
          </label>
        </div>
      </div>

      {/* Data Export */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-primary-navy mb-4">Data Export</h2>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <button
            onClick={handleExportCSV}
            className="flex-1 bg-accent-navy text-white py-3 px-4 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
          >
            Export as CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="flex-1 bg-accent-navy text-white py-3 px-4 rounded-lg hover:bg-secondary-navy transition-colors font-medium"
          >
            Export as PDF
          </button>
          <button
            onClick={handleClearData}
            className="flex-1 bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Clear All Data
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="bg-success-green text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;
