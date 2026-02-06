import React, { useState } from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudyAnalyticsChart = () => {
  const [dateRange, setDateRange] = useState('7days');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const chartData = [
    { date: '29 Jan', hours: 4.5, completion: 75, day: 'Mon' },
    { date: '30 Jan', hours: 6.2, completion: 82, day: 'Tue' },
    { date: '31 Jan', hours: 5.8, completion: 78, day: 'Wed' },
    { date: '01 Feb', hours: 7.1, completion: 88, day: 'Thu' },
    { date: '02 Feb', hours: 5.5, completion: 80, day: 'Fri' },
    { date: '03 Feb', hours: 8.3, completion: 92, day: 'Sat' },
    { date: '04 Feb', hours: 6.9, completion: 85, day: 'Sun' }
  ];

  const dateRanges = [
    { id: '7days', label: '7 Days' },
    { id: '14days', label: '14 Days' },
    { id: '30days', label: '30 Days' },
    { id: 'custom', label: 'Custom' }
  ];

  const subjects = [
    { id: 'all', label: 'All Subjects', color: '#6B8E6B' },
    { id: 'math', label: 'Mathematics', color: '#7CB342' },
    { id: 'physics', label: 'Physics', color: '#FFB74D' },
    { id: 'chemistry', label: 'Chemistry', color: '#E57373' }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-sage-lg">
          <p className="text-sm font-semibold text-foreground mb-2">
            {payload?.[0]?.payload?.day}, {payload?.[0]?.payload?.date}
          </p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-primary" />
              <span className="caption text-muted-foreground">Study Hours:</span>
              <span className="data-text text-sm font-medium text-foreground">
                {payload?.[0]?.value}h
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-accent" />
              <span className="caption text-muted-foreground">Completion:</span>
              <span className="data-text text-sm font-medium text-foreground">
                {payload?.[1]?.value}%
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="BarChart3" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Study Analytics</h3>
            <p className="caption text-muted-foreground">Daily hours vs completion rate</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
          <div className="flex items-center gap-2 flex-wrap">
            {subjects?.map((subject) => (
              <button
                key={subject?.id}
                onClick={() => setSelectedSubject(subject?.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-250 ${
                  selectedSubject === subject?.id
                    ? 'bg-accent/10 text-accent-foreground border border-accent/20'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: subject?.color }}
                />
                <span className="text-sm font-medium">{subject?.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {dateRanges?.map((range) => (
              <Button
                key={range?.id}
                variant={dateRange === range?.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDateRange(range?.id)}
              >
                {range?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full h-80 md:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="date"
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
            />
            <YAxis
              yAxisId="left"
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: 'var(--color-muted-foreground)' }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="var(--color-muted-foreground)"
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              label={{ value: 'Completion %', angle: 90, position: 'insideRight', fill: 'var(--color-muted-foreground)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar
              yAxisId="left"
              dataKey="hours"
              fill="var(--color-primary)"
              radius={[8, 8, 0, 0]}
              name="Study Hours"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="completion"
              stroke="var(--color-accent)"
              strokeWidth={3}
              dot={{ fill: 'var(--color-accent)', r: 5 }}
              name="Completion Rate"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-primary" />
            <span className="caption text-muted-foreground">Avg: 6.3h/day</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-accent" />
            <span className="caption text-muted-foreground">Avg: 83% completion</span>
          </div>
        </div>
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
          Export Data
        </Button>
      </div>
    </div>
  );
};

export default StudyAnalyticsChart;