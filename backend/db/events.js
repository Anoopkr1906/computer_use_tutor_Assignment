const Event = require('../models/Event');
const connectDB = require('./connection');

// Event operations using MongoDB
const eventDb = {
  // Get all events for a user
  getAllEvents: async (userId) => {
    try {
      // Ensure database connection
      await connectDB();
      const events = await Event.find({ user: userId }).sort({ date: 1 });
      return events;
    } catch (error) {
      throw new Error('Failed to fetch events from database');
    }
  },

  // Get event by ID for a user
  getEventById: async (id, userId) => {
    try {
      const event = await Event.findOne({ _id: id, user: userId });
      return event;
    } catch (error) {
      throw new Error('Failed to fetch event from database');
    }
  },

  // Get events by date for a user
  getEventsByDate: async (date, userId) => {
    try {
      const targetDate = new Date(date);
      const nextDay = new Date(targetDate);
      nextDay.setDate(nextDay.getDate() + 1);

      const events = await Event.find({
        user: userId,
        date: {
          $gte: targetDate,
          $lt: nextDay
        }
      }).sort({ date: 1 });

      return events;
    } catch (error) {
      throw new Error('Failed to fetch events for date from database');
    }
  },

  // Create new event for a user
  createEvent: async (eventData, userId) => {
    try {
      const event = new Event({
        ...eventData,
        user: userId
      });
      const savedEvent = await event.save();
      return savedEvent;
    } catch (error) {
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(err => err.message);
        throw new Error(`Validation failed: ${messages.join(', ')}`);
      }
      throw new Error('Failed to create event in database');
    }
  },

  // Update event for a user
  updateEvent: async (id, updates, userId) => {
    try {
      const event = await Event.findOneAndUpdate(
        { _id: id, user: userId },
        updates,
        { 
          new: true, // Return updated document
          runValidators: true // Run model validators
        }
      );
      return event;
    } catch (error) {
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(err => err.message);
        throw new Error(`Validation failed: ${messages.join(', ')}`);
      }
      throw new Error('Failed to update event in database');
    }
  },

  // Delete event for a user
  deleteEvent: async (id, userId) => {
    try {
      const result = await Event.findOneAndDelete({ _id: id, user: userId });
      return result !== null;
    } catch (error) {
      throw new Error('Failed to delete event from database');
    }
  }
};

module.exports = eventDb;
