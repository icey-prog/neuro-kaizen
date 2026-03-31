// Types pour le système d'apprentissage neuro-optimisé EXOLAB

export type DisciplineType = 'coding' | 'exolab' | 'design';

export type SkillLevel = 'novice' | 'apprentice' | 'practitioner' | 'expert' | 'master';

export type LearningTechnique = 'spaced-repetition' | 'interleaving' | 'feynman' | 'active-recall' | 'kaizen';

export interface Task {
  id: string;
  title: string;
  description: string;
  discipline: DisciplineType;
  technique: LearningTechnique;
  duration: number; // en minutes
  xpReward: number;
  completed: boolean;
  completedAt?: Date;
  scheduledFor: Date;
  streakCount: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export interface Discipline {
  id: DisciplineType;
  name: string;
  description: string;
  icon: string;
  color: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  skillLevel: SkillLevel;
  totalHours: number;
  currentStreak: number;
  longestStreak: number;
  tasksCompleted: number;
  tasks: Task[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  condition: {
    type: 'xp' | 'streak' | 'tasks' | 'discipline';
    value: number;
  };
}

export interface UserStats {
  totalXP: number;
  globalLevel: number;
  globalXPToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  totalHoursLearned: number;
  tasksCompleted: number;
  lastActiveDate: Date;
  joinDate: Date;
}

export interface WeeklyPlan {
  weekNumber: number;
  startDate: Date;
  endDate: Date;
  focus: string;
  dailyPlans: DailyPlan[];
}

export interface DailyPlan {
  date: Date;
  dayName: string;
  sessions: LearningSession[];
  totalDuration: number;
  completed: boolean;
}

export interface LearningSession {
  id: string;
  discipline: DisciplineType;
  technique: LearningTechnique;
  title: string;
  description: string;
  duration: number;
  completed: boolean;
}

export interface KaizenEntry {
  id: string;
  date: Date;
  discipline: DisciplineType;
  improvement: string; // Ce qui a été amélioré aujourd'hui
  lesson: string; // Leçon apprise
  tomorrowGoal: string; // Objectif pour demain
  reflection: string; // Réflexion sur la session
}

export interface FeynmanNote {
  id: string;
  concept: string;
  simpleExplanation: string;
  analogies: string[];
  gaps: string[];
  refinedExplanation: string;
  discipline: DisciplineType;
  createdAt: Date;
  masteryLevel: number; // 0-100
}

export interface SpacedRepetitionItem {
  id: string;
  content: string;
  discipline: DisciplineType;
  interval: number; // en jours
  repetitions: number;
  easeFactor: number;
  nextReview: Date;
  lastReview?: Date;
}

export interface AppState {
  user: UserStats;
  disciplines: Record<DisciplineType, Discipline>;
  badges: Badge[];
  currentWeek: WeeklyPlan;
  kaizenEntries: KaizenEntry[];
  feynmanNotes: FeynmanNote[];
  spacedRepetition: SpacedRepetitionItem[];
}

// Constantes pour la progression
export const XP_PER_LEVEL = 1000;
export const LEVEL_MULTIPLIER = 1.2;

// Configuration des disciplines
export const DISCIPLINE_CONFIG: Record<DisciplineType, { name: string; description: string; icon: string; color: string; gradient: string }> = {
  coding: {
    name: 'Code Mastery',
    description: 'Maîtrise le développement web, les algorithmes et les architectures logicielles',
    icon: 'Code2',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-cyan-400'
  },
  exolab: {
    name: 'EXOLAB AI',
    description: 'Construis des applications IA innovantes sous le nom Exolab',
    icon: 'Brain',
    color: '#8B5CF6',
    gradient: 'from-violet-500 to-purple-400'
  },
  design: {
    name: 'Design Vision',
    description: 'Crée des interfaces et visuels qui captivent et convertissent',
    icon: 'Palette',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-400'
  }
};

// Configuration des techniques d'apprentissage
export const TECHNIQUE_CONFIG: Record<LearningTechnique, { name: string; description: string; icon: string; color: string }> = {
  'spaced-repetition': {
    name: 'Répétition Espacée',
    description: 'Révise aux intervalles optimaux pour ancrer dans la mémoire à long terme',
    icon: 'Repeat',
    color: '#10B981'
  },
  'interleaving': {
    name: 'Entrelacement',
    description: 'Alterne entre différentes compétences pour renforcer les connexions neuronales',
    icon: 'Shuffle',
    color: '#F59E0B'
  },
  'feynman': {
    name: 'Méthode Feynman',
    description: 'Explique simplement pour identifier et combler les lacunes',
    icon: 'Lightbulb',
    color: '#EF4444'
  },
  'active-recall': {
    name: 'Rappel Actif',
    description: 'Teste-toi activement plutôt que de relire passivement',
    icon: 'BrainCircuit',
    color: '#6366F1'
  },
  'kaizen': {
    name: 'KAIZEN',
    description: 'Amélioration continue quotidienne, 1% meilleur chaque jour',
    icon: 'TrendingUp',
    color: '#14B8A6'
  }
};

// Plan de 90 jours structuré
export const NINETY_DAY_MILESTONES = [
  { day: 30, title: 'Fondations Solides', description: 'Bases maîtrisées, premiers projets concrets' },
  { day: 60, title: 'Accélération', description: 'Projets complexes, intégration des techniques' },
  { day: 90, title: 'Top 1%', description: 'Maîtrise avancée, portfolio impressionnant' }
];

// Types pour les tâches personnalisées
export interface CustomTask {
  id: string;
  title: string;
  description?: string;
  category: 'learning' | 'personal' | 'health' | 'work' | 'other';
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  completedAt?: Date;
  createdAt: Date;
  scheduledFor: Date;
  xpReward: number;
}

// Types pour les récompenses IRL
export interface IRLReward {
  id: string;
  title: string;
  description: string;
  icon: string;
  cost: number; // Coût en points/coins
  category: 'experience' | 'material' | 'activity' | 'food' | 'other';
  unlocked: boolean;
  unlockedAt?: Date;
  timesRedeemed: number;
}

// Types pour le plan quotidien
export interface DailyPlanEntry {
  id: string;
  date: Date;
  morningIntentions: string[];
  eveningReflection: string;
  wins: string[];
  improvements: string[];
  mood: number; // 1-5
  energy: number; // 1-5
  focus: number; // 1-5
}

// Configuration des catégories de tâches personnalisées (style iOS/Notion)
export const CUSTOM_TASK_CATEGORIES = {
  learning: { name: 'Apprentissage', icon: 'GraduationCap', color: '#3B82F6', bgColor: 'bg-blue-500/20' },
  personal: { name: 'Personnel', icon: 'User', color: '#8B5CF6', bgColor: 'bg-violet-500/20' },
  health: { name: 'Santé', icon: 'Heart', color: '#EF4444', bgColor: 'bg-rose-500/20' },
  work: { name: 'Travail', icon: 'Briefcase', color: '#F59E0B', bgColor: 'bg-amber-500/20' },
  other: { name: 'Autre', icon: 'MoreHorizontal', color: '#6B7280', bgColor: 'bg-gray-500/20' }
};

// Configuration des priorités (style iOS)
export const PRIORITY_CONFIG = {
  low: { name: 'Basse', color: '#10B981', icon: 'ArrowDown' },
  medium: { name: 'Moyenne', color: '#F59E0B', icon: 'Minus' },
  high: { name: 'Haute', color: '#EF4444', icon: 'ArrowUp' }
};

// Configuration des récompenses IRL par défaut
export const DEFAULT_IRL_REWARDS: IRLReward[] = [
  { id: '1', title: 'Session Gaming', description: '1h de jeu vidéo sans culpabilité', icon: 'Gamepad2', cost: 100, category: 'activity', unlocked: false, timesRedeemed: 0 },
  { id: '2', title: 'Épisode Série', description: 'Regarder un épisode de ta série préférée', icon: 'Tv', cost: 80, category: 'experience', unlocked: false, timesRedeemed: 0 },
  { id: '3', title: 'Snack Premium', description: 'Ton snack préféré', icon: 'Cookie', cost: 50, category: 'food', unlocked: false, timesRedeemed: 0 },
  { id: '4', title: 'Café/Thé Spécial', description: 'Prendre un café ou thé de qualité', icon: 'Coffee', cost: 30, category: 'food', unlocked: false, timesRedeemed: 0 },
  { id: '5', title: 'Session Lecture', description: '30min de lecture pour le plaisir', icon: 'BookOpen', cost: 60, category: 'activity', unlocked: false, timesRedeemed: 0 },
  { id: '6', title: 'Musique Dédiée', description: 'Écouter un album en entier', icon: 'Music', cost: 40, category: 'experience', unlocked: false, timesRedeemed: 0 },
  { id: '7', title: 'Promenade', description: 'Sortir marcher 20min', icon: 'Footprints', cost: 50, category: 'activity', unlocked: false, timesRedeemed: 0 },
  { id: '8', title: 'Achat Petit Plaisir', description: 'Acheter quelque chose < 20€', icon: 'ShoppingBag', cost: 200, category: 'material', unlocked: false, timesRedeemed: 0 },
  { id: '9', title: 'Bain Relaxant', description: 'Prendre un bain avec musique', icon: 'Bath', cost: 70, category: 'activity', unlocked: false, timesRedeemed: 0 },
  { id: '10', title: 'Appel Ami/Famille', description: 'Appeler quelqu\'un que tu aimes', icon: 'Phone', cost: 40, category: 'activity', unlocked: false, timesRedeemed: 0 },
  { id: '11', title: 'Méditation Guidée', description: '10min de méditation', icon: 'Sparkles', cost: 30, category: 'activity', unlocked: false, timesRedeemed: 0 },
  { id: '12', title: 'Journée Off', description: 'Une journée sans tâches obligatoires', icon: 'Sun', cost: 500, category: 'experience', unlocked: false, timesRedeemed: 0 }
];
