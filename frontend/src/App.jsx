import { useSelector, useDispatch } from 'react-redux'
import './App.css'
import CalendarHeader from './components/CalendarHeader'
import MonthView from './components/MonthView'
import WeekView from './components/WeekView'
import DayView from './components/DayView'
import EventModal from './components/EventModal'
import { 
  navigateMonth, 
  navigateWeek, 
  navigateDay, 
  goToToday, 
  setCurrentView,
  openEventModal,
  closeEventModal,
  updateNewEvent,
  createEvent
} from './store/slices/calendarSlice'

function App() {
  const dispatch = useDispatch()
  const calendarState = useSelector(state => state.calendar)
  
  const {
    currentDate,
    currentView,
    showEventModal,
    newEvent,
    events
  } = calendarState

  // Navigation handlers
  const handleNavigateMonth = (direction) => {
    dispatch(navigateMonth(direction))
  }

  const handleNavigateWeek = (direction) => {
    dispatch(navigateWeek(direction))
  }

  const handleNavigateDay = (direction) => {
    dispatch(navigateDay(direction))
  }

  const handleGoToToday = () => {
    dispatch(goToToday())
  }

  const handleViewChange = (view) => {
    dispatch(setCurrentView(view))
  }

  // Event handlers
  const handleOpenEventModal = (date) => {
    dispatch(openEventModal(date))
  }

  const handleCloseEventModal = () => {
    dispatch(closeEventModal())
  }

  const handleInputChange = (field, value) => {
    dispatch(updateNewEvent({ field, value }))
  }

  const handleCreateEvent = () => {
    dispatch(createEvent())
  }

  // Utility function to get events for a specific date
  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate.toDateString() === date.toDateString()
    })
  }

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
  )
}

export default App
