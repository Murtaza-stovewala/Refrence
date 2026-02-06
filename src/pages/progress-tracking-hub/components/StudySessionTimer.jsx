import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudySessionTimer = () => {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [sessionType, setSessionType] = useState('focus');

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours?.toString()?.padStart(2, '0')}:${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const sessionTypes = [
    { id: 'focus', label: 'Focus', icon: 'Target', color: 'var(--color-primary)' },
    { id: 'review', label: 'Review', icon: 'BookOpen', color: 'var(--color-accent)' },
    { id: 'practice', label: 'Practice', icon: 'PenTool', color: 'var(--color-success)' }
  ];

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Clock" size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Study Session</h3>
            <p className="caption text-muted-foreground">Track your focus time</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
          <div className="flex items-center gap-2 flex-wrap">
            {sessionTypes?.map((type) => (
              <button
                key={type?.id}
                onClick={() => setSessionType(type?.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-250 ${
                  sessionType === type?.id
                    ? 'bg-accent/10 text-accent-foreground border border-accent/20'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                }`}
              >
                <Icon name={type?.icon} size={16} color={sessionType === type?.id ? type?.color : 'currentColor'} />
                <span className="text-sm font-medium">{type?.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="data-text text-2xl md:text-3xl font-medium text-foreground">
              {formatTime(seconds)}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={isActive ? 'destructive' : 'default'}
                size="sm"
                iconName={isActive ? 'Pause' : 'Play'}
                iconPosition="left"
                onClick={handleToggle}
              >
                {isActive ? 'Pause' : 'Start'}
              </Button>
              {seconds > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RotateCcw"
                  onClick={handleReset}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudySessionTimer;