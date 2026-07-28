const PREFS_KEY = "coachAntoine.sessionPreferences.v637";
const SESSION_KEY = "coachAntoine.generatedWorkout.v637";

export const defaultSessionPreferences = {
  duration: 30,
  level: "Débutant",
  objective: "Perdre du ventre",
};

export const durationOptions = [10, 20, 30, 45, 60];
export const levelOptions = ["Débutant", "Intermédiaire", "Avancé"];
export const objectiveOptions = [
  "Perdre du ventre",
  "Se tonifier",
  "Renforcer le haut du corps",
  "Mobilité",
];

const exercisePools = {
  warmup: [
    ["Mobilisation des épaules", "Debout", "Sans matériel", "Faites de petits cercles avec les épaules.", "Gardez une respiration calme."],
    ["Ouverture des bras", "Debout", "Sans matériel", "Ouvrez puis refermez les bras lentement.", "Ne forcez pas l'amplitude."],
    ["Rotation douce du buste", "Debout", "Sans matériel", "Tournez le buste à droite puis à gauche.", "Le bassin reste stable."],
    ["Marche douce sur place", "Debout", "Sans matériel", "Marchez sur place à un rythme confortable.", "Posez les pieds sans choc."],
  ],
  standing: [
    ["Pas latéraux", "Debout", "Sans matériel", "Faites deux pas à droite puis deux pas à gauche.", "Gardez les genoux souples."],
    ["Montées de genoux douces", "Debout", "Dossier de chaise", "Montez alternativement un genou puis l'autre.", "Tenez légèrement la chaise si nécessaire."],
    ["Élévations sur la pointe des pieds", "Debout", "Dossier de chaise", "Montez sur la pointe des pieds puis redescendez lentement.", "Regardez droit devant vous."],
    ["Flexions partielles avec chaise", "Debout", "Chaise stable", "Fléchissez légèrement les genoux puis remontez.", "Ne descendez pas plus bas que confortable."],
    ["Pas arrière alternés", "Debout", "Dossier de chaise", "Reculez un pied puis revenez, en alternant.", "Gardez le buste droit."],
    ["Ouverture de hanche debout", "Debout", "Dossier de chaise", "Écartez une jambe sur le côté puis revenez.", "Le mouvement reste lent."],
  ],
  chair: [
    ["Assis-debout sur chaise", "Chaise", "Chaise stable", "Levez-vous puis rasseyez-vous lentement.", "Placez la chaise contre un mur."],
    ["Montées de genoux assises", "Assis", "Chaise stable", "Montez un genou puis l'autre.", "Gardez le dos droit."],
    ["Extensions de jambes assises", "Assis", "Chaise stable", "Tendez une jambe puis revenez, en alternant.", "Ne verrouillez pas le genou."],
    ["Talons-pointes assis", "Assis", "Chaise stable", "Alternez l'appui sur les talons puis sur les pointes.", "Gardez les pieds parallèles."],
    ["Rotation du buste assise", "Assis", "Chaise stable", "Tournez doucement le buste à droite puis à gauche.", "Le mouvement reste confortable."],
  ],
  dumbbells: [
    ["Curl biceps alterné", "Debout", "Haltères", "Montez un haltère puis l'autre sans balancer le dos.", "Gardez les coudes près du corps."],
    ["Curl marteau", "Debout", "Haltères", "Montez les haltères, paumes face à face.", "Redescendez lentement."],
    ["Rowing debout avec haltères", "Debout", "Haltères", "Tirez les coudes vers l'arrière.", "Gardez le dos droit."],
    ["Élévations latérales", "Debout ou assis", "Haltères légers", "Levez les bras jusqu'à hauteur confortable.", "Utilisez des charges légères."],
    ["Développé épaules assis", "Assis", "Haltères", "Poussez les haltères vers le haut puis redescendez.", "Ne creusez pas le dos."],
    ["Poussée de poitrine assise", "Assis", "Haltères", "Poussez les haltères vers l'avant puis revenez.", "Ne verrouillez pas les coudes."],
    ["Extension triceps assise", "Assis", "Un haltère", "Tendez les bras au-dessus de la tête puis revenez.", "Gardez les coudes proches de la tête."],
  ],
  cooldown: [
    ["Respiration et relâchement", "Debout ou assis", "Sans matériel", "Inspirez lentement puis expirez plus longtemps.", "Relâchez les épaules."],
    ["Étirement doux des épaules", "Debout ou assis", "Sans matériel", "Amenez doucement un bras devant la poitrine.", "Ne tirez jamais jusqu'à la douleur."],
    ["Mobilité douce du cou", "Assis", "Chaise stable", "Inclinez légèrement la tête de chaque côté.", "Évitez les grands cercles de tête."],
  ],
};

