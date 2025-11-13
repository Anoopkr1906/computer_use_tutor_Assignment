const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  getEventsByDate,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');

// @route   GET /api/events
// @desc    Get all events
// @access  Public
router.get('/', getAllEvents);

// @route   GET /api/events/:id
// @desc    Get event by ID
// @access  Public
router.get('/:id', getEventById);

// @route   GET /api/events/date/:date
// @desc    Get events for specific date
// @access  Public
router.get('/date/:date', getEventsByDate);

// @route   POST /api/events
// @desc    Create new event
// @access  Public
router.post('/', createEvent);

// @route   PUT /api/events/:id
// @desc    Update event
// @access  Public
router.put('/:id', updateEvent);

// @route   DELETE /api/events/:id
// @desc    Delete event
// @access  Public
router.delete('/:id', deleteEvent);

module.exports = router;
