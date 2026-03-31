import { motion } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  Palette, 
  Flame, 
  Trophy, 
  Clock, 
  Target, 
  TrendingUp,
  CheckCircle2,
  Zap,
  Calendar,
  ArrowRight,
  Award,
  Repeat
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { UserStats, Discipline, Badge, Task, SpacedRepetitionItem } from '@/types';
import { DISCIPLINE_CONFIG, TECHNIQUE_CONFIG } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface DashboardProps {
  user: UserStats;
  disciplines: Record<string, Discipline>;
  badges: Badge[];
  todayTasks: (Task & { discipline: string })[];
  todayReviews: SpacedRepetitionItem[];
  onCompleteTask: (disciplineId: string, taskId: string) => void;
  top1Progress: { progress: number; currentHours: number; targetHours: number; daysRemaining: number };
  upcomingTasks: (Task & { discipline: string })[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function Dashboard({ 
  user, 
  disciplines, 
  badges, 
  todayTasks, 
  todayReviews, 
  onCompleteTask,
  top1Progress,
  upcomingTasks
}: DashboardProps) {
  const unlockedBadges = badges.filter(b => b.unlockedAt);
  const recentBadges = unlockedBadges.slice(-3);

  const getDisciplineIcon = (id: string) => {
    switch (id) {
      case 'coding': return Code2;
      case 'exolab': return Brain;
      case 'design': return Palette;
      default: return Zap;
    }
  };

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Bonjour, <span className="text-gradient-exolab">Apprenti</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Jour {90 - top1Progress.daysRemaining} sur 90 vers le <span className="text-amber-400 font-medium">Top 1%</span>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="font-bold">{user.currentStreak} jours</span>
          </div>
          <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span className="font-bold">Niveau {user.globalLevel}</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Heures d'apprentissage</p>
                <p className="text-2xl font-bold">{user.totalHoursLearned.toFixed(1)}h</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tâches complétées</p>
                <p className="text-2xl font-bold">{user.tasksCompleted}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Badges débloqués</p>
                <p className="text-2xl font-bold">{unlockedBadges.length}/{badges.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">À réviser aujourd'hui</p>
                <p className="text-2xl font-bold">{todayReviews.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Repeat className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Progression Top 1% */}
      <motion.div variants={itemVariants}>
        <Card className="glass border-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Target className="w-5 h-5 text-amber-400" />
              Progression vers le Top 1%
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{top1Progress.currentHours.toFixed(0)}h / {top1Progress.targetHours}h</span>
              <span className="font-medium">{top1Progress.progress.toFixed(2)}%</span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-xp"
                initial={{ width: 0 }}
                animate={{ width: `${top1Progress.progress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{top1Progress.daysRemaining} jours restants</span>
              <span className="text-amber-400 font-medium">
                {top1Progress.progress >= 1 ? 'Sur la bonne voie!' : 'Continue comme ça!'}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Disciplines */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Tes Disciplines
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(disciplines).map(([id, discipline]) => {
            const Icon = getDisciplineIcon(id);
            const config = DISCIPLINE_CONFIG[id as keyof typeof DISCIPLINE_CONFIG];
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="glass border-0 card-hover overflow-hidden">
                  <div className={`h-1 ${config.gradient}`} />
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ background: `linear-gradient(135deg, ${config.color}20, ${config.color}10)` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: config.color }} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{discipline.name}</h3>
                          <p className="text-xs text-muted-foreground capitalize">{discipline.skillLevel}</p>
                        </div>
                      </div>
                      <div className="level-badge">{discipline.level}</div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">XP</span>
                        <span>{discipline.xp} / {discipline.xpToNextLevel}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className="h-full"
                          style={{ background: config.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${(discipline.xp / discipline.xpToNextLevel) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-border/50">
                      <div className="text-center">
                        <p className="text-lg font-bold">{discipline.totalHours.toFixed(1)}h</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Total</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold">{discipline.tasksCompleted}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Tâches</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Tâches du jour */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Tâches du Jour
          </h2>
          <Card className="glass border-0">
            <CardContent className="p-4 space-y-3">
              {todayTasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Zap className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Aucune tâche pour aujourd'hui</p>
                  <p className="text-sm">Reviens demain pour plus de défis!</p>
                </div>
              ) : (
                todayTasks.map((task) => {
                  const config = DISCIPLINE_CONFIG[task.discipline as keyof typeof DISCIPLINE_CONFIG];
                  const technique = TECHNIQUE_CONFIG[task.technique];
                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-lg border transition-all',
                        task.completed 
                          ? 'bg-emerald-500/10 border-emerald-500/30' 
                          : 'bg-secondary/30 border-border/50 hover:bg-secondary/50'
                      )}
                    >
                      <button
                        onClick={() => !task.completed && onCompleteTask(task.discipline, task.id)}
                        className={cn(
                          'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                          task.completed
                            ? 'bg-emerald-500 border-emerald-500'
                            : 'border-muted-foreground/30 hover:border-primary'
                        )}
                      >
                        {task.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </button>
                      
                      <div className="flex-1 min-w-0">
                        <p className={cn('font-medium truncate', task.completed && 'line-through opacity-60')}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn('technique-badge', getTechniqueClass(task.technique))}>
                            {technique.name}
                          </span>
                          <span className="text-xs text-muted-foreground">{task.duration}min</span>
                          <span className="text-xs text-amber-400">+{task.xpReward} XP</span>
                        </div>
                      </div>

                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${config.color}20` }}
                      >
                        {task.discipline === 'coding' && <Code2 className="w-4 h-4" style={{ color: config.color }} />}
                        {task.discipline === 'exolab' && <Brain className="w-4 h-4" style={{ color: config.color }} />}
                        {task.discipline === 'design' && <Palette className="w-4 h-4" style={{ color: config.color }} />}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>

        {/* Badges récents et À venir */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5" />
              Badges Récents
            </h2>
            <Card className="glass border-0">
              <CardContent className="p-4">
                {recentBadges.length === 0 ? (
                  <div className="text-center py-6 text-muted-foreground">
                    <Trophy className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Aucun badge débloqué encore</p>
                    <p className="text-xs">Complète des tâches pour gagner des badges!</p>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    {recentBadges.map((badge) => (
                      <motion.div
                        key={badge.id}
                        whileHover={{ scale: 1.05 }}
                        className="flex-1 glass rounded-lg p-3 text-center"
                      >
                        <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-amber-500/20 flex items-center justify-center">
                          <Award className="w-5 h-5 text-amber-400" />
                        </div>
                        <p className="text-xs font-medium truncate">{badge.name}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <ArrowRight className="w-5 h-5" />
              Prochainement
            </h2>
            <Card className="glass border-0">
              <CardContent className="p-4 space-y-2">
                {upcomingTasks.slice(0, 3).map((task) => {
                  const config = DISCIPLINE_CONFIG[task.discipline as keyof typeof DISCIPLINE_CONFIG];
                  return (
                    <div key={task.id} className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30">
                      <div 
                        className="w-2 h-2 rounded-full"
                        style={{ background: config.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{task.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(task.scheduledFor, 'EEEE', { locale: fr })}
                        </p>
                      </div>
                      <span className="text-xs text-amber-400">+{task.xpReward} XP</span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
