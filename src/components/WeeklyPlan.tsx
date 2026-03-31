import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle2,
  Shuffle,
  BrainCircuit,
  Lightbulb,
  Repeat,
  TrendingUp,
  Code2,
  Brain,
  Palette
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Discipline, Task, DisciplineType } from '@/types';
import { TECHNIQUE_CONFIG, DISCIPLINE_CONFIG } from '@/types';
import { cn } from '@/lib/utils';
import { format, addWeeks, subWeeks, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';

interface WeeklyPlanProps {
  disciplines: Record<string, Discipline>;
  onCompleteTask: (disciplineId: string, taskId: string) => void;
}

const getTechniqueIcon = (technique: string) => {
  switch (technique) {
    case 'spaced-repetition': return Repeat;
    case 'interleaving': return Shuffle;
    case 'feynman': return Lightbulb;
    case 'active-recall': return BrainCircuit;
    case 'kaizen': return TrendingUp;
    default: return Clock;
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

export function WeeklyPlan({ disciplines, onCompleteTask }: WeeklyPlanProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  // Collecter toutes les tâches de toutes les disciplines
  const allTasks: (Task & { discipline: DisciplineType; disciplineName: string })[] = [];
  Object.entries(disciplines).forEach(([disciplineId, discipline]) => {
    discipline.tasks.forEach(task => {
      allTasks.push({
        ...task,
        discipline: disciplineId as DisciplineType,
        disciplineName: discipline.name
      });
    });
  });

  // Grouper les tâches par jour
  const tasksByDay = weekDays.map(day => ({
    date: day,
    dayName: format(day, 'EEEE', { locale: fr }),
    dayNumber: format(day, 'd'),
    month: format(day, 'MMM', { locale: fr }),
    isToday: isSameDay(day, new Date()),
    tasks: allTasks.filter(t => isSameDay(t.scheduledFor, day))
  }));

  const nextWeek = () => setCurrentWeek(addWeeks(currentWeek, 1));
  const prevWeek = () => setCurrentWeek(subWeeks(currentWeek, 1));

  // Statistiques de la semaine
  const weekTasks = allTasks.filter(t => 
    t.scheduledFor >= weekStart && t.scheduledFor <= weekEnd
  );
  const completedWeekTasks = weekTasks.filter(t => t.completed);
  const weekProgress = weekTasks.length > 0 ? (completedWeekTasks.length / weekTasks.length) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Plan Hebdomadaire</h1>
          <p className="text-muted-foreground mt-1">
            Optimisé avec l'entrelacement et la répétition espacée
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prevWeek}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="glass px-4 py-2 rounded-lg min-w-[200px] text-center">
            <span className="font-medium">
              {format(weekStart, 'd MMM', { locale: fr })} - {format(weekEnd, 'd MMM', { locale: fr })}
            </span>
          </div>
          <Button variant="outline" size="icon" onClick={nextWeek}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats de la semaine */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tâches cette semaine</p>
                <p className="text-2xl font-bold">{weekTasks.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Complétées</p>
                <p className="text-2xl font-bold">{completedWeekTasks.length}</p>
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
                <p className="text-sm text-muted-foreground">Progression</p>
                <p className="text-2xl font-bold">{weekProgress.toFixed(0)}%</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Heures prévues</p>
                <p className="text-2xl font-bold">
                  {(weekTasks.reduce((acc, t) => acc + t.duration, 0) / 60).toFixed(1)}h
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Barre de progression */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Progression de la semaine</span>
          <span className="font-medium">{completedWeekTasks.length} / {weekTasks.length}</span>
        </div>
        <div className="h-3 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full gradient-xp"
            initial={{ width: 0 }}
            animate={{ width: `${weekProgress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Calendrier hebdomadaire */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        {tasksByDay.map((day) => (
          <motion.div
            key={day.dayName}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'glass rounded-xl overflow-hidden',
              day.isToday && 'ring-2 ring-primary'
            )}
          >
            {/* Header du jour */}
            <div className={cn(
              'p-3 text-center border-b border-border/50',
              day.isToday && 'bg-primary/10'
            )}>
              <p className="text-xs text-muted-foreground uppercase">{day.dayName}</p>
              <p className={cn('text-xl font-bold', day.isToday && 'text-primary')}>
                {day.dayNumber}
              </p>
              <p className="text-[10px] text-muted-foreground">{day.month}</p>
            </div>

            {/* Tâches du jour */}
            <div className="p-2 space-y-2 min-h-[200px]">
              {day.tasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-xs">Repos</p>
                </div>
              ) : (
                day.tasks.map((task) => {
                  const TechniqueIcon = getTechniqueIcon(task.technique);
                  const config = DISCIPLINE_CONFIG[task.discipline];
                  const technique = TECHNIQUE_CONFIG[task.technique];
                  
                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={cn(
                        'p-2 rounded-lg border text-xs cursor-pointer transition-all',
                        task.completed 
                          ? 'bg-emerald-500/10 border-emerald-500/30' 
                          : 'bg-secondary/30 border-border/30 hover:bg-secondary/50'
                      )}
                      onClick={() => !task.completed && onCompleteTask(task.discipline, task.id)}
                    >
                      <div className="flex items-start gap-2">
                        <div 
                          className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                          style={{ background: `${config.color}20` }}
                        >
                          {task.discipline === 'coding' && <Code2 className="w-3 h-3" style={{ color: config.color }} />}
                          {task.discipline === 'exolab' && <Brain className="w-3 h-3" style={{ color: config.color }} />}
                          {task.discipline === 'design' && <Palette className="w-3 h-3" style={{ color: config.color }} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={cn('font-medium truncate', task.completed && 'line-through opacity-60')}>
                            {task.title}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            <TechniqueIcon className="w-3 h-3 text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground">{task.duration}min</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-1">
                        <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full', getTechniqueClass(task.technique))}>
                          {technique.name}
                        </span>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Légende des techniques */}
      <Card className="glass border-0">
        <CardHeader>
          <CardTitle className="text-lg">Techniques d'apprentissage utilisées</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {Object.entries(TECHNIQUE_CONFIG).map(([key, config]) => {
              const Icon = getTechniqueIcon(key);
              return (
                <div key={key} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${config.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: config.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium">{config.name}</p>
                    <p className="text-[10px] text-muted-foreground line-clamp-1">{config.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
