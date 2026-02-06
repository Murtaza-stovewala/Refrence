import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const StudyStreakCalendar = () => {
  const [selectedMonth] = useState('February 2026');

  const calendarData = [
    { date: '2026-02-01', intensity: 3, hours: 5.5, topics: 8 },
    { date: '2026-02-02', intensity: 4, hours: 7.2, topics: 12 },
    { date: '2026-02-03', intensity: 5, hours: 8.3, topics: 15 },
    { date: '2026-02-04', intensity: 4, hours: 6.9, topics: 11 },
    { date: '2026-02-05', intensity: 2, hours: 3.5, topics: 5 },
    { date: '2026-01-29', intensity: 3, hours: 4.5, topics: 7 },
    { date: '2026-01-30', intensity: 4, hours: 6.2, topics: 10 },
    { date: '2026-01-31', intensity: 3, hours: 5.8, topics: 9 }
  ];

  const milestones = [
    { date: '2026-02-03', type: 'achievement', label: '7-Day Streak' },
    { date: '2026-02-01', type: 'goal', label: 'Monthly Goal Start' }
  ];

  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 5: return 'bg-success';
      case 4: return 'bg-accent';
      case 3: return 'bg-primary/60';
      case 2: return 'bg-primary/30';
      case 1: return 'bg-muted/50';
      default: return 'bg-muted/20';
    }
  };

  const getDayData = (date) => {
    return calendarData?.find(d => d?.date === date);
  };

  const hasMilestone = (date) => {
    return milestones?.find(m => m?.date === date);
  };

  const generateCalendarDays = () => {
    const days = [];
    const startDate = new Date('2026-01-26');
    const endDate = new Date('2026-02-08');

    for (let d = new Date(startDate); d <= endDate; d?.setDate(d?.getDate() + 1)) {
      const dateStr = d?.toISOString()?.split('T')?.[0];
      const dayData = getDayData(dateStr);
      const milestone = hasMilestone(dateStr);
      
      days?.push({
        date: dateStr,
        day: d?.getDate(),
        dayName: d?.toLocaleDateString('en-US', { weekday: 'short' }),
        data: dayData,
        milestone: milestone
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();
  const currentStreak = 7;
  const longestStreak = 12;

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
            <Icon name="Flame" size={20} color="var(--color-warning)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Study Streak</h3>
            <p className="caption text-muted-foreground">{selectedMonth}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="data-text text-2xl font-semibold text-warning">{currentStreak}</div>
          <p className="caption text-muted-foreground">Days</p>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map((day) => (
          <div key={day} className="text-center caption text-muted-foreground font-medium">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2 mb-6">
        {calendarDays?.map((day) => (
          <div
            key={day?.date}
            className="relative group"
          >
            <div
              className={`aspect-square rounded-lg ${
                day?.data ? getIntensityColor(day?.data?.intensity) : 'bg-muted/20'
              } flex items-center justify-center cursor-pointer transition-250 hover:scale-110 ${
                day?.milestone ? 'ring-2 ring-warning ring-offset-2 ring-offset-background' : ''
              }`}
            >
              <span className="text-xs font-medium text-white">{day?.day}</span>
            </div>
            
            {day?.data && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-250 pointer-events-none z-10">
                <div className="bg-popover border border-border rounded-lg p-2 shadow-sage-lg whitespace-nowrap">
                  <p className="text-xs font-semibold text-foreground mb-1">{day?.dayName}, {day?.day}</p>
                  <p className="caption text-muted-foreground">{day?.data?.hours}h studied</p>
                  <p className="caption text-muted-foreground">{day?.data?.topics} topics</p>
                  {day?.milestone && (
                    <p className="caption text-warning font-medium mt-1">{day?.milestone?.label}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Icon name="TrendingUp" size={16} color="var(--color-success)" />
            <span className="caption text-muted-foreground">Current: {currentStreak} days</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Award" size={16} color="var(--color-warning)" />
            <span className="caption text-muted-foreground">Best: {longestStreak} days</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5]?.map((level) => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${getIntensityColor(level)}`}
              />
            ))}
          </div>
          <span className="caption text-muted-foreground ml-2">Less → More</span>
        </div>
      </div>
    </div>
  );
};

export default StudyStreakCalendar;