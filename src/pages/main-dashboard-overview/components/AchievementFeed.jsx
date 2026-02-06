import React from 'react';
import Icon from '../../../components/AppIcon';
import { motion } from 'framer-motion';

const AchievementFeed = ({ achievements }) => {
  const getAchievementIcon = (type) => {
    switch (type) {
      case 'milestone':
        return 'Trophy';
      case 'streak':
        return 'Flame';
      case 'completion':
        return 'CheckCircle2';
      case 'mastery':
        return 'Star';
      default:
        return 'Award';
    }
  };

  const getAchievementColor = (type) => {
    switch (type) {
      case 'milestone':
        return 'var(--color-warning)';
      case 'streak':
        return 'var(--color-error)';
      case 'completion':
        return 'var(--color-success)';
      case 'mastery':
        return 'var(--color-accent)';
      default:
        return 'var(--color-primary)';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Recent Achievements</h3>
        <Icon name="Award" size={20} color="var(--color-primary)" />
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {achievements?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Trophy" size={48} color="var(--color-muted)" className="mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Complete topics to unlock achievements</p>
          </div>
        ) : (
          achievements?.map((achievement, index) => (
            <motion.div
              key={achievement?.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-250"
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${getAchievementColor(achievement?.type)}15` }}
              >
                <Icon
                  name={getAchievementIcon(achievement?.type)}
                  size={20}
                  color={getAchievementColor(achievement?.type)}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground mb-1">{achievement?.title}</h4>
                <p className="text-xs text-muted-foreground mb-1">{achievement?.description}</p>
                <span className="caption text-muted-foreground">
                  {formatTimestamp(achievement?.timestamp)}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default AchievementFeed;