// Sample data for demonstration purposes
export const initializeSampleData = (store) => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const twoDaysAgo = new Date(today);
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  const threeDaysAgo = new Date(today);
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

  // Add sample progress stats (weight tracking)
  const progressStats = [
    {
      id: 'progress-1',
      userId: 'user-1',
      date: threeDaysAgo.toISOString().split('T')[0],
      weight: 71.2,
      bodyFatPercent: 21,
      notes: 'Feeling good!',
    },
    {
      id: 'progress-2',
      userId: 'user-1',
      date: yesterday.toISOString().split('T')[0],
      weight: 70.8,
      bodyFatPercent: 20.5,
      notes: 'Making progress',
    },
    {
      id: 'progress-3',
      userId: 'user-1',
      date: today.toISOString().split('T')[0],
      weight: 70.5,
      bodyFatPercent: 20,
      notes: 'On track!',
    },
  ];

  progressStats.forEach((stat) => {
    store.getState().addProgressStat(stat);
  });

  // Add sample workout logs
  const sampleWorkout = {
    id: 'workout-' + yesterday.getTime(),
    userId: 'user-1',
    date: yesterday.toISOString().split('T')[0],
    phase: '1-3',
    day: 'monday',
    exercises: [
      {
        name: 'Push-Ups (Standard)',
        targetSets: 3,
        targetReps: '8-10',
        targetRest: 90,
        completedSets: [
          { setNumber: 1, reps: 10, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 9, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 3, reps: 8, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: 'Felt strong today',
      },
      {
        name: 'Bodyweight Squats',
        targetSets: 3,
        targetReps: '10-12',
        targetRest: 90,
        completedSets: [
          { setNumber: 1, reps: 12, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 12, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 3, reps: 11, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Crunches',
        targetSets: 3,
        targetReps: '15-20',
        targetRest: 60,
        completedSets: [
          { setNumber: 1, reps: 20, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 18, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 3, reps: 17, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Planks',
        targetSets: 3,
        targetReps: '30-45 sec',
        targetRest: 60,
        completedSets: [
          { setNumber: 1, reps: 45, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 40, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 3, reps: 38, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Mountain Climbers',
        targetSets: 3,
        targetReps: '20-30',
        targetRest: 60,
        completedSets: [
          { setNumber: 1, reps: 28, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 26, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 3, reps: 24, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Russian Twists',
        targetSets: 3,
        targetReps: '20-30',
        targetRest: 60,
        completedSets: [
          { setNumber: 1, reps: 30, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 28, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 3, reps: 26, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Dead Bug',
        targetSets: 2,
        targetReps: '10-15',
        targetRest: 45,
        completedSets: [
          { setNumber: 1, reps: 14, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 12, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Bicycle Crunches',
        targetSets: 2,
        targetReps: '20-30',
        targetRest: 45,
        completedSets: [
          { setNumber: 1, reps: 28, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 25, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Plank Hold',
        targetSets: 2,
        targetReps: '30-60 sec',
        targetRest: 45,
        completedSets: [
          { setNumber: 1, reps: 55, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 48, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
      {
        name: 'Leg Raises',
        targetSets: 2,
        targetReps: '10-15',
        targetRest: 45,
        completedSets: [
          { setNumber: 1, reps: 13, completed: true, timestamp: new Date().toISOString() },
          { setNumber: 2, reps: 11, completed: true, timestamp: new Date().toISOString() },
        ],
        notes: '',
      },
    ],
    overallNotes: 'Great workout! Feeling pumped!',
    howYouFelt: 'great',
    duration: 45,
    timestamp: yesterday.toISOString(),
  };

  store.getState().addWorkoutLog(sampleWorkout);

  // Add sample run logs
  const sampleRun1 = {
    id: 'run-' + twoDaysAgo.getTime(),
    userId: 'user-1',
    date: twoDaysAgo.toISOString().split('T')[0],
    type: 'easy',
    startTime: new Date(twoDaysAgo.setHours(7, 30, 0)).toISOString(),
    endTime: new Date(twoDaysAgo.setHours(8, 0, 0)).toISOString(),
    duration: 1800, // 30 minutes in seconds
    distance: 3.2,
    avgPace: 9.375, // min/km
    route: [
      [40.7128, -74.0060],
      [40.7138, -74.0050],
      [40.7148, -74.0040],
      [40.7158, -74.0030],
    ],
    caloriesBurned: 208,
    avgHeartRate: 145,
    maxHeartRate: 162,
    notes: 'Easy morning run',
    completed: true,
  };

  const sampleRun2 = {
    id: 'run-' + threeDaysAgo.getTime(),
    userId: 'user-1',
    date: threeDaysAgo.toISOString().split('T')[0],
    type: 'tempo',
    startTime: new Date(threeDaysAgo.setHours(6, 45, 0)).toISOString(),
    endTime: new Date(threeDaysAgo.setHours(7, 10, 0)).toISOString(),
    duration: 1500, // 25 minutes in seconds
    distance: 2.8,
    avgPace: 8.93, // min/km
    route: [
      [40.7128, -74.0060],
      [40.7135, -74.0055],
      [40.7145, -74.0048],
      [40.7155, -74.0038],
    ],
    caloriesBurned: 182,
    avgHeartRate: 158,
    maxHeartRate: 175,
    notes: 'Good tempo run',
    completed: true,
  };

  store.getState().addRunLog(sampleRun1);
  store.getState().addRunLog(sampleRun2);

  // Add sample nutrition log for yesterday
  const yesterdayNutrition = {
    id: 'nutrition-' + yesterday.getTime(),
    userId: 'user-1',
    date: yesterday.toISOString().split('T')[0],
    meals: [
      {
        id: 'meal-1',
        mealType: 'breakfast',
        foods: [
          { name: '3 Eggs', portion: '3 large', calories: 210, protein: 18, carbs: 2, fat: 15 },
          { name: '50g Oats', portion: '50g', calories: 180, protein: 6, carbs: 32, fat: 3 },
          { name: '1 tbsp Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
        ],
        timestamp: new Date(yesterday.setHours(7, 30, 0)).toISOString(),
        notes: '',
      },
      {
        id: 'meal-2',
        mealType: 'snack',
        foods: [
          { name: 'Banana', portion: '1 medium', calories: 105, protein: 1, carbs: 27, fat: 0 },
          { name: 'Protein Shake', portion: '1 scoop', calories: 110, protein: 24, carbs: 3, fat: 1 },
        ],
        timestamp: new Date(yesterday.setHours(10, 15, 0)).toISOString(),
        notes: '',
      },
      {
        id: 'meal-3',
        mealType: 'lunch',
        foods: [
          { name: 'Chicken Breast', portion: '150g', calories: 250, protein: 45, carbs: 0, fat: 6 },
          { name: 'Brown Rice', portion: '100g cooked', calories: 150, protein: 3, carbs: 32, fat: 1 },
          { name: 'Vegetables', portion: '150g', calories: 50, protein: 2, carbs: 10, fat: 0 },
          { name: 'Olive Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
        ],
        timestamp: new Date(yesterday.setHours(13, 0, 0)).toISOString(),
        notes: '',
      },
      {
        id: 'meal-4',
        mealType: 'dinner',
        foods: [
          { name: 'White Fish', portion: '150g', calories: 150, protein: 32, carbs: 0, fat: 2 },
          { name: 'Quinoa', portion: '100g cooked', calories: 120, protein: 4, carbs: 21, fat: 2 },
          { name: 'Vegetables', portion: '150g', calories: 50, protein: 2, carbs: 10, fat: 0 },
          { name: 'Olive Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
        ],
        timestamp: new Date(yesterday.setHours(19, 30, 0)).toISOString(),
        notes: '',
      },
    ],
    dailyTotals: {
      calories: 1735,
      protein: 137,
      carbs: 137,
      fat: 72,
    },
  };

  store.getState().addNutritionLog(yesterdayNutrition);

  console.log('Sample data initialized successfully!');
};
