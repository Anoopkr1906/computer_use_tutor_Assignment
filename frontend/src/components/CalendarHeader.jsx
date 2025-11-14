import React from 'react';

const CalendarHeader = ({
  currentDate,
  currentView,
  onNavigateMonth,
  onNavigateWeek,
  onNavigateDay,
  onGoToToday,
  onViewChange,
  user,
  onLogout
}) => {
  const getMonthYearString = () => {
    return currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  return (
    <header className="calendar-header">
      <div className="header-left">
        <h1>Google Calendar Clone</h1>
        <div className="calendar-controls">
          <button onClick={onGoToToday} className="today-btn">Today</button>
          <div className="navigation">
            <button 
              onClick={() => currentView === 'month' ? onNavigateMonth(-1) : 
                          currentView === 'week' ? onNavigateWeek(-1) : 
                          onNavigateDay(-1)} 
              className="nav-btn"
            >
              ‹
            </button>
            <button 
              onClick={() => currentView === 'month' ? onNavigateMonth(1) : 
                          currentView === 'week' ? onNavigateWeek(1) : 
                          onNavigateDay(1)} 
              className="nav-btn"
            >
              ›
            </button>
          </div>
          <h2 className="current-month">{getMonthYearString()}</h2>
        </div>
      </div>
      
      <div className="header-right">
        <div className="view-switcher">
          <button 
            className={currentView === 'month' ? 'active' : ''}
            onClick={() => onViewChange('month')}
          >
            Month
          </button>
          <button 
            className={currentView === 'week' ? 'active' : ''}
            onClick={() => onViewChange('week')}
          >
            Week
          </button>
          <button 
            className={currentView === 'day' ? 'active' : ''}
            onClick={() => onViewChange('day')}
          >
            Day
          </button>
        </div>
        
        {user && (
          <div className="user-info">
            <span className="user-name">Hello, {user.name}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default CalendarHeader;
