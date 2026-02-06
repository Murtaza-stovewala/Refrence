import React from 'react';
import Icon from '../../../components/AppIcon';

const ExamTimeline = () => {
  const exams = [
    {
      id: 1,
      subject: 'Mathematics',
      date: '2026-05-15',
      daysRemaining: 99,
      preparationStatus: 78,
      priority: 'high',
      topics: { completed: 42, total: 54 },
      color: '#7CB342'
    },
    {
      id: 2,
      subject: 'Physics',
      date: '2026-05-18',
      daysRemaining: 102,
      preparationStatus: 65,
      priority: 'high',
      topics: { completed: 35, total: 48 },
      color: '#FFB74D'
    },
    {
      id: 3,
      subject: 'Chemistry',
      date: '2026-05-22',
      daysRemaining: 106,
      preparationStatus: 58,
      priority: 'medium',
      topics: { completed: 28, total: 45 },
      color: '#E57373'
    },
    {
      id: 4,
      subject: 'Biology',
      date: '2026-05-25',
      daysRemaining: 109,
      preparationStatus: 45,
      priority: 'medium',
      topics: { completed: 22, total: 42 },
      color: '#9BC94A'
    }
  ];

  const getStatusColor = (status) => {
    if (status >= 75) return 'var(--color-success)';
    if (status >= 50) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  const getStatusLabel = (status) => {
    if (status >= 75) return 'On Track';
    if (status >= 50) return 'Needs Focus';
    return 'Behind Schedule';
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-error/10 text-error border-error/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      low: 'bg-success/10 text-success border-success/20'
    };
    return styles?.[priority] || styles?.medium;
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Calendar" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Exam Timeline</h3>
            <p className="caption text-muted-foreground">Upcoming assessments</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="AlertCircle" size={16} color="var(--color-warning)" />
          <span className="caption text-warning font-medium">{exams?.length} exams scheduled</span>
        </div>
      </div>
      <div className="space-y-4">
        {exams?.map((exam, index) => (
          <div
            key={exam?.id}
            className="relative pl-6 pb-4 border-l-2 border-border last:border-l-0 last:pb-0"
          >
            <div
              className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-background"
              style={{ backgroundColor: exam?.color }}
            />

            <div className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-250">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-base font-semibold text-foreground">{exam?.subject}</h4>
                    <span className={`caption px-2 py-1 rounded-full border font-medium ${getPriorityBadge(exam?.priority)}`}>
                      {exam?.priority?.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Icon name="Calendar" size={14} color="var(--color-muted-foreground)" />
                      <span className="caption text-muted-foreground">
                        {new Date(exam.date)?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
                      <span className="caption text-muted-foreground">{exam?.daysRemaining} days left</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="data-text text-xl font-semibold" style={{ color: getStatusColor(exam?.preparationStatus) }}>
                    {exam?.preparationStatus}%
                  </div>
                  <p className="caption text-muted-foreground">{getStatusLabel(exam?.preparationStatus)}</p>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="caption text-muted-foreground">Preparation Progress</span>
                  <span className="caption text-foreground font-medium">
                    {exam?.topics?.completed}/{exam?.topics?.total} topics
                  </span>
                </div>
                <div className="relative w-full h-2 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${exam?.preparationStatus}%`,
                      backgroundColor: getStatusColor(exam?.preparationStatus)
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Icon name="Target" size={14} color="var(--color-accent)" />
                <span className="caption text-muted-foreground">
                  {exam?.topics?.total - exam?.topics?.completed} topics remaining
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamTimeline;