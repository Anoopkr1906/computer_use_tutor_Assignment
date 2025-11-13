import { createSlice } from '@reduxjs/toolkit';

// Load initial state from localStorage if available
const loadInitialState = () => {
  try {
    const savedEvents = localStorage.getItem('calendarEvents');
    const savedCurrentDate = localStorage.getItem('calendarCurrentDate');
    
    return {
      currentDate: savedCurrentDate ? new Date(savedCurrentDate) : new Date(),
      currentView: 'month',
      showEventModal: false,
      selectedDate: null,
      newEvent: {
        title: '',
        description: '',
        date: new Date(),
        duration: 60,
        color: '#4285f4'
      },
      events: savedEvents ? JSON.parse(savedEvents).map(event => ({
        ...event,
        date: new Date(event.date)
      })) : []
    };
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
    return getDefaultState();
  }
};

const getDefaultState = () => ({
  currentDate: new Date(),
  currentView: 'month',
  showEventModal: false,
  selectedDate: null,
  newEvent: {
    title: '',
    description: '',
    date: new Date(),
    duration: 60,
    color: '#4285f4'
  },
  events: []
});

const calendarSlice = createSlice({
  name: 'calendar',
  initialState: loadInitialState(),
  reducers: {
    // Navigation actions
    setCurrentDate: (state, action) => {
      state.currentDate = action.payload;
      localStorage.setItem('calendarCurrentDate', action.payload.toISOString());
    },
    
    setCurrentView: (state, action) => {
      state.currentView = action.payload;
    },
    
    navigateMonth: (state, action) => {
      const direction = action.payload;
      const newDate = new Date(state.currentDate);
      newDate.setMonth(state.currentDate.getMonth() + direction);
      state.currentDate = newDate;
      localStorage.setItem('calendarCurrentDate', newDate.toISOString());
    },
    
    navigateWeek: (state, action) => {
      const direction = action.payload;
      const newDate = new Date(state.currentDate);
      newDate.setDate(state.currentDate.getDate() + (direction * 7));
      state.currentDate = newDate;
      localStorage.setItem('calendarCurrentDate', newDate.toISOString());
    },
    
    navigateDay: (state, action) => {
      const direction = action.payload;
      const newDate = new Date(state.currentDate);
      newDate.setDate(state.currentDate.getDate() + direction);
      state.currentDate = newDate;
      localStorage.setItem('calendarCurrentDate', newDate.toISOString());
    },
    
    goToToday: (state) => {
      state.currentDate = new Date();
      localStorage.setItem('calendarCurrentDate', new Date().toISOString());
    },
    
    // Event modal actions
    openEventModal: (state, action) => {
      state.selectedDate = action.payload;
      state.newEvent = {
        title: '',
        description: '',
        date: action.payload,
        duration: 60,
        color: '#4285f4'
      };
      state.showEventModal = true;
    },

    editEvent: (state, action) => {
      const eventId = action.payload;
      const event = state.events.find(e => e.id === eventId);
      if (event) {
        state.newEvent = { ...event };
        state.showEventModal = true;
      }
    },
    
    closeEventModal: (state) => {
      state.showEventModal = false;
      state.selectedDate = null;
    },
    
    updateNewEvent: (state, action) => {
      const { field, value } = action.payload;
      state.newEvent[field] = value;
    },
    
    // Event CRUD actions
    createEvent: (state) => {
      if (!state.newEvent.title.trim()) return;
      
      const event = {
        id: Date.now(),
        ...state.newEvent,
        date: new Date(state.newEvent.date)
      };
      
      state.events.push(event);
      state.showEventModal = false;
      state.selectedDate = null;
      
      // Save to localStorage
      localStorage.setItem('calendarEvents', JSON.stringify(state.events));
    },
    
    updateEvent: (state, action) => {
      const { id, updates } = action.payload;
      const eventIndex = state.events.findIndex(event => event.id === id);
      if (eventIndex !== -1) {
        state.events[eventIndex] = { ...state.events[eventIndex], ...updates };
        localStorage.setItem('calendarEvents', JSON.stringify(state.events));
      }
    },
    
    deleteEvent: (state, action) => {
      const eventId = action.payload;
      state.events = state.events.filter(event => event.id !== eventId);
      localStorage.setItem('calendarEvents', JSON.stringify(state.events));
    },
    
    // Utility actions
    setNewEventDate: (state, action) => {
      state.newEvent.date = action.payload;
    }
  }
});

export const {
  setCurrentDate,
  setCurrentView,
  navigateMonth,
  navigateWeek,
  navigateDay,
  goToToday,
  openEventModal,
  editEvent,
  closeEventModal,
  updateNewEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  setNewEventDate
} = calendarSlice.actions;

export default calendarSlice.reducer;
