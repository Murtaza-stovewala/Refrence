import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const SubjectFilter = ({ selectedSubject, onSubjectChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const subjects = [
    { code: 'all', name: 'All Subjects', color: '#6B8E6B' },
    { code: 'math', name: 'Mathematics', color: '#7CB342' },
    { code: 'physics', name: 'Physics', color: '#FFB74D' },
    { code: 'chemistry', name: 'Chemistry', color: '#E57373' },
    { code: 'biology', name: 'Biology', color: '#9BC94A' },
    { code: 'cs', name: 'Computer Science', color: '#6B8E6B' }
  ];

  const currentSubject = subjects?.find(s => s?.code === selectedSubject) || subjects?.[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSubjectSelect = (code) => {
    onSubjectChange(code);
    setIsOpen(false);
  };

  return (
    <div className="subject-filter-dropdown" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="subject-filter-button"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Icon name="BookOpen" size={20} />
        <span className="text-sm font-medium">{currentSubject?.name}</span>
        <Icon name={isOpen ? 'ChevronUp' : 'ChevronDown'} size={16} />
      </button>
      {isOpen && (
        <div className="subject-filter-menu">
          <div className="p-2">
            {subjects?.map((subject) => (
              <button
                key={subject?.code}
                onClick={() => handleSubjectSelect(subject?.code)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-250 ${
                  selectedSubject === subject?.code
                    ? 'bg-accent/10 text-accent-foreground'
                    : 'hover:bg-muted/50 text-foreground'
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: subject?.color }}
                />
                <span className="text-sm font-medium">{subject?.name}</span>
                {selectedSubject === subject?.code && (
                  <Icon name="Check" size={16} className="ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectFilter;