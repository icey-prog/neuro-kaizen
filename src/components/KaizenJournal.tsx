import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Plus, 
  Calendar, 
  Lightbulb,
  Target,
  BookOpen,
  Code2,
  Brain,
  Palette
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { KaizenEntry, Discipline, DisciplineType } from '@/types';
import { DISCIPLINE_CONFIG } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface KaizenJournalProps {
  entries: KaizenEntry[];
  onAddEntry: (entry: Omit<KaizenEntry, 'id'>) => void;
  disciplines: Record<string, Discipline>;
}

const getDisciplineIcon = (id: string) => {
  switch (id) {
    case 'coding': return Code2;
    case 'exolab': return Brain;
    case 'design': return Palette;
    default: return BookOpen;
  }
};

export function KaizenJournal({ entries, onAddEntry, disciplines }: KaizenJournalProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({
    discipline: '' as DisciplineType,
    improvement: '',
    lesson: '',
    tomorrowGoal: '',
    reflection: ''
  });

  const handleSubmit = () => {
    if (!newEntry.discipline || !newEntry.improvement || !newEntry.lesson) return;
    
    onAddEntry({
      date: new Date(),
      discipline: newEntry.discipline,
      improvement: newEntry.improvement,
      lesson: newEntry.lesson,
      tomorrowGoal: newEntry.tomorrowGoal,
      reflection: newEntry.reflection
    });

    setNewEntry({
      discipline: '' as DisciplineType,
      improvement: '',
      lesson: '',
      tomorrowGoal: '',
      reflection: ''
    });
    setIsDialogOpen(false);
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
          <h1 className="text-3xl font-bold tracking-tight">Journal KAIZEN</h1>
          <p className="text-muted-foreground mt-1">
            Amélioration continue quotidienne - 1% meilleur chaque jour
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle entrée
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg glass-strong border-border/50">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-teal-400" />
                Nouvelle entrée KAIZEN
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Discipline</label>
                <Select 
                  value={newEntry.discipline} 
                  onValueChange={(value) => setNewEntry({ ...newEntry, discipline: value as DisciplineType })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choisis une discipline" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(disciplines).map(([id, discipline]) => {
                      const Icon = getDisciplineIcon(id);
                      return (
                        <SelectItem key={id} value={id}>
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4" style={{ color: DISCIPLINE_CONFIG[id as DisciplineType].color }} />
                            {discipline.name}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-400" />
                    Qu'est-ce que j'ai amélioré aujourd'hui ?
                  </span>
                </label>
                <Textarea
                  placeholder="Décris ton amélioration concrète..."
                  value={newEntry.improvement}
                  onChange={(e) => setNewEntry({ ...newEntry, improvement: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    Quelle leçon ai-je apprise ?
                  </span>
                </label>
                <Textarea
                  placeholder="La leçon clé d'aujourd'hui..."
                  value={newEntry.lesson}
                  onChange={(e) => setNewEntry({ ...newEntry, lesson: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-rose-400" />
                    Objectif pour demain
                  </span>
                </label>
                <Input
                  placeholder="Ce que je veux accomplir demain..."
                  value={newEntry.tomorrowGoal}
                  onChange={(e) => setNewEntry({ ...newEntry, tomorrowGoal: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-400" />
                    Réflexion sur la session (optionnel)
                  </span>
                </label>
                <Textarea
                  placeholder="Notes additionnelles..."
                  value={newEntry.reflection}
                  onChange={(e) => setNewEntry({ ...newEntry, reflection: e.target.value })}
                  className="min-h-[60px]"
                />
              </div>

              <Button 
                onClick={handleSubmit} 
                className="w-full gap-2"
                disabled={!newEntry.discipline || !newEntry.improvement || !newEntry.lesson}
              >
                <TrendingUp className="w-4 h-4" />
                Enregistrer l'entrée
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats KAIZEN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{entries.length}</p>
                <p className="text-xs text-muted-foreground">Entrées KAIZEN</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{entries.filter(e => e.lesson).length}</p>
                <p className="text-xs text-muted-foreground">Leçons apprises</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{entries.filter(e => e.tomorrowGoal).length}</p>
                <p className="text-xs text-muted-foreground">Objectifs définis</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Liste des entrées */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Historique des entrées
        </h2>

        {entries.length === 0 ? (
          <Card className="glass border-0">
            <CardContent className="p-12 text-center">
              <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <h3 className="text-lg font-medium mb-2">Commence ton journal KAIZEN</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-4">
                Le principe KAIZEN te demande de t'améliorer de 1% chaque jour. 
                Note tes progrès quotidiens pour construire des habitudes durables.
              </p>
              <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Créer ma première entrée
              </Button>
            </CardContent>
          </Card>
        ) : (
          <AnimatePresence>
            {entries.map((entry) => {
              const Icon = getDisciplineIcon(entry.discipline);
              const config = DISCIPLINE_CONFIG[entry.discipline];
              
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Card className="glass border-0 card-hover">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `linear-gradient(135deg, ${config.color}30, ${config.color}10)` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: config.color }} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">{disciplines[entry.discipline]?.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {format(entry.date, 'dd MMMM yyyy', { locale: fr })}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-start gap-2">
                                <TrendingUp className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Amélioration</p>
                                  <p className="text-sm">{entry.improvement}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-2">
                                <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Leçon</p>
                                  <p className="text-sm">{entry.lesson}</p>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              {entry.tomorrowGoal && (
                                <div className="flex items-start gap-2">
                                  <Target className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Objectif demain</p>
                                    <p className="text-sm">{entry.tomorrowGoal}</p>
                                  </div>
                                </div>
                              )}
                              
                              {entry.reflection && (
                                <div className="flex items-start gap-2">
                                  <BookOpen className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Réflexion</p>
                                    <p className="text-sm text-muted-foreground">{entry.reflection}</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}
