const API_BASE_URL = 'http://localhost:3000/api';

// Helper function for API calls with authentication
const apiCall = async (endpoint, options = {}) => {
  try {
    const token = localStorage.getItem('token');
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers,
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

// Event API methods
export const eventAPI = {
  // Get all events
  getAllEvents: async () => {
    return await apiCall('/events');
  },

  // Get event by ID
  getEventById: async (id) => {
    return await apiCall(`/events/${id}`);
  },

  // Get events by date
  getEventsByDate: async (date) => {
    const dateString = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    return await apiCall(`/events/date/${dateString}`);
  },

  // Create new event
  createEvent: async (eventData) => {
    return await apiCall('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  },

  // Update event
  updateEvent: async (id, updates) => {
    return await apiCall(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  // Delete event
  deleteEvent: async (id) => {
    return await apiCall(`/events/${id}`, {
      method: 'DELETE',
    });
  },
};

// Health check
export const healthCheck = async () => {
  return await apiCall('/health');
};
