import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { motion } from 'framer-motion';

const UnitProgressBar = ({ unit, totalTopics, completedTopics, highPriority, mediumPriority, lowPriority, lastUpdated }) => {
  const [isHovered, setIsHovered] = useState(false);
  const completionPercentage = (completedTopics / totalTopics) * 100;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'var(--color-error)';
      case 'medium':
        return 'var(--color-warning)';
      case 'low':
        return 'var(--color-accent)';
      default:
        return 'var(--color-muted)';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-card rounded-lg p-4 border border-border hover:shadow-sage-md transition-250"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-sm md:text-base font-semibold text-foreground mb-1">{unit}</h4>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="caption text-muted-foreground">
              {completedTopics}/{totalTopics} topics
            </span>
            <span className="caption text-muted-foreground">•</span>
            <span className="caption text-muted-foreground">
              Updated {formatDate(lastUpdated)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="data-text text-lg md:text-xl font-bold text-foreground">
            {Math.round(completionPercentage)}%
          </span>
          {completionPercentage === 100 && (
            <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
          )}
        </div>
      </div>
      <div className="relative w-full h-3 bg-muted/30 rounded-full overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${completionPercentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{
            background: completionPercentage === 100
              ? 'var(--color-success)'
              : 'linear-gradient(90deg, var(--color-accent) 0%, var(--color-primary) 100%)'
          }}
        />
      </div>
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="pt-3 border-t border-border"
        >
          <div className="grid grid-cols-3 gap-2">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getPriorityColor('high') }}
              />
              <span className="text-xs text-muted-foreground">
                High: {highPriority}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getPriorityColor('medium') }}
              />
              <span className="text-xs text-muted-foreground">
                Medium: {mediumPriority}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getPriorityColor('low') }}
              />
              <span className="text-xs text-muted-foreground">
                Low: {lowPriority}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default UnitProgressBar;