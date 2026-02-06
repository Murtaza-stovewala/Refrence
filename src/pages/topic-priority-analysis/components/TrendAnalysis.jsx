import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const TrendAnalysisChart = ({ trendData }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-sage-lg">
          <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry?.color }}
              />
              <span className="caption text-muted-foreground">{entry?.name}:</span>
              <span className="data-text text-sm font-medium text-foreground">{entry?.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
          <h3 className="text-base md:text-lg font-semibold text-foreground">Topic Frequency Trends</h3>
        </div>
        <div className="caption text-muted-foreground hidden md:block">Multi-year pattern analysis</div>
      </div>

      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="year" 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              iconType="circle"
            />
            <Line 
              type="monotone" 
              dataKey="calculus" 
              stroke="#E57373" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Calculus"
            />
            <Line 
              type="monotone" 
              dataKey="algebra" 
              stroke="#FFB74D" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Algebra"
            />
            <Line 
              type="monotone" 
              dataKey="geometry" 
              stroke="#7CB342" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Geometry"
            />
            <Line 
              type="monotone" 
              dataKey="statistics" 
              stroke="#6B8E6B" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Statistics"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-4 md:mt-6">
        <div className="bg-background rounded-lg p-3 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#E57373]" />
            <span className="caption text-muted-foreground">Calculus</span>
          </div>
          <div className="data-text text-lg font-bold text-foreground">↑ 23%</div>
        </div>
        <div className="bg-background rounded-lg p-3 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#FFB74D]" />
            <span className="caption text-muted-foreground">Algebra</span>
          </div>
          <div className="data-text text-lg font-bold text-foreground">↓ 12%</div>
        </div>
        <div className="bg-background rounded-lg p-3 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#7CB342]" />
            <span className="caption text-muted-foreground">Geometry</span>
          </div>
          <div className="data-text text-lg font-bold text-foreground">→ 0%</div>
        </div>
        <div className="bg-background rounded-lg p-3 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#6B8E6B]" />
            <span className="caption text-muted-foreground">Statistics</span>
          </div>
          <div className="data-text text-lg font-bold text-foreground">↑ 18%</div>
        </div>
      </div>
    </div>
  );
};

export default TrendAnalysisChart;