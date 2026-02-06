import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/navigation/Sidebar';
import Header from '../../components/navigation/Header';
import QuickUploadButton from '../../components/navigation/QuickUploadButton';
import KPICard from './components/KPICard';
import UnitProgressBar from './components/UnitProgressBar';
import AchievementFeed from './components/AchievementFeed';
import StudyMilestones from './components/StudyMilestones';
import TopicPriorityHeatmap from './components/TopicPriorityHeatmap';
import QuickActionButtons from './components/QuickActionButtons';

const MainDashboardOverview = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed] = useState(false);

  const kpiData = [
    {
      id: 'completion',
      title: 'Overall Completion',
      value: 68,
      unit: '%',
      trend: 'up',
      trendValue: '+12%',
      icon: 'BookOpen',
      color: 'var(--color-primary)',
      progress: 68
    },
    {
      id: 'mastered',
      title: 'Topics Mastered',
      value: 142,
      unit: 'topics',
      trend: 'up',
      trendValue: '+18',
      icon: 'CheckCircle2',
      color: 'var(--color-success)',
      progress: 75
    },
    {
      id: 'streak',
      title: 'Study Streak',
      value: 12,
      unit: 'days',
      trend: 'up',
      trendValue: '+3',
      icon: 'Flame',
      color: 'var(--color-warning)',
      progress: 85
    },
    {
      id: 'readiness',
      title: 'Exam Readiness',
      value: 7.8,
      unit: '/10',
      trend: 'up',
      trendValue: '+0.5',
      icon: 'Target',
      color: 'var(--color-accent)',
      progress: 78
    }
  ];

  const unitProgressData = [
    {
      id: 'unit1',
      unit: 'Unit 1: Differential Calculus',
      totalTopics: 24,
      completedTopics: 22,
      highPriority: 8,
      mediumPriority: 10,
      lowPriority: 6,
      lastUpdated: '2026-02-04T15:30:00'
    },
    {
      id: 'unit2',
      unit: 'Unit 2: Integral Calculus',
      totalTopics: 28,
      completedTopics: 18,
      highPriority: 12,
      mediumPriority: 8,
      lowPriority: 8,
      lastUpdated: '2026-02-03T10:15:00'
    },
    {
      id: 'unit3',
      unit: 'Unit 3: Differential Equations',
      totalTopics: 20,
      completedTopics: 12,
      highPriority: 10,
      mediumPriority: 6,
      lowPriority: 4,
      lastUpdated: '2026-02-02T14:45:00'
    },
    {
      id: 'unit4',
      unit: 'Unit 4: Vector Calculus',
      totalTopics: 22,
      completedTopics: 8,
      highPriority: 14,
      mediumPriority: 5,
      lowPriority: 3,
      lastUpdated: '2026-02-01T09:20:00'
    }
  ];

  const achievementsData = [
    {
      id: 1,
      type: 'milestone',
      title: 'Quarter Complete!',
      description: 'You have completed 25% of your syllabus',
      timestamp: '2026-02-05T08:30:00'
    },
    {
      id: 2,
      type: 'streak',
      title: '10 Day Streak',
      description: 'Consistent study for 10 consecutive days',
      timestamp: '2026-02-04T18:45:00'
    },
    {
      id: 3,
      type: 'completion',
      title: 'Unit 1 Mastered',
      description: 'Completed all topics in Differential Calculus',
      timestamp: '2026-02-04T15:30:00'
    },
    {
      id: 4,
      type: 'mastery',
      title: 'High Priority Focus',
      description: 'Completed 15 high-priority topics this week',
      timestamp: '2026-02-03T12:15:00'
    }
  ];

  const milestonesData = [
    {
      id: 1,
      title: 'Complete Unit 2',
      description: 'Finish remaining 10 topics in Integral Calculus',
      dueDate: '2026-02-08T23:59:59'
    },
    {
      id: 2,
      title: 'High Priority Topics',
      description: 'Complete all 14 high-priority topics in Unit 4',
      dueDate: '2026-02-12T23:59:59'
    },
    {
      id: 3,
      title: 'Mid-Semester Review',
      description: 'Review all completed units before mid-term',
      dueDate: '2026-02-20T23:59:59'
    }
  ];

  const heatmapData = [
    {
      code: 'math',
      name: 'Mathematics',
      topics: [
        { id: 1, name: 'Limits & Continuity', frequency: 12, years: ['2023', '2022', '2021', '2020', '2019', '2018'] },
        { id: 2, name: 'Differentiation', frequency: 10, years: ['2023', '2022', '2021', '2020', '2019'] },
        { id: 3, name: 'Integration', frequency: 9, years: ['2023', '2022', '2021', '2020'] },
        { id: 4, name: 'Differential Equations', frequency: 8, years: ['2023', '2022', '2021'] },
        { id: 5, name: 'Vector Calculus', frequency: 7, years: ['2023', '2022'] },
        { id: 6, name: 'Partial Derivatives', frequency: 6, years: ['2023', '2022'] },
        { id: 7, name: 'Multiple Integrals', frequency: 5, years: ['2023'] },
        { id: 8, name: 'Line Integrals', frequency: 4, years: ['2023'] },
        { id: 9, name: 'Surface Integrals', frequency: 3, years: ['2022'] },
        { id: 10, name: 'Greens Theorem', frequency: 2, years: ['2021'] }
      ]
    },
    {
      code: 'physics',
      name: 'Physics',
      topics: [
        { id: 11, name: 'Mechanics', frequency: 11, years: ['2023', '2022', '2021', '2020', '2019'] },
        { id: 12, name: 'Thermodynamics', frequency: 9, years: ['2023', '2022', '2021', '2020'] },
        { id: 13, name: 'Electromagnetism', frequency: 8, years: ['2023', '2022', '2021'] },
        { id: 14, name: 'Optics', frequency: 7, years: ['2023', '2022'] },
        { id: 15, name: 'Modern Physics', frequency: 6, years: ['2023'] },
        { id: 16, name: 'Quantum Mechanics', frequency: 5, years: ['2023'] },
        { id: 17, name: 'Wave Motion', frequency: 4, years: ['2022'] },
        { id: 18, name: 'Relativity', frequency: 3, years: ['2021'] }
      ]
    }
  ];

  const handleUpload = (file) => {
    console.log('Uploaded file:', file?.name);
  };

  const handleTopicClick = (topic) => {
    navigate('/topic-priority-analysis', { state: { selectedTopic: topic } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isCollapsed={isSidebarCollapsed} />
      <div className={`transition-250 ${isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'}`}>
        <Header />
        
        <main className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Dashboard Overview
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Track your exam preparation progress and stay motivated
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {kpiData?.map((kpi) => (
              <KPICard key={kpi?.id} {...kpi} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-card rounded-xl p-4 md:p-6 shadow-sage-md border border-border">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h2 className="text-lg md:text-xl font-semibold text-foreground">
                    Unit-wise Progress
                  </h2>
                  <span className="caption text-muted-foreground">
                    {unitProgressData?.reduce((acc, unit) => acc + unit?.completedTopics, 0)}/
                    {unitProgressData?.reduce((acc, unit) => acc + unit?.totalTopics, 0)} topics
                  </span>
                </div>
                <div className="space-y-4">
                  {unitProgressData?.map((unit) => (
                    <UnitProgressBar key={unit?.id} {...unit} />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <AchievementFeed achievements={achievementsData} />
              <StudyMilestones milestones={milestonesData} />
              <QuickActionButtons />
            </div>
          </div>

          <TopicPriorityHeatmap subjects={heatmapData} onTopicClick={handleTopicClick} />
        </main>
      </div>
      <QuickUploadButton onUpload={handleUpload} />
    </div>
  );
};

export default MainDashboardOverview;