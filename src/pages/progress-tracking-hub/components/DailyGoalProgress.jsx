import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DailyGoalProgress = () => {
  const [currentProgress] = useState(7);
  const [dailyGoal] = useState(10);
  const progressPercentage = (currentProgress / dailyGoal) * 100;

  const getMotivationalMessage = () => {
    const percentage = progressPercentage;
    if (percentage >= 100) return 'Outstanding! Goal crushed! 🎉';
    if (percentage >= 75) return 'Almost there! Keep pushing! 💪';
    if (percentage >= 50) return 'Great progress! You\'re halfway! 🌟';
    if (percentage >= 25) return 'Good start! Keep going! 🚀';
    return 'Let\'s begin! You\'ve got this! ✨';
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name="Target" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Daily Goal</h3>
            <p className="caption text-muted-foreground">{getMotivationalMessage()}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="data-text text-xl md:text-2xl font-semibold text-foreground">
            {currentProgress}/{dailyGoal}
          </div>
          <p className="caption text-muted-foreground">Topics</p>
        </div>
      </div>

      <div className="relative w-full h-3 bg-muted/30 rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-success rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.min(progressPercentage, 100)}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </div>
      </div>

      <div className="flex items-center justify-between mt-3">
        <span className="caption text-muted-foreground">
          {Math.round(progressPercentage)}% Complete
        </span>
        <span className="caption text-accent font-medium">
          {dailyGoal - currentProgress > 0 ? `${dailyGoal - currentProgress} more to go!` : 'Goal achieved!'}
        </span>
      </div>
    </div>
  );
};

export default DailyGoalProgress;