import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AchievementNotificationCenter = () => {
  const [achievements] = useState([
    {
      id: 1,
      title: '7-Day Streak!',
      description: 'Consistent study for a full week',
      icon: 'Flame',
      color: 'var(--color-warning)',
      timestamp: '2026-02-05T09:30:00',
      isNew: true
    },
    {
      id: 2,
      title: 'Topic Master',
      description: 'Completed 25 topics this week',
      icon: 'Trophy',
      color: 'var(--color-success)',
      timestamp: '2026-02-04T18:45:00',
      isNew: true
    },
    {
      id: 3,
      title: 'Early Bird',
      description: 'Started studying before 8 AM',
      icon: 'Sunrise',
      color: 'var(--color-accent)',
      timestamp: '2026-02-04T07:30:00',
      isNew: false
    }
  ]);

  const [isExpanded, setIsExpanded] = useState(false);
  const newCount = achievements?.filter(a => a?.isNew)?.length;

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Icon name="Award" size={20} color="var(--color-success)" />
            </div>
            {newCount > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground rounded-full flex items-center justify-center text-xs font-medium">
                {newCount}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Achievements</h3>
            <p className="caption text-muted-foreground">
              {newCount > 0 ? `${newCount} new milestone${newCount > 1 ? 's' : ''}!` : 'Keep up the great work!'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted text-foreground transition-250"
        >
          <span className="text-sm font-medium">{isExpanded ? 'Collapse' : 'View All'}</span>
          <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
        </button>
      </div>
      <div className={`space-y-3 ${isExpanded ? 'max-h-96 overflow-y-auto' : 'max-h-32 overflow-hidden'} transition-all duration-300`}>
        {achievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`flex items-start gap-3 p-3 rounded-lg transition-250 ${
              achievement?.isNew ? 'bg-accent/5 border border-accent/20' : 'bg-muted/30'
            }`}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${achievement?.color}20` }}
            >
              <Icon name={achievement?.icon} size={20} color={achievement?.color} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold text-foreground">{achievement?.title}</h4>
                {achievement?.isNew && (
                  <span className="caption text-accent font-medium flex-shrink-0">NEW</span>
                )}
              </div>
              <p className="caption text-muted-foreground mt-1">{achievement?.description}</p>
              <span className="caption text-muted-foreground mt-1 block">
                {formatTimestamp(achievement?.timestamp)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementNotificationCenter;