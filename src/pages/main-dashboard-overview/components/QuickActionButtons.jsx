import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActionButtons = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'analysis',
      label: 'View Priority Analysis',
      icon: 'TrendingUp',
      variant: 'default',
      path: '/topic-priority-analysis'
    },
    {
      id: 'progress',
      label: 'Track Progress',
      icon: 'Target',
      variant: 'outline',
      path: '/progress-tracking-hub'
    }
  ];

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <h3 className="text-base md:text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {quickActions?.map((action) => (
          <Button
            key={action?.id}
            variant={action?.variant}
            iconName={action?.icon}
            iconPosition="left"
            fullWidth
            onClick={() => navigate(action?.path)}
          >
            {action?.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionButtons;