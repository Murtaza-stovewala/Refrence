import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsBar = ({ stats }) => {
  const statCards = [
    {
      id: 'total',
      label: 'Total Topics',
      value: stats?.totalTopics,
      icon: 'BookOpen',
      color: '#6B8E6B',
      bgColor: 'rgba(107, 142, 107, 0.1)'
    },
    {
      id: 'high',
      label: 'High Priority',
      value: stats?.highPriority,
      icon: 'AlertCircle',
      color: '#E57373',
      bgColor: 'rgba(229, 115, 115, 0.1)'
    },
    {
      id: 'completed',
      label: 'Completed',
      value: stats?.completed,
      icon: 'CheckCircle2',
      color: '#7CB342',
      bgColor: 'rgba(124, 179, 66, 0.1)'
    },
    {
      id: 'bookmarked',
      label: 'Bookmarked',
      value: stats?.bookmarked,
      icon: 'Bookmark',
      color: '#FFB74D',
      bgColor: 'rgba(255, 183, 77, 0.1)'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {statCards?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border hover:shadow-sage-lg transition-250"
          style={{ backgroundColor: stat?.bgColor }}
        >
          <div className="flex items-center justify-between mb-3">
            <div 
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${stat?.color}20` }}
            >
              <Icon name={stat?.icon} size={20} color={stat?.color} />
            </div>
            <div className="data-text text-2xl md:text-3xl font-bold text-foreground">
              {stat?.value}
            </div>
          </div>
          <div className="caption text-muted-foreground">{stat?.label}</div>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsBar;