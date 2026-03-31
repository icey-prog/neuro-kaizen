import { useState, useCallback, useEffect } from 'react';
import type {
  DisciplineType,
  Task,
  Discipline,
  UserStats,
  Badge,
  KaizenEntry,
  FeynmanNote,
  SpacedRepetitionItem,
  LearningTechnique,
  CustomTask,
  IRLReward,
  DailyPlanEntry
} from '@/types';
import { DISCIPLINE_CONFIG, XP_PER_LEVEL, LEVEL_MULTIPLIER, DEFAULT_IRL_REWARDS } from '@/types';
import { addDays, isSameDay, startOfDay, differenceInDays } from 'date-fns';

// Badges disponibles
const DEFAULT_BADGES: Badge[] = [
  { id: '1', name: 'Premiers Pas', description: 'Complète ta première tâche', icon: 'Footprints', condition: { type: 'tasks', value: 1 }, unlockedAt: undefined },
  { id: '2', name: 'Streak Starter', description: '3 jours consécutifs', icon: 'Flame', condition: { type: 'streak', value: 3 }, unlockedAt: undefined },
  { id: '3', name: 'Code Warrior', description: '50 tâches de coding', icon: 'Sword', condition: { type: 'discipline', value: 50 }, unlockedAt: undefined },
  { id: '4', name: 'AI Builder', description: '30 projets Exolab', icon: 'Cpu', condition: { type: 'discipline', value: 30 }, unlockedAt: undefined },
  { id: '5', name: 'Design Guru', description: '40 créations design', icon: 'Sparkles', condition: { type: 'discipline', value: 40 }, unlockedAt: undefined },
  { id: '6', name: 'Week Warrior', description: '7 jours de streak', icon: 'CalendarCheck', condition: { type: 'streak', value: 7 }, unlockedAt: undefined },
  { id: '7', name: 'Centurion', description: '100 tâches complétées', icon: 'Medal', condition: { type: 'tasks', value: 100 }, unlockedAt: undefined },
  { id: '8', name: 'Master Learner', description: 'Atteinds le niveau 10', icon: 'Crown', condition: { type: 'xp', value: 10000 }, unlockedAt: undefined },
  { id: '9', name: 'Feynman Master', description: '20 notes Feynman', icon: 'BookOpen', condition: { type: 'tasks', value: 20 }, unlockedAt: undefined },
  { id: '10', name: 'Kaizen Spirit', description: '30 jours d\'amélioration continue', icon: 'Infinity', condition: { type: 'streak', value: 30 }, unlockedAt: undefined },
];

