import { motion } from 'framer-motion';
import { 
  Target, 
  TrendingUp, 
  Calendar,
  Clock,
  Zap,
  Trophy,
  Flame,
  CheckCircle2,
  Star,
  Code2,
  Brain,
  Palette
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { UserStats, Discipline } from '@/types';
import { NINETY_DAY_MILESTONES, DISCIPLINE_CONFIG } from '@/types';
import { cn } from '@/lib/utils';

interface Progress90DaysProps {
  user: UserStats;
  disciplines: Record<string, Discipline>;
  top1Progress: { progress: number; currentHours: number; targetHours: number; daysRemaining: number };
}

const getDisciplineIcon = (id: string) => {
  switch (id) {
    case 'coding': return Code2;
    case 'exolab': return Brain;
    case 'design': return Palette;
    default: return Zap;
  }
};

const weeklyGoals = [
  { week: 1, focus: 'Fondations', coding: 'HTML/CSS basics', exolab: 'Setup projet', design: 'Principes design' },
  { week: 2, focus: 'JavaScript Core', coding: 'JS fundamentals', exolab: 'API basics', design: 'Figma mastery' },
  { week: 3, focus: 'React Basics', coding: 'Components & Props', exolab: 'State management', design: 'UI components' },
  { week: 4, focus: 'TypeScript', coding: 'Types & Interfaces', exolab: 'Type safety', design: 'Design systems' },
  { week: 5, focus: 'Advanced React', coding: 'Hooks & Context', exolab: 'Custom hooks', design: 'Animations' },
  { week: 6, focus: 'Backend Intro', coding: 'Node.js & Express', exolab: 'Full-stack app', design: 'Responsive design' },
  { week: 7, focus: 'Databases', coding: 'SQL & NoSQL', exolab: 'Database design', design: 'Data visualization' },
  { week: 8, focus: 'Authentication', coding: 'JWT & OAuth', exolab: 'Auth system', design: 'User flows' },
  { week: 9, focus: 'AI Integration', coding: 'API AI', exolab: 'LLM prompts', design: 'AI interfaces' },
  { week: 10, focus: 'Deployment', coding: 'CI/CD', exolab: 'Production app', design: 'Portfolio' },
  { week: 11, focus: 'Optimization', coding: 'Performance', exolab: 'Scaling', design: 'Accessibility' },
  { week: 12, focus: 'Mastery', coding: 'Architecture', exolab: 'Advanced features', design: 'Brand identity' },
];

export function Progress90Days({ user, disciplines, top1Progress }: Progress90DaysProps) {
  const currentDay = 90 - top1Progress.daysRemaining;
  const currentWeek = Math.ceil(currentDay / 7);
  const dayProgress = (currentDay / 90) * 100;
  
  const nextMilestone = NINETY_DAY_MILESTONES.find(m => currentDay < m.day);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl glass-strong p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10" />
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Challenge <span className="text-gradient-xp">90 Jours</span>
              </h1>
              <p className="text-muted-foreground mt-1">
                De novice à top 1% en 3 mois d'apprentissage intensif
              </p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold text-amber-400">{currentDay}</p>
              <p className="text-sm text-muted-foreground">/ 90 jours</p>
            </div>
          </div>

          {/* Progress bar jour */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progression temporelle</span>
              <span className="font-medium">{dayProgress.toFixed(1)}%</span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-xp"
                initial={{ width: 0 }}
                animate={{ width: `${dayProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{top1Progress.progress.toFixed(2)}%</p>
                <p className="text-xs text-muted-foreground">Vers le Top 1%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{top1Progress.currentHours.toFixed(0)}h</p>
                <p className="text-xs text-muted-foreground">Heures investies</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{user.currentStreak}</p>
                <p className="text-xs text-muted-foreground">Jours consécutifs</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{user.tasksCompleted}</p>
                <p className="text-xs text-muted-foreground">Tâches complétées</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Jalons */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          Jalons du Programme
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {NINETY_DAY_MILESTONES.map((milestone, index) => {
            const isCompleted = currentDay >= milestone.day;
            const isCurrent = nextMilestone?.day === milestone.day;
            
            return (
              <motion.div
                key={milestone.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn(
                  'glass border-0 overflow-hidden',
                  isCompleted && 'ring-2 ring-emerald-500/50',
                  isCurrent && 'ring-2 ring-amber-500/50'
                )}>
                  <div className={cn(
                    'h-1',
                    isCompleted ? 'bg-emerald-500' : isCurrent ? 'bg-amber-500' : 'bg-secondary'
                  )} />
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className={cn(
                        'text-2xl font-bold',
                        isCompleted ? 'text-emerald-400' : isCurrent ? 'text-amber-400' : 'text-muted-foreground'
                      )}>
                        J{index + 1}
                      </span>
                      {isCompleted && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
                      {isCurrent && <Star className="w-6 h-6 text-amber-400" />}
                    </div>
                    <h3 className="font-semibold mb-1">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Jour {milestone.day}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Plan hebdomadaire */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Plan Hebdomadaire Détaillé
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {weeklyGoals.map((week) => {
            const isCurrentWeek = week.week === currentWeek;
            const isPastWeek = week.week < currentWeek;
            
            return (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className={cn(
                  'glass border-0 overflow-hidden',
                  isCurrentWeek && 'ring-2 ring-primary'
                )}>
                  <div className={cn(
                    'h-1',
                    isPastWeek ? 'bg-emerald-500' : isCurrentWeek ? 'bg-primary' : 'bg-secondary'
                  )} />
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted-foreground">Semaine {week.week}</span>
                      {isPastWeek && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      {isCurrentWeek && <Star className="w-4 h-4 text-primary" />}
                    </div>
                    <h3 className="font-semibold mb-3">{week.focus}</h3>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Code2 className="w-4 h-4 text-blue-400" />
                        <span className="text-muted-foreground truncate">{week.coding}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Brain className="w-4 h-4 text-violet-400" />
                        <span className="text-muted-foreground truncate">{week.exolab}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Palette className="w-4 h-4 text-pink-400" />
                        <span className="text-muted-foreground truncate">{week.design}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Progression par discipline */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Progression par Discipline
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(disciplines).map(([id, discipline]) => {
            const Icon = getDisciplineIcon(id);
            const config = DISCIPLINE_CONFIG[id as keyof typeof DISCIPLINE_CONFIG];
            const progress = (discipline.level / 20) * 100;
            
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="glass border-0">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `linear-gradient(135deg, ${config.color}30, ${config.color}10)` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: config.color }} />
                      </div>
                      <div>
                        <h3 className="font-semibold">{discipline.name}</h3>
                        <p className="text-xs text-muted-foreground capitalize">{discipline.skillLevel}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Niveau {discipline.level} / 20</span>
                        <span className="font-medium">{progress.toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className="h-full"
                          style={{ background: config.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-border/50">
                      <div className="text-center">
                        <p className="text-lg font-bold">{discipline.totalHours.toFixed(1)}h</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Heures</p>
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
      </div>

      {/* Message de motivation */}
      <Card className="glass border-0 bg-gradient-to-r from-primary/10 to-primary/5">
        <CardContent className="p-6 text-center">
          <Zap className="w-12 h-12 mx-auto mb-3 text-primary" />
          <h3 className="text-lg font-semibold mb-2">
            {top1Progress.daysRemaining > 0 
              ? `${top1Progress.daysRemaining} jours pour changer ta vie`
              : 'Félicitations! Tu as complété les 90 jours!'
            }
          </h3>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Le chemin vers l'excellence est fait de petites victoires quotidiennes. 
            Continue d'appliquer les techniques d'apprentissage et tu atteindras le top 1%.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
