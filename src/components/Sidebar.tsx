import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Code2, 
  Brain, 
  Palette, 
  Calendar, 
  TrendingUp, 
  BookOpen, 
  Repeat, 
  Award,
  Target,
  Zap,
  Flame,
  Sun,
  CheckSquare,
  Gift,
  Star
} from 'lucide-react';
import type { UserStats } from '@/types';
import { cn } from '@/lib/utils';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: any) => void;
  user: UserStats;
  rewardPoints?: number;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'daily', label: 'Plan Quotidien', icon: Sun },
  { id: 'tasks', label: 'Mes Tâches', icon: CheckSquare },
  { id: 'coding', label: 'Code Mastery', icon: Code2 },
  { id: 'exolab', label: 'EXOLAB AI', icon: Brain },
  { id: 'design', label: 'Design Vision', icon: Palette },
  { id: 'weekly', label: 'Plan Hebdo', icon: Calendar },
  { id: 'progress', label: '90 Jours', icon: Target },
  { id: 'rewards', label: 'Récompenses', icon: Gift },
  { id: 'kaizen', label: 'Journal KAIZEN', icon: TrendingUp },
  { id: 'feynman', label: 'Notes Feynman', icon: BookOpen },
  { id: 'spaced', label: 'Répétition', icon: Repeat },
  { id: 'badges', label: 'Badges', icon: Award },
];

export function Sidebar({ currentView, onViewChange, user, rewardPoints = 0 }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 h-full glass-strong flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 h-10 rounded-xl gradient-exolab flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">EXOLAB</h1>
            <p className="text-xs text-muted-foreground">Learning OS</p>
          </div>
        </motion.div>
      </div>

      {/* Stats rapides */}
      <div className="p-4 grid grid-cols-3 gap-2 border-b border-border/50">
        <div className="glass rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-lg font-bold">{user.currentStreak}</span>
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Streak</p>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-lg font-bold">{user.globalLevel}</span>
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Niveau</p>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Star className="w-4 h-4 text-amber-400" />
            <span className="text-lg font-bold">{rewardPoints}</span>
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Points</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              )}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className={cn('w-4 h-4', isActive && 'text-primary')} />
              <span>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* XP Progress */}
      <div className="p-4 border-t border-border/50">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">XP Global</span>
          <span className="text-xs font-medium">{user.totalXP} / {user.globalXPToNextLevel}</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full gradient-xp"
            initial={{ width: 0 }}
            animate={{ width: `${(user.totalXP / user.globalXPToNextLevel) * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <p className="text-[10px] text-muted-foreground mt-2 text-center">
          {user.globalXPToNextLevel - user.totalXP} XP pour niveau {user.globalLevel + 1}
        </p>
      </div>
    </motion.aside>
  );
}
