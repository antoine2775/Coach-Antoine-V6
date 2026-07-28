import { getWorkoutHistory } from "./historyService";

function startOfDay(value) {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
}

function formatDayKey(value) {
  const date = startOfDay(value);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function startOfWeek(value = new Date()) {
  const date = startOfDay(value);
  const day = date.getDay() || 7;
  date.setDate(date.getDate() - day + 1);
  return date;
}

function addDays(value, amount) {
  const date = new Date(value);
  date.setDate(date.getDate() + amount);
  return date;
}

function getIsoWeekKey(value) {
  const date = startOfDay(value);
  const thursday = new Date(date);
  thursday.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7));
  const firstThursday = new Date(thursday.getFullYear(), 0, 4);
  const week =
    1 +
    Math.round(
      ((thursday - firstThursday) / 86400000 -
        3 +
        ((firstThursday.getDay() + 6) % 7)) /
        7
    );
  return `${thursday.getFullYear()}-S${String(week).padStart(2, "0")}`;
}

function normalizedHistory() {
  return getWorkoutHistory()
    .filter((entry) => entry?.completed)
    .map((entry) => ({
      ...entry,
      date: new Date(entry.completedAt),
      minutes:
        Number(entry.minutes) ||
        Math.max(1, Math.round(Number(entry.durationSeconds || 0) / 60)),
      calories: Number(entry.calories) || 0,
      exercises: Number(entry.exercises) || 0,
    }))
    .filter((entry) => !Number.isNaN(entry.date.getTime()))
    .sort((a, b) => b.date - a.date);
}

export function getGlobalStats() {
  const history = normalizedHistory();
  const totalSessions = history.length;
  const totalMinutes = history.reduce((sum, entry) => sum + entry.minutes, 0);
  const totalCalories = history.reduce((sum, entry) => sum + entry.calories, 0);
  const totalExercises = history.reduce((sum, entry) => sum + entry.exercises, 0);

  return {
    totalSessions,
    totalMinutes,
    totalCalories,
    totalExercises,
    averageMinutes: totalSessions ? Math.round(totalMinutes / totalSessions) : 0,
  };
}

export function getCurrentWeekStats(goal = 5) {
  const history = normalizedHistory();
  const monday = startOfWeek();
  const nextMonday = addDays(monday, 7);
  const weekEntries = history.filter(
    (entry) => entry.date >= monday && entry.date < nextMonday
  );
  const sessions = weekEntries.length;

  return {
    goal,
    sessions,
    remaining: Math.max(0, goal - sessions),
    progress: Math.min(100, Math.round((sessions / goal) * 100)),
    minutes: weekEntries.reduce((sum, entry) => sum + entry.minutes, 0),
    calories: weekEntries.reduce((sum, entry) => sum + entry.calories, 0),
  };
}

export function getWeeklyChartData(numberOfWeeks = 8) {
  const history = normalizedHistory();
  const currentMonday = startOfWeek();

  return Array.from({ length: numberOfWeeks }, (_, index) => {
    const reverseIndex = numberOfWeeks - 1 - index;
    const weekStart = addDays(currentMonday, reverseIndex * -7);
    const weekEnd = addDays(weekStart, 7);
    const entries = history.filter(
      (entry) => entry.date >= weekStart && entry.date < weekEnd
    );

    return {
      week: weekStart.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
      }),
      séances: entries.length,
      minutes: entries.reduce((sum, entry) => sum + entry.minutes, 0),
      calories: entries.reduce((sum, entry) => sum + entry.calories, 0),
    };
  });
}

