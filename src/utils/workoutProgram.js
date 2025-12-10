// 12-Week Workout Program Data
export const workoutProgram = {
  'weeks-1-3': {
    name: 'Weeks 1-3',
    description: 'Foundation Phase',
    schedule: {
      monday: {
        mainRoutine: [
          {
            name: 'Push-Ups (Standard)',
            targetSets: 3,
            targetReps: '8-10',
            targetRest: 90,
            category: 'main',
          },
          {
            name: 'Bodyweight Squats',
            targetSets: 3,
            targetReps: '10-12',
            targetRest: 90,
            category: 'main',
          },
          {
            name: 'Crunches',
            targetSets: 3,
            targetReps: '15-20',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Planks',
            targetSets: 3,
            targetReps: '30-45 sec',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Mountain Climbers',
            targetSets: 3,
            targetReps: '20-30',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Russian Twists',
            targetSets: 3,
            targetReps: '20-30',
            targetRest: 60,
            category: 'main',
          },
        ],
        abFinisher: [
          {
            name: 'Dead Bug',
            targetSets: 2,
            targetReps: '10-15',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Bicycle Crunches',
            targetSets: 2,
            targetReps: '20-30',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Plank Hold',
            targetSets: 2,
            targetReps: '30-60 sec',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Leg Raises',
            targetSets: 2,
            targetReps: '10-15',
            targetRest: 45,
            category: 'finisher',
          },
        ],
      },
      wednesday: {
        mainRoutine: [
          {
            name: 'Push-Ups (Standard)',
            targetSets: 3,
            targetReps: '8-10',
            targetRest: 90,
            category: 'main',
          },
          {
            name: 'Bodyweight Squats',
            targetSets: 3,
            targetReps: '10-12',
            targetRest: 90,
            category: 'main',
          },
          {
            name: 'Crunches',
            targetSets: 3,
            targetReps: '15-20',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Planks',
            targetSets: 3,
            targetReps: '30-45 sec',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Mountain Climbers',
            targetSets: 3,
            targetReps: '20-30',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Russian Twists',
            targetSets: 3,
            targetReps: '20-30',
            targetRest: 60,
            category: 'main',
          },
        ],
        abFinisher: [
          {
            name: 'Dead Bug',
            targetSets: 2,
            targetReps: '10-15',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Bicycle Crunches',
            targetSets: 2,
            targetReps: '20-30',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Plank Hold',
            targetSets: 2,
            targetReps: '30-60 sec',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Leg Raises',
            targetSets: 2,
            targetReps: '10-15',
            targetRest: 45,
            category: 'finisher',
          },
        ],
      },
      friday: {
        mainRoutine: [
          {
            name: 'Push-Ups (Standard)',
            targetSets: 3,
            targetReps: '8-10',
            targetRest: 90,
            category: 'main',
          },
          {
            name: 'Bodyweight Squats',
            targetSets: 3,
            targetReps: '10-12',
            targetRest: 90,
            category: 'main',
          },
          {
            name: 'Crunches',
            targetSets: 3,
            targetReps: '15-20',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Planks',
            targetSets: 3,
            targetReps: '30-45 sec',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Mountain Climbers',
            targetSets: 3,
            targetReps: '20-30',
            targetRest: 60,
            category: 'main',
          },
          {
            name: 'Russian Twists',
            targetSets: 3,
            targetReps: '20-30',
            targetRest: 60,
            category: 'main',
          },
        ],
        abFinisher: [
          {
            name: 'Dead Bug',
            targetSets: 2,
            targetReps: '10-15',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Bicycle Crunches',
            targetSets: 2,
            targetReps: '20-30',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Plank Hold',
            targetSets: 2,
            targetReps: '30-60 sec',
            targetRest: 45,
            category: 'finisher',
          },
          {
            name: 'Leg Raises',
            targetSets: 2,
            targetReps: '10-15',
            targetRest: 45,
            category: 'finisher',
          },
        ],
      },
    },
  },
  // More phases can be added here
};

export const runProgram = {
  week1: [
    { day: 'tuesday', type: 'easy', duration: '25-30 min', distance: '~3km', description: 'Easy conversational pace' },
    { day: 'thursday', type: 'optional', duration: '15-20 min', distance: '~2km', description: 'Light recovery run' },
    { day: 'saturday', type: 'long', duration: '35-40 min', distance: '~4km', description: 'Long slow distance' },
  ],
  week2: [
    { day: 'tuesday', type: 'easy', duration: '25-30 min', distance: '~3km', description: 'Easy conversational pace' },
    { day: 'thursday', type: 'optional', duration: '15-20 min', distance: '~2km', description: 'Light recovery run' },
    { day: 'saturday', type: 'long', duration: '35-40 min', distance: '~4.5km', description: 'Long slow distance' },
  ],
  // More weeks can be added
};

export const getDayOfWeek = () => {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[new Date().getDay()];
};

export const getTodayWorkout = () => {
  const day = getDayOfWeek();
  const phase = 'weeks-1-3';

  if (workoutProgram[phase]?.schedule[day]) {
    return {
      day,
      phase,
      ...workoutProgram[phase].schedule[day],
    };
  }

  return null;
};

export const getTodayRun = () => {
  const day = getDayOfWeek();
  // For now, return week 1 run schedule
  const weekRuns = runProgram.week1;
  return weekRuns.find(run => run.day === day) || null;
};
