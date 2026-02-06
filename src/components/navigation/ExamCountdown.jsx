import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ExamCountdown = ({ examDate = '2026-05-15' }) => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const exam = new Date(examDate);
      const difference = exam - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

        setTimeRemaining({ days, hours, minutes });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0 });
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 60000);

    return () => clearInterval(interval);
  }, [examDate]);

  const getMotivationalMessage = () => {
    const { days } = timeRemaining;
    if (days > 30) return 'Plenty of time to prepare!';
    if (days > 14) return 'Stay focused on your goals';
    if (days > 7) return 'Final push - you\'ve got this!';
    if (days > 0) return 'Almost there - stay confident!';
    return 'Exam day is here!';
  };

  return (
    <div className="exam-countdown">
      <Icon name="Clock" size={20} color="var(--color-accent)" />
      <div className="flex flex-col">
        <div className="exam-countdown-timer">
          {timeRemaining?.days}d {timeRemaining?.hours}h {timeRemaining?.minutes}m
        </div>
        <div className="exam-countdown-label">{getMotivationalMessage()}</div>
      </div>
    </div>
  );
};

export default ExamCountdown;