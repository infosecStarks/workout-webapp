import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Nutrition from './pages/Nutrition';
import Runs from './pages/Runs';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import useAppStore from './stores/useAppStore';
import { initializeSampleData } from './utils/sampleData';

function App() {
  const progressStats = useAppStore((state) => state.progressStats);

  // Initialize sample data on first load (if no data exists)
  useEffect(() => {
    if (progressStats.length === 0) {
      initializeSampleData(useAppStore);
    }
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/runs" element={<Runs />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
