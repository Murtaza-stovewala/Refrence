import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const UnitCompletionMatrix = () => {
  const [selectedUnit, setSelectedUnit] = useState(null);

  const units = [
    {
      id: 1,
      name: 'Unit 1: Calculus',
      topics: [
        { id: 1, name: 'Limits and Continuity', mastery: 5, completed: true },
        { id: 2, name: 'Differentiation', mastery: 4, completed: true },
        { id: 3, name: 'Integration', mastery: 3, completed: false },
        { id: 4, name: 'Applications of Derivatives', mastery: 4, completed: true },
        { id: 5, name: 'Definite Integrals', mastery: 2, completed: false }
      ],
      completion: 60
    },
    {
      id: 2,
      name: 'Unit 2: Algebra',
      topics: [
        { id: 6, name: 'Matrices', mastery: 5, completed: true },
        { id: 7, name: 'Determinants', mastery: 4, completed: true },
        { id: 8, name: 'Linear Equations', mastery: 5, completed: true },
        { id: 9, name: 'Eigenvalues', mastery: 3, completed: false }
      ],
      completion: 75
    },
    {
      id: 3,
      name: 'Unit 3: Probability',
      topics: [
        { id: 10, name: 'Basic Probability', mastery: 4, completed: true },
        { id: 11, name: 'Conditional Probability', mastery: 3, completed: false },
        { id: 12, name: 'Random Variables', mastery: 2, completed: false },
        { id: 13, name: 'Distributions', mastery: 1, completed: false }
      ],
      completion: 25
    },
    {
      id: 4,
      name: 'Unit 4: Vectors',
      topics: [
        { id: 14, name: 'Vector Operations', mastery: 5, completed: true },
        { id: 15, name: 'Dot Product', mastery: 4, completed: true },
        { id: 16, name: 'Cross Product', mastery: 4, completed: true },
        { id: 17, name: '3D Geometry', mastery: 3, completed: false }
      ],
      completion: 75
    }
  ];

  const getMasteryColor = (level) => {
    switch (level) {
      case 5: return 'bg-success';
      case 4: return 'bg-accent';
      case 3: return 'bg-warning';
      case 2: return 'bg-error/60';
      case 1: return 'bg-error/30';
      default: return 'bg-muted/30';
    }
  };

  const getMasteryLabel = (level) => {
    switch (level) {
      case 5: return 'Mastered';
      case 4: return 'Proficient';
      case 3: return 'Intermediate';
      case 2: return 'Beginner';
      case 1: return 'Not Started';
      default: return 'Unknown';
    }
  };

  const handleTopicClick = (unitId, topicId) => {
    setSelectedUnit(selectedUnit === `${unitId}-${topicId}` ? null : `${unitId}-${topicId}`);
  };

  const totalTopics = units?.reduce((sum, unit) => sum + unit?.topics?.length, 0);
  const completedTopics = units?.reduce((sum, unit) => sum + unit?.topics?.filter(t => t?.completed)?.length, 0);
  const overallCompletion = Math.round((completedTopics / totalTopics) * 100);

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name="Grid3x3" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Unit Completion Matrix</h3>
            <p className="caption text-muted-foreground">Syllabus coverage by mastery level</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="data-text text-2xl font-semibold text-accent">{overallCompletion}%</div>
            <p className="caption text-muted-foreground">Overall Progress</p>
          </div>
          <div className="text-right">
            <div className="data-text text-xl font-semibold text-foreground">{completedTopics}/{totalTopics}</div>
            <p className="caption text-muted-foreground">Topics Done</p>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        {units?.map((unit) => (
          <div key={unit?.id} className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h4 className="text-base font-semibold text-foreground mb-2">{unit?.name}</h4>
                <div className="flex items-center gap-3">
                  <div className="flex-1 max-w-xs">
                    <div className="relative w-full h-2 bg-muted/50 rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-success rounded-full transition-all duration-500"
                        style={{ width: `${unit?.completion}%` }}
                      />
                    </div>
                  </div>
                  <span className="caption text-muted-foreground font-medium">{unit?.completion}%</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {unit?.topics?.map((topic) => (
                <div
                  key={topic?.id}
                  onClick={() => handleTopicClick(unit?.id, topic?.id)}
                  className={`relative p-3 rounded-lg cursor-pointer transition-250 hover:scale-105 ${
                    getMasteryColor(topic?.mastery)
                  } ${selectedUnit === `${unit?.id}-${topic?.id}` ? 'ring-2 ring-accent ring-offset-2 ring-offset-background' : ''}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <Checkbox
                      checked={topic?.completed}
                      onChange={() => {}}
                      size="sm"
                      className="pointer-events-none"
                    />
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        topic?.mastery >= 4 ? 'bg-white/30 text-white' : 'bg-black/20 text-white'
                      }`}
                    >
                      {topic?.mastery}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-white line-clamp-2">{topic?.name}</p>
                  <p className="caption text-white/80 mt-1">{getMasteryLabel(topic?.mastery)}</p>

                  {selectedUnit === `${unit?.id}-${topic?.id}` && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-10">
                      <div className="bg-popover border border-border rounded-lg p-3 shadow-sage-lg whitespace-nowrap">
                        <p className="text-sm font-semibold text-foreground mb-1">{topic?.name}</p>
                        <p className="caption text-muted-foreground">Mastery Level: {topic?.mastery}/5</p>
                        <p className="caption text-muted-foreground">Status: {topic?.completed ? 'Completed' : 'In Progress'}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="caption text-muted-foreground font-medium">Mastery Levels:</span>
          {[5, 4, 3, 2, 1]?.map((level) => (
            <div key={level} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${getMasteryColor(level)}`} />
              <span className="caption text-muted-foreground">{getMasteryLabel(level)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UnitCompletionMatrix;