// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { eventAPI } from '../../services/api';

// // Async thunks for API calls
// export const fetchEvents = createAsyncThunk(
//   'calendar/fetchEvents',
//   async (_, { rejectWithValue }) => {
//     try {
//       return await eventAPI.getAllEvents();
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// export const createEventAsync = createAsyncThunk(
//   'calendar/createEvent',
//   async (eventData, { rejectWithValue }) => {
//     try {
//       return await eventAPI.createEvent(eventData);
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// export const updateEventAsync = createAsyncThunk(
//   'calendar/updateEvent',
//   async ({ id, updates }, { rejectWithValue }) => {
//     try {
//       return await eventAPI.updateEvent(id, updates);
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// export const deleteEventAsync = createAsyncThunk(
//   'calendar/deleteEvent',
//   async (id, { rejectWithValue }) => {
//     try {
//       await eventAPI.deleteEvent(id);
//       return id;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// const getDefaultState = () => ({
//   currentDate: new Date(),
//   currentView: 'month',
//   showEventModal: false,
//   selectedDate: null,
//   newEvent: {
//     title: '',
//     description: '',
//     date: new Date(),
//     duration: 60,
//     color: '#4285f4'
//   },
//   events: [],
//   loading: false,
//   error: null
// });

// const calendarSlice = createSlice({
//   name: 'calendar',
//   initialState: getDefaultState(),
//   reducers: {
//     // Navigation actions
//     setCurrentDate: (state, action) => {
//       state.currentDate = action.payload;
//     },
    
//     setCurrentView: (state, action) => {
//       state.currentView = action.payload;
//     },
    
//     navigateMonth: (state, action) => {
//       const direction = action.payload;
//       const newDate = new Date(state.currentDate);
//       newDate.setMonth(state.currentDate.getMonth() + direction);
//       state.currentDate = newDate;
//     },
    
//     navigateWeek: (state, action) => {
//       const direction = action.payload;
//       const newDate = new Date(state.currentDate);
//       newDate.setDate(state.currentDate.getDate() + (direction * 7));
//       state.currentDate = newDate;
//     },
    
//     navigateDay: (state, action) => {
//       const direction = action.payload;
//       const newDate = new Date(state.currentDate);
//       newDate.setDate(state.currentDate.getDate() + direction);
//       state.currentDate = newDate;
//     },
    
//     goToToday: (state) => {
//       state.currentDate = new Date();
//     },
    
//     // Event modal actions
//     openEventModal: (state, action) => {
//       state.selectedDate = action.payload;
//       state.newEvent = {
//         title: '',
//         description: '',
//         date: action.payload,
//         duration: 60,
//         color: '#4285f4'
//       };
//       state.showEventModal = true;
//     },

//     editEvent: (state, action) => {
//       const eventId = action.payload;
//       const event = state.events.find(e => e._id === eventId);
//       if (event) {
//         state.newEvent = { ...event };
//         state.showEventModal = true;
//       }
//     },
    
//     closeEventModal: (state) => {
//       state.showEventModal = false;
//       state.selectedDate = null;
//       state.error = null;
//     },
    
//     updateNewEvent: (state, action) => {
//       const { field, value } = action.payload;
//       state.newEvent[field] = value;
//     },
    
//     clearError: (state) => {
//       state.error = null;
//     },
    
//     // Utility actions
//     setNewEventDate: (state, action) => {
//       state.newEvent.date = action.payload;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch events
//       .addCase(fetchEvents.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchEvents.fulfilled, (state, action) => {
//         state.loading = false;
//         state.events = action.payload.map(event => ({
//           ...event,
//           date: new Date(event.date)
//         }));
//       })
//       .addCase(fetchEvents.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Create event
//       .addCase(createEventAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(createEventAsync.fulfilled, (state, action) => {
//         state.loading = false;
//         state.events.push({
//           ...action.payload,
//           date: new Date(action.payload.date)
//         });
//         state.showEventModal = false;
//         state.selectedDate = null;
//       })
//       .addCase(createEventAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Update event
//       .addCase(updateEventAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateEventAsync.fulfilled, (state, action) => {
//         state.loading = false;
//         const index = state.events.findIndex(event => event._id === action.payload._id);
//         if (index !== -1) {
//           state.events[index] = {
//             ...action.payload,
//             date: new Date(action.payload.date)
//           };
//         }
//         state.showEventModal = false;
//       })
//       .addCase(updateEventAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Delete event
//       .addCase(deleteEventAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(deleteEventAsync.fulfilled, (state, action) => {
//         state.loading = false;
//         state.events = state.events.filter(event => event._id !== action.payload);
//       })
//       .addCase(deleteEventAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export const {
//   setCurrentDate,
//   setCurrentView,
//   navigateMonth,
//   navigateWeek,
//   navigateDay,
//   goToToday,
//   openEventModal,
//   editEvent,
//   closeEventModal,
//   updateNewEvent,
//   createEvent,
//   updateEvent,
//   deleteEvent,
//   clearError,
//   setNewEventDate
// } = calendarSlice.actions;