// Tâches par défaut pour les 7 premiers jours
const generateDefaultTasks = (): Task[] => {
  const tasks: Task[] = [];
  const today = new Date();
  
  const taskTemplates = [
    { discipline: 'coding' as DisciplineType, title: 'HTML/CSS Fundamentals', desc: 'Maîtrise la structure sémantique et le box model', technique: 'active-recall' as LearningTechnique, duration: 45, xp: 50, difficulty: 2 },
    { discipline: 'coding' as DisciplineType, title: 'JavaScript Basics', desc: 'Variables, fonctions, conditions et boucles', technique: 'spaced-repetition' as LearningTechnique, duration: 60, xp: 75, difficulty: 3 },
    { discipline: 'exolab' as DisciplineType, title: 'Setup Exolab Project', desc: 'Initialise ton premier projet AI avec structure pro', technique: 'kaizen' as LearningTechnique, duration: 30, xp: 40, difficulty: 2 },
    { discipline: 'design' as DisciplineType, title: 'Design Principles', desc: 'Hiérarchie visuelle, contraste et espacement', technique: 'feynman' as LearningTechnique, duration: 40, xp: 55, difficulty: 2 },
    { discipline: 'coding' as DisciplineType, title: 'React Components', desc: 'Crée tes premiers composants réutilisables', technique: 'interleaving' as LearningTechnique, duration: 55, xp: 80, difficulty: 3 },
    { discipline: 'exolab' as DisciplineType, title: 'API Integration', desc: 'Connecte ton app à une API externe', technique: 'active-recall' as LearningTechnique, duration: 50, xp: 70, difficulty: 3 },
    { discipline: 'design' as DisciplineType, title: 'Figma Basics', desc: 'Interface, frames, composants et auto-layout', technique: 'spaced-repetition' as LearningTechnique, duration: 45, xp: 60, difficulty: 2 },
    { discipline: 'coding' as DisciplineType, title: 'TypeScript Fundamentals', desc: 'Types, interfaces et generics de base', technique: 'feynman' as LearningTechnique, duration: 50, xp: 75, difficulty: 3 },
    { discipline: 'exolab' as DisciplineType, title: 'AI Prompt Engineering', desc: 'Crée des prompts efficaces pour LLMs', technique: 'active-recall' as LearningTechnique, duration: 40, xp: 65, difficulty: 3 },
    { discipline: 'design' as DisciplineType, title: 'Color Theory', desc: 'Psychologie des couleurs et palettes harmonieuses', technique: 'interleaving' as LearningTechnique, duration: 35, xp: 50, difficulty: 2 },
    { discipline: 'coding' as DisciplineType, title: 'Git & GitHub', desc: 'Version control, branches et collaboration', technique: 'spaced-repetition' as LearningTechnique, duration: 40, xp: 55, difficulty: 2 },
    { discipline: 'exolab' as DisciplineType, title: 'State Management', desc: 'Gère l\'état de ton app avec Context/Redux', technique: 'feynman' as LearningTechnique, duration: 55, xp: 80, difficulty: 4 },
    { discipline: 'design' as DisciplineType, title: 'Typography Mastery', desc: 'Choix des fonts, hiérarchie typographique', technique: 'active-recall' as LearningTechnique, duration: 30, xp: 45, difficulty: 2 },
    { discipline: 'coding' as DisciplineType, title: 'Async JavaScript', desc: 'Promises, async/await, fetch API', technique: 'interleaving' as LearningTechnique, duration: 50, xp: 70, difficulty: 3 },
    { discipline: 'exolab' as DisciplineType, title: 'Deploy First App', desc: 'Déploie ton app sur Vercel/Netlify', technique: 'kaizen' as LearningTechnique, duration: 35, xp: 60, difficulty: 2 },
    { discipline: 'design' as DisciplineType, title: 'Design System', desc: 'Crée un système de design cohérent', technique: 'feynman' as LearningTechnique, duration: 60, xp: 85, difficulty: 4 },
    { discipline: 'coding' as DisciplineType, title: 'Data Structures', desc: 'Arrays, objects, maps et sets avancés', technique: 'spaced-repetition' as LearningTechnique, duration: 45, xp: 65, difficulty: 3 },
    { discipline: 'exolab' as DisciplineType, title: 'Authentication', desc: 'Implémente auth avec JWT/OAuth', technique: 'active-recall' as LearningTechnique, duration: 55, xp: 80, difficulty: 4 },
    { discipline: 'design' as DisciplineType, title: 'Mobile-First Design', desc: 'Design responsive et breakpoints', technique: 'interleaving' as LearningTechnique, duration: 40, xp: 55, difficulty: 2 },
    { discipline: 'coding' as DisciplineType, title: 'Algorithm Practice', desc: 'Résous 3 problèmes d\'algorithmes', technique: 'active-recall' as LearningTechnique, duration: 50, xp: 75, difficulty: 4 },
    { discipline: 'exolab' as DisciplineType, title: 'Database Design', desc: 'Modélisation SQL/NoSQL', technique: 'feynman' as LearningTechnique, duration: 45, xp: 65, difficulty: 3 },
  ];

  // Distribuer les tâches sur 7 jours
  taskTemplates.forEach((template, index) => {
    const dayOffset = index % 7;
    tasks.push({
      id: `task-${index}`,
      title: template.title,
      description: template.desc,
      discipline: template.discipline,
      technique: template.technique,
      duration: template.duration,
      xpReward: template.xp,
      completed: false,
      scheduledFor: addDays(today, dayOffset),
      streakCount: 0,
      difficulty: template.difficulty as 1 | 2 | 3 | 4 | 5
    });
  });

  return tasks;
};

const createDefaultDiscipline = (type: DisciplineType): Discipline => ({
  id: type,
  name: DISCIPLINE_CONFIG[type].name,
  description: DISCIPLINE_CONFIG[type].description,
  icon: DISCIPLINE_CONFIG[type].icon,
  color: DISCIPLINE_CONFIG[type].color,
  level: 1,
  xp: 0,
  xpToNextLevel: XP_PER_LEVEL,
  skillLevel: 'novice',
  totalHours: 0,
  currentStreak: 0,
  longestStreak: 0,
  tasksCompleted: 0,
  tasks: []
});

