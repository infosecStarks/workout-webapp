import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set, get) => ({
      // User Profile
      user: {
        id: 'user-1',
        name: 'Fitness User',
        age: 22,
        weight: 70.5,
        height: 175,
        goalWeight: 65,
        createdAt: new Date().toISOString(),
      },

      // Nutrition Targets
      nutritionTargets: {
        calories: 1850,
        protein: 130,
        carbs: 220,
        fat: 55,
      },

      // Nutrition Logs (daily meal logs)
      nutritionLogs: [],

      // Workout Logs
      workoutLogs: [],

      // Run Logs
      runLogs: [],

      // Progress Stats (weight tracking)
      progressStats: [],

      // Current Phase
      currentPhase: '1-3',

      // Actions
      setUser: (user) => set({ user }),

      addNutritionLog: (log) =>
        set((state) => ({
          nutritionLogs: [...state.nutritionLogs, log],
        })),

      updateNutritionLog: (id, updates) =>
        set((state) => ({
          nutritionLogs: state.nutritionLogs.map((log) =>
            log.id === id ? { ...log, ...updates } : log
          ),
        })),

      deleteNutritionLog: (id) =>
        set((state) => ({
          nutritionLogs: state.nutritionLogs.filter((log) => log.id !== id),
        })),

      addMealToLog: (date, meal) =>
        set((state) => {
          const existingLog = state.nutritionLogs.find(
            (log) => log.date === date
          );

          if (existingLog) {
            return {
              nutritionLogs: state.nutritionLogs.map((log) =>
                log.id === existingLog.id
                  ? {
                      ...log,
                      meals: [...log.meals, meal],
                    }
                  : log
              ),
            };
          } else {
            return {
              nutritionLogs: [
                ...state.nutritionLogs,
                {
                  id: `nutrition-${Date.now()}`,
                  userId: state.user.id,
                  date: date,
                  meals: [meal],
                  dailyTotals: {
                    calories: 0,
                    protein: 0,
                    carbs: 0,
                    fat: 0,
                  },
                },
              ],
            };
          }
        }),

      deleteMealFromLog: (date, mealId) =>
        set((state) => ({
          nutritionLogs: state.nutritionLogs.map((log) =>
            log.date === date
              ? {
                  ...log,
                  meals: log.meals.filter((meal) => meal.id !== mealId),
                }
              : log
          ),
        })),

      addWorkoutLog: (log) =>
        set((state) => ({
          workoutLogs: [...state.workoutLogs, log],
        })),

      updateWorkoutLog: (id, updates) =>
        set((state) => ({
          workoutLogs: state.workoutLogs.map((log) =>
            log.id === id ? { ...log, ...updates } : log
          ),
        })),

      deleteWorkoutLog: (id) =>
        set((state) => ({
          workoutLogs: state.workoutLogs.filter((log) => log.id !== id),
        })),

      addRunLog: (log) =>
        set((state) => ({
          runLogs: [...state.runLogs, log],
        })),

      updateRunLog: (id, updates) =>
        set((state) => ({
          runLogs: state.runLogs.map((log) =>
            log.id === id ? { ...log, ...updates } : log
          ),
        })),

      deleteRunLog: (id) =>
        set((state) => ({
          runLogs: state.runLogs.filter((log) => log.id !== id),
        })),

      addProgressStat: (stat) =>
        set((state) => ({
          progressStats: [...state.progressStats, stat],
        })),

      updateProgressStat: (id, updates) =>
        set((state) => ({
          progressStats: state.progressStats.map((stat) =>
            stat.id === id ? { ...stat, ...updates } : stat
          ),
        })),

      // Helper to get today's nutrition log
      getTodayNutritionLog: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        return state.nutritionLogs.find((log) => log.date === today);
      },

      // Helper to get today's workout
      getTodayWorkout: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        return state.workoutLogs.find((log) => log.date === today);
      },

      // Helper to get today's run
      getTodayRun: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        return state.runLogs.find((log) => log.date === today);
      },

      // Calculate daily totals for a nutrition log
      calculateDailyTotals: (meals) => {
        return meals.reduce(
          (totals, meal) => {
            meal.foods.forEach((food) => {
              totals.calories += food.calories;
              totals.protein += food.protein;
              totals.carbs += food.carbs;
              totals.fat += food.fat;
            });
            return totals;
          },
          { calories: 0, protein: 0, carbs: 0, fat: 0 }
        );
      },
    }),
    {
      name: 'fitness-tracker-storage',
    }
  )
);

export default useAppStore;
