import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import BottomNav from "./components/BottomNav";
import SplashScreen from "./components/SplashScreen";
import Home from "./pages/Home";
import Exercises from "./pages/Exercises";
import ExerciseDetail from "./pages/ExerciseDetail";
import Workout from "./pages/Workout";
import WorkoutSetup from "./pages/WorkoutSetup";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

export default function App() {
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setSplash(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <SplashScreen visible={splash} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exercises" element={<Exercises />} />
        <Route path="/exercises/:exerciseId" element={<ExerciseDetail />} />
        <Route path="/workout/setup" element={<WorkoutSetup />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/exercices" element={<Navigate to="/exercises" replace />} />
        <Route path="/exercices/:exerciseId" element={<ExerciseDetail />} />
        <Route path="/seance" element={<Navigate to="/workout/setup" replace />} />
        <Route path="/progres" element={<Navigate to="/progress" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BottomNav />
    </BrowserRouter>
  );
}
