import { motion } from 'framer-motion';
import { 
  Award, 
  Lock, 
  Unlock,
  Trophy,
  Flame,
  Star,
  Footprints,
  Sword,
  Cpu,
  Sparkles,
  Medal,
  Crown,
  BookOpen,
  Infinity,
  CalendarCheck
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { Badge } from '@/types';

interface BadgesProps {
  badges: Badge[];
}

const getBadgeIcon = (iconName: string) => {
  switch (iconName) {
    case 'Footprints': return Footprints;
    case 'Flame': return Flame;
    case 'Sword': return Sword;
    case 'Cpu': return Cpu;
    case 'Sparkles': return Sparkles;
    case 'CalendarCheck': return CalendarCheck;
    case 'Medal': return Medal;
    case 'Crown': return Crown;
    case 'BookOpen': return BookOpen;
    case 'Infinity': return Infinity;
    default: return Award;
  }
};

export function Badges({ badges }: BadgesProps) {
  const unlockedBadges = badges.filter(b => b.unlockedAt);
  const lockedBadges = badges.filter(b => !b.unlockedAt);
  const unlockProgress = (unlockedBadges.length / badges.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tes Badges</h1>
        <p className="text-muted-foreground mt-1">
          Collectionne tous les badges en progressant dans ton apprentissage
        </p>
      </div>

      {/* Progression globale */}
      <Card className="glass border-0 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{unlockedBadges.length} / {badges.length}</h2>
                <p className="text-muted-foreground">Badges débloqués</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-amber-400">{unlockProgress.toFixed(0)}%</p>
              <p className="text-sm text-muted-foreground">Complété</p>
            </div>
          </div>
          
          <div className="h-4 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500"
              initial={{ width: 0 }}
              animate={{ width: `${unlockProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Badges débloqués */}
      {unlockedBadges.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Unlock className="w-5 h-5 text-emerald-400" />
            Badges Débloqués ({unlockedBadges.length})
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {unlockedBadges.map((badge, index) => {
              const Icon = getBadgeIcon(badge.icon);
              
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, type: 'spring' }}
                >
                  <Card className="glass border-0 card-hover overflow-hidden group">
                    <div className="h-1 bg-gradient-to-r from-amber-400 to-orange-500" />
                    <CardContent className="p-5 text-center">
                      <motion.div 
                        className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform"
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                      >
                        <Icon className="w-8 h-8 text-amber-400" />
                      </motion.div>
                      <h3 className="font-semibold text-sm mb-1">{badge.name}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                      <p className="text-[10px] text-emerald-400">
                        Débloqué le {badge.unlockedAt && new Date(badge.unlockedAt).toLocaleDateString('fr-FR')}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Badges verrouillés */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Lock className="w-5 h-5 text-muted-foreground" />
          Badges à Débloquer ({lockedBadges.length})
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {lockedBadges.map((badge, index) => {
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="glass border-0 opacity-60 hover:opacity-80 transition-opacity">
                  <CardContent className="p-5 text-center">
                    <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-secondary flex items-center justify-center">
                      <Lock className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{badge.name}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                    <p className="text-[10px] text-muted-foreground">
                      Condition: {badge.condition.type === 'xp' && `${badge.condition.value} XP`}
                      {badge.condition.type === 'streak' && `${badge.condition.value} jours de streak`}
                      {badge.condition.type === 'tasks' && `${badge.condition.value} tâches`}
                      {badge.condition.type === 'discipline' && `${badge.condition.value} tâches discipline`}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Message d'encouragement */}
      <Card className="glass border-0 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
        <CardContent className="p-6 text-center">
          <Star className="w-12 h-12 mx-auto mb-3 text-amber-400" />
          <h3 className="text-lg font-semibold mb-2">Continue sur cette lancée !</h3>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Chaque badge représente une étape vers le top 1%. Reste discipliné, 
            maintiens ta streak et les badges suivront naturellement.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
