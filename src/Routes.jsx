import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ProgressTrackingHub from './pages/progress-tracking-hub';
import MainDashboardOverview from './pages/main-dashboard-overview';
import TopicPriorityAnalysis from './pages/topic-priority-analysis';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<MainDashboardOverview />} />
        <Route path="/progress-tracking-hub" element={<ProgressTrackingHub />} />
        <Route path="/main-dashboard-overview" element={<MainDashboardOverview />} />
        <Route path="/topic-priority-analysis" element={<TopicPriorityAnalysis />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
