import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { motion } from 'framer-motion';

const TopicPriorityHeatmap = ({ subjects, onTopicClick }) => {
  const [selectedSubject, setSelectedSubject] = useState(subjects?.[0]?.code || null);

  const getFrequencyColor = (frequency) => {
    if (frequency >= 8) return 'var(--color-error)';
    if (frequency >= 5) return 'var(--color-warning)';
    if (frequency >= 3) return 'var(--color-accent)';
    return 'var(--color-muted)';
  };

  const getFrequencyOpacity = (frequency) => {
    if (frequency >= 8) return 1;
    if (frequency >= 5) return 0.7;
    if (frequency >= 3) return 0.5;
    return 0.3;
  };

  const currentSubject = subjects?.find(s => s?.code === selectedSubject);

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
            Topic Frequency Heatmap
          </h3>
          <p className="caption text-muted-foreground">
            Click on topics to view detailed analysis
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {subjects?.map((subject) => (
            <button
              key={subject?.code}
              onClick={() => setSelectedSubject(subject?.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-250 ${
                selectedSubject === subject?.code
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted'
              }`}
            >
              {subject?.name}
            </button>
          ))}
        </div>
      </div>
      {currentSubject && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
          {currentSubject?.topics?.map((topic, index) => (
            <motion.button
              key={topic?.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => onTopicClick && onTopicClick(topic)}
              className="relative p-3 md:p-4 rounded-lg border border-border hover:shadow-sage-md transition-250 text-left group"
              style={{
                backgroundColor: `${getFrequencyColor(topic?.frequency)}${Math.round(getFrequencyOpacity(topic?.frequency) * 15)?.toString(16)?.padStart(2, '0')}`
              }}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="data-text text-lg md:text-xl font-bold" style={{ color: getFrequencyColor(topic?.frequency) }}>
                  {topic?.frequency}
                </span>
                <Icon
                  name="TrendingUp"
                  size={14}
                  color={getFrequencyColor(topic?.frequency)}
                  className="opacity-60 group-hover:opacity-100 transition-250"
                />
              </div>
              <h4 className="text-xs md:text-sm font-medium text-foreground line-clamp-2 mb-1">
                {topic?.name}
              </h4>
              <span className="caption text-muted-foreground">
                {topic?.years?.length} years
              </span>
            </motion.button>
          ))}
        </div>
      )}
      <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--color-error)' }} />
          <span className="caption text-muted-foreground">High (8+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--color-warning)' }} />
          <span className="caption text-muted-foreground">Medium (5-7)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--color-accent)' }} />
          <span className="caption text-muted-foreground">Low (3-4)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--color-muted)' }} />
          <span className="caption text-muted-foreground">Rare (&lt;3)</span>
        </div>
      </div>
    </div>
  );
};

export default TopicPriorityHeatmap;