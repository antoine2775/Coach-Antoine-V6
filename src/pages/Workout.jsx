import { Navigate } from "react-router-dom";
import WorkoutPlayer from "../components/WorkoutPlayer";
import { getGeneratedWorkout } from "../services/sessionGenerator";

export default function Workout() {
  const workout = getGeneratedWorkout();
  if (!workout?.steps?.length) return <Navigate to="/workout/setup" replace />;
  return <WorkoutPlayer key={workout.id} workout={workout} />;
}
