import React from 'react';
import Icon from '../../../components/AppIcon';

const StudyMetricsCards = () => {
  const metrics = [
    {
      id: 1,
      title: 'Total Hours Studied',
      value: '47.5',
      unit: 'hours',
      change: '+12%',
      trend: 'up',
      icon: 'Clock',
      color: 'var(--color-primary)',
      description: 'This week'
    },
    {
      id: 2,
      title: 'Average Session',
      value: '2.3',
      unit: 'hours',
      change: '+0.5h',
      trend: 'up',
      icon: 'Timer',
      color: 'var(--color-accent)',
      description: 'Per session'
    },
    {
      id: 3,
      title: 'Topics Completed',
      value: '18',
      unit: 'topics',
      change: '+6',
      trend: 'up',
      icon: 'CheckCircle2',
      color: 'var(--color-success)',
      description: 'Today'
    },
    {
      id: 4,
      title: 'Weekly Consistency',
      value: '94',
      unit: '%',
      change: '+8%',
      trend: 'up',
      icon: 'TrendingUp',
      color: 'var(--color-warning)',
      description: 'Study streak'
    },
    {
      id: 5,
      title: 'Confidence Score',
      value: '8.2',
      unit: '/10',
      change: '+1.3',
      trend: 'up',
      icon: 'Smile',
      color: 'var(--color-accent)',
      description: 'Improvement'
    },
    {
      id: 6,
      title: 'Peer Ranking',
      value: '12',
      unit: 'th',
      change: '+5',
      trend: 'up',
      icon: 'Users',
      color: 'var(--color-primary)',
      description: 'Out of 250'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card rounded-xl p-4 shadow-sage-md border border-border hover:shadow-sage-lg transition-250"
        >
          <div className="flex items-start justify-between mb-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${metric?.color}20` }}
            >
              <Icon name={metric?.icon} size={20} color={metric?.color} />
            </div>
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                metric?.trend === 'up' ?'bg-success/10 text-success' :'bg-error/10 text-error'
              }`}
            >
              <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
              <span>{metric?.change}</span>
            </div>
          </div>

          <div className="mb-2">
            <div className="flex items-baseline gap-1">
              <span className="data-text text-2xl font-semibold text-foreground">
                {metric?.value}
              </span>
              <span className="caption text-muted-foreground">{metric?.unit}</span>
            </div>
            <p className="caption text-muted-foreground mt-1">{metric?.description}</p>
          </div>

          <h4 className="text-sm font-medium text-foreground">{metric?.title}</h4>
        </div>
      ))}
    </div>
  );
};

export default StudyMetricsCards;