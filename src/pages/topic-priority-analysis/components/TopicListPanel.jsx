import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const TopicListPanel = ({ topics, onTopicComplete, onTopicBookmark }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('frequency');

  const getPriorityBadge = (priority) => {
    const config = {
      high: { color: '#E57373', icon: 'AlertCircle', label: 'High' },
      medium: { color: '#FFB74D', icon: 'AlertTriangle', label: 'Medium' },
      low: { color: '#7CB342', icon: 'Info', label: 'Low' }
    };
    return config?.[priority] || config?.low;
  };

  const filteredTopics = topics?.filter(topic => 
      topic?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      topic?.unit?.toString()?.includes(searchQuery)
    )?.sort((a, b) => {
      switch (sortBy) {
        case 'frequency':
          return b?.frequency - a?.frequency;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder?.[b?.priority] - priorityOrder?.[a?.priority];
        case 'unit':
          return a?.unit - b?.unit;
        default:
          return 0;
      }
    });

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Icon name="List" size={20} color="var(--color-primary)" />
        <h3 className="text-base md:text-lg font-semibold text-foreground">Topic List</h3>
        <span className="ml-auto caption text-muted-foreground">{filteredTopics?.length} topics</span>
      </div>
      <div className="space-y-4 mb-4">
        <div className="relative">
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-250"
          />
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e?.target?.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-250"
        >
          <option value="frequency">Sort by Frequency</option>
          <option value="priority">Sort by Priority</option>
          <option value="unit">Sort by Unit</option>
        </select>
      </div>
      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {filteredTopics?.map((topic) => {
          const badge = getPriorityBadge(topic?.priority);
          
          return (
            <div
              key={topic?.id}
              className="bg-background rounded-lg p-4 border border-border hover:border-accent transition-250"
            >
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={topic?.completed}
                  onChange={(e) => onTopicComplete(topic?.id, e?.target?.checked)}
                  className="mt-1"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className={`text-sm font-medium ${topic?.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {topic?.name}
                    </h4>
                    <button
                      onClick={() => onTopicBookmark(topic?.id)}
                      className="flex-shrink-0 transition-250"
                    >
                      <Icon 
                        name={topic?.bookmarked ? 'Bookmark' : 'BookmarkPlus'} 
                        size={16}
                        color={topic?.bookmarked ? 'var(--color-accent)' : 'var(--color-muted)'}
                      />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <div 
                      className="flex items-center gap-1 px-2 py-1 rounded text-white caption"
                      style={{ backgroundColor: badge?.color }}
                    >
                      <Icon name={badge?.icon} size={12} />
                      <span>{badge?.label}</span>
                    </div>
                    <div className="caption text-muted-foreground">Unit {topic?.unit}</div>
                    <div className="caption text-muted-foreground">•</div>
                    <div className="data-text caption text-foreground">{topic?.frequency} times</div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-muted/30 rounded px-2 py-1">
                      <div className="caption text-muted-foreground">Last Seen</div>
                      <div className="data-text text-xs font-medium text-foreground">{topic?.lastOccurrence}</div>
                    </div>
                    <div className="bg-muted/30 rounded px-2 py-1">
                      <div className="caption text-muted-foreground">Difficulty</div>
                      <div className="data-text text-xs font-medium text-foreground">{topic?.difficulty}/5</div>
                    </div>
                    <div className="bg-muted/30 rounded px-2 py-1">
                      <div className="caption text-muted-foreground">Est. Time</div>
                      <div className="data-text text-xs font-medium text-foreground">{topic?.estimatedTime}h</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopicListPanel;