import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, 
  Plus, 
  Search, 
  BookOpen,
  Code2,
  Brain,
  Palette,
  Star,
  Edit3,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { FeynmanNote, DisciplineType } from '@/types';
import { DISCIPLINE_CONFIG } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';


interface FeynmanNotesProps {
  notes: FeynmanNote[];
  onAddNote: (note: Omit<FeynmanNote, 'id' | 'createdAt'>) => void;
}

const getDisciplineIcon = (id: string) => {
  switch (id) {
    case 'coding': return Code2;
    case 'exolab': return Brain;
    case 'design': return Palette;
    default: return BookOpen;
  }
};

export function FeynmanNotes({ notes, onAddNote }: FeynmanNotesProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [expandedNote, setExpandedNote] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  
  const [newNote, setNewNote] = useState({
    concept: '',
    simpleExplanation: '',
    analogies: [''],
    gaps: [''],
    refinedExplanation: '',
    discipline: '' as DisciplineType,
    masteryLevel: 0
  });

  const handleSubmit = () => {
    if (!newNote.discipline || !newNote.concept || !newNote.simpleExplanation) return;
    
    onAddNote({
      concept: newNote.concept,
      simpleExplanation: newNote.simpleExplanation,
      analogies: newNote.analogies.filter(a => a.trim()),
      gaps: newNote.gaps.filter(g => g.trim()),
      refinedExplanation: newNote.refinedExplanation,
      discipline: newNote.discipline,
      masteryLevel: newNote.masteryLevel
    });

    setNewNote({
      concept: '',
      simpleExplanation: '',
      analogies: [''],
      gaps: [''],
      refinedExplanation: '',
      discipline: '' as DisciplineType,
      masteryLevel: 0
    });
    setIsDialogOpen(false);
  };

  const addAnalogy = () => setNewNote({ ...newNote, analogies: [...newNote.analogies, ''] });
  const addGap = () => setNewNote({ ...newNote, gaps: [...newNote.gaps, ''] });
  
  const updateAnalogy = (index: number, value: string) => {
    const newAnalogies = [...newNote.analogies];
    newAnalogies[index] = value;
    setNewNote({ ...newNote, analogies: newAnalogies });
  };
  
  const updateGap = (index: number, value: string) => {
    const newGaps = [...newNote.gaps];
    newGaps[index] = value;
    setNewNote({ ...newNote, gaps: newGaps });
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.simpleExplanation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDiscipline = selectedDiscipline === 'all' || note.discipline === selectedDiscipline;
    return matchesSearch && matchesDiscipline;
  });

  const getMasteryColor = (level: number) => {
    if (level >= 80) return 'text-emerald-400';
    if (level >= 60) return 'text-blue-400';
    if (level >= 40) return 'text-amber-400';
    return 'text-rose-400';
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
          <h1 className="text-3xl font-bold tracking-tight">Notes Feynman</h1>
          <p className="text-muted-foreground mt-1">
            Explique simplement pour maîtriser complètement
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle note
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl glass-strong border-border/50 max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-rose-400" />
                Méthode Feynman
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Discipline</label>
                <Select 
                  value={newNote.discipline} 
                  onValueChange={(value) => setNewNote({ ...newNote, discipline: value as DisciplineType })}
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
                <label className="text-sm font-medium mb-2 block">Concept à maîtriser</label>
                <Input
                  placeholder="Ex: Les closures en JavaScript..."
                  value={newNote.concept}
                  onChange={(e) => setNewNote({ ...newNote, concept: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-blue-400" />
                    Étape 1: Explique comme à un enfant de 12 ans
                  </span>
                </label>
                <Textarea
                  placeholder="Utilise des mots simples, pas de jargon technique..."
                  value={newNote.simpleExplanation}
                  onChange={(e) => setNewNote({ ...newNote, simpleExplanation: e.target.value })}
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Étape 2: Analogies (optionnel)
                  </span>
                </label>
                {newNote.analogies.map((analogy, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      placeholder={`Analogie ${index + 1}...`}
                      value={analogy}
                      onChange={(e) => updateAnalogy(index, e.target.value)}
                    />
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={addAnalogy} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter une analogie
                </Button>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <Search className="w-4 h-4 text-rose-400" />
                    Étape 3: Lacunes identifiées (optionnel)
                  </span>
                </label>
                {newNote.gaps.map((gap, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      placeholder={`Lacune ${index + 1}...`}
                      value={gap}
                      onChange={(e) => updateGap(index, e.target.value)}
                    />
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={addGap} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter une lacune
                </Button>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    Étape 4: Explication raffinée (optionnel)
                  </span>
                </label>
                <Textarea
                  placeholder="Après avoir comblé les lacunes, réécris ton explication..."
                  value={newNote.refinedExplanation}
                  onChange={(e) => setNewNote({ ...newNote, refinedExplanation: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Niveau de maîtrise estimé</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={newNote.masteryLevel}
                  onChange={(e) => setNewNote({ ...newNote, masteryLevel: parseInt(e.target.value) })}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Débutant</span>
                  <span className={getMasteryColor(newNote.masteryLevel)}>{newNote.masteryLevel}%</span>
                  <span>Expert</span>
                </div>
              </div>

              <Button 
                onClick={handleSubmit} 
                className="w-full gap-2"
                disabled={!newNote.discipline || !newNote.concept || !newNote.simpleExplanation}
              >
                <Lightbulb className="w-4 h-4" />
                Enregistrer la note
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{notes.length}</p>
                <p className="text-xs text-muted-foreground">Notes Feynman</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {notes.reduce((acc, n) => acc + n.analogies.length, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Analogies créées</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Star className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {notes.length > 0 ? Math.round(notes.reduce((acc, n) => acc + n.masteryLevel, 0) / notes.length) : 0}%
                </p>
                <p className="text-xs text-muted-foreground">Maîtrise moyenne</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {new Set(notes.map(n => n.discipline)).size}
                </p>
                <p className="text-xs text-muted-foreground">Disciplines couvertes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un concept..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Toutes les disciplines" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les disciplines</SelectItem>
            {Object.entries(DISCIPLINE_CONFIG).map(([id, config]) => (
              <SelectItem key={id} value={id}>{config.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Liste des notes */}
      <div className="space-y-4">
        {filteredNotes.length === 0 ? (
          <Card className="glass border-0">
            <CardContent className="p-12 text-center">
              <Lightbulb className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <h3 className="text-lg font-medium mb-2">Commence ta collection Feynman</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-4">
                La méthode Feynman est la technique ultime pour maîtriser n'importe quel concept. 
                Explique simplement et identifie tes lacunes.
              </p>
              <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Créer ma première note
              </Button>
            </CardContent>
          </Card>
        ) : (
          <AnimatePresence>
            {filteredNotes.map((note) => {
              const Icon = getDisciplineIcon(note.discipline);
              const config = DISCIPLINE_CONFIG[note.discipline];
              const isExpanded = expandedNote === note.id;
              
              return (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Card className="glass border-0 card-hover overflow-hidden">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `linear-gradient(135deg, ${config.color}30, ${config.color}10)` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: config.color }} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-lg">{note.concept}</h3>
                              <Badge variant="secondary" className={getMasteryColor(note.masteryLevel)}>
                                {note.masteryLevel}% maîtrisé
                              </Badge>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {format(note.createdAt, 'dd MMM yyyy', { locale: fr })}
                            </span>
                          </div>

                          <div className="mt-3 p-3 rounded-lg bg-secondary/30">
                            <p className="text-sm text-muted-foreground mb-1">Explication simple:</p>
                            <p className="text-sm">{note.simpleExplanation}</p>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                {note.analogies.length > 0 && (
                                  <div className="mt-3">
                                    <p className="text-sm text-muted-foreground mb-2">Analogies:</p>
                                    <div className="flex flex-wrap gap-2">
                                      {note.analogies.map((analogy, i) => (
                                        <span key={i} className="text-xs px-2 py-1 rounded-full bg-amber-500/20 text-amber-400">
                                          {analogy}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {note.gaps.length > 0 && (
                                  <div className="mt-3">
                                    <p className="text-sm text-muted-foreground mb-2">Lacunes identifiées:</p>
                                    <ul className="space-y-1">
                                      {note.gaps.map((gap, i) => (
                                        <li key={i} className="text-sm text-rose-400 flex items-center gap-2">
                                          <span className="w-1 h-1 rounded-full bg-rose-400" />
                                          {gap}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {note.refinedExplanation && (
                                  <div className="mt-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                                    <p className="text-sm text-muted-foreground mb-1">Explication raffinée:</p>
                                    <p className="text-sm">{note.refinedExplanation}</p>
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setExpandedNote(isExpanded ? null : note.id)}
                            className="mt-2"
                          >
                            {isExpanded ? (
                              <><ChevronUp className="w-4 h-4 mr-1" /> Voir moins</>
                            ) : (
                              <><ChevronDown className="w-4 h-4 mr-1" /> Voir plus</>
                            )}
                          </Button>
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
