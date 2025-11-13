const eventDb = require('../db/events');

// Get all events
const getAllEvents = async (req, res) => {
  try {
    const events = await eventDb.getAllEvents();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to fetch events' });
  }
};

// Get event by ID
const getEventById = async (req, res) => {
  try {
    const event = await eventDb.getEventById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to fetch event' });
  }
};

// Get events by date
const getEventsByDate = async (req, res) => {
  try {
    const events = await eventDb.getEventsByDate(req.params.date);
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to fetch events for date' });
  }
};

// Create new event
const createEvent = async (req, res) => {
  try {
    const { title, description, date, duration, color } = req.body;
    
    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Event title is required' });
    }
    
    if (!date) {
      return res.status(400).json({ error: 'Event date is required' });
    }
    
    const eventData = {
      title: title.trim(),
      description: description?.trim() || '',
      date,
      duration: duration || 60,
      color: color || '#4285f4'
    };
    
    const newEvent = await eventDb.createEvent(eventData);
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(400).json({ error: error.message || 'Failed to create event' });
  }
};

// Update event
const updateEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const updates = req.body;
    
    // Validate that at least one field is being updated
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }
    
    // Validate title if provided
    if (updates.title && !updates.title.trim()) {
      return res.status(400).json({ error: 'Event title cannot be empty' });
    }
    
    const updatedEvent = await eventDb.updateEvent(eventId, {
      ...updates,
      ...(updates.title && { title: updates.title.trim() }),
      ...(updates.description && { description: updates.description.trim() })
    });
    
    if (!updatedEvent) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(updatedEvent);
  } catch (error) {
    res.status(400).json({ error: error.message || 'Failed to update event' });
  }
};

// Delete event
const deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const deleted = await eventDb.deleteEvent(eventId);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete event' });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  getEventsByDate,
  createEvent,
  updateEvent,
  deleteEvent
};
