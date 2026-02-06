import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Sidebar = ({ isCollapsed = false }) => {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/main-dashboard-overview',
      icon: 'LayoutDashboard',
      tooltip: 'Central command center with progress overview'
    },
    {
      id: 'analysis',
      label: 'Topic Analysis',
      path: '/topic-priority-analysis',
      icon: 'TrendingUp',
      tooltip: 'AI-powered priority insights and frequency patterns'
    },
    {
      id: 'progress',
      label: 'Progress Hub',
      path: '/progress-tracking-hub',
      icon: 'Target',
      tooltip: 'Comprehensive tracking and milestone celebration'
    }
  ];

  const isActive = (path) => location?.pathname === path;

  const handleMobileToggle = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={handleMobileToggle}
        className="mobile-menu-button"
        aria-label="Toggle navigation menu"
      >
        <Icon name={isMobileOpen ? 'X' : 'Menu'} size={24} />
      </button>
      {isMobileOpen && (
        <div
          className="mobile-overlay"
          onClick={handleMobileToggle}
          aria-hidden="true"
        />
      )}
      <aside
        className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Icon name="GraduationCap" size={24} color="var(--color-primary)" />
          </div>
          {!isCollapsed && (
            <span className="sidebar-logo-text">PYQ Intelligence</span>
          )}
        </div>

        <nav className="sidebar-nav">
          {navigationItems?.map((item) => (
            <Link
              key={item?.id}
              to={item?.path}
              onClick={handleNavClick}
              className={`sidebar-nav-item ${isActive(item?.path) ? 'active' : ''}`}
              title={item?.tooltip}
              aria-current={isActive(item?.path) ? 'page' : undefined}
            >
              <span className="sidebar-nav-icon">
                <Icon name={item?.icon} size={20} />
              </span>
              {!isCollapsed && (
                <span className="sidebar-nav-label">{item?.label}</span>
              )}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;