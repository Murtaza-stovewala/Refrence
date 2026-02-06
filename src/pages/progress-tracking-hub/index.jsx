// import React, { useState, useEffect } from 'react';
// import { Helmet } from 'react-helmet';
// import Sidebar from '../../components/navigation/Sidebar';
// import Header from '../../components/navigation/Header';
// import QuickUploadButton from '../../components/navigation/QuickUploadButton';
// import StudySessionTimer from './components/StudySessionTimer';
// import DailyGoalProgress from './components/DailyGoalProgress';
// import AchievementNotificationCenter from './components/AchievementNotificationCenter';
// import StudyMetricsCards from './components/StudyMetricsCards';
// import StudyAnalyticsChart from './components/StudyAnalyticsChart';
// import StudyStreakCalendar from './components/StudyStreakCalendar';
// import ExamTimeline from './components/ExamTimeline';
// import UnitCompletionMatrix from './components/UnitCompletionMatrix';
// import Icon from '../../components/AppIcon';

// const ProgressTrackingHub = () => {
//   const [connectionStatus, setConnectionStatus] = useState('connected');
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleUpload = (file) => {
//     console.log('File uploaded:', file?.name);
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Progress Tracking Hub - PYQ Intelligence Dashboard</title>
//         <meta 
//           name="description" 
//           content="Comprehensive study session analytics and milestone celebration dashboard for university exam preparation with real-time progress tracking and confidence-building visualizations" 
//         />
//       </Helmet>

//       <div className="min-h-screen bg-background">
//         <Sidebar />
//         <Header />

//         <main className="lg:ml-60 pt-20 pb-8 px-4 md:px-6 lg:px-8">
//           <div className="max-w-screen-2xl mx-auto">
//             <div className="mb-6 md:mb-8">
//               <div className="flex items-center justify-between mb-2">
//                 <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
//                   Progress Tracking Hub
//                 </h1>
//                 <div className="flex items-center gap-2">
//                   <div
//                     className={`w-2 h-2 rounded-full ${
//                       connectionStatus === 'connected' ? 'bg-success' : 'bg-error'
//                     } animate-pulse`}
//                   />
//                   <span className="caption text-muted-foreground">
//                     {connectionStatus === 'connected' ? 'Live Updates' : 'Reconnecting...'}
//                   </span>
//                 </div>
//               </div>
//               <p className="text-sm md:text-base text-muted-foreground">
//                 Track your study sessions, celebrate milestones, and monitor comprehensive progress analytics
//               </p>
//             </div>

//             <div className="space-y-6">
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 <StudySessionTimer />
//                 <DailyGoalProgress />
//               </div>

//               <AchievementNotificationCenter />

//               <StudyMetricsCards />

//               <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
//                 <div className="xl:col-span-2">
//                   <StudyAnalyticsChart />
//                 </div>
//                 <div className="space-y-6">
//                   <StudyStreakCalendar />
//                   <ExamTimeline />
//                 </div>
//               </div>

//               <UnitCompletionMatrix />

//               <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 md:p-6">
//                 <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
//                   <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
//                     <Icon name="Lightbulb" size={24} color="var(--color-accent)" />
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="text-base font-semibold text-foreground mb-1">
//                       Study Tip: Consistency Beats Intensity
//                     </h3>
//                     <p className="text-sm text-muted-foreground">
//                       Your 7-day streak shows excellent consistency! Research indicates that regular, shorter study sessions (2-3 hours) lead to better retention than marathon sessions. Keep maintaining this rhythm for optimal exam preparation.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </main>

//         <QuickUploadButton onUpload={handleUpload} />

//         {showScrollTop && (
//           <button
//             onClick={scrollToTop}
//             className="fixed bottom-24 right-6 z-[150] w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-sage-lg hover:shadow-sage-xl transition-250 flex items-center justify-center"
//             aria-label="Scroll to top"
//           >
//             <Icon name="ArrowUp" size={20} />
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default ProgressTrackingHub;import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';

import Sidebar from '../../components/navigation/Sidebar.jsx';
import Header from '../../components/navigation/Header.jsx';
import QuickUploadButton from '../../components/navigation/QuickUploadButton.jsx';

import StudySessionTimer from './components/StudySessionTimer.jsx';
import DailyGoalProgress from './components/DailyGoalProgress.jsx';
import AchievementNotificationCenter from './components/AchievementNotificationCenter.jsx';
import StudyMetricsCards from './components/StudyMetricsCards.jsx';
import StudyAnalyticsChart from './components/StudyAnalyticsChart.jsx';
import StudyStreakCalendar from './components/StudyStreakCalendar.jsx';
import ExamTimeline from './components/ExamTimeline.jsx';
import UnitCompletionTracker from './components/UnitCompletionTracker.jsx';

import Icon from '../../components/AppIcon.jsx';

const ProgressTrackingHub = () => {
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpload = (file) => {
    console.log('File uploaded:', file?.name);
  };

  return (
    <>
      <Helmet>
        <title>Progress Tracking Hub - PYQ Intelligence Dashboard</title>
        <meta
          name="description"
          content="Comprehensive study session analytics and milestone celebration dashboard for university exam preparation with real-time progress tracking and confidence-building visualizations"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Sidebar />
        <Header />

        <main className="lg:ml-60 pt-20 pb-8 px-4 md:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-6 md:mb-8">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                  Progress Tracking Hub
                </h1>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      connectionStatus === 'connected'
                        ? 'bg-success'
                        : 'bg-error'
                    } animate-pulse`}
                  />
                  <span className="caption text-muted-foreground">
                    {connectionStatus === 'connected'
                      ? 'Live Updates'
                      : 'Reconnecting...'}
                  </span>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground">
                Track your study sessions, celebrate milestones, and monitor
                comprehensive progress analytics
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <StudySessionTimer />
                <DailyGoalProgress />
              </div>

              <AchievementNotificationCenter />

              <StudyMetricsCards />

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <StudyAnalyticsChart />
                </div>
                <div className="space-y-6">
                  <StudyStreakCalendar />
                  <ExamTimeline />
                </div>
              </div>

              <UnitCompletionTracker />

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 md:p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon
                      name="Lightbulb"
                      size={24}
                      color="var(--color-accent)"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      Study Tip: Consistency Beats Intensity
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Your 7-day streak shows excellent consistency! Research
                      indicates that regular, shorter study sessions (2–3 hours)
                      lead to better retention than marathon sessions. Keep
                      maintaining this rhythm for optimal exam preparation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <QuickUploadButton onUpload={handleUpload} />

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-[150] w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-sage-lg hover:shadow-sage-xl transition-250 flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <Icon name="ArrowUp" size={20} />
          </button>
        )}
      </div>
    </>
  );
};

export default ProgressTrackingHub;