export function getCalendarData(referenceDate = new Date()) {
  const history = normalizedHistory();
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const sessionsByDay = new Map();

  history.forEach((entry) => {
    const key = formatDayKey(entry.date);
    const existing = sessionsByDay.get(key) || {
      count: 0,
      minutes: 0,
      calories: 0,
    };
    existing.count += 1;
    existing.minutes += entry.minutes;
    existing.calories += entry.calories;
    sessionsByDay.set(key, existing);
  });

  const leadingEmptyDays = (firstDay.getDay() + 6) % 7;
  const cells = Array.from({ length: leadingEmptyDays }, () => null);

  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    const date = new Date(year, month, day);
    const key = formatDayKey(date);
    cells.push({
      date,
      day,
      key,
      ...(sessionsByDay.get(key) || { count: 0, minutes: 0, calories: 0 }),
    });
  }

  while (cells.length % 7 !== 0) cells.push(null);

  return {
    title: referenceDate.toLocaleDateString("fr-FR", {
      month: "long",
      year: "numeric",
    }),
    cells,
  };
}

export function getCurrentStreak() {
  const history = normalizedHistory();
  const activeDays = new Set(history.map((entry) => formatDayKey(entry.date)));
  let cursor = startOfDay(new Date());

  if (!activeDays.has(formatDayKey(cursor))) {
    cursor = addDays(cursor, -1);
  }

  let streak = 0;
  while (activeDays.has(formatDayKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function getBestWeek() {
  const history = normalizedHistory();
  const weeks = new Map();

  history.forEach((entry) => {
    const key = getIsoWeekKey(entry.date);
    const value = weeks.get(key) || 0;
    weeks.set(key, value + 1);
  });

  return Math.max(0, ...weeks.values());
}

export function getAchievements() {
  const global = getGlobalStats();
  const streak = getCurrentStreak();

  return [
    {
      id: "first",
      icon: "🥉",
      title: "Première séance",
      description: "Terminer une première séance guidée.",
      unlocked: global.totalSessions >= 1,
      progress: Math.min(100, global.totalSessions * 100),
    },
    {
      id: "five",
      icon: "🥈",
      title: "5 séances",
      description: "Installer une première régularité.",
      unlocked: global.totalSessions >= 5,
      progress: Math.min(100, Math.round((global.totalSessions / 5) * 100)),
    },
    {
      id: "ten",
      icon: "🥇",
      title: "10 séances",
      description: "Atteindre dix entraînements terminés.",
      unlocked: global.totalSessions >= 10,
      progress: Math.min(100, Math.round((global.totalSessions / 10) * 100)),
    },
    {
      id: "twenty-five",
      icon: "🔥",
      title: "25 séances",
      description: "Faire de l'entraînement une habitude.",
      unlocked: global.totalSessions >= 25,
      progress: Math.min(100, Math.round((global.totalSessions / 25) * 100)),
    },
    {
      id: "streak",
      icon: "💪",
      title: "3 jours réguliers",
      description: "Réaliser une séance trois jours de suite.",
      unlocked: streak >= 3,
      progress: Math.min(100, Math.round((streak / 3) * 100)),
    },
    {
      id: "hundred",
      icon: "🏆",
      title: "100 séances",
      description: "Atteindre le grand cap des cent séances.",
      unlocked: global.totalSessions >= 100,
      progress: Math.min(100, global.totalSessions),
    },
  ];
}

export function addDemoHistory() {
  const key = "coach-antoine-workout-history";
  const existing = getWorkoutHistory();
  if (existing.length) return false;

  const today = startOfDay(new Date());
  const demoOffsets = [0, -2, -5, -8, -11, -15, -18, -23];
  const demo = demoOffsets.map((offset, index) => {
    const date = addDays(today, offset);
    date.setHours(10 + (index % 3), 15, 0, 0);
    const minutes = 10 + (index % 4) * 3;
    return {
      id: `demo-${index}`,
      completedAt: date.toISOString(),
      workoutId: "demo",
      title: "Séance Coach Antoine",
      durationSeconds: minutes * 60,
      minutes,
      exercises: 7 + (index % 3),
      calories: Math.round(minutes * 5.2),
      completed: true,
    };
  });

  localStorage.setItem(key, JSON.stringify(demo));
  return true;
}
