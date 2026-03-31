import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, 
  Gamepad2, 
  Tv, 
  Cookie, 
  Coffee, 
  BookOpen, 
  Music, 
  Footprints, 
  ShoppingBag, 
  Bath, 
  Phone, 
  Sparkles,
  Sun,
  Lock,
  Unlock,
  Plus,
  Star,
  Trophy,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { IRLReward } from '@/types';
import { cn } from '@/lib/utils';

interface IRLRewardsProps {
  rewards: IRLReward[];
  rewardPoints: number;
  onUnlockReward: (rewardId: string) => boolean;
  onResetReward: (rewardId: string) => void;
  onAddReward: (reward: Omit<IRLReward, 'id' | 'unlocked' | 'timesRedeemed'>) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Gamepad2,
  Tv,
  Cookie,
  Coffee,
  BookOpen,
  Music,
  Footprints,
  ShoppingBag,
  Bath,
  Phone,
  Sparkles,
  Sun,
  Gift
};

const categoryColors: Record<string, string> = {
  experience: '#8B5CF6',
  material: '#3B82F6',
  activity: '#10B981',
  food: '#F59E0B',
  other: '#6B7280'
};

const categoryLabels: Record<string, string> = {
  experience: 'Expérience',
  material: 'Matériel',
  activity: 'Activité',
  food: 'Nourriture',
  other: 'Autre'
};

export function IRLRewards({ rewards, rewardPoints, onUnlockReward, onResetReward, onAddReward }: IRLRewardsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showUnlockedOnly, setShowUnlockedOnly] = useState(false);
  const [newReward, setNewReward] = useState({
    title: '',
    description: '',
    icon: 'Gift',
    cost: 50,
    category: 'activity' as const
  });

  const unlockedRewards = rewards.filter(r => r.unlocked);
  const lockedRewards = rewards.filter(r => !r.unlocked);
  const displayRewards = showUnlockedOnly ? unlockedRewards : lockedRewards;

  const handleAddReward = () => {
    if (!newReward.title.trim()) return;
    onAddReward(newReward);
    setNewReward({
      title: '',
      description: '',
      icon: 'Gift',
      cost: 50,
      category: 'activity'
    });
    setIsDialogOpen(false);
  };

  const getRewardIcon = (iconName: string) => {
    const Icon = iconMap[iconName] || Gift;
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
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Gift className="w-8 h-8 text-rose-400" />
            Récompenses IRL
          </h1>
          <p className="text-muted-foreground mt-1">
            Gagne des points et débloque des récompenses réelles
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              Ajouter
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg glass-strong border-border/50">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-rose-400" />
                Nouvelle Récompense
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Titre</label>
                <Input
                  placeholder="Nom de la récompense..."
                  value={newReward.title}
                  onChange={(e) => setNewReward({ ...newReward, title: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  placeholder="Décris la récompense..."
                  value={newReward.description}
                  onChange={(e) => setNewReward({ ...newReward, description: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Catégorie</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(categoryLabels).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setNewReward({ ...newReward, category: key as any })}
                      className={cn(
                        'p-2 rounded-lg border text-sm transition-all',
                        newReward.category === key
                          ? 'border-primary bg-primary/10'
                          : 'border-border/50 hover:border-primary/50'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Coût (points)</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    value={newReward.cost}
                    onChange={(e) => setNewReward({ ...newReward, cost: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <span className="text-sm font-medium w-20 text-right">
                    {newReward.cost} pts
                  </span>
                </div>
              </div>

              <Button 
                onClick={handleAddReward} 
                className="w-full gap-2"
                disabled={!newReward.title.trim()}
              >
                <Plus className="w-4 h-4" />
                Ajouter la récompense
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Points Display */}
      <Card className="glass border-0 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400" />
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center shadow-lg">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Mes Points</p>
                <p className="text-4xl font-bold">{rewardPoints}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Récompenses débloquées</p>
              <p className="text-2xl font-bold">{unlockedRewards.length}/{rewards.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setShowUnlockedOnly(false)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
            !showUnlockedOnly
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            À débloquer ({lockedRewards.length})
          </span>
        </button>
        <button
          onClick={() => setShowUnlockedOnly(true)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
            showUnlockedOnly
              ? 'bg-emerald-500 text-white'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className="flex items-center gap-2">
            <Unlock className="w-4 h-4" />
            Débloquées ({unlockedRewards.length})
          </span>
        </button>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {displayRewards.map((reward, index) => {
            const RewardIcon = getRewardIcon(reward.icon);
            const canAfford = rewardPoints >= reward.cost;
            const categoryColor = categoryColors[reward.category];

            return (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={cn(
                  'glass border-0 overflow-hidden h-full',
                  reward.unlocked && 'ring-2 ring-emerald-500/50'
                )}>
                  {/* Category bar */}
                  <div 
                    className="h-1"
                    style={{ backgroundColor: categoryColor }}
                  />
                  
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${categoryColor}20` }}
                      >
                        <RewardIcon className="w-6 h-6" style={{ color: categoryColor }} />
                      </div>
                      
                      <Badge 
                        variant="secondary" 
                        className="text-xs"
                        style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}
                      >
                        {categoryLabels[reward.category]}
                      </Badge>
                    </div>

                    <h3 className="font-semibold mb-1">{reward.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{reward.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400" />
                        <span className="font-medium">{reward.cost}</span>
                      </div>

                      {reward.unlocked ? (
                        <div className="flex items-center gap-2">
                          <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Débloquée
                          </Badge>
                          <button
                            onClick={() => onResetReward(reward.id)}
                            className="text-muted-foreground hover:text-primary transition-colors"
                            title="Réutiliser cette récompense"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          disabled={!canAfford}
                          onClick={() => onUnlockReward(reward.id)}
                          className={cn(
                            'gap-1',
                            canAfford && 'bg-gradient-to-r from-amber-400 to-rose-400 text-white'
                          )}
                        >
                          <Lock className="w-3 h-3" />
                          Débloquer
                        </Button>
                      )}
                    </div>

                    {!canAfford && !reward.unlocked && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Il te manque {reward.cost - rewardPoints} points
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {displayRewards.length === 0 && (
        <Card className="glass border-0">
          <CardContent className="p-12 text-center">
            {showUnlockedOnly ? (
              <>
                <Unlock className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <h3 className="text-lg font-medium mb-2">Aucune récompense débloquée</h3>
                <p className="text-muted-foreground">Complète des tâches pour gagner des points !</p>
              </>
            ) : (
              <>
                <Gift className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <h3 className="text-lg font-medium mb-2">Toutes les récompenses sont débloquées !</h3>
                <p className="text-muted-foreground">Tu es un champion ! 🎉</p>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
