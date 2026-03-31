import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sun, 
  Moon, 
  Plus, 
  CheckCircle2, 
  Circle,
  TrendingUp,
  Zap,
  Target,
  X,
  Save,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { DailyPlanEntry } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface DailyPlannerProps {
  todayPlan?: DailyPlanEntry;
  onSavePlan: (plan: Omit<DailyPlanEntry, 'id'>) => void;
}

const moodEmojis = ['😴', '😕', '😐', '🙂', '🤩'];

export function DailyPlanner({ todayPlan, onSavePlan }: DailyPlannerProps) {
  const [intentions, setIntentions] = useState<string[]>(todayPlan?.morningIntentions || []);
  const [newIntention, setNewIntention] = useState('');
  const [eveningReflection, setEveningReflection] = useState(todayPlan?.eveningReflection || '');
  const [wins, setWins] = useState<string[]>(todayPlan?.wins || []);
  const [newWin, setNewWin] = useState('');
  const [improvements, setImprovements] = useState<string[]>(todayPlan?.improvements || []);
  const [newImprovement, setNewImprovement] = useState('');
  const [mood, setMood] = useState(todayPlan?.mood || 3);
  const [energy, setEnergy] = useState(todayPlan?.energy || 3);
  const [focus, setFocus] = useState(todayPlan?.focus || 3);
  const [isEveningMode, setIsEveningMode] = useState(false);

  const currentHour = new Date().getHours();
  const isMorning = currentHour >= 5 && currentHour < 18;

  useEffect(() => {
    setIsEveningMode(!isMorning);
  }, []);

  const handleSave = () => {
    onSavePlan({
      date: new Date(),
      morningIntentions: intentions,
      eveningReflection,
      wins,
      improvements,
      mood,
      energy,
      focus
    });
  };

  const addIntention = () => {
    if (!newIntention.trim()) return;
    setIntentions([...intentions, newIntention.trim()]);
    setNewIntention('');
  };

  const removeIntention = (index: number) => {
    setIntentions(intentions.filter((_, i) => i !== index));
  };

  const addWin = () => {
    if (!newWin.trim()) return;
    setWins([...wins, newWin.trim()]);
    setNewWin('');
  };

  const removeWin = (index: number) => {
    setWins(wins.filter((_, i) => i !== index));
  };

  const addImprovement = () => {
    if (!newImprovement.trim()) return;
    setImprovements([...improvements, newImprovement.trim()]);
    setNewImprovement('');
  };

  const removeImprovement = (index: number) => {
    setImprovements(improvements.filter((_, i) => i !== index));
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
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            {isEveningMode ? (
              <><Moon className="w-8 h-8 text-indigo-400" /> Plan de Soirée</>
            ) : (
              <><Sun className="w-8 h-8 text-amber-400" /> Plan du Jour</>
            )}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isEveningMode 
              ? 'Réfléchis à ta journée et prépare demain' 
              : 'Définis tes intentions pour aujourd\'hui'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {format(new Date(), 'EEEE d MMMM', { locale: fr })}
          </span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsEveningMode(!isEveningMode)}
            className="gap-2"
          >
            {isEveningMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {isEveningMode ? 'Mode Matin' : 'Mode Soir'}
          </Button>
        </div>
      </div>

      {/* Toggle Mode */}
      <div className="flex gap-2 p-1 glass rounded-xl">
        <button
          onClick={() => setIsEveningMode(false)}
          className={cn(
            'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all',
            !isEveningMode 
              ? 'bg-primary text-primary-foreground shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className="flex items-center justify-center gap-2">
            <Sun className="w-4 h-4" />
            Intentions du Matin
          </span>
        </button>
        <button
          onClick={() => setIsEveningMode(true)}
          className={cn(
            'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all',
            isEveningMode 
              ? 'bg-indigo-500 text-white shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className="flex items-center justify-center gap-2">
            <Moon className="w-4 h-4" />
            Réflexion du Soir
          </span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!isEveningMode ? (
          <motion.div
            key="morning"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            {/* Intentions */}
            <Card className="glass border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-rose-400" />
                  Mes Intentions pour Aujourd'hui
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ce que je veux accomplir aujourd'hui..."
                    value={newIntention}
                    onChange={(e) => setNewIntention(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addIntention()}
                    className="flex-1"
                  />
                  <Button onClick={addIntention} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  {intentions.map((intention, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50"
                    >
                      <Circle className="w-5 h-5 text-muted-foreground" />
                      <span className="flex-1">{intention}</span>
                      <button 
                        onClick={() => removeIntention(index)}
                        className="text-muted-foreground hover:text-rose-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                  {intentions.length === 0 && (
                    <p className="text-center text-muted-foreground py-4">
                      Ajoute tes intentions pour aujourd'hui
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* État actuel */}
            <Card className="glass border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Mon État Ce Matin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {/* Humeur */}
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Humeur</p>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          onClick={() => setMood(value)}
                          className={cn(
                            'text-2xl transition-transform hover:scale-110',
                            mood >= value ? 'opacity-100' : 'opacity-30'
                          )}
                        >
                          {moodEmojis[value - 1]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Énergie */}
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Énergie</p>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          onClick={() => setEnergy(value)}
                          className={cn(
                            'text-lg transition-transform hover:scale-110',
                            energy >= value ? 'opacity-100' : 'opacity-30'
                          )}
                        >
                          🔋
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Focus */}
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Focus</p>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          onClick={() => setFocus(value)}
                          className={cn(
                            'text-lg transition-transform hover:scale-110',
                            focus >= value ? 'opacity-100' : 'opacity-30'
                          )}
                        >
                          🎯
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="evening"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Wins */}
            <Card className="glass border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  Mes Victoires du Jour
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ce que j'ai accompli aujourd'hui..."
                    value={newWin}
                    onChange={(e) => setNewWin(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addWin()}
                    className="flex-1"
                  />
                  <Button onClick={addWin} size="icon" className="bg-emerald-500 hover:bg-emerald-600">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  {wins.map((win, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="flex-1">{win}</span>
                      <button 
                        onClick={() => removeWin(index)}
                        className="text-muted-foreground hover:text-rose-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                  {wins.length === 0 && (
                    <p className="text-center text-muted-foreground py-4">
                      Note tes victoires, même les plus petites !
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Improvements */}
            <Card className="glass border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400 rotate-180" />
                  Ce que je peux Améliorer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ce qui n'a pas fonctionné aujourd'hui..."
                    value={newImprovement}
                    onChange={(e) => setNewImprovement(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addImprovement()}
                    className="flex-1"
                  />
                  <Button onClick={addImprovement} size="icon" variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  {improvements.map((improvement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20"
                    >
                      <Circle className="w-5 h-5 text-amber-400" />
                      <span className="flex-1">{improvement}</span>
                      <button 
                        onClick={() => removeImprovement(index)}
                        className="text-muted-foreground hover:text-rose-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Réflexion */}
            <Card className="glass border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-400" />
                  Réflexion sur la Journée
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Comment s'est passée ta journée ? Qu'as-tu ressenti ?"
                  value={eveningReflection}
                  onChange={(e) => setEveningReflection(e.target.value)}
                  className="min-h-[120px]"
                />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg" className="gap-2">
          <Save className="w-4 h-4" />
          Enregistrer mon Plan
        </Button>
      </div>
    </motion.div>
  );
}
