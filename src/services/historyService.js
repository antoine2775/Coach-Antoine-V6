const STORAGE_KEY = "coach-antoine-workout-history";

export function getWorkoutHistory() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

export function saveWorkoutResult(result) {
  const history = getWorkoutHistory();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    completedAt: new Date().toISOString(),
    ...result,
  };

  const updated = [entry, ...history].slice(0, 200);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return entry;
}

export function clearWorkoutHistory() {
  localStorage.removeItem(STORAGE_KEY);
}
