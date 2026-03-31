import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  CheckCircle2, 
  Circle,
  Calendar,
  GraduationCap,
  User,
  Heart,
  Briefcase,
  MoreHorizontal,
  ArrowUp,
  Minus,
  ArrowDown,
  Trash2,
  Clock
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { CustomTask } from '@/types';
import { CUSTOM_TASK_CATEGORIES, PRIORITY_CONFIG } from '@/types';
import { format, isSameDay } from 'date-fns';
import { cn } from '@/lib/utils';

interface CustomTasksProps {
  tasks: CustomTask[];
  onAddTask: (task: Omit<CustomTask, 'id' | 'createdAt' | 'completed'>) => void;
  onCompleteTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

const categoryIcons: Record<string, React.ElementType> = {
  learning: GraduationCap,
  personal: User,
  health: Heart,
  work: Briefcase,
  other: MoreHorizontal
};

const priorityIcons: Record<string, React.ElementType> = {
  low: ArrowDown,
  medium: Minus,
  high: ArrowUp
};

export function CustomTasks({ tasks, onAddTask, onCompleteTask, onDeleteTask }: CustomTasksProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'learning' as const,
    priority: 'medium' as const,
    scheduledFor: new Date(),
    xpReward: 25
  });

  const today = new Date();
  const todayTasks = tasks.filter(t => isSameDay(t.scheduledFor, today) && !t.completed);
  const upcomingTasks = tasks.filter(t => t.scheduledFor > today && !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  const handleSubmit = () => {
    if (!newTask.title.trim()) return;
    
    onAddTask({
      ...newTask,
      scheduledFor: new Date(newTask.scheduledFor)
    });

    setNewTask({
      title: '',
      description: '',
      category: 'learning',
      priority: 'medium',
      scheduledFor: new Date(),
      xpReward: 25
    });
    setIsDialogOpen(false);
  };

  const getCategoryIcon = (category: string) => {
    const Icon = categoryIcons[category] || MoreHorizontal;
    return Icon;
  };

  const getPriorityIcon = (priority: string) => {
    const Icon = priorityIcons[priority] || Minus;
    return Icon;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mes Tâches</h1>
          <p className="text-muted-foreground mt-1">
            Gère tes objectifs personnels au quotidien
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle tâche
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg glass-strong border-border/50">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                Nouvelle Tâche
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Titre</label>
                <Input
                  placeholder="Que dois-tu faire ?"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description (optionnel)</label>
                <Textarea
                  placeholder="Détails supplémentaires..."
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Catégorie</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(CUSTOM_TASK_CATEGORIES).map(([key, config]) => {
                      const Icon = getCategoryIcon(key);
                      return (
                        <button
                          key={key}
                          onClick={() => setNewTask({ ...newTask, category: key as any })}
                          className={cn(
                            'flex items-center gap-2 p-2 rounded-lg border transition-all text-sm',
                            newTask.category === key
                              ? 'border-primary bg-primary/10'
                              : 'border-border/50 hover:border-primary/50'
                          )}
                        >
                          <Icon className="w-4 h-4" style={{ color: config.color }} />
                          <span className="truncate">{config.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Priorité</label>
                  <div className="space-y-2">
                    {Object.entries(PRIORITY_CONFIG).map(([key, config]) => {
                      const Icon = getPriorityIcon(key);
                      return (
                        <button
                          key={key}
                          onClick={() => setNewTask({ ...newTask, priority: key as any })}
                          className={cn(
                            'flex items-center gap-2 p-2 rounded-lg border transition-all text-sm w-full',
                            newTask.priority === key
                              ? 'border-primary bg-primary/10'
                              : 'border-border/50 hover:border-primary/50'
                          )}
                        >
                          <Icon className="w-4 h-4" style={{ color: config.color }} />
                          <span>{config.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Date</label>
                <Input
                  type="date"
                  value={format(newTask.scheduledFor, 'yyyy-MM-dd')}
                  onChange={(e) => setNewTask({ ...newTask, scheduledFor: new Date(e.target.value) })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Récompense XP</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={newTask.xpReward}
                    onChange={(e) => setNewTask({ ...newTask, xpReward: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <span className="text-sm font-medium w-16 text-right">
                    {newTask.xpReward} XP
                  </span>
                </div>
              </div>

              <Button 
                onClick={handleSubmit} 
                className="w-full gap-2"
                disabled={!newTask.title.trim()}
              >
                <Plus className="w-4 h-4" />
                Ajouter la tâche
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{todayTasks.length}</p>
                <p className="text-xs text-muted-foreground">Aujourd'hui</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcomingTasks.length}</p>
                <p className="text-xs text-muted-foreground">À venir</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedTasks.length}</p>
                <p className="text-xs text-muted-foreground">Complétées</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tâches d'aujourd'hui */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Aujourd'hui
        </h2>

        <div className="space-y-2">
          <AnimatePresence>
            {todayTasks.length === 0 ? (
              <Card className="glass border-0">
                <CardContent className="p-8 text-center text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Pas de tâches pour aujourd'hui</p>
                  <p className="text-sm">Ajoute une nouvelle tâche pour commencer !</p>
                </CardContent>
              </Card>
            ) : (
              todayTasks.map((task) => {
                const CategoryIcon = getCategoryIcon(task.category);
                const PriorityIcon = getPriorityIcon(task.priority);
                const categoryConfig = CUSTOM_TASK_CATEGORIES[task.category as keyof typeof CUSTOM_TASK_CATEGORIES];
                const priorityConfig = PRIORITY_CONFIG[task.priority as keyof typeof PRIORITY_CONFIG];

                return (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="group"
                  >
                    <Card className="glass border-0 card-hover overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => onCompleteTask(task.id)}
                            className="mt-1 w-6 h-6 rounded-full border-2 border-muted-foreground/30 hover:border-emerald-500 hover:bg-emerald-500/10 flex items-center justify-center transition-all"
                          >
                            <Circle className="w-4 h-4" />
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold">{task.title}</h3>
                              <Badge 
                                variant="secondary" 
                                className="text-xs"
                                style={{ backgroundColor: `${categoryConfig.color}20`, color: categoryConfig.color }}
                              >
                                <CategoryIcon className="w-3 h-3 mr-1" />
                                {categoryConfig.name}
                              </Badge>
                              <Badge 
                                variant="secondary" 
                                className="text-xs"
                                style={{ backgroundColor: `${priorityConfig.color}20`, color: priorityConfig.color }}
                              >
                                <PriorityIcon className="w-3 h-3 mr-1" />
                                {priorityConfig.name}
                              </Badge>
                            </div>
                            
                            {task.description && (
                              <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                            )}

                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-amber-400 font-medium">
                                +{task.xpReward} XP
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => onDeleteTask(task.id)}
                            className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-rose-400 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tâches complétées récentes */}
      {completedTasks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            Récemment Complétées
          </h2>

          <div className="space-y-2">
            <AnimatePresence>
              {completedTasks.slice(0, 5).map((task) => {
                const CategoryIcon = getCategoryIcon(task.category);
                const categoryConfig = CUSTOM_TASK_CATEGORIES[task.category as keyof typeof CUSTOM_TASK_CATEGORIES];

                return (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="opacity-60"
                  >
                    <Card className="glass border-0 bg-emerald-500/5">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="flex-1 line-through">{task.title}</span>
                          <Badge 
                            variant="secondary" 
                            className="text-xs"
                            style={{ backgroundColor: `${categoryConfig.color}20`, color: categoryConfig.color }}
                          >
                            <CategoryIcon className="w-3 h-3 mr-1" />
                            {categoryConfig.name}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}
    </motion.div>
  );
}
