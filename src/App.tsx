import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLearningSystem } from '@/hooks/useLearningSystem';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/components/Dashboard';
import { DisciplineView } from '@/components/DisciplineView';
import { WeeklyPlan } from '@/components/WeeklyPlan';
import { KaizenJournal } from '@/components/KaizenJournal';
import { FeynmanNotes } from '@/components/FeynmanNotes';
import { SpacedRepetition } from '@/components/SpacedRepetition';
import { Badges } from '@/components/Badges';
import { Progress90Days } from '@/components/Progress90Days';
import { DailyPlanner } from '@/components/DailyPlanner';
import { CustomTasks } from '@/components/CustomTasks';
import { IRLRewards } from '@/components/IRLRewards';
import type { DisciplineType } from '@/types';
import { Toaster } from '@/components/ui/sonner';

type ViewType = 'dashboard' | 'coding' | 'exolab' | 'design' | 'weekly' | 'kaizen' | 'feynman' | 'spaced' | 'badges' | 'progress' | 'daily' | 'tasks' | 'rewards';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const {
    user,
    disciplines,
    badges,
    kaizenEntries,
    feynmanNotes,
    spacedItems,
    customTasks,
    irlRewards,
    rewardPoints,
    completeTask,
    addKaizenEntry,
    addFeynmanNote,
    addSpacedItem,
    reviewSpacedItem,
    getTodayTasks,
    getTodayReviews,
    getTop1PercentProgress,
    getUpcomingTasks,
    addCustomTask,
    completeCustomTask,
    deleteCustomTask,
    unlockReward,
    resetReward,
    saveDailyPlan,
    getTodayPlan
  } = useLearningSystem();

  const handleCompleteTask = (disciplineId: string, taskId: string) => {
    completeTask(disciplineId as DisciplineType, taskId);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            disciplines={disciplines}
            badges={badges}
            todayTasks={getTodayTasks()}
            todayReviews={getTodayReviews()}
            onCompleteTask={handleCompleteTask}
            top1Progress={getTop1PercentProgress()}
            upcomingTasks={getUpcomingTasks()}
          />
        );
      case 'coding':
        return (
          <DisciplineView
            discipline={disciplines.coding}
            onCompleteTask={(taskId) => handleCompleteTask('coding', taskId)}
          />
        );
      case 'exolab':
        return (
          <DisciplineView
            discipline={disciplines.exolab}
            onCompleteTask={(taskId) => handleCompleteTask('exolab', taskId)}
          />
        );
      case 'design':
        return (
          <DisciplineView
            discipline={disciplines.design}
            onCompleteTask={(taskId) => handleCompleteTask('design', taskId)}
          />
        );
      case 'weekly':
        return <WeeklyPlan disciplines={disciplines} onCompleteTask={handleCompleteTask} />;
      case 'kaizen':
        return <KaizenJournal entries={kaizenEntries} onAddEntry={addKaizenEntry} disciplines={disciplines} />;
      case 'feynman':
        return <FeynmanNotes notes={feynmanNotes} onAddNote={addFeynmanNote} />;
      case 'spaced':
        return (
          <SpacedRepetition
            items={spacedItems}
            onAddItem={addSpacedItem}
            onReview={reviewSpacedItem}
          />
        );
      case 'badges':
        return <Badges badges={badges} />;
      case 'progress':
        return <Progress90Days user={user} disciplines={disciplines} top1Progress={getTop1PercentProgress()} />;
      case 'daily':
        return <DailyPlanner todayPlan={getTodayPlan()} onSavePlan={saveDailyPlan} />;
      case 'tasks':
        return (
          <CustomTasks
            tasks={customTasks}
            onAddTask={addCustomTask}
            onCompleteTask={completeCustomTask}
            onDeleteTask={deleteCustomTask}
          />
        );
      case 'rewards':
        return (
          <IRLRewards
            rewards={irlRewards}
            rewardPoints={rewardPoints}
            onUnlockReward={unlockReward}
            onResetReward={resetReward}
            onAddReward={() => {}}
          />
        );
      default:
        return <Dashboard user={user} disciplines={disciplines} badges={badges} todayTasks={getTodayTasks()} todayReviews={getTodayReviews()} onCompleteTask={handleCompleteTask} top1Progress={getTop1PercentProgress()} upcomingTasks={getUpcomingTasks()} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground grid-pattern">
      <div className="flex h-screen overflow-hidden">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} user={user} rewardPoints={rewardPoints} />
        
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="p-6 lg:p-8"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
