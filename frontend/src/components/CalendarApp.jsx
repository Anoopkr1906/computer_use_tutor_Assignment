import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { logoutUser } from '../store/slices/authSlice';
import { 
  navigateMonth, 
  navigateWeek, 
  navigateDay, 
  goToToday, 
  setCurrentView,
  openEventModal,
  closeEventModal,
  updateNewEvent,
  clearError,
  fetchEvents,
  createEventAsync,
  updateEventAsync,
  deleteEventAsync
} from '../store/slices/calendarSlice';
import CalendarHeader from './CalendarHeader';
import MonthView from './MonthView';
import WeekView from './WeekView';
import DayView from './DayView';
import EventModal from './EventModal';

const CalendarApp = () => {
  const dispatch = useDispatch();
  const calendarState = useSelector(state => state.calendar);
  const authState = useSelector(state => state.auth);
  
  const {
    currentDate,
    currentView,
    showEventModal,
    newEvent,
    events,
    loading,
    error
  } = calendarState;

  // Fetch events on component mount
  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  // Navigation handlers
  const handleNavigateMonth = (direction) => {
    dispatch(navigateMonth(direction));
  };

  const handleNavigateWeek = (direction) => {
    dispatch(navigateWeek(direction));
  };

  const handleNavigateDay = (direction) => {
    dispatch(navigateDay(direction));
  };

  const handleGoToToday = () => {
    dispatch(goToToday());
  };

  const handleViewChange = (view) => {
    dispatch(setCurrentView(view));
  };

  // Event handlers
  const handleOpenEventModal = (date) => {
    dispatch(openEventModal(date));
  };

  const handleCloseEventModal = () => {
    dispatch(closeEventModal());
  };

  const handleInputChange = (field, value) => {
    dispatch(updateNewEvent({ field, value }));
  };

  const handleCreateEvent = () => {
    if (newEvent._id) {
      // Update existing event
      const { _id, ...updates } = newEvent;
      dispatch(updateEventAsync({ id: _id, updates }));
    } else {
      // Create new event
      dispatch(createEventAsync(newEvent));
    }
  };

  const handleClearError = () => {
    dispatch(clearError());
  };

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  // Utility function to get events for a specific date
  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  return (
    <div className="calendar-app">
      <CalendarHeader
        currentDate={currentDate}
        currentView={currentView}
        onNavigateMonth={handleNavigateMonth}
        onNavigateWeek={handleNavigateWeek}
        onNavigateDay={handleNavigateDay}
        onGoToToday={handleGoToToday}
        onViewChange={handleViewChange}
        user={authState.user}
        onLogout={handleLogout}
      />

      <main className="calendar-main">
        {currentView === 'month' && (
          <MonthView
            currentDate={currentDate}
            events={events}
            onOpenEventModal={handleOpenEventModal}
            getEventsForDate={getEventsForDate}
          />
        )}

        {currentView === 'week' && (
          <WeekView
            currentDate={currentDate}
            events={events}
            onOpenEventModal={handleOpenEventModal}
            getEventsForDate={getEventsForDate}
          />
        )}

        {currentView === 'day' && (
          <DayView
            currentDate={currentDate}
            events={events}
            onOpenEventModal={handleOpenEventModal}
            getEventsForDate={getEventsForDate}
          />
        )}
      </main>

      <EventModal
        showEventModal={showEventModal}
        newEvent={newEvent}
        onCloseEventModal={handleCloseEventModal}
        onCreateEvent={handleCreateEvent}
        onInputChange={handleInputChange}
      />
    </div>
  );
};

export default CalendarApp;
