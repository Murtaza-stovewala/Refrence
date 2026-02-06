import React from 'react';
import Icon from '../../../components/AppIcon';
import { motion } from 'framer-motion';

const StudyMilestones = ({ milestones }) => {
  const getMilestoneStatus = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { status: 'overdue', color: 'var(--color-error)', label: 'Overdue' };
    if (diffDays === 0) return { status: 'today', color: 'var(--color-warning)', label: 'Due Today' };
    if (diffDays <= 3) return { status: 'urgent', color: 'var(--color-warning)', label: `${diffDays}d left` };
    return { status: 'upcoming', color: 'var(--color-accent)', label: `${diffDays}d left` };
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground">Upcoming Milestones</h3>
        <Icon name="Target" size={20} color="var(--color-primary)" />
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {milestones?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Calendar" size={48} color="var(--color-muted)" className="mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No upcoming milestones</p>
          </div>
        ) : (
          milestones?.map((milestone, index) => {
            const statusInfo = getMilestoneStatus(milestone?.dueDate);
            return (
              <motion.div
                key={milestone?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg border border-border hover:shadow-sage-sm transition-250"
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${statusInfo?.color}15` }}
                >
                  <Icon name="Flag" size={20} color={statusInfo?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-medium text-foreground">{milestone?.title}</h4>
                    <span
                      className="caption font-medium whitespace-nowrap"
                      style={{ color: statusInfo?.color }}
                    >
                      {statusInfo?.label}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{milestone?.description}</p>
                  <div className="flex items-center gap-2">
                    <Icon name="Calendar" size={12} color="var(--color-muted-foreground)" />
                    <span className="caption text-muted-foreground">
                      {formatDate(milestone?.dueDate)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StudyMilestones;