import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const NotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'achievement',
      title: 'Milestone Reached!',
      message: 'You\'ve completed 25 topics this week',
      timestamp: '2026-02-05T09:30:00',
      read: false
    },
    {
      id: 2,
      type: 'progress',
      title: 'Study Streak',
      message: '7 days of consistent practice',
      timestamp: '2026-02-05T08:15:00',
      read: false
    },
    {
      id: 3,
      type: 'reminder',
      title: 'High Priority Topic',
      message: 'Calculus II needs attention',
      timestamp: '2026-02-04T18:45:00',
      read: true
    }
  ]);

  const panelRef = useRef(null);
  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef?.current && !panelRef?.current?.contains(event?.target)) {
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

  const handleMarkAsRead = (id) => {
    setNotifications(prev =>
      prev?.map(notif =>
        notif?.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev?.map(notif => ({ ...notif, read: true }))
    );
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'achievement':
        return 'Trophy';
      case 'progress':
        return 'TrendingUp';
      case 'reminder':
        return 'Bell';
      default:
        return 'Info';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="notification-center" ref={panelRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="notification-button"
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <Icon name="Bell" size={20} />
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>
      {isOpen && (
        <div className="notification-panel">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="text-xs text-accent hover:text-accent-foreground transition-250"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications?.length === 0 ? (
              <div className="p-8 text-center">
                <Icon name="CheckCircle" size={48} color="var(--color-muted)" className="mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">All caught up!</p>
              </div>
            ) : (
              notifications?.map((notification) => (
                <div
                  key={notification?.id}
                  className={`p-4 border-b border-border transition-250 ${
                    !notification?.read ? 'bg-accent/5' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                      notification?.type === 'achievement' ? 'bg-success/10' :
                      notification?.type === 'progress'? 'bg-accent/10' : 'bg-warning/10'
                    }`}>
                      <Icon
                        name={getNotificationIcon(notification?.type)}
                        size={16}
                        color={
                          notification?.type === 'achievement' ? 'var(--color-success)' :
                          notification?.type === 'progress' ? 'var(--color-accent)' :
                          'var(--color-warning)'
                        }
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-medium text-foreground">{notification?.title}</h4>
                        {!notification?.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification?.id)}
                            className="flex-shrink-0 w-2 h-2 rounded-full bg-accent"
                            aria-label="Mark as read"
                          />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{notification?.message}</p>
                      <span className="caption text-muted-foreground mt-1 block">
                        {formatTimestamp(notification?.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;