import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/navigation/Sidebar';
import Header from '../../components/navigation/Header';
import QuickUploadButton from '../../components/navigation/QuickUploadButton';
import PriorityFilter from './components/PriorityFilter';
import YearRangeSelector from './components/YearRangeSelector';
import TopicTreemap from './components/TopicTreemap';
import TopicListPanel from './components/TopicListPanel';
import TrendAnalysisChart from './components/TrendAnalysisChart';
import QuickStatsBar from './components/QuickStatsBar';

const TopicPriorityAnalysis = () => {
  const [selectedPriorities, setSelectedPriorities] = useState(['high', 'medium', 'low']);
  const [yearRange, setYearRange] = useState({ start: 2020, end: 2026 });
  const [topics, setTopics] = useState([
    {
      id: 1,
      name: "Differential Calculus",
      unit: 1,
      frequency: 12,
      priority: "high",
      lastOccurrence: "2026",
      difficulty: 4,
      estimatedTime: 8,
      completed: false,
      bookmarked: true
    },
    {
      id: 2,
      name: "Linear Algebra Matrices",
      unit: 2,
      frequency: 10,
      priority: "high",
      lastOccurrence: "2025",
      difficulty: 3,
      estimatedTime: 6,
      completed: true,
      bookmarked: false
    },
    {
      id: 3,
      name: "Probability Distributions",
      unit: 3,
      frequency: 9,
      priority: "high",
      lastOccurrence: "2026",
      difficulty: 4,
      estimatedTime: 7,
      completed: false,
      bookmarked: true
    },
    {
      id: 4,
      name: "Vector Calculus",
      unit: 1,
      frequency: 8,
      priority: "medium",
      lastOccurrence: "2025",
      difficulty: 5,
      estimatedTime: 9,
      completed: false,
      bookmarked: false
    },
    {
      id: 5,
      name: "Complex Numbers",
      unit: 2,
      frequency: 7,
      priority: "medium",
      lastOccurrence: "2024",
      difficulty: 3,
      estimatedTime: 5,
      completed: true,
      bookmarked: false
    },
    {
      id: 6,
      name: "Fourier Series",
      unit: 4,
      frequency: 6,
      priority: "medium",
      lastOccurrence: "2026",
      difficulty: 5,
      estimatedTime: 8,
      completed: false,
      bookmarked: true
    },
    {
      id: 7,
      name: "Laplace Transforms",
      unit: 4,
      frequency: 6,
      priority: "medium",
      lastOccurrence: "2025",
      difficulty: 4,
      estimatedTime: 7,
      completed: false,
      bookmarked: false
    },
    {
      id: 8,
      name: "Eigenvalues & Eigenvectors",
      unit: 2,
      frequency: 5,
      priority: "medium",
      lastOccurrence: "2024",
      difficulty: 4,
      estimatedTime: 6,
      completed: true,
      bookmarked: false
    },
    {
      id: 9,
      name: "Partial Differential Equations",
      unit: 5,
      frequency: 5,
      priority: "low",
      lastOccurrence: "2023",
      difficulty: 5,
      estimatedTime: 10,
      completed: false,
      bookmarked: false
    },
    {
      id: 10,
      name: "Numerical Methods",
      unit: 5,
      frequency: 4,
      priority: "low",
      lastOccurrence: "2024",
      difficulty: 3,
      estimatedTime: 5,
      completed: false,
      bookmarked: false
    },
    {
      id: 11,
      name: "Graph Theory Basics",
      unit: 3,
      frequency: 4,
      priority: "low",
      lastOccurrence: "2023",
      difficulty: 2,
      estimatedTime: 4,
      completed: true,
      bookmarked: false
    },
    {
      id: 12,
      name: "Boolean Algebra",
      unit: 3,
      frequency: 3,
      priority: "low",
      lastOccurrence: "2022",
      difficulty: 2,
      estimatedTime: 3,
      completed: false,
      bookmarked: false
    }
  ]);

  const trendData = [
    { year: "2020", calculus: 8, algebra: 12, geometry: 6, statistics: 5 },
    { year: "2021", calculus: 9, algebra: 11, geometry: 6, statistics: 6 },
    { year: "2022", calculus: 10, algebra: 10, geometry: 7, statistics: 6 },
    { year: "2023", calculus: 11, algebra: 9, geometry: 7, statistics: 7 },
    { year: "2024", calculus: 11, algebra: 8, geometry: 6, statistics: 8 },
    { year: "2025", calculus: 12, algebra: 8, geometry: 7, statistics: 9 },
    { year: "2026", calculus: 13, algebra: 7, geometry: 6, statistics: 10 }
  ];

  const handlePriorityToggle = (priorityId) => {
    setSelectedPriorities(prev => 
      prev?.includes(priorityId)
        ? prev?.filter(p => p !== priorityId)
        : [...prev, priorityId]
    );
  };

  const handleYearRangeChange = (start, end) => {
    setYearRange({ start, end });
  };

  const handleTopicComplete = (topicId, completed) => {
    setTopics(prev => 
      prev?.map(topic => 
        topic?.id === topicId ? { ...topic, completed } : topic
      )
    );
  };

  const handleTopicBookmark = (topicId) => {
    setTopics(prev => 
      prev?.map(topic => 
        topic?.id === topicId ? { ...topic, bookmarked: !topic?.bookmarked } : topic
      )
    );
  };

  const handleTopicClick = (topic) => {
    console.log('Topic clicked:', topic);
  };

  const handleUpload = (file) => {
    console.log('File uploaded:', file?.name);
  };

  const filteredTopics = topics?.filter(topic => 
    selectedPriorities?.includes(topic?.priority)
  );

  const stats = {
    totalTopics: topics?.length,
    highPriority: topics?.filter(t => t?.priority === 'high')?.length,
    completed: topics?.filter(t => t?.completed)?.length,
    bookmarked: topics?.filter(t => t?.bookmarked)?.length
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="lg:ml-60 pt-20 pb-24">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Topic Priority Analysis
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              AI-powered insights into topic importance and historical frequency patterns
            </p>
          </div>

          <QuickStatsBar stats={stats} />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6 mt-6 md:mt-8">
            <div className="lg:col-span-1 space-y-4 md:space-y-6">
              <PriorityFilter 
                selectedPriorities={selectedPriorities}
                onPriorityToggle={handlePriorityToggle}
              />
              <YearRangeSelector 
                startYear={yearRange?.start}
                endYear={yearRange?.end}
                onRangeChange={handleYearRangeChange}
              />
            </div>

            <div className="lg:col-span-3 space-y-4 md:space-y-6">
              <TopicTreemap 
                topics={filteredTopics}
                onTopicClick={handleTopicClick}
              />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                <TopicListPanel 
                  topics={filteredTopics}
                  onTopicComplete={handleTopicComplete}
                  onTopicBookmark={handleTopicBookmark}
                />
                <div className="lg:col-span-1">
                  <TrendAnalysisChart trendData={trendData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <QuickUploadButton onUpload={handleUpload} />
    </div>
  );
};

export default TopicPriorityAnalysis;