export const useLearningSystem = () => {
  // État utilisateur global
  const [user, setUser] = useState<UserStats>({
    totalXP: 0,
    globalLevel: 1,
    globalXPToNextLevel: XP_PER_LEVEL,
    currentStreak: 0,
    longestStreak: 0,
    totalHoursLearned: 0,
    tasksCompleted: 0,
    lastActiveDate: new Date(),
    joinDate: new Date()
  });

  // État des disciplines
  const [disciplines, setDisciplines] = useState<Record<DisciplineType, Discipline>>({
    coding: createDefaultDiscipline('coding'),
    exolab: createDefaultDiscipline('exolab'),
    design: createDefaultDiscipline('design')
  });

  // Badges
  const [badges] = useState<Badge[]>(DEFAULT_BADGES);

  // Entrées KAIZEN
  const [kaizenEntries, setKaizenEntries] = useState<KaizenEntry[]>([]);

  // Notes Feynman
  const [feynmanNotes, setFeynmanNotes] = useState<FeynmanNote[]>([]);

  // Répétition espacée
  const [spacedItems, setSpacedItems] = useState<SpacedRepetitionItem[]>([]);

  // Tâches personnalisées
  const [customTasks, setCustomTasks] = useState<CustomTask[]>([]);

  // Récompenses IRL
  const [irlRewards, setIrlRewards] = useState<IRLReward[]>(DEFAULT_IRL_REWARDS);
  const [rewardPoints, setRewardPoints] = useState(0);

  // Plan quotidien
  const [dailyPlans, setDailyPlans] = useState<DailyPlanEntry[]>([]);

  // Initialisation
  useEffect(() => {
    const defaultTasks = generateDefaultTasks();
    setDisciplines(prev => {
      const updated = { ...prev };
      defaultTasks.forEach(task => {
        updated[task.discipline].tasks.push(task);
      });
      return updated;
    });
  }, []);

  // Vérification du streak quotidien
  useEffect(() => {
    const checkStreak = () => {
      const today = startOfDay(new Date());
      const lastActive = startOfDay(user.lastActiveDate);
      const daysDiff = differenceInDays(today, lastActive);

      if (daysDiff > 1) {
        setUser(prev => ({ ...prev, currentStreak: 0 }));
        setDisciplines(prev => ({
          coding: { ...prev.coding, currentStreak: 0 },
          exolab: { ...prev.exolab, currentStreak: 0 },
          design: { ...prev.design, currentStreak: 0 }
        }));
      }
    };

    checkStreak();
  }, [user.lastActiveDate]);

  // Calculer le niveau basé sur l'XP
  const calculateLevel = (xp: number): { level: number; xpToNext: number; currentLevelXP: number } => {
    let level = 1;
    let xpNeeded = XP_PER_LEVEL;
    let totalXPNeeded = XP_PER_LEVEL;

    while (xp >= totalXPNeeded) {
      level++;
      xpNeeded = Math.floor(xpNeeded * LEVEL_MULTIPLIER);
      totalXPNeeded += xpNeeded;
    }

    return { level, xpToNext: xpNeeded, currentLevelXP: xp - (totalXPNeeded - xpNeeded) };
  };

  // Déterminer le niveau de compétence
  const getSkillLevel = (level: number) => {
    if (level >= 20) return 'master';
    if (level >= 15) return 'expert';
    if (level >= 10) return 'practitioner';
    if (level >= 5) return 'apprentice';
    return 'novice';
  };

  // Compléter une tâche
  const completeTask = useCallback((disciplineId: DisciplineType, taskId: string) => {
    setDisciplines(prev => {
      const discipline = prev[disciplineId];
      const task = discipline.tasks.find(t => t.id === taskId);
      
      if (!task || task.completed) return prev;

      const updatedTask = { ...task, completed: true, completedAt: new Date() };
      const updatedTasks = discipline.tasks.map(t => t.id === taskId ? updatedTask : t);

      // Calculer nouvelle XP et niveau
      const newXP = discipline.xp + task.xpReward;
      const { level, xpToNext, currentLevelXP } = calculateLevel(newXP);
      const skillLevel = getSkillLevel(level);

      // Mettre à jour le streak
      const today = new Date();
      const lastTaskDate = discipline.tasks
        .filter(t => t.completed && t.completedAt)
        .sort((a, b) => (b.completedAt!.getTime() - a.completedAt!.getTime()))[0]?.completedAt;
      
      let newStreak = discipline.currentStreak;
      if (lastTaskDate && isSameDay(addDays(lastTaskDate, 1), today)) {
        newStreak++;
      } else if (!lastTaskDate || !isSameDay(lastTaskDate, today)) {
        newStreak = 1;
      }

      const updatedDiscipline: Discipline = {
        ...discipline,
        tasks: updatedTasks,
        xp: currentLevelXP,
        level,
        xpToNextLevel: xpToNext,
        skillLevel,
        totalHours: discipline.totalHours + (task.duration / 60),
        currentStreak: newStreak,
        longestStreak: Math.max(discipline.longestStreak, newStreak),
        tasksCompleted: discipline.tasksCompleted + 1
      };

      return { ...prev, [disciplineId]: updatedDiscipline };
    });

    // Mettre à jour les stats globales
    setUser(prev => {
      const task = disciplines[disciplineId].tasks.find(t => t.id === taskId);
      if (!task) return prev;

      const newTotalXP = prev.totalXP + task.xpReward;
      const { level, xpToNext, currentLevelXP } = calculateLevel(newTotalXP);

      const today = startOfDay(new Date());
      const lastActive = startOfDay(prev.lastActiveDate);
      let newStreak = prev.currentStreak;

      if (!isSameDay(today, lastActive)) {
        if (isSameDay(today, addDays(lastActive, 1))) {
          newStreak++;
        } else {
          newStreak = 1;
        }
      }

      return {
        ...prev,
        totalXP: currentLevelXP,
        globalLevel: level,
        globalXPToNextLevel: xpToNext,
        currentStreak: newStreak,
        longestStreak: Math.max(prev.longestStreak, newStreak),
        totalHoursLearned: prev.totalHoursLearned + (task.duration / 60),
        tasksCompleted: prev.tasksCompleted + 1,
        lastActiveDate: new Date()
      };
    });
  }, [disciplines]);

  // Ajouter une entrée KAIZEN
  const addKaizenEntry = useCallback((entry: Omit<KaizenEntry, 'id'>) => {
    const newEntry: KaizenEntry = {
      ...entry,
      id: `kaizen-${Date.now()}`
    };
    setKaizenEntries(prev => [newEntry, ...prev]);
  }, []);

  // Ajouter une note Feynman
  const addFeynmanNote = useCallback((note: Omit<FeynmanNote, 'id' | 'createdAt'>) => {
    const newNote: FeynmanNote = {
      ...note,
      id: `feynman-${Date.now()}`,
      createdAt: new Date()
    };
    setFeynmanNotes(prev => [newNote, ...prev]);
  }, []);

  // Ajouter un item de répétition espacée
  const addSpacedItem = useCallback((content: string, discipline: DisciplineType) => {
    const newItem: SpacedRepetitionItem = {
      id: `spaced-${Date.now()}`,
      content,
      discipline,
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
      nextReview: addDays(new Date(), 1)
    };
    setSpacedItems(prev => [...prev, newItem]);
  }, []);

  // Réviser un item espacé
  const reviewSpacedItem = useCallback((itemId: string, quality: number) => {
    setSpacedItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;

      // Algorithme SM-2 simplifié
      let { interval, repetitions, easeFactor } = item;

      if (quality >= 3) {
        if (repetitions === 0) interval = 1;
        else if (repetitions === 1) interval = 6;
        else interval = Math.round(interval * easeFactor);
        repetitions++;
      } else {
        repetitions = 0;
        interval = 1;
      }

      easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

      return {
        ...item,
        interval,
        repetitions,
        easeFactor,
        nextReview: addDays(new Date(), interval),
        lastReview: new Date()
      };
    }));
  }, []);

  // Obtenir les tâches du jour
  const getTodayTasks = useCallback(() => {
    const today = new Date();
    const allTasks: (Task & { discipline: DisciplineType })[] = [];
    
    Object.entries(disciplines).forEach(([disciplineId, discipline]) => {
      discipline.tasks.forEach(task => {
        if (isSameDay(task.scheduledFor, today)) {
          allTasks.push({ ...task, discipline: disciplineId as DisciplineType });
        }
      });
    });

    return allTasks.sort((a, b) => a.scheduledFor.getTime() - b.scheduledFor.getTime());
  }, [disciplines]);

  // Obtenir les items à réviser aujourd'hui
  const getTodayReviews = useCallback(() => {
    const today = startOfDay(new Date());
    return spacedItems.filter(item => 
      startOfDay(item.nextReview) <= today
    );
  }, [spacedItems]);

  // Calculer la progression vers le top 1%
  const getTop1PercentProgress = useCallback(() => {
    // Estimation: Top 1% = ~10000 heures de pratique délibérée
    const targetHours = 10000;
    const progress = Math.min(100, (user.totalHoursLearned / targetHours) * 100);
    return {
      progress,
      currentHours: user.totalHoursLearned,
      targetHours,
      daysRemaining: Math.max(0, 90 - differenceInDays(new Date(), user.joinDate))
    };
  }, [user]);

  // Obtenir les tâches à venir
  const getUpcomingTasks = useCallback((days: number = 7) => {
    const upcoming: (Task & { discipline: DisciplineType })[] = [];
    const today = new Date();

    Object.entries(disciplines).forEach(([disciplineId, discipline]) => {
      discipline.tasks.forEach(task => {
        const daysDiff = differenceInDays(task.scheduledFor, today);
        if (daysDiff > 0 && daysDiff <= days && !task.completed) {
          upcoming.push({ ...task, discipline: disciplineId as DisciplineType });
        }
      });
    });

    return upcoming.sort((a, b) => a.scheduledFor.getTime() - b.scheduledFor.getTime());
  }, [disciplines]);

  // ===== FONCTIONS POUR TÂCHES PERSONNALISÉES =====
  
  // Ajouter une tâche personnalisée
  const addCustomTask = useCallback((task: Omit<CustomTask, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: CustomTask = {
      ...task,
      id: `custom-${Date.now()}`,
      createdAt: new Date(),
      completed: false
    };
    setCustomTasks(prev => [newTask, ...prev]);
  }, []);

  // Compléter une tâche personnalisée
  const completeCustomTask = useCallback((taskId: string) => {
    setCustomTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      
      // Ajouter des points de récompense
      setRewardPoints(points => points + task.xpReward);
      
      return { ...task, completed: true, completedAt: new Date() };
    }));
  }, []);

  // Supprimer une tâche personnalisée
  const deleteCustomTask = useCallback((taskId: string) => {
    setCustomTasks(prev => prev.filter(task => task.id !== taskId));
  }, []);

  // Obtenir les tâches personnalisées du jour
  const getTodayCustomTasks = useCallback(() => {
    const today = new Date();
    return customTasks.filter(task => isSameDay(task.scheduledFor, today));
  }, [customTasks]);

  // ===== FONCTIONS POUR RÉCOMPENSES IRL =====

  // Débloquer une récompense
  const unlockReward = useCallback((rewardId: string) => {
    const reward = irlRewards.find(r => r.id === rewardId);
    if (!reward || reward.unlocked || rewardPoints < reward.cost) return false;

    setRewardPoints(prev => prev - reward.cost);
    setIrlRewards(prev => prev.map(r => 
      r.id === rewardId 
        ? { ...r, unlocked: true, unlockedAt: new Date(), timesRedeemed: r.timesRedeemed + 1 }
        : r
    ));
    return true;
  }, [irlRewards, rewardPoints]);

  // Réinitialiser une récompense (pour la réutiliser)
  const resetReward = useCallback((rewardId: string) => {
    setIrlRewards(prev => prev.map(r => 
      r.id === rewardId 
        ? { ...r, unlocked: false, unlockedAt: undefined }
        : r
    ));
  }, []);

  // Ajouter des points de récompense
  const addRewardPoints = useCallback((points: number) => {
    setRewardPoints(prev => prev + points);
  }, []);

  // ===== FONCTIONS POUR PLAN QUOTIDIEN =====

  // Créer ou mettre à jour le plan du jour
  const saveDailyPlan = useCallback((plan: Omit<DailyPlanEntry, 'id'>) => {
    const existingIndex = dailyPlans.findIndex(p => isSameDay(p.date, plan.date));
    
    if (existingIndex >= 0) {
      // Mettre à jour le plan existant
      setDailyPlans(prev => prev.map((p, i) => 
        i === existingIndex ? { ...plan, id: p.id } : p
      ));
    } else {
      // Créer un nouveau plan
      const newPlan: DailyPlanEntry = {
        ...plan,
        id: `plan-${Date.now()}`
      };
      setDailyPlans(prev => [newPlan, ...prev]);
    }
  }, [dailyPlans]);

  // Obtenir le plan du jour
  const getTodayPlan = useCallback(() => {
    const today = new Date();
    return dailyPlans.find(p => isSameDay(p.date, today));
  }, [dailyPlans]);

  // Obtenir l'historique des plans
  const getPlanHistory = useCallback((limit: number = 30) => {
    return dailyPlans
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, limit);
  }, [dailyPlans]);

  return {
    user,
    disciplines,
    badges,
    kaizenEntries,
    feynmanNotes,
    spacedItems,
    customTasks,
    irlRewards,
    rewardPoints,
    dailyPlans,
    completeTask,
    addKaizenEntry,
    addFeynmanNote,
    addSpacedItem,
    reviewSpacedItem,
    getTodayTasks,
    getTodayReviews,
    getTop1PercentProgress,
    getUpcomingTasks,
    // Nouvelles fonctions
    addCustomTask,
    completeCustomTask,
    deleteCustomTask,
    getTodayCustomTasks,
    unlockReward,
    resetReward,
    addRewardPoints,
    saveDailyPlan,
    getTodayPlan,
    getPlanHistory
  };
};
