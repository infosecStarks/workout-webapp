// 7-Day Meal Plan Data
export const mealPlan = {
  breakfastOptions: [
    {
      id: 'b1',
      name: 'Eggs + Oats',
      foods: [
        { name: '3 Eggs', portion: '3 large', calories: 210, protein: 18, carbs: 2, fat: 15 },
        { name: '50g Oats', portion: '50g', calories: 180, protein: 6, carbs: 32, fat: 3 },
        { name: '1 tbsp Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
      ],
      totalCalories: 510,
      totalProtein: 24,
      totalCarbs: 34,
      totalFat: 32,
    },
    {
      id: 'b2',
      name: 'Oats + Milk',
      foods: [
        { name: '60g Oats', portion: '60g', calories: 220, protein: 7, carbs: 38, fat: 4 },
        { name: '200ml Milk', portion: '200ml', calories: 90, protein: 6, carbs: 10, fat: 2 },
      ],
      totalCalories: 310,
      totalProtein: 13,
      totalCarbs: 48,
      totalFat: 6,
    },
    {
      id: 'b3',
      name: 'Cottage Cheese Bowl',
      foods: [
        { name: 'Cottage Cheese', portion: '100g', calories: 150, protein: 20, carbs: 5, fat: 5 },
      ],
      totalCalories: 150,
      totalProtein: 20,
      totalCarbs: 5,
      totalFat: 5,
    },
  ],

  lunchOptions: [
    {
      id: 'l1',
      name: 'Chicken + Rice',
      foods: [
        { name: 'Chicken Breast', portion: '150g', calories: 250, protein: 45, carbs: 0, fat: 6 },
        { name: 'Brown Rice', portion: '100g cooked', calories: 150, protein: 3, carbs: 32, fat: 1 },
        { name: 'Vegetables', portion: '150g', calories: 50, protein: 2, carbs: 10, fat: 0 },
        { name: 'Olive Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
      ],
      totalCalories: 570,
      totalProtein: 50,
      totalCarbs: 42,
      totalFat: 21,
    },
    {
      id: 'l2',
      name: 'Turkey + Brown Rice',
      foods: [
        { name: 'Turkey Breast', portion: '150g', calories: 200, protein: 42, carbs: 0, fat: 2 },
        { name: 'Brown Rice', portion: '120g cooked', calories: 180, protein: 4, carbs: 38, fat: 1 },
        { name: 'Vegetables', portion: '150g', calories: 50, protein: 2, carbs: 10, fat: 0 },
        { name: 'Olive Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
      ],
      totalCalories: 550,
      totalProtein: 48,
      totalCarbs: 48,
      totalFat: 17,
    },
    {
      id: 'l3',
      name: 'Salmon + Sweet Potato',
      foods: [
        { name: 'Salmon', portion: '150g', calories: 280, protein: 35, carbs: 0, fat: 15 },
        { name: 'Sweet Potato', portion: '200g', calories: 180, protein: 4, carbs: 40, fat: 0 },
        { name: 'Vegetables', portion: '150g', calories: 50, protein: 2, carbs: 10, fat: 0 },
      ],
      totalCalories: 510,
      totalProtein: 41,
      totalCarbs: 50,
      totalFat: 15,
    },
  ],

  dinnerOptions: [
    {
      id: 'd1',
      name: 'Fish + Quinoa',
      foods: [
        { name: 'White Fish', portion: '150g', calories: 150, protein: 32, carbs: 0, fat: 2 },
        { name: 'Quinoa', portion: '100g cooked', calories: 120, protein: 4, carbs: 21, fat: 2 },
        { name: 'Vegetables', portion: '150g', calories: 50, protein: 2, carbs: 10, fat: 0 },
        { name: 'Olive Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
      ],
      totalCalories: 440,
      totalProtein: 38,
      totalCarbs: 31,
      totalFat: 18,
    },
    {
      id: 'd2',
      name: 'Chicken Stir Fry',
      foods: [
        { name: 'Chicken Breast', portion: '150g', calories: 250, protein: 45, carbs: 0, fat: 6 },
        { name: 'Mixed Vegetables', portion: '200g', calories: 80, protein: 3, carbs: 15, fat: 0 },
        { name: 'Brown Rice', portion: '80g cooked', calories: 120, protein: 2, carbs: 26, fat: 1 },
        { name: 'Sesame Oil', portion: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
      ],
      totalCalories: 570,
      totalProtein: 50,
      totalCarbs: 41,
      totalFat: 21,
    },
  ],

  snackOptions: [
    {
      id: 's1',
      name: 'Banana + Protein Shake',
      foods: [
        { name: 'Banana', portion: '1 medium', calories: 105, protein: 1, carbs: 27, fat: 0 },
        { name: 'Protein Shake', portion: '1 scoop', calories: 110, protein: 24, carbs: 3, fat: 1 },
      ],
      totalCalories: 215,
      totalProtein: 25,
      totalCarbs: 30,
      totalFat: 1,
    },
    {
      id: 's2',
      name: 'Greek Yogurt',
      foods: [
        { name: 'Greek Yogurt', portion: '150g', calories: 100, protein: 15, carbs: 6, fat: 0 },
      ],
      totalCalories: 100,
      totalProtein: 15,
      totalCarbs: 6,
      totalFat: 0,
    },
    {
      id: 's3',
      name: 'Almonds',
      foods: [
        { name: 'Almonds', portion: '30g', calories: 170, protein: 6, carbs: 6, fat: 15 },
      ],
      totalCalories: 170,
      totalProtein: 6,
      totalCarbs: 6,
      totalFat: 15,
    },
  ],
};

export const getAllMealOptions = () => {
  return {
    breakfast: mealPlan.breakfastOptions,
    lunch: mealPlan.lunchOptions,
    dinner: mealPlan.dinnerOptions,
    snack: mealPlan.snackOptions,
  };
};
