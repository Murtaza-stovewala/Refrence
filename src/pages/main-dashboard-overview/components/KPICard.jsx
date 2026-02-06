import React from 'react';
import Icon from '../../../components/AppIcon';
import { motion } from 'framer-motion';

const KPICard = ({ title, value, unit, trend, trendValue, icon, color, progress }) => {
  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border hover:shadow-sage-lg transition-250"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="caption text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground data-text">
              {value}
            </h2>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
        </div>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon name={icon} size={24} color={color} />
        </div>
      </div>
      {progress !== undefined && (
        <div className="mb-3">
          <div className="w-full h-2 bg-muted/30 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: color }}
            />
          </div>
        </div>
      )}
      {trendValue && (
        <div className={`flex items-center gap-1 ${getTrendColor()}`}>
          <Icon name={getTrendIcon()} size={14} />
          <span className="text-xs font-medium">{trendValue}</span>
          <span className="text-xs text-muted-foreground ml-1">vs last week</span>
        </div>
      )}
    </motion.div>
  );
};

export default KPICard;