const phaseShares = {
  10: [0.10, 0.30, 0.20, 0.30, 0.10],
  20: [0.10, 0.30, 0.25, 0.25, 0.10],
  30: [0.13, 0.33, 0.27, 0.20, 0.07],
  45: [0.11, 0.33, 0.22, 0.27, 0.07],
  60: [0.10, 0.33, 0.23, 0.27, 0.07],
};

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

function makeExercise(item, phase, index, duration, level) {
  const [title, position, equipment, instruction, advice] = item;
  return {
    id: `${phase}-${index}-${Date.now()}`,
    type: "exercise",
    title,
    category: phase,
    position,
    equipment,
    duration,
    reps: level === "Avancé" ? "12 à 15 répétitions" : level === "Intermédiaire" ? "10 à 12 répétitions" : "8 à 10 répétitions",
    instructions: [instruction, "Respirez régulièrement.", "Arrêtez en cas de douleur inhabituelle."],
    advice,
  };
}

function buildPhase(poolName, label, totalSeconds, level) {
  const minExerciseSeconds = totalSeconds <= 120 ? 30 : 45;
  const maxCount = poolName === "warmup" || poolName === "cooldown" ? 3 : 8;
  const count = Math.max(1, Math.min(maxCount, Math.round(totalSeconds / minExerciseSeconds)));
  const restSeconds = poolName === "warmup" || poolName === "cooldown" ? 0 : level === "Débutant" ? 20 : 15;
  const totalRest = restSeconds * Math.max(0, count - 1);
  const exerciseSeconds = Math.max(count * 20, totalSeconds - totalRest);
  const baseDuration = Math.floor(exerciseSeconds / count);
  let remainder = exerciseSeconds - baseDuration * count;
  const selected = shuffle(exercisePools[poolName]);
  const steps = [];

  for (let index = 0; index < count; index += 1) {
    const duration = baseDuration + (remainder > 0 ? 1 : 0);
    remainder = Math.max(0, remainder - 1);
    steps.push(makeExercise(selected[index % selected.length], label, index, duration, level));
    if (index < count - 1 && restSeconds > 0) {
      steps.push({
        id: `${poolName}-rest-${index}-${Date.now()}`,
        type: "rest",
        title: "Récupération",
        category: label,
        duration: restSeconds,
      });
    }
  }
  return steps;
}

export function saveSessionPreferences(preferences) {
  localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
}

export function getSessionPreferences() {
  try {
    return { ...defaultSessionPreferences, ...JSON.parse(localStorage.getItem(PREFS_KEY)) };
  } catch {
    return defaultSessionPreferences;
  }
}

export function saveGeneratedWorkout(workout) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(workout));
}

export function getGeneratedWorkout() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

export function generateWorkout(preferences) {
  const duration = durationOptions.includes(Number(preferences.duration)) ? Number(preferences.duration) : 30;
  const level = levelOptions.includes(preferences.level) ? preferences.level : "Débutant";
  const objective = objectiveOptions.includes(preferences.objective) ? preferences.objective : "Perdre du ventre";
  const totalSeconds = duration * 60;
  const shares = phaseShares[duration] || phaseShares[30];
  const phaseSeconds = shares.map((share) => Math.floor(totalSeconds * share));
  phaseSeconds[phaseSeconds.length - 1] += totalSeconds - phaseSeconds.reduce((sum, value) => sum + value, 0);

  const steps = [
    ...buildPhase("warmup", "1. Échauffement", phaseSeconds[0], level),
    ...buildPhase("standing", "2. Exercices debout", phaseSeconds[1], level),
    ...buildPhase("chair", "3. Exercices sur chaise", phaseSeconds[2], level),
    ...buildPhase("dumbbells", "4. Exercices avec haltères", phaseSeconds[3], level),
    ...buildPhase("cooldown", "5. Étirements", phaseSeconds[4], level),
  ];

  return {
    id: `seance-personnalisee-${Date.now()}`,
    title: `Séance personnalisée de ${duration} minutes`,
    subtitle: `${objective} · ${level}`,
    level,
    objective,
    estimatedMinutes: duration,
    estimatedCalories: Math.round(duration * 5.2),
    noFloor: true,
    steps,
  };
}
