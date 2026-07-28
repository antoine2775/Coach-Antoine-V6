export const dailyWorkout = {
  id: "seance-du-jour-v633",
  title: "Renforcement complet",
  subtitle: "Haltères, debout et sur chaise",
  level: "Adapté",
  estimatedMinutes: 24,
  estimatedCalories: 125,
  noFloor: true,
  steps: [
    {
      id: "warmup-1",
      type: "exercise",
      title: "Échauffement des épaules",
      category: "Échauffement",
      position: "Debout ou assis",
      equipment: "Sans matériel",
      duration: 60,
      instructions: [
        "Gardez le dos droit.",
        "Effectuez de petits cercles avec les épaules.",
        "Respirez lentement et sans bloquer votre souffle."
      ],
      advice: "Commencez doucement et augmentez progressivement l'amplitude."
    },
    {
      id: "curl-1",
      type: "exercise",
      title: "Curl biceps avec haltères",
      category: "Bras",
      position: "Debout",
      equipment: "Haltères",
      duration: 45,
      reps: "10 à 12 répétitions",
      instructions: [
        "Gardez les coudes près du corps.",
        "Montez les haltères sans balancer le dos.",
        "Redescendez lentement."
      ],
      advice: "Utilisez une charge qui permet de conserver un mouvement fluide."
    },
    { id: "rest-1", type: "rest", title: "Récupération", duration: 35 },
    {
      id: "row-1",
      type: "exercise",
      title: "Rowing debout avec haltères",
      category: "Dos",
      position: "Debout",
      equipment: "Haltères",
      duration: 45,
      reps: "10 répétitions",
      instructions: [
        "Inclinez légèrement le buste en gardant le dos droit.",
        "Tirez les coudes vers l'arrière.",
        "Rapprochez doucement les omoplates."
      ],
      advice: "Ne creusez pas le bas du dos."
    },
    { id: "rest-2", type: "rest", title: "Récupération", duration: 35 },
    {
      id: "chair-squat-1",
      type: "exercise",
      title: "Assis-debout sur chaise",
      category: "Jambes",
      position: "Chaise",
      equipment: "Chaise stable",
      duration: 50,
      reps: "8 à 12 répétitions",
      instructions: [
        "Placez les pieds à largeur des hanches.",
        "Levez-vous en poussant dans les jambes.",
        "Rasseyez-vous lentement sans vous laisser tomber."
      ],
      advice: "Gardez la chaise contre un mur pour plus de sécurité."
    },
    { id: "rest-3", type: "rest", title: "Récupération", duration: 40 },
    {
      id: "lateral-raise-1",
      type: "exercise",
      title: "Élévations latérales",
      category: "Épaules",
      position: "Debout ou assis",
      equipment: "Haltères légers",
      duration: 40,
      reps: "8 à 10 répétitions",
      instructions: [
        "Gardez les bras légèrement fléchis.",
        "Montez les haltères jusqu'à hauteur des épaules.",
        "Redescendez lentement."
      ],
      advice: "Choisissez des haltères légers pour protéger les épaules."
    },
    { id: "rest-4", type: "rest", title: "Récupération", duration: 35 },
    {
      id: "knee-lift-1",
      type: "exercise",
      title: "Montées de genoux sur chaise",
      category: "Abdominaux",
      position: "Assis",
      equipment: "Chaise stable",
      duration: 50,
      reps: "10 répétitions par jambe",
      instructions: [
        "Asseyez-vous au bord de la chaise.",
        "Montez un genou puis l'autre.",
        "Gardez le ventre légèrement contracté."
      ],
      advice: "Ne vous penchez pas brusquement vers l'arrière."
    },
    { id: "rest-5", type: "rest", title: "Récupération", duration: 35 },
    {
      id: "calf-raise-1",
      type: "exercise",
      title: "Élévations sur la pointe des pieds",
      category: "Équilibre",
      position: "Debout",
      equipment: "Dossier de chaise",
      duration: 45,
      reps: "12 à 15 répétitions",
      instructions: [
        "Tenez légèrement le dossier d'une chaise.",
        "Montez sur la pointe des pieds.",
        "Redescendez lentement."
      ],
      advice: "Gardez le regard devant vous."
    },
    { id: "rest-6", type: "rest", title: "Récupération", duration: 35 },
    {
      id: "chest-press-1",
      type: "exercise",
      title: "Poussée de poitrine assise",
      category: "Poitrine",
      position: "Assis",
      equipment: "Haltères",
      duration: 45,
      reps: "10 répétitions",
      instructions: [
        "Asseyez-vous le dos droit.",
        "Placez les haltères devant la poitrine.",
        "Poussez vers l'avant puis revenez lentement."
      ],
      advice: "Ne verrouillez pas complètement les coudes."
    },
    { id: "rest-7", type: "rest", title: "Récupération", duration: 40 },
    {
      id: "mobility-1",
      type: "exercise",
      title: "Mobilité du haut du corps",
      category: "Retour au calme",
      position: "Debout ou assis",
      equipment: "Sans matériel",
      duration: 75,
      instructions: [
        "Relâchez les épaules.",
        "Tournez doucement le buste à droite puis à gauche.",
        "Terminez par trois respirations lentes."
      ],
      advice: "Tous les mouvements doivent rester confortables."
    }
  ]
};

export function getDailyWorkout() {
  return dailyWorkout;
}
