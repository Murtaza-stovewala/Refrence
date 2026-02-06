import React, { useState } from 'react';
import SubjectFilter from './SubjectFilter';
import ExamCountdown from './ExamCountdown';
import NotificationCenter from './NotificationCenter';

const Header = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');

  const handleSubjectChange = (subjectCode) => {
    setSelectedSubject(subjectCode);
  };

  return (
    <header className="header-component">
      <div className="header-container">
        <SubjectFilter
          selectedSubject={selectedSubject}
          onSubjectChange={handleSubjectChange}
        />
        
        <ExamCountdown examDate="2026-05-15" />
        
        <NotificationCenter />
      </div>
    </header>
  );
};

export default Header;