import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Repeat, 
  Plus, 
  Brain,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Calendar,
  TrendingUp,
  Code2,
  Brain as BrainIcon,
  Palette,
  BookOpen,
  RotateCcw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { SpacedRepetitionItem, DisciplineType } from '@/types';
import { DISCIPLINE_CONFIG } from '@/types';
import { differenceInDays } from 'date-fns';
import { cn } from '@/lib/utils';

interface SpacedRepetitionProps {
  items: SpacedRepetitionItem[];
  onAddItem: (content: string, discipline: DisciplineType) => void;
  onReview: (itemId: string, quality: number) => void;
}

const getDisciplineIcon = (id: string) => {
  switch (id) {
    case 'coding': return Code2;
    case 'exolab': return BrainIcon;
    case 'design': return Palette;
    default: return BookOpen;
  }
};

const qualityLabels = [
  { value: 0, label: 'Completement oublié', color: 'text-rose-500' },
  { value: 1, label: 'Très difficile', color: 'text-orange-500' },
  { value: 2, label: 'Difficile', color: 'text-amber-500' },
  { value: 3, label: 'Correct', color: 'text-blue-500' },
  { value: 4, label: 'Facile', color: 'text-emerald-500' },
  { value: 5, label: 'Très facile', color: 'text-emerald-400' },
];

export function SpacedRepetition({ items, onAddItem, onReview }: SpacedRepetitionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [newItem, setNewItem] = useState({ content: '', discipline: '' as DisciplineType });

  const today = new Date();
  const dueToday = items.filter(item => 
    differenceInDays(today, item.nextReview) >= 0
  );
  const upcoming = items.filter(item => 
    differenceInDays(item.nextReview, today) > 0 && 
    differenceInDays(item.nextReview, today) <= 7
  );
  const mastered = items.filter(item => item.repetitions >= 5);

  const handleAddItem = () => {
    if (!newItem.content || !newItem.discipline) return;
    onAddItem(newItem.content, newItem.discipline);
    setNewItem({ content: '', discipline: '' as DisciplineType });
    setIsDialogOpen(false);
  };

  const startReview = () => {
    if (dueToday.length === 0) return;
    setIsReviewMode(true);
    setCurrentReviewIndex(0);
    setShowAnswer(false);
  };

  const handleReview = (quality: number) => {
    const currentItem = dueToday[currentReviewIndex];
    onReview(currentItem.id, quality);
    
    if (currentReviewIndex < dueToday.length - 1) {
      setCurrentReviewIndex(prev => prev + 1);
      setShowAnswer(false);
    } else {
      setIsReviewMode(false);
      setCurrentReviewIndex(0);
      setShowAnswer(false);
    }
  };

  if (isReviewMode && dueToday.length > 0) {
    const currentItem = dueToday[currentReviewIndex];
    const config = DISCIPLINE_CONFIG[currentItem.discipline];
    const Icon = getDisciplineIcon(currentItem.discipline);
    const progress = ((currentReviewIndex + 1) / dueToday.length) * 100;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-[600px] flex flex-col items-center justify-center"
      >
        <Card className="glass-strong border-0 w-full max-w-2xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Repeat className="w-5 h-5 text-emerald-400" />
                Session de révision
              </CardTitle>
              <span className="text-sm text-muted-foreground">
                {currentReviewIndex + 1} / {dueToday.length}
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden mt-2">
              <motion.div
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-2">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${config.color}20` }}
              >
                <Icon className="w-4 h-4" style={{ color: config.color }} />
              </div>
              <span className="text-sm text-muted-foreground">{config.name}</span>
            </div>

            <div className="text-center py-8">
              <h3 className="text-2xl font-semibold mb-4">{currentItem.content}</h3>
              
              {!showAnswer ? (
                <Button onClick={() => setShowAnswer(true)} size="lg" className="gap-2">
                  <Brain className="w-5 h-5" />
                  Montrer la réponse
                </Button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-muted-foreground">Comment as-tu trouvé ?</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {qualityLabels.map((quality) => (
                      <Button
                        key={quality.value}
                        variant="outline"
                        size="sm"
                        onClick={() => handleReview(quality.value)}
                        className={cn('gap-1', quality.color)}
                      >
                        {quality.value === 0 && <XCircle className="w-4 h-4" />}
                        {quality.value === 5 && <CheckCircle2 className="w-4 h-4" />}
                        {quality.label}
                      </Button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <RotateCcw className="w-4 h-4" />
                {currentItem.repetitions} révisions
              </span>
              <span className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Facilité: {currentItem.easeFactor.toFixed(1)}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Répétition Espacée</h1>
          <p className="text-muted-foreground mt-1">
            Révise au moment optimal pour ancrer dans la mémoire long terme
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                Ajouter
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-strong border-border/50">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Repeat className="w-5 h-5 text-emerald-400" />
                  Nouvelle carte
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Discipline</label>
                  <Select 
                    value={newItem.discipline} 
                    onValueChange={(value) => setNewItem({ ...newItem, discipline: value as DisciplineType })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisis une discipline" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(DISCIPLINE_CONFIG).map(([id, config]) => {
                        const Icon = getDisciplineIcon(id);
                        return (
                          <SelectItem key={id} value={id}>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" style={{ color: config.color }} />
                              {config.name}
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Contenu à mémoriser</label>
                  <Textarea
                    placeholder="Ex: Qu'est-ce qu'une closure en JavaScript ?"
                    value={newItem.content}
                    onChange={(e) => setNewItem({ ...newItem, content: e.target.value })}
                    className="min-h-[100px]"
                  />
                </div>

                <Button 
                  onClick={handleAddItem} 
                  className="w-full gap-2"
                  disabled={!newItem.content || !newItem.discipline}
                >
                  <Plus className="w-4 h-4" />
                  Ajouter à la révision
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button 
            onClick={startReview} 
            disabled={dueToday.length === 0}
            className="gap-2"
          >
            <Brain className="w-4 h-4" />
            Réviser ({dueToday.length})
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{dueToday.length}</p>
                <p className="text-xs text-muted-foreground">À réviser aujourd'hui</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcoming.length}</p>
                <p className="text-xs text-muted-foreground">Cette semaine</p>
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
                <p className="text-2xl font-bold">{mastered.length}</p>
                <p className="text-xs text-muted-foreground">Maîtrisés</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Repeat className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{items.length}</p>
                <p className="text-xs text-muted-foreground">Total cartes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Liste des items */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Toutes les cartes
        </h2>

        {items.length === 0 ? (
          <Card className="glass border-0">
            <CardContent className="p-12 text-center">
              <Repeat className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <h3 className="text-lg font-medium mb-2">Commence ta collection</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-4">
                La répétition espacée utilise l'algorithme SM-2 pour te faire réviser 
                au moment optimal, juste avant que tu n'oublies.
              </p>
              <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Ajouter ma première carte
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => {
              const Icon = getDisciplineIcon(item.discipline);
              const config = DISCIPLINE_CONFIG[item.discipline];
              const isDue = differenceInDays(today, item.nextReview) >= 0;
              const daysUntil = differenceInDays(item.nextReview, today);
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={cn(
                    'glass rounded-xl p-4 border-0 card-hover',
                    isDue && 'ring-2 ring-rose-500/50'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${config.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: config.color }} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.content}</p>
                      
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <span className={cn(
                          'flex items-center gap-1',
                          isDue ? 'text-rose-400' : 'text-muted-foreground'
                        )}>
                          <Clock className="w-3 h-3" />
                          {isDue ? 'À réviser' : daysUntil === 1 ? 'Demain' : `Dans ${daysUntil} jours`}
                        </span>
                        <span className="text-muted-foreground flex items-center gap-1">
                          <RotateCcw className="w-3 h-3" />
                          {item.repetitions}x
                        </span>
                        <span className="text-muted-foreground flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {item.easeFactor.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    {isDue && (
                      <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
