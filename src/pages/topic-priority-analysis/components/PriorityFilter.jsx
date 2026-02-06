import React from 'react';
import Icon from '../../../components/AppIcon';

const PriorityFilter = ({ selectedPriorities, onPriorityToggle }) => {
  const priorities = [
    { 
      id: 'high', 
      label: 'High Priority', 
      color: '#E57373',
      icon: 'AlertCircle',
      description: 'Critical topics appearing frequently'
    },
    { 
      id: 'medium', 
      label: 'Medium Priority', 
      color: '#FFB74D',
      icon: 'AlertTriangle',
      description: 'Important topics with moderate frequency'
    },
    { 
      id: 'low', 
      label: 'Low Priority', 
      color: '#7CB342',
      icon: 'Info',
      description: 'Less frequent but relevant topics'
    }
  ];

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Filter" size={20} color="var(--color-primary)" />
        <h3 className="text-base md:text-lg font-semibold text-foreground">Filter by Priority</h3>
      </div>
      <div className="space-y-3">
        {priorities?.map((priority) => (
          <button
            key={priority?.id}
            onClick={() => onPriorityToggle(priority?.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-250 ${
              selectedPriorities?.includes(priority?.id)
                ? 'border-accent bg-accent/10' :'border-border bg-background hover:bg-muted/50'
            }`}
          >
            <div 
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: priority?.color }}
            />
            <div className="flex-1 text-left min-w-0">
              <div className="text-sm font-medium text-foreground">{priority?.label}</div>
              <div className="caption text-muted-foreground">{priority?.description}</div>
            </div>
            <Icon 
              name={priority?.icon} 
              size={18} 
              color={priority?.color}
              className="flex-shrink-0"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default PriorityFilter;