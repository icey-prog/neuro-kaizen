import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Clock, 
  Trophy, 
  TrendingUp, 
  Flame,
  BookOpen,
  Target,
  Zap,
  ChevronRight,
  Star,
  Lock,
  Unlock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Discipline } from '@/types';
import { TECHNIQUE_CONFIG, DISCIPLINE_CONFIG } from '@/types';
import { cn } from '@/lib/utils';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';

interface DisciplineViewProps {
  discipline: Discipline;
  onCompleteTask: (taskId: string) => void;
}

const skillLevels = [
  { level: 'novice', label: 'Novice', color: 'text-gray-400', minLevel: 1 },
  { level: 'apprentice', label: 'Apprenti', color: 'text-blue-400', minLevel: 5 },
  { level: 'practitioner', label: 'Praticien', color: 'text-purple-400', minLevel: 10 },
  { level: 'expert', label: 'Expert', color: 'text-pink-400', minLevel: 15 },
  { level: 'master', label: 'Maître', color: 'text-amber-400', minLevel: 20 },
];

const getTechniqueClass = (technique: string) => {
  switch (technique) {
    case 'spaced-repetition': return 'technique-spaced';
    case 'interleaving': return 'technique-interleaving';
    case 'feynman': return 'technique-feynman';
    case 'active-recall': return 'technique-recall';
    case 'kaizen': return 'technique-kaizen';
    default: return '';
  }
};

export function DisciplineView({ discipline, onCompleteTask }: DisciplineViewProps) {
  const config = DISCIPLINE_CONFIG[discipline.id];
  
  const completedTasks = discipline.tasks.filter(t => t.completed);
  const todayTasks = discipline.tasks.filter(t => isSameDay(t.scheduledFor, new Date()));

  // Grouper les tâches par semaine
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const tasksByDay = weekDays.map(day => ({
    date: day,
    dayName: format(day, 'EEEE', { locale: fr }),
    tasks: discipline.tasks.filter(t => isSameDay(t.scheduledFor, day))
  }));

  const currentSkillLevel = skillLevels.find(sl => discipline.level >= sl.minLevel) || skillLevels[0];
  const nextSkillLevel = skillLevels.find(sl => sl.minLevel > discipline.level);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header avec gradient */}
      <div className="relative overflow-hidden rounded-2xl glass-strong p-8">
        <div className={`absolute inset-0 opacity-20 ${config.gradient}`} />
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl ${config.gradient} flex items-center justify-center shadow-lg`}>
                {discipline.id === 'coding' && <BookOpen className="w-8 h-8 text-white" />}
                {discipline.id === 'exolab' && <Zap className="w-8 h-8 text-white" />}
                {discipline.id === 'design' && <Target className="w-8 h-8 text-white" />}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{discipline.name}</h1>
                <p className="text-muted-foreground mt-1">{discipline.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={cn('text-sm font-medium capitalize', currentSkillLevel.color)}>
                    {currentSkillLevel.label}
                  </span>
                  {nextSkillLevel && (
                    <>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{nextSkillLevel.label}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="level-badge text-xl w-12 h-12">{discipline.level}</div>
              <p className="text-sm text-muted-foreground mt-2">Niveau actuel</p>
            </div>
          </div>

          {/* Progress bar niveau */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progression vers le prochain niveau</span>
              <span>{discipline.xp} / {discipline.xpToNextLevel} XP</span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full"
                style={{ background: config.color }}
                initial={{ width: 0 }}
                animate={{ width: `${(discipline.xp / discipline.xpToNextLevel) * 100}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{completedTasks.length}</p>
              <p className="text-xs text-muted-foreground">Tâches faites</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{discipline.totalHours.toFixed(1)}h</p>
              <p className="text-xs text-muted-foreground">Heures totals</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{discipline.currentStreak}</p>
              <p className="text-xs text-muted-foreground">Streak actuel</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{discipline.longestStreak}</p>
              <p className="text-xs text-muted-foreground">Record streak</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contenu principal avec tabs */}
      <Tabs defaultValue="today" className="space-y-4">
        <TabsList className="glass border-0">
          <TabsTrigger value="today">Aujourd'hui</TabsTrigger>
          <TabsTrigger value="week">Cette semaine</TabsTrigger>
          <TabsTrigger value="all">Toutes les tâches</TabsTrigger>
          <TabsTrigger value="progress">Progression</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4">
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5" style={{ color: config.color }} />
                Tâches du jour
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayTasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Star className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Pas de tâches pour aujourd'hui</p>
                  <p className="text-sm">Profites-en pour réviser ou avancer sur d'autres projets!</p>
                </div>
              ) : (
                todayTasks.map((task) => {
                  const technique = TECHNIQUE_CONFIG[task.technique];
                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        'flex items-center gap-4 p-4 rounded-xl border transition-all',
                        task.completed 
                          ? 'bg-emerald-500/10 border-emerald-500/30' 
                          : 'bg-secondary/30 border-border/50 hover:bg-secondary/50'
                      )}
                    >
                      <button
                        onClick={() => !task.completed && onCompleteTask(task.id)}
                        className={cn(
                          'w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0',
                          task.completed
                            ? 'bg-emerald-500 border-emerald-500'
                            : 'border-muted-foreground/30 hover:border-primary hover:bg-primary/10'
                        )}
                      >
                        {task.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </button>
                      
                      <div className="flex-1 min-w-0">
                        <p className={cn('font-semibold', task.completed && 'line-through opacity-60')}>
                          {task.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-0.5">{task.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={cn('technique-badge', getTechniqueClass(task.technique))}>
                            {technique.name}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {task.duration}min
                          </span>
                          <span className="text-xs text-amber-400 font-medium">+{task.xpReward} XP</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {[...Array(task.difficulty)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="week" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
            {tasksByDay.map((day) => (
              <motion.div
                key={day.dayName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  'glass rounded-xl p-3',
                  isSameDay(day.date, new Date()) && 'ring-2 ring-primary'
                )}
              >
                <p className="text-xs font-medium text-muted-foreground uppercase text-center mb-2">
                  {day.dayName.slice(0, 3)}
                </p>
                <div className="space-y-2">
                  {day.tasks.slice(0, 2).map(task => (
                    <div 
                      key={task.id} 
                      className={cn(
                        'text-xs p-2 rounded-lg truncate',
                        task.completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-secondary/50'
                      )}
                    >
                      {task.title}
                    </div>
                  ))}
                  {day.tasks.length > 2 && (
                    <p className="text-xs text-muted-foreground text-center">
                      +{day.tasks.length - 2} plus
                    </p>
                  )}
                  {day.tasks.length === 0 && (
                    <p className="text-xs text-muted-foreground text-center py-2">Repos</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle className="text-lg">Toutes les tâches</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 max-h-[500px] overflow-y-auto">
              {discipline.tasks.map((task) => {
                const technique = TECHNIQUE_CONFIG[task.technique];
                return (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-lg border',
                      task.completed 
                        ? 'bg-emerald-500/5 border-emerald-500/20' 
                        : 'bg-secondary/20 border-border/30'
                    )}
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-sm font-medium', task.completed && 'line-through opacity-50')}>
                        {task.title}
                      </p>
                    </div>
                    <span className={cn('technique-badge text-[10px]', getTechniqueClass(task.technique))}>
                      {technique.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{format(task.scheduledFor, 'dd/MM')}</span>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Niveaux de compétence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {skillLevels.map((sl) => {
                const isUnlocked = discipline.level >= sl.minLevel;
                const isCurrent = sl.level === currentSkillLevel.level;
                
                return (
                  <div 
                    key={sl.level} 
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-xl border transition-all',
                      isUnlocked ? 'bg-secondary/30 border-border/50' : 'opacity-50'
                    )}
                  >
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center',
                      isUnlocked ? 'bg-emerald-500/20' : 'bg-secondary'
                    )}>
                      {isUnlocked ? (
                        isCurrent ? <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> : <Unlock className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Lock className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className={cn('font-semibold', sl.color)}>{sl.label}</p>
                        {isCurrent && <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">Actuel</span>}
                      </div>
                      <p className="text-xs text-muted-foreground">Niveau {sl.minLevel}+ requis</p>
                    </div>
                    {isUnlocked && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
