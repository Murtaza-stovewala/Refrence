import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TopicTreemap = ({ topics, onTopicClick }) => {
  const [hoveredTopic, setHoveredTopic] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#E57373';
      case 'medium': return '#FFB74D';
      case 'low': return '#7CB342';
      default: return '#6B8E6B';
    }
  };

  const getOpacity = (frequency) => {
    const maxFrequency = Math.max(...topics?.map(t => t?.frequency));
    return 0.3 + (frequency / maxFrequency) * 0.7;
  };

  const calculateLayout = () => {
    const sortedTopics = [...topics]?.sort((a, b) => b?.frequency - a?.frequency);
    const totalFrequency = sortedTopics?.reduce((sum, t) => sum + t?.frequency, 0);
    
    return sortedTopics?.map((topic, index) => {
      const percentage = (topic?.frequency / totalFrequency) * 100;
      return {
        ...topic,
        size: Math.max(percentage, 8),
        row: Math.floor(index / 4),
        col: index % 4
      };
    });
  };

  const layoutTopics = calculateLayout();

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Icon name="BarChart3" size={20} color="var(--color-primary)" />
          <h3 className="text-base md:text-lg font-semibold text-foreground">Topic Importance Hierarchy</h3>
        </div>
        <div className="caption text-muted-foreground">Size = Frequency | Color = Priority</div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {layoutTopics?.map((topic) => (
          <button
            key={topic?.id}
            onClick={() => onTopicClick(topic)}
            onMouseEnter={() => setHoveredTopic(topic?.id)}
            onMouseLeave={() => setHoveredTopic(null)}
            className="relative rounded-lg p-3 md:p-4 transition-250 hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: getPriorityColor(topic?.priority),
              opacity: getOpacity(topic?.frequency),
              minHeight: `${Math.max(topic?.size * 2, 100)}px`
            }}
          >
            <div className="flex flex-col h-full justify-between">
              <div className="text-left">
                <div className="text-xs md:text-sm font-semibold text-white mb-1 line-clamp-2">
                  {topic?.name}
                </div>
                <div className="caption text-white/90">
                  Unit {topic?.unit}
                </div>
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="data-text text-lg md:text-xl font-bold text-white">
                  {topic?.frequency}
                </div>
                {topic?.completed && (
                  <Icon name="CheckCircle2" size={16} color="white" />
                )}
              </div>
            </div>

            {hoveredTopic === topic?.id && (
              <div className="absolute inset-0 bg-background/95 rounded-lg p-3 flex flex-col justify-center z-10">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="caption text-muted-foreground">Appearances</span>
                    <span className="data-text text-sm font-medium text-foreground">{topic?.frequency}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="caption text-muted-foreground">Last Seen</span>
                    <span className="data-text text-sm font-medium text-foreground">{topic?.lastOccurrence}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="caption text-muted-foreground">Difficulty</span>
                    <span className="data-text text-sm font-medium text-foreground">{topic?.difficulty}/5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="caption text-muted-foreground">Est. Time</span>
                    <span className="data-text text-sm font-medium text-foreground">{topic?.estimatedTime}h</span>
                  </div>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TopicTreemap;