// export default calendarSlice.reducer;


// ...existing code...
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { eventAPI } from '../../services/api';

// Async thunks for API calls
export const fetchEvents = createAsyncThunk(
  'calendar/fetchEvents',
  async (_, { rejectWithValue }) => {
    try {
      return await eventAPI.getAllEvents();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createEventAsync = createAsyncThunk(
  'calendar/createEvent',
  async (eventData, { rejectWithValue }) => {
    try {
      return await eventAPI.createEvent(eventData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateEventAsync = createAsyncThunk(
  'calendar/updateEvent',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      return await eventAPI.updateEvent(id, updates);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteEventAsync = createAsyncThunk(
  'calendar/deleteEvent',
  async (id, { rejectWithValue }) => {
    try {
      await eventAPI.deleteEvent(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const getDefaultState = () => ({
  // store serializable ISO strings, not Date objects
  currentDate: new Date().toISOString(),
  currentView: 'month',
  showEventModal: false,
  selectedDate: null,
  newEvent: {
    title: '',
    description: '',
    date: new Date().toISOString(),
    duration: 60,
    color: '#4285f4'
  },
  events: [],
  loading: false,
  error: null
});

const calendarSlice = createSlice({
  name: 'calendar',
  initialState: getDefaultState(),
  reducers: {
    // Navigation actions
    setCurrentDate: (state, action) => {
      state.currentDate = action.payload ? new Date(action.payload).toISOString() : new Date().toISOString();
    },

    setCurrentView: (state, action) => {
      state.currentView = action.payload;
    },

    navigateMonth: (state, action) => {
      const direction = action.payload;
      const newDate = new Date(state.currentDate);
      newDate.setMonth(newDate.getMonth() + direction);
      state.currentDate = newDate.toISOString();
    },

    navigateWeek: (state, action) => {
      const direction = action.payload;
      const newDate = new Date(state.currentDate);
      newDate.setDate(newDate.getDate() + (direction * 7));
      state.currentDate = newDate.toISOString();
    },

    navigateDay: (state, action) => {
      const direction = action.payload;
      const newDate = new Date(state.currentDate);
      newDate.setDate(newDate.getDate() + direction);
      state.currentDate = newDate.toISOString();
    },

    goToToday: (state) => {
      state.currentDate = new Date().toISOString();
    },

    // Event modal actions
    openEventModal: (state, action) => {
      state.selectedDate = action.payload ? new Date(action.payload).toISOString() : null;
      state.newEvent = {
        title: '',
        description: '',
        date: action.payload ? new Date(action.payload).toISOString() : new Date().toISOString(),
        duration: 60,
        color: '#4285f4'
      };
      state.showEventModal = true;
    },

    editEvent: (state, action) => {
      const eventId = action.payload;
      const event = state.events.find(e => e._id === eventId);
      if (event) {
        state.newEvent = { ...event };
        state.showEventModal = true;
      }
    },

    closeEventModal: (state) => {
      state.showEventModal = false;
      state.selectedDate = null;
      state.error = null;
    },

    updateNewEvent: (state, action) => {
      const { field, value } = action.payload;
      state.newEvent[field] = field === 'date' ? new Date(value).toISOString() : value;
    },

    clearError: (state) => {
      state.error = null;
    },

    setNewEventDate: (state, action) => {
      state.newEvent.date = new Date(action.payload).toISOString();
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch events
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.events = action.payload.map(event => ({
          ...event,
          date: event.date ? new Date(event.date).toISOString() : new Date().toISOString()
        }));
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create event
      .addCase(createEventAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createEventAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.events.push({
          ...action.payload,
          date: action.payload.date ? new Date(action.payload.date).toISOString() : new Date().toISOString()
        });
        state.showEventModal = false;
        state.selectedDate = null;
      })
      .addCase(createEventAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update event
      .addCase(updateEventAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEventAsync.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.events.findIndex(event => event._id === action.payload._id);
        if (index !== -1) {
          state.events[index] = {
            ...action.payload,
            date: action.payload.date ? new Date(action.payload.date).toISOString() : new Date().toISOString()
          };
        }
        state.showEventModal = false;
      })
      .addCase(updateEventAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete event
      .addCase(deleteEventAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEventAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.events = state.events.filter(event => event._id !== action.payload);
      })
      .addCase(deleteEventAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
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
  clearError,
  setNewEventDate
} = calendarSlice.actions;

export default calendarSlice.reducer;
// ...existing code...