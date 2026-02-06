import React from 'react';
import Icon from '../../../components/AppIcon';

const YearRangeSelector = ({ startYear, endYear, onRangeChange }) => {
  const currentYear = 2026;
  const availableYears = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const handleStartYearChange = (year) => {
    if (year <= endYear) {
      onRangeChange(year, endYear);
    }
  };

  const handleEndYearChange = (year) => {
    if (year >= startYear) {
      onRangeChange(startYear, year);
    }
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Calendar" size={20} color="var(--color-primary)" />
        <h3 className="text-base md:text-lg font-semibold text-foreground">Analysis Period</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label className="caption text-muted-foreground mb-2 block">From Year</label>
          <select
            value={startYear}
            onChange={(e) => handleStartYearChange(Number(e?.target?.value))}
            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-250"
          >
            {availableYears?.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="caption text-muted-foreground mb-2 block">To Year</label>
          <select
            value={endYear}
            onChange={(e) => handleEndYearChange(Number(e?.target?.value))}
            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-250"
          >
            {availableYears?.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="caption text-muted-foreground">Papers Analyzed</span>
            <span className="data-text text-sm font-medium text-foreground">
              {(endYear - startYear + 1) * 2}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YearRangeSelector;