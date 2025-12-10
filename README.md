# Fitness Tracker Dashboard

A comprehensive personal fitness tracking dashboard designed for a 12-week fat loss program. Built with React, Tailwind CSS, and modern web technologies.

![Fitness Tracker](https://img.shields.io/badge/React-18.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

### 🏋️ Workout Tracking
- Pre-loaded 12-week workout program with exercises, sets, reps, and rest periods
- Log each workout session with detailed set/rep tracking
- Mark exercises as complete with real-time progress
- Add notes for each exercise and overall workout feedback
- Rate how you felt after each session

### 🍽️ Nutrition Planning
- Track daily meals with detailed macro breakdown (calories, protein, carbs, fat)
- Visual progress bars showing macro targets vs. actual intake
- Pre-loaded meal plan with breakfast, lunch, dinner, and snack options
- Easy meal selection from predefined healthy options
- Real-time calorie and macro calculations
- Remaining calories display

### 🏃 Run Tracking
- GPS-based run tracking with map visualization (Leaflet integration)
- Real-time stats: distance, time, pace, calories burned
- Run history with detailed metrics for each session
- Support for different run types (easy, tempo, intervals, long)
- Route visualization for completed runs

### 📈 Progress Monitoring
- Weight tracking with trend line charts
- Workout completion rate visualization
- Weekly run distance tracking
- Body composition tracking (weight loss progress)
- Interactive charts powered by Recharts

### ⚙️ Settings & Customization
- User profile management (age, weight, height, goals)
- Customizable nutrition targets (calories, macros)
- Data export options (CSV, PDF)
- Clear all data functionality

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling with custom navy blue theme
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management with localStorage persistence
- **Recharts** - Data visualization and charts
- **Leaflet** - Interactive maps for run tracking
- **date-fns** - Date manipulation and formatting

## Color Palette

The app features a professional navy blue theme:

- Primary Navy: `#0F172A` (dark navy - sidebar, headers)
- Secondary Navy: `#1E3A8A` (medium navy - cards, highlights)
- Accent Navy: `#3B82F6` (bright blue - buttons, active states)
- Light Navy: `#E0E7FF` (very light - backgrounds, borders)
- Success Green: `#10B981` (completed items, goals hit)
- Warning Orange: `#F59E0B` (missed goals, over calories)
- Neutral Gray: `#6B7280` (secondary text, disabled states)

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd workout-webapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Project Structure

```
workout-webapp/
├── src/
│   ├── components/          # React components
│   │   ├── layout/          # Layout components (Sidebar, Header)
│   │   ├── dashboard/       # Dashboard cards (Nutrition, Workout, Run)
│   │   ├── workouts/        # Workout-specific components
│   │   ├── nutrition/       # Nutrition-specific components
│   │   ├── runs/            # Run tracking components
│   │   ├── progress/        # Progress charts and stats
│   │   └── common/          # Shared/reusable components
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx    # Home/dashboard page
│   │   ├── Workouts.jsx     # Workout tracking page
│   │   ├── Nutrition.jsx    # Nutrition planning page
│   │   ├── Runs.jsx         # Run tracking page
│   │   ├── Progress.jsx     # Progress monitoring page
│   │   └── Settings.jsx     # Settings/preferences page
│   ├── stores/              # Zustand state management
│   │   └── useAppStore.js   # Main app store
│   ├── utils/               # Utility functions and constants
│   │   ├── workoutProgram.js # 12-week workout program data
│   │   ├── mealPlan.js      # Meal plan options
│   │   └── sampleData.js    # Sample data initializer
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles (Tailwind)
├── public/                  # Static assets
├── index.html               # HTML template
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies and scripts
```

## Usage Guide

### Dashboard
The dashboard provides a quick overview of:
- Today's nutrition progress (calories and macros)
- Today's workout status (if scheduled)
- Today's run plan (if scheduled)

### Workouts
1. Navigate to the Workouts page
2. View today's workout exercises
3. Log each set by entering reps and marking as complete
4. Add notes for any exercise
5. Rate how you felt overall
6. Save the workout

### Nutrition
1. Navigate to the Nutrition page
2. View your daily macro targets with progress bars
3. Click "Add Meal" to select from pre-loaded meal options
4. Choose meal type (breakfast, lunch, dinner, snack)
5. Select a meal option from the list
6. Watch your macros update in real-time

### Runs
1. Navigate to the Runs page
2. Click "Start Run" to begin tracking
3. The map will show your route in real-time
4. View live stats (distance, time, pace, calories)
5. Click "Stop & Save" to finish and save the run
6. View your run history with detailed metrics

### Progress
View your fitness journey with:
- Weight loss trend chart
- Workout completion rate
- Weekly run distance
- Key metrics and milestones

### Settings
Customize your experience:
- Update profile information
- Adjust nutrition targets
- Configure run tracking preferences
- Export data or clear all data

## Data Persistence

All data is automatically saved to browser localStorage using Zustand's persist middleware. Your workouts, nutrition logs, runs, and progress stats are preserved between sessions.

## Sample Data

The app includes sample data for demonstration purposes. On first load, you'll see:
- 3 progress stat entries (weight tracking)
- 1 completed workout
- 2 completed runs
- 1 day of nutrition logs

You can clear this data anytime from the Settings page.

## Responsive Design

The app is fully responsive and works seamlessly on:
- **Desktop** (1200px+): Full sidebar, 3-column layout
- **Tablet** (768px-1199px): Collapsible sidebar, 2-column layout
- **Mobile** (<768px): Hamburger menu, single column layout, touch-optimized

## Future Enhancements

Potential features for future versions:
- Real GPS tracking integration
- Heart rate monitor integration
- Photo progress tracking
- Social sharing capabilities
- Workout plan customization
- Meal database expansion
- Multi-user support
- Cloud sync
- Mobile app (React Native)
- Push notifications

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Design inspired by modern fitness tracking apps
- Built with love for fitness enthusiasts
- Created as a comprehensive personal training companion

---

**Built with ❤️ using React + Vite + Tailwind CSS**
